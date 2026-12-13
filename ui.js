/* Veilspan: UI core (state, world explorer, dice, heroes, creator, sheet). */
var PH = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
var REDUCE = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function sleep(ms) { return new Promise(function (r) { setTimeout(r, REDUCE ? Math.min(ms, 20) : ms); }); }
function toast(msg) {
  var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t);
  toast.t = setTimeout(function () { t.hidden = true; }, 2400);
}
function openModal(html) { var b = $("modalBox"); b.innerHTML = html; $("modal").hidden = false; var f = b.querySelector("button,[tabindex]"); if (f) f.focus(); }
function closeModal() { $("modal").hidden = true; $("modalBox").innerHTML = ""; }

/* ---------- game state + save ---------- */
var SAVE_KEY = "veilspan-save-v2";
var G = { party: [], inv: { potions: 3, gold: 0, relics: [] }, adv: { dim: "lumeria", scene: null, done: {}, rested: {}, surp: false }, sel: null, busy: false, actor: "auto" };
function validHero(h) { return h && RACE_BY[h.race] && CLASS_BY[h.cls] && Array.isArray(h.base) && h.base.length === 6 && Array.isArray(h.skills); }
function loadGame() {
  try {
    var raw = localStorage.getItem(SAVE_KEY); if (!raw) return;
    var o = JSON.parse(raw); if (!o || o.v !== 2) return;
    G.party = (o.party || []).filter(validHero).slice(0, 4);
    G.party.forEach(function (h) { if (!h.asi) h.asi = [0, 0, 0, 0, 0, 0]; if (h.uses == null) h.uses = heroStats(h, fxNow()).usesMax; });
    if (o.inv) G.inv = { potions: o.inv.potions | 0, gold: o.inv.gold | 0, relics: (o.inv.relics || []).filter(function (id) { return RELICS[id]; }) };
    if (o.adv) { G.adv.dim = ADVENTURES[o.adv.dim] ? o.adv.dim : "lumeria"; G.adv.scene = o.adv.scene && ADVENTURES[G.adv.dim].scenes[o.adv.scene] ? o.adv.scene : null; G.adv.done = o.adv.done || {}; G.adv.rested = o.adv.rested || {}; G.adv.surp = !!o.adv.surp; }
  } catch (e) { /* ignore bad save */ }
}
function saveGame(say) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 2, party: G.party, inv: G.inv, adv: G.adv })); if (say) toast("Game saved on this device."); } catch (e) { if (say) toast("Couldn't save (storage is blocked)."); }
}
function fxNow() { return relicFx(G.inv); }
function stats(h) { return heroStats(h, fxNow()); }
function inParty(h) { return G.party.some(function (p) { return p.id === h.id; }); }
function heroImg(h, cls, thumb) {
  if (h.portrait) {
    var cached = window.VSImg && VSImg.cache[h.portrait];
    return '<img class="' + (cls || "") + '" src="' + (cached || PH) + '" data-img="' + esc(h.portrait) + '"' + (thumb !== false ? ' data-thumb="1"' : "") + ' alt="Portrait of ' + esc(h.name) + '">';
  }
  return '<img class="' + (cls || "") + '" src="' + portraitURI(h, 300) + '" alt="Portrait of ' + esc(h.name) + '">';
}

/* ---------- tabs ---------- */
function showTab(name) {
  ["world", "heroes", "adventure"].forEach(function (t) {
    var on = t === name; $("tab-" + t).hidden = !on;
    var b = document.querySelector('[data-tab="' + t + '"]'); b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1;
  });
  if (name === "adventure") renderAdventure();
  if (name === "heroes") renderHeroes();
  window.scrollTo({ top: Math.min(window.scrollY, 0), behavior: "auto" });
}

