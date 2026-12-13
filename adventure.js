/* Veilspan: solo adventure (scripted DM, d20 checks, turn-based combat). */
var CMB = null;
function dmEl() { return $("dm"); }
function dmClear() { dmEl().innerHTML = ""; }
function logAdd(text, cls) {
  var l = $("dmLog"); var p = document.createElement("p"); if (cls) p.className = cls; p.textContent = text; l.appendChild(p);
  while (l.children.length > 80) l.removeChild(l.firstChild);
  l.scrollTop = l.scrollHeight;
}
function typeInto(p, text) {
  return new Promise(function (res) {
    if (REDUCE) { p.textContent = text; res(); return; }
    var i = 0, done = false, box = dmEl();
    function fin() { if (done) return; done = true; clearInterval(t); p.textContent = text; box.removeEventListener("click", fin); res(); }
    var t = setInterval(function () { i += 2; p.textContent = text.slice(0, i); if (i >= text.length) fin(); }, 16);
    box.addEventListener("click", fin);
  });
}
async function dmAdd(text, cls) {
  var p = document.createElement("p"); p.className = "dm-p" + (cls ? " " + cls : ""); dmEl().appendChild(p);
  logAdd(text, cls === "res" ? "res" : "");
  await typeInto(p, text);
}
function dmNote(text) { var p = document.createElement("p"); p.className = "dm-note"; p.textContent = text; dmEl().appendChild(p); logAdd(text, "note"); }
function waitContinue(label) {
  return new Promise(function (res) {
    var c = $("choices"); c.hidden = false; $("actor").hidden = true;
    c.innerHTML = '<button class="btn primary choice go" id="contBtn">' + esc(label || "Continue ▸") + "</button>";
    var b = $("contBtn"); b.focus(); b.addEventListener("click", function () { res(); }, { once: true });
  });
}
function alive() { return G.party.filter(function (h) { return !h.down; }); }
function bestFor(skill) {
  var list = alive(); if (!list.length) list = G.party;
  return list.slice().sort(function (a, b) { return skillMod(b, skill, fxNow()) - skillMod(a, skill, fxNow()); })[0];
}
function actorFor(skill) {
  if (G.actor !== "auto") { var h = G.party.filter(function (p) { return p.id === G.actor && !p.down; })[0]; if (h) return h; }
  return bestFor(skill);
}

/* ---------- HUD ---------- */
function renderHud() {
  $("advHud").innerHTML = G.party.map(function (h) {
    var s = stats(h), C = CLASS_BY[h.cls];
    var lo = XP_TABLE[h.level - 1], hi = h.level < MAX_LEVEL ? XP_TABLE[h.level] : null, xpPct = hi ? Math.round((h.xp - lo) / (hi - lo) * 100) : 100;
    var active = CMB && CMB.turnHero && CMB.turnHero.id === h.id;
    return '<button class="hud-card' + (h.down ? " down" : "") + (active ? " active" : "") + '" data-hero="' + h.id + '" aria-label="' + esc(h.name) + ', level ' + h.level + ", " + h.hp + " of " + s.hpMax + ' hit points">' + heroImg(h, "hud-img", true) +
      '<span class="hud-name">' + esc(h.name) + '</span><span class="hud-sub">Lv ' + h.level + " " + esc(C.name) + " · AC " + s.ac + "</span>" + hpBar(h) +
      '<span class="hud-hp">' + h.hp + "/" + s.hpMax + (h.down ? " · DOWN" : "") + " · " + esc(C.special.name.split(" ")[0]) + " ×" + h.uses + '</span><span class="xpbar" title="XP ' + h.xp + (hi ? "/" + hi : "") + '"><i style="width:' + xpPct + '%"></i></span></button>';
  }).join("");
  var done = Object.keys(G.adv.done).length;
  $("advRes").innerHTML = '<span class="res"><b>' + G.inv.potions + '</b> Loom Elixirs</span><span class="res"><b>' + G.inv.gold + '</b> gold</span>' +
    G.inv.relics.map(function (id) { var r = RELICS[id]; return '<span class="res relic" title="' + esc(r.desc) + '">✦ ' + esc(r.name) + "</span>"; }).join("") +
    '<span class="res"><b>' + done + "</b>/6 dimensions</span>";
  $("btnPotion").disabled = G.inv.potions < 1 || !!CMB;
}
function flashHero(id) {
  var e = document.querySelector('.hud-card[data-hero="' + id + '"]'); if (e) { e.classList.add("hit"); setTimeout(function () { e.classList.remove("hit"); }, 600); }
}

