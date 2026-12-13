/* Veilspan: rules engine (dice, characters, combat). No DOM in here. */
var rng = Math.random;
function mulberry(a) {
  var s = a >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  var h = 2166136261;
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rollDie(sides) { return 1 + Math.floor(rng() * sides); }
function parseDice(e) {
  var m = /^(\d+)d(\d+)([+-]\d+)?$/.exec(String(e).replace(/\s/g, ""));
  if (!m) return { n: 0, d: 1, b: 0 };
  return { n: +m[1], d: +m[2], b: m[3] ? +m[3] : 0 };
}
function rollDice(expr, crit) {
  var p = parseDice(expr); var n = p.n * (crit ? 2 : 1); var rolls = []; var total = p.b;
  for (var i = 0; i < n; i++) { var v = rollDie(p.d); rolls.push(v); total += v; }
  return { rolls: rolls, total: total };
}
function abilMod(s) { return Math.floor((s - 10) / 2); }
function fmtMod(n) { return (n >= 0 ? "+" : "") + n; }
function roll4d6() {
  var dice = [rollDie(6), rollDie(6), rollDie(6), rollDie(6)];
  var low = 0; for (var i = 1; i < 4; i++) if (dice[i] < dice[low]) low = i;
  var sum = 0; for (var j = 0; j < 4; j++) if (j !== low) sum += dice[j];
  return { dice: dice, drop: low, total: sum };
}
function pointCost(v) { return v <= 13 ? v - 8 : (v - 8) + (v - 13); } /* 8:0 ... 13:5, 14:7, 15:9 */
function rarityOf(level) { return TIERS[Math.max(0, Math.min(level, MAX_LEVEL) - 1)]; }

/* ----- characters ----- */
var NOFX = { ac: 0, atk: 0, dmg: 0, init: 0, hp: 0, skill: 0 };
function relicFx(inv) {
  var t = { ac: 0, atk: 0, dmg: 0, init: 0, hp: 0, skill: 0 };
  ((inv && inv.relics) || []).forEach(function (id) { var f = RELICS[id] && RELICS[id].fx; if (f) for (var k in f) t[k] += f[k]; });
  return t;
}
function newHero(o) {
  var h = { id: o.id || ("h" + Date.now().toString(36) + Math.floor(rng() * 1e6).toString(36)), name: o.name || "Nameless", race: o.race, cls: o.cls,
    base: o.base.slice(), asi: o.asi ? o.asi.slice() : [0, 0, 0, 0, 0, 0], skills: o.skills.slice(), seed: o.seed || (1000 + Math.floor(rng() * 98999)),
    level: o.level || 1, xp: o.xp || 0, pregen: o.pregen || null, quote: o.quote || "", title: o.title || "", portrait: o.portrait || null,
    down: false, defend: false, asiPending: 0 };
  if (!h.xp) h.xp = XP_TABLE[h.level - 1] || 0;
  var s = heroStats(h, NOFX);
  h.hp = s.hpMax; h.uses = s.usesMax;
  return h;
}
function heroScores(h) {
  var R = RACE_BY[h.race];
  return ABILS.map(function (a, i) { return h.base[i] + ((R && R.bonus[a]) || 0) + ((h.asi && h.asi[i]) || 0); });
}
function heroStats(h, fx) {
  fx = fx || NOFX;
  var R = RACE_BY[h.race], C = CLASS_BY[h.cls];
  var sc = heroScores(h), mods = sc.map(abilMod), pb = h.level >= 5 ? 3 : 2;
  var rf = R.fx || {};
  var dexPart = C.ac.dex === true ? mods[1] : (C.ac.dex === false ? 0 : Math.min(mods[1], C.ac.dex));
  var ac = C.ac.base + dexPart + (C.ac.wis ? mods[4] : 0) + (rf.ac || 0) + fx.ac;
  var hpMax = C.hd + 4 + mods[2] + (h.level - 1) * (Math.floor(C.hd / 2) + 1 + Math.max(0, mods[2])) + (rf.hpPerLevel || 0) * h.level + fx.hp;
  hpMax = Math.max(6, hpMax);
  var wmod = mods[C.weapon.abil];
  var atk = pb + wmod + (rf.atk || 0) + fx.atk;
  var dmgB = wmod + (rf.dmg || 0) + fx.dmg + Math.floor((h.level - 1) / 2);
  return { scores: sc, mods: mods, pb: pb, ac: ac, hpMax: hpMax, atk: atk, dmgBonus: dmgB, init: mods[1] + (rf.init || 0) + fx.init,
    dc: 8 + pb + mods[C.prim], usesMax: C.special.uses + (h.level >= 3 ? 1 : 0) + (h.level >= 5 ? 1 : 0), passive: 10 + skillMod(h, "Perception", fx) };
}
function skillMod(h, name, fx) {
  fx = fx || NOFX;
  var R = RACE_BY[h.race]; var sc = heroScores(h); var m = abilMod(sc[ABILS.indexOf(SKILLS[name])]);
  var prof = h.skills.indexOf(name) >= 0 ? (h.level >= 5 ? 3 : 2) : 0;
  return m + prof + ((R.fx.skill && R.fx.skill[name]) || 0) + fx.skill;
}
function levelFor(xp) { var l = 1; for (var i = 1; i < XP_TABLE.length; i++) if (xp >= XP_TABLE[i]) l = i + 1; return l; }
/* gives xp to every hero, returns level-up events */
function grantXP(party, amount, fx) {
  var ups = [];
  party.forEach(function (h) {
    h.xp += amount;
    var target = levelFor(h.xp);
    while (h.level < target) {
      var before = heroStats(h, fx).hpMax;
      h.level++;
      var s = heroStats(h, fx);
      h.hp = Math.min(s.hpMax, h.hp + (s.hpMax - before));
      h.uses = Math.min(s.usesMax, h.uses + (s.usesMax > heroStats({ base: h.base, asi: h.asi, race: h.race, cls: h.cls, level: h.level - 1, skills: h.skills }, fx).usesMax ? 1 : 0));
      if (h.level === 3 || h.level === 5) h.asiPending = (h.asiPending || 0) + 1;
      ups.push({ hero: h, level: h.level, gain: s.hpMax - before });
    }
  });
  return ups;
}

/* ----- combat ----- */
function letter(i) { return String.fromCharCode(65 + i); }
function startCombat(party, enc, surprise, fx) {
  var alive = party.filter(function (h) { return !h.down; });
  var n = Math.max(1, Math.min(4, alive.length || party.length));
  var enemies = [];
  enc.foes.forEach(function (f) {
    var def = ENEMIES[f[0]];
    var cnt = f[1] === "s" ? [1, 2, 2, 3][n - 1] : f[1];
    for (var i = 0; i < cnt; i++) {
      var scale = def.boss ? [1, 1.4, 1.9, 2.4][n - 1] : 1;
      var hp = Math.round(def.hp * scale);
      enemies.push({ uid: f[0] + i, key: f[0], name: def.name + (cnt > 1 ? " " + letter(i) : ""), boss: !!def.boss, hp: hp, max: hp, ac: def.ac, atk: def.atk, dmg: def.dmg,
        init: def.init, save: def.save, xp: def.xp, sig: def.sig || null, multi: def.boss ? [1, 2, 2, 3][n - 1] : 1, flavor: def.flavor, stun: 0, dead: false });
    }
  });
  var order = [];
  party.forEach(function (h, i) { if (!h.down) order.push({ k: "p", i: i, init: rollDie(20) + heroStats(h, fx).init, tie: 1 }); });
  enemies.forEach(function (e, i) { order.push({ k: "e", i: i, init: rollDie(20) + e.init, tie: 0 }); });
  order.sort(function (a, b) { return b.init - a.init || b.tie - a.tie; });
  party.forEach(function (h) { h.defend = false; });
  return { party: party, enemies: enemies, order: order, turn: 0, round: 1, surprise: !!surprise, fx: fx || NOFX, result: null };
}
function combatCurrent(st) { return st.order[st.turn]; }
function combatOver(st) {
  if (st.enemies.every(function (e) { return e.dead; })) return "win";
  if (st.party.every(function (h) { return h.down; })) return "lose";
  return null;
}
function advanceTurn(st) {
  for (var guard = 0; guard < 40; guard++) {
    st.turn++;
    if (st.turn >= st.order.length) { st.turn = 0; st.round++; st.surprise = false; }
    var cur = st.order[st.turn];
    if (cur.k === "p" ? !st.party[cur.i].down : !st.enemies[cur.i].dead) return cur;
  }
  return null;
}
function heroHit(st, h, target, d20, opt) {
  opt = opt || {};
  var s = heroStats(h, st.fx);
  var C = CLASS_BY[h.cls];
  var total = d20 + s.atk + (opt.atk || 0);
  var crit = d20 === 20;
  var hit = d20 !== 1 && (crit || total >= target.ac);
  var res = { d20: d20, total: total, ac: target.ac, hit: hit, crit: crit, dmg: 0, killed: false, parts: [] };
  if (hit) {
    var base = rollDice(opt.die || C.weapon.die, crit);
    var dmg = base.total + s.dmgBonus;
    res.parts.push(base.rolls.join("+") + (s.dmgBonus ? fmtMod(s.dmgBonus) : ""));
    if (opt.extra) { var ex = rollDice(opt.extra, crit); dmg += ex.total; res.parts.push(ex.rolls.join("+")); }
    dmg = Math.max(1, dmg);
    target.hp = Math.max(0, target.hp - dmg);
    if (target.hp === 0) { target.dead = true; res.killed = true; }
    res.dmg = dmg;
  }
  return res;
}
function heroBind(st, h, target, saveD20) {
  var s = heroStats(h, st.fx);
  var save = (saveD20 || rollDie(20)) + target.save;
  var failed = save < s.dc;
  var raw = rollDice("2d6").total + Math.floor(h.level / 2);
  var dmg = failed ? raw : Math.floor(raw / 2);
  target.hp = Math.max(0, target.hp - dmg);
  if (failed) target.stun = 1;
  var killed = false; if (target.hp === 0) { target.dead = true; killed = true; }
  return { save: save, dc: s.dc, failed: failed, dmg: dmg, killed: killed };
}
function healAmount(h, st) {
  var s = heroStats(h, st.fx);
  return Math.max(1, rollDice("2d6").total + s.mods[4]);
}
function applyHeal(target, amt, fx) {
  var max = heroStats(target, fx).hpMax;
  var revived = target.down;
  target.down = false;
  target.hp = Math.min(max, (revived ? 0 : target.hp) + amt);
  if (target.hp < 1) target.hp = 1;
  return { revived: revived, hp: target.hp };
}
function potionAmount() { return rollDice("2d4+2").total; }
function enemyAct(st, idx) {
  var e = st.enemies[idx];
  var out = { enemy: e, skip: false, attacks: [] };
  if (e.dead) { out.skip = true; return out; }
  if (e.stun > 0) { e.stun--; out.skip = true; out.why = "stunned"; return out; }
  if (st.surprise) { out.skip = true; out.why = "surprised"; return out; }
  var living = st.party.filter(function (h) { return !h.down; });
  if (!living.length) { out.skip = true; return out; }
  var sigRound = e.sig && st.round % 3 === 0;
  var targets = [];
  if (sigRound) targets = living.slice();
  else for (var q = 0; q < (e.multi || 1); q++) targets.push(living[Math.floor(rng() * living.length)]);
  out.sig = sigRound ? e.sig.name : null;
  targets.forEach(function (t) {
    if (t.down) { var alt = st.party.filter(function (x) { return !x.down; }); if (!alt.length) return; t = alt[0]; }
    var s = heroStats(t, st.fx);
    var ac = s.ac + (t.defend ? 2 : 0);
    var d20 = rollDie(20), total = d20 + e.atk, crit = d20 === 20, hit = d20 !== 1 && (crit || total >= ac);
    var a = { target: t, d20: d20, total: total, ac: ac, hit: hit, crit: crit, dmg: 0, downed: false };
    if (hit) {
      a.dmg = Math.max(1, rollDice(sigRound ? e.sig.dmg : e.dmg, crit).total);
      t.hp = Math.max(0, t.hp - a.dmg);
      if (t.hp === 0) { t.down = true; a.downed = true; }
    }
    out.attacks.push(a);
  });
  return out;
}
function fleeDC(st) { return 12; }