/* ---------- world explorer ---------- */
var worldDim = "lumeria";
function applyDim(id) {
  var d = dimOf(id), P = d.pal; worldDim = d.id;
  var root = document.documentElement.style; root.setProperty("--a1", P.a1); root.setProperty("--a2", P.a2); root.setProperty("--ink", P.ink);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", P.bg);
  document.querySelectorAll("#bgs .bg").forEach(function (e) { e.classList.toggle("on", e.dataset.dim === d.id); });
}
function buildWorld() {
  $("bgs").innerHTML = DIMS.map(function (x) { return '<div class="bg" data-dim="' + x.id + '" style="background:radial-gradient(1200px 700px at 80% -10%,' + x.pal.a2 + '33,transparent 60%),radial-gradient(900px 600px at 0% 30%,' + x.pal.a1 + '26,transparent 60%),linear-gradient(180deg,' + x.pal.bg + ',' + x.pal.bg2 + ' 45%,' + x.pal.bg + ')"></div>'; }).join("");
  var r = mulberry(2049), m = "";
  for (var i = 0; i < 26; i++) { m += '<span style="left:' + (r() * 100).toFixed(2) + '%;width:' + (2 + r() * 4).toFixed(1) + 'px;height:' + (2 + r() * 4).toFixed(1) + 'px;animation-duration:' + (14 + r() * 18).toFixed(1) + 's;animation-delay:' + (-r() * 24).toFixed(1) + 's"></span>'; }
  $("motes").innerHTML = m;
  $("dimTabs").innerHTML = DIMS.map(function (x) { return '<button class="chip" role="tab" data-dim="' + x.id + '" style="--c:' + x.pal.a1 + '"><span class="dot" style="background:' + x.pal.a1 + ';box-shadow:0 0 10px ' + x.pal.a1 + '"></span>' + esc(x.short) + "</button>"; }).join("");
  $("artStack").innerHTML = DIMS.map(function (x) { return '<div class="art" data-dim="' + x.id + '"><img src="' + PH + '" data-img="' + x.art + '" alt="' + esc(x.name + ": " + x.tag) + '" decoding="async"></div>'; }).join("");
}
function renderWorld() {
  var d = dimOf(worldDim), P = d.pal, idx = DIMS.indexOf(d);
  applyDim(d.id);
  document.querySelectorAll("#artStack .art").forEach(function (e) { e.classList.toggle("on", e.dataset.dim === d.id); });
  document.querySelectorAll("#dimTabs .chip").forEach(function (e) { var on = e.dataset.dim === d.id; e.classList.toggle("on", on); e.setAttribute("aria-selected", String(on)); });
  $("dimIndex").textContent = "Dimension " + String(idx + 1).padStart(2, "0") + " of 06";
  $("artTag").textContent = d.tag;
  var info = $("dimInfo"); info.classList.remove("fade"); void info.offsetWidth; info.classList.add("fade");
  $("dimName").textContent = d.name; $("dimDesc").textContent = d.desc;
  $("meters").innerHTML = d.meters.map(function (m) { return '<div class="meter"><div class="meter-top"><span class="meter-name">' + esc(m[0]) + '</span><span class="soft">' + esc(m[1]) + '</span></div><div class="bar"><div style="width:' + m[2] + '%"></div></div></div>'; }).join("");
  var rules = $("rules"); rules.classList.remove("fade"); void rules.offsetWidth; rules.classList.add("fade");
  rules.innerHTML = d.rules.map(function (rule, i) { return '<div class="glass pad"><div class="label">Law ' + (i + 1) + '</div><div class="rule-t">' + esc(rule[0]) + '</div><div class="rule-d">' + esc(rule[1]) + "</div></div>"; }).join("");
  $("palette").innerHTML = [P.bg, P.bg2, P.a1, P.a2, P.ink].map(function (c, i) { return '<div class="sw" title="' + esc(P.names[i] + " " + c) + '"><div class="sw-c" style="background:' + c + ';' + (i > 1 ? "box-shadow:0 0 16px " + c + "88" : "") + '"></div><div class="sw-n">' + esc(P.names[i]) + "</div></div>"; }).join("");
  var A = ADVENTURES[d.id]; $("worldQuest").innerHTML = '<div class="label">Adventure</div><div class="rule-t">' + esc(A.title) + '</div><div class="rule-d">' + esc(A.hook) + "</div>";
}
function worldStep(n) { var i = DIMS.indexOf(dimOf(worldDim)); worldDim = DIMS[(i + n + DIMS.length) % DIMS.length].id; renderWorld(); }