/* ---------- scenes ---------- */
function renderAdventure() {
  var has = G.party.length > 0;
  $("advEmpty").hidden = has; $("advGame").hidden = !has;
  if (!has) return;
  renderHud();
  if (CMB || G.busy) return;
  if (!G.adv.scene) showTravel(true); else playScene(true);
}
function setSceneArt() {
  var d = dimOf(G.adv.dim), A = ADVENTURES[d.id];
  var img = $("sceneArt"); if (img.getAttribute("data-img") !== d.art) img.setAttribute("data-img", d.art);
  img.alt = d.name; $("sceneTitle").innerHTML = "<small>" + esc(d.name) + "</small>" + esc(A.title);
  applyDim(d.id);
}
function renderActor() {
  var box = $("actor");
  if (G.party.length < 2) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = '<span class="soft">Who acts?</span><button class="chip' + (G.actor === "auto" ? " on" : "") + '" data-actor="auto" aria-pressed="' + (G.actor === "auto") + '" style="--c:var(--a1)">Best fit</button>' + G.party.map(function (h) { var on = G.actor === h.id; return '<button class="chip' + (on ? " on" : "") + '" data-actor="' + h.id + '" aria-pressed="' + on + '" style="--c:var(--a1)"' + (h.down ? " disabled" : "") + ">" + esc(h.name.split(" ")[0]) + "</button>"; }).join("");
}
async function playScene(resume) {
  var A = ADVENTURES[G.adv.dim], S = A.scenes[G.adv.scene];
  if (!S) { G.adv.scene = A.start; S = A.scenes[A.start]; }
  G.busy = true; setSceneArt(); $("combat").hidden = true;
  dmClear();
  if (S.end) { await finishDimension(S); return; }
  await dmAdd(S.t);
  G.busy = false; renderChoices(S);
}
function renderChoices(S) {
  var box = $("choices"); box.hidden = false; renderActor();
  box.innerHTML = S.ch.map(function (c, i) {
    var tag = "";
    if (c.sk) { var a = actorFor(c.sk), m = skillMod(a, c.sk, fxNow()); tag = '<span class="tag">' + c.sk + " DC " + c.dc + " · " + esc(a.name.split(" ")[0]) + " " + fmtMod(m) + "</span>"; }
    else if (c.fight) tag = '<span class="tag red">Combat</span>';
    return '<button class="btn choice" data-choice="' + i + '"><span class="ch-l">' + esc(c.l) + "</span>" + tag + "</button>";
  }).join("");
  var f = box.querySelector("button"); if (f && !REDUCE) f.focus({ preventScroll: true });
}
async function pickChoice(i) {
  if (G.busy) return;
  var A = ADVENTURES[G.adv.dim], S = A.scenes[G.adv.scene], c = S.ch[i]; if (!c) return;
  G.busy = true; $("choices").hidden = true; $("actor").hidden = true;
  var outcome = c, actor = null;
  if (c.sk) {
    actor = actorFor(c.sk); var mod = skillMod(actor, c.sk, fxNow());
    var roll = await rollCheck({ title: actor.name + ": " + c.sk + " check", mod: mod, vs: { label: "DC", value: c.dc } });
    outcome = roll.success ? c.ok : c.no;
    logAdd(actor.name + " rolls " + c.sk + ": " + roll.d20 + fmtMod(mod) + " = " + roll.total + " vs DC " + c.dc + " — " + (roll.success ? "success" : "failure"), "note");
  } else if (!c.fight) { await dmAdd(c.l, "you"); }
  await applyOutcome(outcome, actor);
}
function randomAlive() { var l = alive(); return l[Math.floor(rng() * l.length)] || G.party[0]; }
async function applyOutcome(o, actor) {
  var A = ADVENTURES[G.adv.dim], gotText = false;
  if (o.t) { await dmAdd(o.t, "res"); gotText = true; }
  if (o.dmg) { var tgt = actor || randomAlive(); var n = rollDice(o.dmg).total; tgt.hp = Math.max(1, tgt.hp - n); dmNote(tgt.name + " takes " + n + " damage."); renderHud(); flashHero(tgt.id); }
  if (o.heal) { G.party.forEach(function (h) { var n = rollDice(o.heal).total; h.hp = Math.min(stats(h).hpMax, h.hp + n); }); dmNote("The party recovers a little strength."); }
  if (o.potion) { G.inv.potions++; dmNote("You found a Loom Elixir (healing potion)."); }
  if (o.gold) { G.inv.gold += o.gold; dmNote("You found " + o.gold + " gold."); }
  if (o.surp) { G.adv.surp = true; dmNote("You have the element of surprise: you'll act first in the next fight."); }
  if (o.xp) await awardXP(o.xp);
  renderHud();
  if (o.fight) {
    var res = await runCombat(o.fight);
    if (res === "lose") { await defeat(); return; }
    if (res === "fled") { dmNote("You break away and regroup."); G.busy = false; saveGame(); renderChoices(A.scenes[G.adv.scene]); return; }
  }
  G.adv.scene = o.to; saveGame();
  if (gotText || o.fight) await waitContinue();
  playScene();
}
async function defeat() {
  dmClear(); CMB = null;
  await dmAdd("Everything goes dark. The Loom's threads catch you and pull you back through the Veil, battered but alive. Some gold is lost in the tumble.", "res");
  G.party.forEach(function (h) { h.down = false; h.hp = Math.max(1, Math.ceil(stats(h).hpMax / 2)); h.uses = stats(h).usesMax; });
  G.inv.gold = Math.floor(G.inv.gold / 2);
  G.adv.scene = ADVENTURES[G.adv.dim].start; saveGame(); renderHud();
  await waitContinue("Try again ▸"); playScene();
}
async function finishDimension(S) {
  var A = ADVENTURES[G.adv.dim], first = !G.adv.done[G.adv.dim];
  $("choices").hidden = true; $("actor").hidden = true;
  await dmAdd(S.t, "res");
  if (first) {
    G.adv.done[G.adv.dim] = true; G.inv.gold += 40;
    dmNote("Dimension complete: " + A.title + "! +40 gold.");
    if (A.relic && G.inv.relics.indexOf(A.relic) < 0) { G.inv.relics.push(A.relic); dmNote("Relic found: " + RELICS[A.relic].name + ". " + RELICS[A.relic].desc); }
    await awardXP(30);
  }
  if (Object.keys(G.adv.done).length >= 6) await dmAdd("All six dimensions answer to your name. The Loom hums, pleased, and begins to dream the next story.", "res");
  saveGame(); G.busy = false; renderHud();
  var box = $("choices"); box.hidden = false;
  box.innerHTML = '<button class="btn primary choice" data-go="travel">Travel to another dimension ▸</button><button class="btn quiet choice" data-go="replay">Replay ' + esc(A.title) + "</button>";
}
function showTravel(first) {
  G.busy = false; CMB = null; $("combat").hidden = true; setSceneArt();
  dmClear();
  var p = document.createElement("p"); p.className = "dm-p"; p.textContent = first ? "Where does your story begin? Each dimension is a self-contained adventure with exploration, a social scene and combat." : "Where to? Travelling through the Veil takes only a step.";
  dmEl().appendChild(p);
  $("actor").hidden = true; var box = $("choices"); box.hidden = false;
  box.innerHTML = DIMS.map(function (d) {
    var A = ADVENTURES[d.id];
    return '<button class="btn choice dimc" data-travel="' + d.id + '" style="--c:' + d.pal.a1 + '"><span class="ch-l">' + (G.adv.done[d.id] ? "✓ " : "") + esc(d.name) + ': <i>' + esc(A.title) + '</i></span><span class="tag">' + esc(A.hook) + "</span></button>";
  }).join("") + (!first && G.adv.scene ? '<button class="btn quiet choice" data-go="cancelTravel">Stay here</button>' : "");
}
function travelTo(id) {
  G.adv.dim = id; G.adv.scene = ADVENTURES[id].start; G.adv.surp = false; saveGame(); G.busy = false; playScene();
}

