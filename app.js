/* Veilspan: startup and event wiring. */
function removeFromParty(id) {
  var h = G.party.filter(function (x) { return x.id === id; })[0]; if (!h) return;
  G.party = G.party.filter(function (x) { return x.id !== id; });
  if (!G.party.length) { G.adv.scene = null; }
  saveGame(); renderParty(); renderHud(); toast(h.name + " left the party.");
}
function addToParty(h) {
  if (G.party.length >= 4) { toast("Your party is full (4)."); return false; }
  if (h.pregen && G.party.some(function (p) { return p.pregen === h.pregen; })) { toast(h.name + " is already in your party."); return false; }
  if (G.party.some(function (p) { return p.id === h.id; })) return false;
  var c = JSON.parse(JSON.stringify(h)); if (/^shared-/.test(c.id)) c.id = "h" + Date.now().toString(36) + Math.floor(rng() * 1e5).toString(36);
  G.party.push(c); saveGame(); renderParty(); toast(c.name + " joins the party!"); return c;
}
function setSub(name) {
  document.querySelectorAll("[data-sub]").forEach(function (b) { var on = b.dataset.sub === name; b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); });
  $("sub-create").hidden = name !== "create"; $("sub-founders").hidden = name !== "founders";
}
function heroById(id) { return G.party.filter(function (h) { return h.id === id; })[0]; }
function askReset() {
  openModal('<h3>New game</h3><p class="soft">Your heroes can carry on, or you can wipe everything on this device.</p><div class="asi"><button class="btn quiet" data-reset="adv">Restart the adventure, keep my heroes</button><button class="btn quiet" data-reset="all">Wipe everything</button><button class="btn quiet" data-reset="no">Cancel</button></div>');
  $("modalBox").onclick = function (e) {
    var b = e.target.closest("[data-reset]"); if (!b) return; var v = b.dataset.reset; $("modalBox").onclick = null; closeModal();
    if (v === "no") return;
    G.adv = { dim: "lumeria", scene: null, done: {}, rested: {}, surp: false }; G.inv = { potions: 3, gold: 0, relics: [] }; CMB = null; G.busy = false;
    G.party.forEach(function (h) { h.down = false; h.hp = stats(h).hpMax; h.uses = stats(h).usesMax; });
    if (v === "all") { G.party = []; G.sel = null; $("sheetView").hidden = true; }
    saveGame(); renderParty(); renderAdventure(); toast(v === "all" ? "Everything wiped." : "Adventure restarted.");
  };
}