/* ---------- dice: animated roll overlay ---------- */
function dieSVG(v, big) {
  return '<svg viewBox="0 0 100 100" class="d20svg" aria-hidden="true"><polygon points="50,4 92,28 92,72 50,96 8,72 8,28" fill="rgba(8,10,24,.85)" stroke="currentColor" stroke-width="3"/><polygon points="50,4 92,72 8,72" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.4"/><polyline points="8,28 50,72 92,28" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="1.2"/><text x="50" y="' + (big ? 62 : 60) + '" text-anchor="middle" font-size="' + (String(v).length > 2 ? 26 : 34) + '" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">' + v + "</text></svg>";
}
var rollTimer = 0;
function rollCheck(o) {
  return new Promise(function (resolve) {
    var sides = o.sides || 20, n = o.adv ? 2 : 1, vals = [];
    for (var i = 0; i < n; i++) vals.push(rollDie(sides));
    var kept = o.adv === 1 ? Math.max.apply(null, vals) : (o.adv === -1 ? Math.min.apply(null, vals) : vals[0]);
    var ov = $("rollOv"); ov.hidden = false; ov.classList.remove("good", "bad", "crit");
    $("rollTitle").textContent = o.title || "Roll";
    $("rollCalc").textContent = ""; $("rollVerdict").textContent = ""; $("rollVerdict").className = "rverdict";
    var dice = $("rollDice");
    function paint(vs, settle) { dice.innerHTML = vs.map(function (v, k) { var cls = "die20" + (settle ? " settle" : " spin") + (settle && n === 2 && v !== kept ? " dropped" : ""); return '<div class="' + cls + '">' + dieSVG(v) + "</div>"; }).join(""); }
    var finished = false, closed = false, timer = 0;
    function close() { if (closed) return; closed = true; clearTimeout(timer); ov.hidden = true; ov.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); resolve(result); }
    var result = { d20: kept, vals: vals, total: 0, success: null, nat20: false, nat1: false, crit: false };
    function settle() {
      if (finished) return; finished = true; clearInterval(rollTimer);
      paint(vals, true);
      var mod = o.mod || 0; var total = kept + mod; result.total = total;
      result.nat20 = sides === 20 && kept === 20; result.nat1 = sides === 20 && kept === 1;
      $("rollCalc").textContent = (n === 2 ? (o.adv === 1 ? "Advantage: " : "Disadvantage: ") + vals.join(" & ") + " → " : "") + "d" + sides + " " + kept + (o.mod ? " " + (mod >= 0 ? "+ " : "- ") + Math.abs(mod) : "") + " = " + total + (o.vs ? "  vs " + o.vs.label + " " + o.vs.value : "");
      var v = $("rollVerdict");
      if (o.vs) {
        var ok = o.attack ? (result.nat20 || (!result.nat1 && total >= o.vs.value)) : total >= o.vs.value;
        result.success = ok; result.crit = !!(o.attack && result.nat20);
        v.textContent = result.crit ? "CRITICAL HIT!" : (o.attack && result.nat1 ? "CRITICAL MISS!" : (ok ? (o.okText || (o.attack ? "HIT!" : "SUCCESS!")) : (o.badText || (o.attack ? "MISS" : "FAILURE"))));
        ov.classList.add((o.invert ? !ok : ok) ? "good" : "bad"); if (result.crit) ov.classList.add("crit");
      } else if (result.nat20) { v.textContent = "NATURAL 20!"; ov.classList.add("good"); } else if (result.nat1) { v.textContent = "NATURAL 1"; ov.classList.add("bad"); }
      timer = setTimeout(close, REDUCE ? 150 : (o.quick ? 850 : 1500));
    }
    function onClick() { if (!finished) settle(); else close(); }
    function onKey(e) { if (e.key === "Enter" || e.key === " " || e.key === "Escape") { e.preventDefault(); onClick(); } }
    ov.addEventListener("click", onClick); document.addEventListener("keydown", onKey);
    if (REDUCE) { settle(); return; }
    paint(vals.map(function () { return rollDie(sides); }), false);
    var ticks = 0;
    clearInterval(rollTimer);
    rollTimer = setInterval(function () { ticks++; paint(vals.map(function () { return rollDie(sides); }), false); if (ticks > (o.quick ? 7 : 11)) settle(); }, 70);
  });
}