/* ---------- XP and levelling ---------- */
function chooseASI(h) {
  return new Promise(function (res) {
    var s = heroScores(h);
    openModal('<h3>' + esc(h.name) + " reached level " + h.level + '!</h3><p class="soft">Improve one ability score by +1.</p><div class="asi">' + ABILS.map(function (a, i) { return '<button class="btn quiet" data-asi="' + i + '">+1 ' + a + " <small>" + s[i] + " → " + (s[i] + 1) + "</small></button>"; }).join("") + "</div>");
    $("modalBox").onclick = function (e) {
      var b = e.target.closest("[data-asi]"); if (!b) return;
      var i = +b.dataset.asi, before = stats(h).hpMax; h.asi[i]++; h.asiPending--; h.hp += stats(h).hpMax - before;
      $("modalBox").onclick = null; closeModal(); res();
    };
  });
}
async function awardXP(amount) {
  if (!amount) return;
  var ups = grantXP(G.party, amount, fxNow());
  dmNote("+" + amount + " XP for each hero.");
  ups.forEach(function (u) { dmNote("★ " + u.hero.name + " reaches level " + u.level + "! (+" + u.gain + " max HP)"); });
  renderHud();
  for (var i = 0; i < G.party.length; i++) { while (G.party[i].asiPending > 0) await chooseASI(G.party[i]); }
  saveGame(); renderHud();
}