document.addEventListener("click", function (e) {
  var t = e.target.closest("button, [data-enemy]"); if (!t) return;
  var d = t.dataset;
  if (d.tab) return showTab(d.tab);
  if (t.closest("#dimTabs") && d.dim) { worldDim = d.dim; return renderWorld(); }
  if (d.sub) return setSub(d.sub);
  if (d.race) { draft.race = d.race; return renderCreator(); }
  if (d.cls) { draft.cls = d.cls; if (draft.mode === "roll" && draft.pool) autoAssign(); return renderCreator(); }
  if (d.buy != null) { var i = +d.buy, nv = draft.buy[i] + (+d.d); if (nv >= 8 && nv <= 15) { var old = draft.buy[i]; draft.buy[i] = nv; if (buyLeft() < 0) draft.buy[i] = old; } return renderCreator(); }
  if (d.skill) { var k = draft.skills.indexOf(d.skill); if (k >= 0) draft.skills.splice(k, 1); else if (draft.skills.length < 2) draft.skills.push(d.skill); return (renderSkills(), renderDraftSide()); }
  if (d.view) { var hv = heroById(d.view); if (hv) openSheet(hv); return; }
  if (d.remove) return removeFromParty(d.remove);
  if (d.pgView) { var p = PREGENS.filter(function (x) { return x.id === d.pgView; })[0]; var inP = G.party.filter(function (h) { return h.pregen === p.id; })[0]; return openSheet(inP || pregenHero(p), { reveal: true }); }
  if (d.pgAdd) { var p2 = PREGENS.filter(function (x) { return x.id === d.pgAdd; })[0]; addToParty(pregenHero(p2)); return; }
  if (d.hero) { var hh = heroById(d.hero); if (hh && !CMB) { showTab("heroes"); openSheet(hh); } return; }
  if (d.choice != null) return pickChoice(+d.choice);
  if (d.travel) return travelTo(d.travel);
  if (d.go === "travel") return showTravel(false);
  if (d.go === "replay") { G.adv.scene = ADVENTURES[G.adv.dim].start; saveGame(); return playScene(); }
  if (d.go === "cancelTravel") return playScene(true);
  if (d.actor) { G.actor = d.actor; var Sx = ADVENTURES[G.adv.dim].scenes[G.adv.scene]; return renderChoices(Sx); }
  if (d.enemy != null && CMB) { CMB.sel = +d.enemy; return renderCombat(); }
  if (d.act) return doAction(d.act);
  if (d.sides) return trayRoll(+d.sides);
  switch (t.id) {
    case "goHeroes": return showTab("heroes");
    case "goAdv": return showTab("adventure");
    case "advToHeroes": return showTab("heroes");
    case "goAdventure": return showTab("adventure");
    case "worldPrev": return worldStep(-1);
    case "worldNext": return worldStep(1);
    case "worldRand": { var j = Math.floor(Math.random() * DIMS.length); if (DIMS[j].id === worldDim) j = (j + 1) % DIMS.length; worldDim = DIMS[j].id; return renderWorld(); }
    case "worldPlay": if (!G.party.length) { toast("Build or recruit a hero first."); return showTab("heroes"); } if (CMB) return showTab("adventure"); showTab("adventure"); return travelTo(worldDim);
    case "crRandName": draft.name = randName(RACE_BY[draft.race].dim); $("crName").value = draft.name; return renderDraftSide();
    case "crReroll": draft.seed = 1000 + Math.floor(rng() * 98999); return renderDraftSide();
    case "crRandom": return surprise();
    case "modeRoll": draft.mode = "roll"; return (renderScores(), renderDraftSide());
    case "modeBuy": draft.mode = "buy"; return (renderScores(), renderDraftSide());
    case "doRoll": return rollScores(false);
    case "doAuto": autoAssign(); return (renderScores(), renderDraftSide());
    case "crAdd": return addDraft();
    case "crView": { var dh = draftHero(); if (dh) { dh.id = "preview"; dh.name = draft.name || "Your hero"; openSheet(dh, { reveal: true }); } return; }
    case "shDownload": return downloadCard();
    case "shCopy": return copyText(shareLink(sheetHero)).then(function (ok) { toast(ok ? "Share link copied!" : "Couldn't copy. Long-press the link in the address bar instead."); });
    case "shAdd": { var c = addToParty(sheetHero); if (c) openSheet(c); return; }
    case "shRemove": removeFromParty(sheetHero.id); return openSheet(sheetHero);
    case "shClose": $("sheetView").hidden = true; return;
    case "btnRest": return makeCamp();
    case "btnPotion": return usePotionOutside();
    case "btnTravel": if (CMB || G.busy) return toast("Finish what you're doing first."); return showTravel(false);
    case "btnSave": return saveGame(true);
    case "btnReset": return askReset();
    case "trayBtn": return toggleTray();
    case "trayClose": return toggleTray(false);
    case "trayMinus": tray.count = Math.max(1, tray.count - 1); return buildTray();
    case "trayPlus": tray.count = Math.min(8, tray.count + 1); return buildTray();
    case "modMinus": tray.mod = Math.max(-10, tray.mod - 1); return buildTray();
    case "modPlus": tray.mod = Math.min(10, tray.mod + 1); return buildTray();
  }
  var tb = t.closest(".tdie"); if (tb) return trayRoll(+tb.dataset.sides);
});
document.addEventListener("change", function (e) {
  var s = e.target; if (s.dataset && s.dataset.assign != null) {
    var i = +s.dataset.assign, nv = +s.value, other = draft.assign.indexOf(nv);
    if (other >= 0 && other !== i) draft.assign[other] = draft.assign[i];
    draft.assign[i] = nv; renderScores(); renderDraftSide();
  }
});
document.addEventListener("input", function (e) { if (e.target.id === "crName") { draft.name = e.target.value; renderDraftSide(); } });
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !$("tray").hidden) { toggleTray(false); return; }
  var tab = e.target.closest && e.target.closest("[role=tab][data-tab]");
  if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
    var names = ["world", "heroes", "adventure"], i = names.indexOf(tab.dataset.tab); var n = names[(i + (e.key === "ArrowRight" ? 1 : 2)) % 3];
    showTab(n); document.querySelector('[data-tab="' + n + '"]').focus(); e.preventDefault();
  }
});

function init() {
  loadGame();
  buildWorld(); renderWorld(); buildTray();
  draft.name = randName("lumeria"); $("crName").value = draft.name; draft.seed = 1000 + Math.floor(rng() * 98999);
  renderParty(); renderCreator(); renderHud();
  var code = null; try { code = new URLSearchParams(location.search).get("c"); } catch (e) { code = null; }
  if (code) {
    var h = decodeHero(code);
    if (h) { showTab("heroes"); openSheet(h, { shared: true, reveal: true }); } else toast("That share link isn't valid.");
  } else if (G.party.length && G.adv.scene) { showTab("adventure"); }
  window.VS = { G: G, draft: draft, rollCheck: rollCheck };
}
init();