/* ---------- dice tray ---------- */
var tray = { sides: 20, count: 1, mod: 0, hist: [] };
function buildTray() {
  var sides = [4, 6, 8, 10, 12, 20, 100];
  $("trayDice").innerHTML = sides.map(function (s) { return '<button class="tdie' + (s === tray.sides ? " on" : "") + '" data-sides="' + s + '" aria-label="Roll d' + s + '"><span>d' + s + "</span></button>"; }).join("");
  $("trayCount").textContent = tray.count; $("trayMod").textContent = fmtMod(tray.mod);
  $("trayHist").innerHTML = tray.hist.map(function (h) { return "<li><b>" + esc(h.label) + "</b> " + esc(h.detail) + " = <strong>" + h.total + "</strong></li>"; }).join("") || '<li class="soft">No rolls yet.</li>';
}
function trayRoll(s) {
  tray.sides = s;
  var vals = [], total = 0;
  for (var i = 0; i < tray.count; i++) { var v = rollDie(s); vals.push(v); total += v; }
  total += tray.mod;
  var out = $("trayOut"); out.classList.remove("pop"); void out.offsetWidth; out.classList.add("pop");
  out.innerHTML = '<span class="tbig">' + total + '</span><span class="tsmall">' + tray.count + "d" + s + (tray.mod ? fmtMod(tray.mod) : "") + " → [" + vals.join(", ") + "]</span>";
  tray.hist.unshift({ label: tray.count + "d" + s + (tray.mod ? fmtMod(tray.mod) : ""), detail: "[" + vals.join(", ") + "]", total: total });
  tray.hist = tray.hist.slice(0, 8);
  buildTray();
}
function toggleTray(force) {
  var open = force != null ? force : $("tray").hidden;
  $("tray").hidden = !open; $("trayBtn").setAttribute("aria-expanded", String(open));
  if (open) { buildTray(); var b = $("trayDice").querySelector(".tdie.on") || $("trayDice").querySelector(".tdie"); if (b) b.focus(); } else $("trayBtn").focus();
}