/* ---------- camp, potions ---------- */
function makeCamp() {
  if (CMB || G.busy) { toast("Finish what you're doing first."); return; }
  if (G.adv.rested[G.adv.dim]) { toast("You've already made camp here. Travel on to find a new camp."); return; }
  G.adv.rested[G.adv.dim] = true;
  G.party.forEach(function (h) { var s = stats(h); h.down = false; h.hp = s.hpMax; h.uses = s.usesMax; });
  saveGame(); renderHud(); dmNote("You make camp. Wounds close, abilities return. (One camp per dimension.)");
  toast("Rested: HP and abilities restored.");
}
function pickAlly(title, includeDown) {
  return new Promise(function (res) {
    var list = G.party.filter(function (h) { return includeDown || !h.down; });
    if (list.length === 1) { res(list[0]); return; }
    openModal("<h3>" + esc(title) + '</h3><div class="asi">' + list.map(function (h) { return '<button class="btn quiet" data-pick="' + h.id + '">' + esc(h.name) + " <small>" + h.hp + "/" + stats(h).hpMax + (h.down ? " · down" : "") + '</small></button>'; }).join("") + '</div><div class="row mt"><button class="btn quiet sm" data-pick="">Cancel</button></div>');
    $("modalBox").onclick = function (e) {
      var b = e.target.closest("[data-pick]"); if (!b) return;
      $("modalBox").onclick = null; closeModal(); res(G.party.filter(function (h) { return h.id === b.dataset.pick; })[0] || null);
    };
  });
}
async function usePotionOutside() {
  if (G.inv.potions < 1) return;
  var t = await pickAlly("Who drinks the elixir?", true); if (!t) return;
  var r = applyHeal(t, potionAmount(), fxNow()); G.inv.potions--; saveGame(); renderHud(); dmNote(t.name + " drinks a Loom Elixir and is at " + r.hp + " HP.");
}