/* ---------- creator ---------- */
var PRIORITY = { loomweaver: [3, 2, 1, 4, 5, 0], tidecaller: [4, 2, 1, 5, 3, 0], neonrogue: [1, 3, 5, 2, 4, 0], glassmonk: [1, 4, 2, 0, 3, 5], auroraranger: [1, 4, 2, 0, 3, 5], cinderknight: [0, 2, 4, 5, 3, 1] };
var draft = { name: "", race: "tidekin", cls: "loomweaver", seed: 4242, mode: "roll", pool: null, assign: [0, 1, 2, 3, 4, 5], buy: [8, 8, 8, 8, 8, 8], skills: [] };
var BUY_TOTAL = 27;
function buyLeft() { return BUY_TOTAL - draft.buy.reduce(function (a, v) { return a + pointCost(v); }, 0); }
function randName(dimId) {
  var d = dimOf(dimId);
  return d.first[Math.floor(rng() * d.first.length)] + " " + d.last[Math.floor(rng() * d.last.length)];
}
function draftBase() {
  if (draft.mode === "buy") return draft.buy.slice();
  if (!draft.pool) return null;
  return draft.assign.map(function (pi) { return draft.pool[pi].total; });
}
function autoAssign() {
  var order = PRIORITY[draft.cls] || [0, 1, 2, 3, 4, 5];
  var idx = draft.pool.map(function (p, i) { return i; }).sort(function (a, b) { return draft.pool[b].total - draft.pool[a].total; });
  order.forEach(function (ab, k) { draft.assign[ab] = idx[k]; });
}
function draftHero() {
  var b = draftBase();
  if (!b) return null;
  return newHero({ id: "draft", name: draft.name || "Nameless", race: draft.race, cls: draft.cls, base: b, skills: draft.skills, seed: draft.seed });
}
function renderCreator() {
  $("crRaces").innerHTML = RACES.map(function (r) {
    var d = dimOf(r.dim); var bon = Object.keys(r.bonus).map(function (k) { return k + " +" + r.bonus[k]; }).join(", ");
    return '<button class="opt' + (draft.race === r.id ? " on" : "") + '" role="radio" aria-checked="' + (draft.race === r.id) + '" data-race="' + r.id + '" style="--c:' + d.pal.a1 + '"><span class="opt-t">' + esc(r.name) + '</span><span class="opt-s">' + esc(d.short) + " · " + bon + '</span><span class="opt-d">' + esc(r.trait[0]) + ": " + esc(r.trait[1]) + "</span></button>";
  }).join("");
  $("crClasses").innerHTML = CLASSES.map(function (c) {
    return '<button class="opt' + (draft.cls === c.id ? " on" : "") + '" role="radio" aria-checked="' + (draft.cls === c.id) + '" data-cls="' + c.id + '" style="--c:' + c.color + '"><span class="opt-t">' + esc(c.name) + '</span><span class="opt-s">d' + c.hd + " hit die · " + esc(c.weapon.name) + '</span><span class="opt-d">' + esc(c.special.name) + ": " + esc(c.special.desc) + "</span></button>";
  }).join("");
  renderScores(); renderSkills(); renderDraftSide();
}
function renderScores() {
  var R = RACE_BY[draft.race], box = $("crScores");
  $("modeRoll").setAttribute("aria-pressed", String(draft.mode === "roll")); $("modeBuy").setAttribute("aria-pressed", String(draft.mode === "buy"));
  var html = "";
  if (draft.mode === "roll") {
    html += '<div class="row"><button class="btn primary sm" id="doRoll">' + (draft.pool ? "Reroll 4d6" : "Roll 4d6, drop lowest") + '</button>' + (draft.pool ? '<button class="btn quiet sm" id="doAuto">Auto-assign for my class</button>' : "") + '</div><div id="rollBoard" class="rollboard">';
    if (draft.pool) html += draft.pool.map(function (p, i) { return '<div class="rollrow">' + p.dice.map(function (v, k) { return '<span class="rd' + (k === p.drop ? " drop" : "") + '">' + v + "</span>"; }).join("") + '<span class="rtot">= ' + p.total + "</span></div>"; }).join("");
    else html += '<p class="soft">Roll six scores, then assign each to an ability.</p>';
    html += "</div>";
  } else {
    html += '<p class="soft">Spend ' + BUY_TOTAL + " points. Scores run from 8 to 15. Points left: <b id='buyLeft'>" + buyLeft() + "</b></p>";
  }
  if (draft.mode === "buy" || draft.pool) {
    var base = draftBase();
    html += '<table class="scoretbl"><thead><tr><th>Ability</th><th>' + (draft.mode === "buy" ? "Base" : "Assign") + "</th><th>Race</th><th>Total</th><th>Mod</th></tr></thead><tbody>";
    ABILS.forEach(function (a, i) {
      var rb = R.bonus[a] || 0, tot = base[i] + rb;
      var ctl;
      if (draft.mode === "buy") ctl = '<button class="step" data-buy="' + i + '" data-d="-1" aria-label="Lower ' + a + '"' + (draft.buy[i] <= 8 ? " disabled" : "") + '>−</button><b>' + draft.buy[i] + '</b><button class="step" data-buy="' + i + '" data-d="1" aria-label="Raise ' + a + '"' + (draft.buy[i] >= 15 || pointCost(draft.buy[i] + 1) - pointCost(draft.buy[i]) > buyLeft() ? " disabled" : "") + ">+</button>";
      else ctl = '<select data-assign="' + i + '" aria-label="Score for ' + a + '">' + draft.pool.map(function (p, pi) { return '<option value="' + pi + '"' + (draft.assign[i] === pi ? " selected" : "") + ">" + p.total + " (roll " + (pi + 1) + ")</option>"; }).join("") + "</select>";
      html += "<tr><th scope='row'>" + a + "</th><td>" + ctl + "</td><td>" + (rb ? "+" + rb : "–") + "</td><td><b>" + tot + "</b></td><td>" + fmtMod(abilMod(tot)) + "</td></tr>";
    });
    html += "</tbody></table>";
  }
  box.innerHTML = html;
}
function renderSkills() {
  var C = CLASS_BY[draft.cls];
  draft.skills = draft.skills.filter(function (s) { return C.skills.indexOf(s) >= 0; });
  $("crSkills").innerHTML = '<p class="soft">Choose 2 proficient skills (' + draft.skills.length + "/2).</p><div class='opts sm'>" + C.skills.map(function (s) {
    var on = draft.skills.indexOf(s) >= 0, dis = !on && draft.skills.length >= 2;
    return '<button class="chip' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-skill="' + s + '" style="--c:var(--a1)"' + (dis ? " disabled" : "") + ">" + s + " <small>(" + SKILLS[s] + ")</small></button>";
  }).join("") + "</div>";
}
function renderDraftSide() {
  var h = draftHero(), R = RACE_BY[draft.race], C = CLASS_BY[draft.cls];
  var pv = { seed: draft.seed, race: draft.race, cls: draft.cls, name: draft.name || "your hero" };
  $("crPortrait").innerHTML = '<img src="' + portraitURI(pv, 300) + '" alt="Preview portrait">';
  var ok = !!h && draft.skills.length === 2 && G.party.length < 4;
  var s = h ? heroStats(h, fxNow()) : null;
  $("crSummary").innerHTML = '<div class="sumname">' + esc(draft.name || "Unnamed hero") + '</div><div class="soft">' + esc(R.name) + " " + esc(C.name) + "</div>" +
    (s ? '<div class="sumgrid"><div><b>' + s.hpMax + "</b>HP</div><div><b>" + s.ac + "</b>AC</div><div><b>" + fmtMod(s.init) + "</b>Init</div><div><b>" + s.dc + "</b>DC</div></div>" : '<div class="soft">Set your ability scores to see HP and AC.</div>') +
    '<div class="soft small">Gear: ' + esc(C.gear.join(", ")) + "</div>" +
    (G.party.length >= 4 ? '<div class="warn">Your party is full (4). Remove a hero first.</div>' : (draft.skills.length < 2 ? '<div class="warn">Pick 2 skills.</div>' : (!h ? '<div class="warn">Roll or buy your ability scores.</div>' : "")));
  $("crAdd").disabled = !ok; $("crView").disabled = !h;
}
function surprise() {
  draft.race = RACES[Math.floor(rng() * RACES.length)].id; draft.cls = CLASSES[Math.floor(rng() * CLASSES.length)].id;
  draft.name = randName(RACE_BY[draft.race].dim); $("crName").value = draft.name; draft.seed = 1000 + Math.floor(rng() * 98999);
  draft.mode = "roll"; rollScores(true); draft.skills = CLASS_BY[draft.cls].skills.slice().sort(function () { return rng() - 0.5; }).slice(0, 2);
  renderCreator();
}
async function rollScores(quiet) {
  var pool = []; for (var i = 0; i < 6; i++) pool.push(roll4d6());
  pool.sort(function (a, b) { return b.total - a.total; });
  draft.pool = pool; autoAssign();
  if (quiet) return;
  renderScores();
  var rows = document.querySelectorAll("#rollBoard .rollrow");
  if (!REDUCE) {
    rows.forEach(function (r) { r.classList.add("rolling"); });
    for (var t = 0; t < 8; t++) { rows.forEach(function (r) { r.querySelectorAll(".rd").forEach(function (d) { d.textContent = rollDie(6); }); r.querySelector(".rtot").textContent = "= ?"; }); await sleep(70); }
    renderScores();
    document.querySelectorAll("#rollBoard .rollrow").forEach(function (r, i) { r.classList.add("land"); r.style.animationDelay = i * 60 + "ms"; });
  }
  renderDraftSide();
}
function addDraft() {
  var h = draftHero(); if (!h || draft.skills.length !== 2 || G.party.length >= 4) return;
  h.id = "h" + Date.now().toString(36) + Math.floor(rng() * 1e5).toString(36); h.quote = ""; 
  G.party.push(h); saveGame(); G.sel = h.id; toast(h.name + " joins the party!");
  renderParty(); openSheet(h, { reveal: true });
}

/* ---------- party + founders ---------- */
function hpBar(h) {
  var s = stats(h), pct = Math.max(0, Math.round(h.hp / s.hpMax * 100));
  return '<div class="hpbar' + (pct < 30 ? " low" : pct < 60 ? " mid" : "") + '"><div style="width:' + pct + '%"></div></div>';
}
function renderParty() {
  $("partyCount").textContent = G.party.length + "/4";
  var html = "";
  for (var i = 0; i < 4; i++) {
    var h = G.party[i];
    if (h) { var s = stats(h); html += '<div class="slot glass full"><button class="slot-main" data-view="' + h.id + '" aria-label="View ' + esc(h.name) + '">' + heroImg(h, "slot-img") + '<span class="slot-name">' + esc(h.name) + '</span><span class="slot-sub">Lv ' + h.level + " " + esc(RACE_BY[h.race].name) + " " + esc(CLASS_BY[h.cls].name) + '</span></button>' + hpBar(h) + '<div class="slot-stats">HP ' + h.hp + "/" + s.hpMax + " · AC " + s.ac + '</div><button class="btn quiet sm" data-remove="' + h.id + '">Remove</button></div>'; }
    else html += '<div class="slot glass empty"><div class="plus">+</div><div class="soft">Empty slot</div></div>';
  }
  $("partySlots").innerHTML = html;
  $("goAdventure").disabled = G.party.length === 0;
  renderFounders();
}
function pregenHero(p) {
  return newHero({ id: "pg-" + p.id, name: p.name, race: p.race, cls: p.cls, base: p.base, skills: p.skills, seed: p.seed, pregen: p.id, quote: p.quote, title: p.title, portrait: p.portrait });
}
function renderFounders() {
  $("founders").innerHTML = PREGENS.map(function (p) {
    var d = dimOf(p.dim), has = G.party.some(function (h) { return h.pregen === p.id; });
    return '<div class="card glass" style="border-color:' + d.pal.a1 + '66"><img src="' + PH + '" data-img="' + p.portrait + '" alt="Portrait of ' + esc(p.name) + '" loading="lazy"><div class="card-body"><div class="kicker" style="color:' + d.pal.a1 + '">' + esc(d.name) + '</div><div class="card-name">' + esc(p.name) + '</div><div class="card-title">' + esc(RACE_BY[p.race].name + " " + CLASS_BY[p.cls].name) + " · " + esc(p.title) + '</div><div class="row"><button class="btn quiet sm" data-pg-view="' + p.id + '">View sheet</button><button class="btn quiet sm" data-pg-add="' + p.id + '"' + (has ? " disabled" : "") + ' style="border-color:' + d.pal.a1 + '">' + (has ? "In party" : "Add to party") + "</button></div></div></div>";
  }).join("");
}
function renderHeroes() { renderParty(); renderCreator(); }