/* ---------- combat ---------- */
function clog(text, cls) {
  var l = $("combatLog"); var p = document.createElement("p"); if (cls) p.className = cls; p.textContent = text; l.appendChild(p); l.scrollTop = l.scrollHeight; logAdd(text, "note");
}
function banner(html) { $("cmbBanner").innerHTML = html; }
function fixSel(st) { if (st.enemies[st.sel] && !st.enemies[st.sel].dead) return; var i = st.enemies.findIndex(function (e) { return !e.dead; }); st.sel = i < 0 ? 0 : i; }
function renderCombat() {
  var st = CMB; if (!st) return; fixSel(st);
  $("cmbInit").innerHTML = '<span class="rnd">Round ' + st.round + "</span>" + st.order.map(function (o, k) {
    var nm = o.k === "p" ? st.party[o.i].name : st.enemies[o.i].name, dead = o.k === "p" ? st.party[o.i].down : st.enemies[o.i].dead;
    return '<span class="init' + (k === st.turn ? " now" : "") + (dead ? " dead" : "") + (o.k === "e" ? " foe" : "") + '">' + esc(nm.split(" ")[0] + (nm.split(" ").length > 1 && o.k === "e" ? " " + nm.split(" ").slice(-1)[0] : "")) + " <b>" + o.init + "</b></span>";
  }).join("");
  $("cmbEnemies").innerHTML = st.enemies.map(function (e, i) {
    var pct = Math.max(0, Math.round(e.hp / e.max * 100));
    return '<button class="enemy' + (e.dead ? " dead" : "") + (i === st.sel && !e.dead ? " sel" : "") + (st.activeEnemy === i ? " acting" : "") + '" data-enemy="' + i + '" aria-pressed="' + (i === st.sel && !e.dead) + '"' + (e.dead ? " disabled" : "") + '><span class="en-name">' + esc(e.name) + (e.boss ? " ☠" : "") + '</span><span class="en-sub">AC ' + e.ac + (e.stun ? " · BOUND" : "") + '</span><span class="hpbar foe"><div style="width:' + pct + '%"></div></span><span class="en-hp">' + e.hp + "/" + e.max + "</span></button>";
  }).join("");
  var h = st.turnHero, box = $("cmbActions");
  if (h && !st.acting) {
    var C = CLASS_BY[h.cls], s = stats(h), tgt = st.enemies[st.sel];
    box.innerHTML = '<div class="turnbar"><b>' + esc(h.name) + "'s turn</b> · target: " + esc(tgt ? tgt.name : "—") + ' <span class="soft">(tap a foe to change)</span></div><div class="acts">' +
      '<button class="btn primary act" data-act="attack">Attack<small>' + esc(C.weapon.name) + " " + fmtMod(s.atk) + " · " + C.weapon.die + (s.dmgBonus ? fmtMod(s.dmgBonus) : "") + "</small></button>" +
      '<button class="btn act" data-act="special"' + (h.uses < 1 ? " disabled" : "") + ">" + esc(C.special.name) + "<small>" + h.uses + " left</small></button>" +
      '<button class="btn quiet act" data-act="defend">Defend<small>+2 AC</small></button>' +
      '<button class="btn quiet act" data-act="potion"' + (G.inv.potions < 1 ? " disabled" : "") + ">Elixir<small>" + G.inv.potions + " left</small></button>" +
      '<button class="btn quiet act" data-act="flee"' + (st.enemies.some(function (e) { return e.boss; }) ? " disabled" : "") + ">Flee<small>DC " + fleeDC(st) + "</small></button></div>";
    var first = box.querySelector("[data-act='attack']"); if (first && !REDUCE) first.focus({ preventScroll: true });
  } else box.innerHTML = '<div class="turnbar soft">' + (st.acting ? "…" : "Foes are acting…") + "</div>";
  renderHud();
}
function attackLine(h, t, r, label) {
  return h.name + (label ? " (" + label + ")" : "") + " rolls " + r.d20 + " (" + r.total + " vs AC " + r.ac + "): " + (r.hit ? (r.crit ? "CRITICAL HIT! " : "hit for ") + r.dmg + " damage" : "miss") + (r.killed ? " — " + t.name + " is destroyed!" : ".");
}
async function heroAttack(st, h, t, opt) {
  opt = opt || {}; var s = stats(h);
  var roll = await rollCheck({ title: h.name + (opt.label ? " · " + opt.label : " attacks") + " → " + t.name, mod: s.atk, vs: { label: "AC", value: t.ac }, attack: true, adv: opt.adv || 0, quick: opt.quick });
  var res = heroHit(st, h, t, roll.d20, { extra: opt.extra, die: opt.die });
  clog(attackLine(h, t, res, opt.label), res.hit ? "hit" : "miss"); fixSel(st); renderCombat();
  return res;
}
async function doAction(act) {
  var st = CMB, h = st.turnHero; if (!st || !h || st.acting) return;
  st.acting = true; renderCombat();
  var C = CLASS_BY[h.cls], s = stats(h), t = st.enemies[st.sel], fin = "done", cancelled = false;
  fixSel(st); t = st.enemies[st.sel];
  if (act === "attack") await heroAttack(st, h, t);
  else if (act === "defend") { h.defend = true; clog(h.name + " braces behind guard: +2 AC until their next turn."); }
  else if (act === "potion") {
    var tg = await pickAlly("Who drinks the elixir?", true);
    if (!tg) cancelled = true; else { var r = applyHeal(tg, potionAmount(), fxNow()); G.inv.potions--; clog(h.name + " gives " + tg.name + " a Loom Elixir: " + (r.revived ? "back on their feet at " : "now at ") + r.hp + " HP.", "heal"); flashHero(tg.id); }
  } else if (act === "flee") {
    var rf = await rollCheck({ title: h.name + " tries to break away", mod: skillMod(h, "Acrobatics", fxNow()), vs: { label: "DC", value: fleeDC(st) }, okText: "ESCAPED!", badText: "BLOCKED" });
    if (rf.success) { clog("The party slips away from the fight.", "note"); fin = "fled"; } else clog(h.name + " can't find a way out.", "miss");
  } else if (act === "special") {
    var sid = C.special.id;
    if (sid === "heal") {
      var ally = await pickAlly("Tidal Mend: who is healed?", true);
      if (!ally) cancelled = true; else { h.uses--; var amt = healAmount(h, st), rr2 = applyHeal(ally, amt, fxNow()); clog(h.name + " calls the tide: " + ally.name + (rr2.revived ? " rises again at " : " recovers to ") + rr2.hp + " HP.", "heal"); flashHero(ally.id); banner('<span class="bn">+' + amt + " HP</span>"); await sleep(500); }
    } else {
      h.uses--;
      if (sid === "bind") {
        var sv = await rollCheck({ title: t.name + " resists Threadbind?", mod: t.save, vs: { label: "DC", value: s.dc }, okText: "IT RESISTS!", badText: "IT IS BOUND!", invert: true });
        var b = heroBind(st, h, t, sv.d20);
        clog(h.name + " weaves Threadbind: " + t.name + (b.failed ? " is bound and loses its next turn, " : " resists, ") + "taking " + b.dmg + " force damage." + (b.killed ? " It unravels!" : ""), "hit"); fixSel(st);
      } else if (sid === "sneak") await heroAttack(st, h, t, { adv: 1, extra: "3d6", label: "Ghost Strike" });
      else if (sid === "smite") await heroAttack(st, h, t, { extra: "2d8", label: "Ember Smite" });
      else if (sid === "flurry") { await heroAttack(st, h, t, { die: "1d6", label: "Flurry 1", quick: true }); fixSel(st); var t2 = st.enemies[st.sel]; if (t2 && !t2.dead) await heroAttack(st, h, t2, { die: "1d6", label: "Flurry 2", quick: true }); }
      else if (sid === "volley") { var foes = st.enemies.filter(function (e) { return !e.dead; }); for (var i = 0; i < foes.length; i++) await heroAttack(st, h, foes[i], { die: "1d6", label: "Volley", quick: true }); }
    }
  }
  st.acting = false;
  if (cancelled) { renderCombat(); return; }
  var f = st.finish; st.finish = null; st.turnHero = null; saveGame(); renderCombat(); if (f) f(fin);
}
function playerTurn(st, h) { return new Promise(function (resolve) { st.turnHero = h; st.finish = resolve; st.acting = false; renderCombat(); }); }
async function enemyTurn(st, idx) {
  var e = st.enemies[idx]; if (e.dead) return;
  st.activeEnemy = idx; st.turnHero = null; renderCombat(); await sleep(420);
  var out = enemyAct(st, idx);
  if (out.skip) { clog(e.name + (out.why === "stunned" ? " is bound and loses its turn." : out.why === "surprised" ? " is caught off guard!" : " hesitates."), "note"); }
  else {
    if (out.sig) clog(e.name + " unleashes " + out.sig + "!", "boss");
    for (var i = 0; i < out.attacks.length; i++) {
      var a = out.attacks[i];
      banner('<span class="mini">' + dieSVG(a.d20) + '</span><span class="bn">' + esc(e.name) + " → " + esc(a.target.name) + ": " + a.total + " vs AC " + a.ac + (a.hit ? (a.crit ? " CRIT, " : " hit, ") + a.dmg + " dmg" : " miss") + "</span>");
      clog(e.name + " rolls " + a.d20 + " (" + a.total + " vs AC " + a.ac + ") on " + a.target.name + ": " + (a.hit ? (a.crit ? "CRITICAL! " : "") + a.dmg + " damage." : "miss."), a.hit ? "foehit" : "miss");
      if (a.hit) flashHero(a.target.id); renderCombat(); await sleep(520);
      if (a.downed) clog(a.target.name + " falls unconscious!", "boss");
    }
  }
  st.activeEnemy = -1; renderCombat(); await sleep(150);
}
async function runCombat(encId) {
  var A = ADVENTURES[G.adv.dim], enc = A.enc[encId];
  var surprise = G.adv.surp; G.adv.surp = false;
  var st = startCombat(G.party, enc, surprise, fxNow()); st.sel = 0; st.activeEnemy = -1; CMB = st; G.busy = true;
  $("choices").hidden = true; $("actor").hidden = true; $("combat").hidden = false; $("combatLog").innerHTML = ""; banner("");
  await dmAdd("Roll for initiative!", "boss");
  clog("Initiative: " + st.order.map(function (o) { return (o.k === "p" ? st.party[o.i].name : st.enemies[o.i].name) + " " + o.init; }).join(", "), "note");
  if (surprise) clog("Surprise! The foes are caught off guard in round one.", "heal");
  st.enemies.forEach(function (e) { if (e.boss) clog(e.name + ": " + e.flavor, "boss"); });
  renderCombat();
  var result = null;
  while (!result) {
    var over = combatOver(st); if (over) { result = over; break; }
    var cur = combatCurrent(st);
    if (cur.k === "p") {
      var h = st.party[cur.i];
      if (!h.down) { h.defend = false; var r = await playerTurn(st, h); if (r === "fled") { result = "fled"; break; } }
    } else await enemyTurn(st, cur.i);
    over = combatOver(st); if (over) { result = over; break; }
    advanceTurn(st); renderCombat();
  }
  CMB = null; st.turnHero = null;
  G.party.forEach(function (h) { h.defend = false; });
  $("combat").hidden = true;
  if (result === "win") {
    var xp = st.enemies.reduce(function (a, e) { return a + e.xp; }, 0), gold = st.enemies.reduce(function (a, e) { return a + (e.boss ? 40 : 8); }, 0);
    G.party.forEach(function (h) { if (h.down) { h.down = false; h.hp = 1; } });
    G.inv.gold += gold; var potion = st.enemies.some(function (e) { return e.boss; }) || rng() < 0.4; if (potion) G.inv.potions++;
    dmClear(); await dmAdd("Victory! " + st.enemies.map(function (e) { return e.name; }).join(", ") + " fall" + (st.enemies.length > 1 ? "" : "s") + ". Fallen allies are pulled back to their feet.", "res");
    dmNote("Loot: " + gold + " gold" + (potion ? " and a Loom Elixir" : "") + ".");
    await awardXP(xp);
  }
  saveGame(); renderHud();
  return result;
}