/* ---------- character sheet ---------- */
var sheetHero = null, sheetCanvas = null;
async function openSheet(h, opts) {
  opts = opts || {}; sheetHero = h; G.sel = h.id;
  var sv = $("sheetView"); sv.hidden = false;
  var s = stats(h), R = RACE_BY[h.race], C = CLASS_BY[h.cls], d = dimOf(R.dim);
  var inP = inParty(h);
  $("sheetBanner").hidden = !opts.shared; 
  var skillsHtml = SKILL_LIST.map(function (k) { var prof = h.skills.indexOf(k) >= 0; return "<li" + (prof ? ' class="prof"' : "") + "><span>" + (prof ? "● " : "○ ") + k + " <small>" + SKILLS[k] + "</small></span><b>" + fmtMod(skillMod(h, k, fxNow())) + "</b></li>"; }).join("");
  var abil = ABILS.map(function (a, i) { return '<div class="abil"><span>' + a + "</span><b>" + s.scores[i] + "</b><em>" + fmtMod(s.mods[i]) + "</em></div>"; }).join("");
  $("sheetInfo").innerHTML = '<div class="label">Character sheet</div><h3 class="cname">' + esc(h.name) + '</h3><div class="ctitle">' + esc(R.name) + " " + esc(C.name) + " · Level " + h.level + " · " + esc(rarityOf(h.level)) + (h.title ? "<br><small>" + esc(h.title) + "</small>" : "") + "</div>" +
    '<div class="abils">' + abil + "</div>" +
    '<div class="sumgrid big"><div><b>' + s.ac + "</b>Armor Class</div><div><b>" + s.hpMax + "</b>Hit Points</div><div><b>" + fmtMod(s.init) + "</b>Initiative</div><div><b>" + fmtMod(s.pb) + "</b>Proficiency</div><div><b>" + fmtMod(s.atk) + "</b>Attack</div><div><b>" + s.dc + "</b>Ability DC</div></div>" +
    '<div class="xpline">XP ' + h.xp + (h.level < MAX_LEVEL ? " / " + XP_TABLE[h.level] : " (max level)") + "</div>" +
    '<div class="two-col"><div><div class="label">Skills</div><ul class="skills">' + skillsHtml + '</ul></div><div><div class="label">Abilities</div><div class="body"><b>' + esc(C.special.name) + "</b> (" + s.usesMax + " uses per rest): " + esc(C.special.desc) + '</div><div class="body mt"><b>' + esc(R.trait[0]) + "</b>: " + esc(R.trait[1]) + '</div><div class="body mt"><b>Weapon:</b> ' + esc(C.weapon.name) + " (" + C.weapon.die + ")</div><div class='body mt'>" + C.feats.map(esc).join("<br>") + '</div><div class="label mt">Starting gear</div><div class="body">' + C.gear.map(esc).join(" · ") + "</div></div></div>" +
    (h.quote ? '<blockquote class="quote">"' + esc(h.quote) + '"</blockquote>' : "") +
    '<div class="row mt"><button class="btn primary" id="shDownload">Download card (PNG)</button><button class="btn quiet" id="shCopy">Copy share link</button>' +
    (inP ? '<button class="btn quiet" id="shRemove">Remove from party</button>' : '<button class="btn quiet" id="shAdd"' + (G.party.length >= 4 || (h.pregen && G.party.some(function (p) { return p.pregen === h.pregen; })) ? " disabled" : "") + ">Add to party</button>") + '<button class="btn quiet" id="shClose">Close</button></div>';
  var cardBox = $("cardBox"); cardBox.classList.remove("reveal"); void cardBox.offsetWidth; if (opts.reveal) cardBox.classList.add("reveal");
  $("cardImg").removeAttribute("src"); $("cardImg").alt = "Character card for " + h.name;
  sv.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" });
  try { sheetCanvas = await renderCard(h, fxNow()); $("cardImg").src = sheetCanvas.toDataURL("image/png"); } catch (e) { toast("Couldn't draw the card."); }
}
function shareLink(h) { return location.origin + location.pathname + "?c=" + encodeHero(h); }
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {
    try { var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); ta.remove(); return ok; } catch (e2) { return false; }
  }
}
function downloadCard() {
  if (!sheetCanvas || !sheetHero) return;
  sheetCanvas.toBlob(function (b) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "veilspan-" + sheetHero.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png";
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast("Card saved as PNG.");
  }, "image/png");
}
