/* Veilspan: character card (canvas PNG) + share codes. */
function b64urlEncode(str) { return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function b64urlDecode(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return decodeURIComponent(escape(atob(s))); }
var SKILL_LIST = Object.keys(SKILLS);
function encodeHero(h) {
  var o = { n: h.name, r: h.race, c: h.cls, b: h.base, a: h.asi, s: h.skills.map(function (k) { return SKILL_LIST.indexOf(k); }), sd: h.seed, l: h.level };
  if (h.pregen) o.p = h.pregen;
  return b64urlEncode(JSON.stringify(o));
}
function decodeHero(code) {
  try {
    var o = JSON.parse(b64urlDecode(code));
    if (!RACE_BY[o.r] || !CLASS_BY[o.c] || !Array.isArray(o.b) || o.b.length !== 6) return null;
    var base = o.b.map(function (n) { return Math.max(3, Math.min(20, n | 0)); });
    var skills = (o.s || []).map(function (i) { return SKILL_LIST[i]; }).filter(Boolean).slice(0, 2);
    var pg = o.p ? PREGENS.filter(function (p) { return p.id === o.p; })[0] : null;
    var h = newHero({ id: "shared-" + (o.sd || 0), name: String(o.n || "Wanderer").slice(0, 28), race: o.r, cls: o.c, base: base, asi: (o.a || [0, 0, 0, 0, 0, 0]).map(function (n) { return Math.max(0, Math.min(2, n | 0)); }), skills: skills, seed: o.sd | 0 || 1234, level: Math.max(1, Math.min(MAX_LEVEL, o.l | 0 || 1)), pregen: pg ? pg.id : null, quote: pg ? pg.quote : "", title: pg ? pg.title : "", portrait: pg ? pg.portrait : null });
    return h;
  } catch (e) { return null; }
}
function loadImg(src) {
  return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = src; });
}
function heroImage(h) {
  if (h.portrait && window.VSImg) return window.VSImg.url(h.portrait).then(loadImg);
  return loadImg(portraitURI(h, 600));
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function wrapText(ctx, text, x, y, maxW, lh, maxLines) {
  var words = String(text).split(" "), line = "", lines = [];
  words.forEach(function (w) { var t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
  if (line) lines.push(line);
  if (maxLines && lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "") + "…"; }
  lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * lh); });
  return lines.length;
}
async function renderCard(h, fx) {
  var S = heroStats(h, fx || NOFX), R = RACE_BY[h.race], C = CLASS_BY[h.cls], d = dimOf(R.dim), P = d.pal;
  var W = 800, H = 1120;
  var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  var ctx = cv.getContext("2d");
  var img = null; try { img = await heroImage(h); } catch (e) { img = null; }
  var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, P.bg2); g.addColorStop(0.5, P.bg); g.addColorStop(1, "#02030a");
  ctx.fillStyle = g; rr(ctx, 0, 0, W, H, 36); ctx.fill();
  ctx.save(); rr(ctx, 0, 0, W, H, 36); ctx.clip();
  var rg = ctx.createRadialGradient(W * 0.8, 40, 20, W * 0.8, 40, 700); rg.addColorStop(0, P.a2 + "55"); rg.addColorStop(1, "transparent"); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  /* portrait */
  var px = 36, py = 118, pw = 728, ph = 520;
  ctx.save(); rr(ctx, px, py, pw, ph, 22); ctx.clip();
  if (img) { var sc = Math.max(pw / img.width, ph / img.height); var iw = img.width * sc, ih = img.height * sc; ctx.drawImage(img, px + (pw - iw) / 2, py + (ph - ih) * 0.12, iw, ih); }
  else { ctx.fillStyle = P.bg2; ctx.fillRect(px, py, pw, ph); }
  var pf = ctx.createLinearGradient(0, py + ph * 0.6, 0, py + ph); pf.addColorStop(0, "transparent"); pf.addColorStop(1, "rgba(2,3,10,.85)"); ctx.fillStyle = pf; ctx.fillRect(px, py, pw, ph);
  ctx.restore();
  var bg2 = ctx.createLinearGradient(px, py, px + pw, py + ph); bg2.addColorStop(0, P.a1); bg2.addColorStop(1, P.a2);
  ctx.lineWidth = 4; ctx.strokeStyle = bg2; rr(ctx, px, py, pw, ph, 22); ctx.stroke();
  /* foil */
  var fo = ctx.createLinearGradient(0, 0, W, H); fo.addColorStop(0, "rgba(255,255,255,0)"); fo.addColorStop(0.45, "rgba(255,255,255,.07)"); fo.addColorStop(0.55, "rgba(255,255,255,0)"); ctx.fillStyle = fo; ctx.fillRect(0, 0, W, H);
  /* header */
  ctx.fillStyle = "#fff"; ctx.font = "700 46px system-ui,-apple-system,Segoe UI,Roboto,sans-serif"; ctx.textBaseline = "alphabetic";
  var nm = h.name; while (ctx.measureText(nm).width > 560 && ctx.font.indexOf("px") > 0) { var m = /(\d+)px/.exec(ctx.font); ctx.font = ctx.font.replace(/\d+px/, (+m[1] - 2) + "px"); if (+m[1] < 24) break; }
  ctx.fillText(nm, 40, 70);
  ctx.font = "500 24px system-ui,sans-serif"; ctx.fillStyle = P.a1; ctx.fillText(R.name + " · " + C.name + " · " + d.name, 40, 100);
  /* level badge */
  ctx.beginPath(); ctx.arc(W - 78, 66, 44, 0, Math.PI * 2); ctx.fillStyle = "rgba(0,0,0,.45)"; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = bg2; ctx.stroke();
  ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "700 34px system-ui,sans-serif"; ctx.fillText(String(h.level), W - 78, 76);
  ctx.font = "600 12px system-ui,sans-serif"; ctx.fillStyle = P.a1; ctx.fillText("LEVEL", W - 78, 44); ctx.textAlign = "left";
  /* tier ribbon */
  var tier = rarityOf(h.level).toUpperCase(); ctx.font = "700 20px system-ui,sans-serif";
  var tw = ctx.measureText(tier + "  " + "★".repeat(h.level)).width + 36;
  ctx.fillStyle = "rgba(0,0,0,.6)"; rr(ctx, px + 16, py + ph - 52, tw, 38, 19); ctx.fill(); ctx.strokeStyle = P.a1; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = P.a1; ctx.fillText(tier + "  " + "★".repeat(h.level), px + 34, py + ph - 26);
  /* abilities */
  var ay = 664, bw = 112, gap = 11;
  ABILS.forEach(function (a, i) {
    var x = 36 + i * (bw + gap);
    ctx.fillStyle = "rgba(255,255,255,.07)"; rr(ctx, x, ay, bw, 104, 16); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.2)"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.textAlign = "center"; ctx.fillStyle = P.a1; ctx.font = "700 18px system-ui,sans-serif"; ctx.fillText(a, x + bw / 2, ay + 28);
    ctx.fillStyle = "#fff"; ctx.font = "700 40px system-ui,sans-serif"; ctx.fillText(String(S.scores[i]), x + bw / 2, ay + 70);
    ctx.fillStyle = P.a2; ctx.font = "600 20px system-ui,sans-serif"; ctx.fillText(fmtMod(S.mods[i]), x + bw / 2, ay + 94);
  });
  /* combat stats */
  var cy = 790, items = [["AC", S.ac], ["HP", S.hpMax], ["INIT", fmtMod(S.init)], ["PROF", fmtMod(S.pb)], ["SPELL DC", S.dc]];
  var cw = (728 - 4 * 10) / 5;
  items.forEach(function (it, i) {
    var x = 36 + i * (cw + 10);
    ctx.fillStyle = "rgba(0,0,0,.35)"; rr(ctx, x, cy, cw, 78, 14); ctx.fill(); ctx.strokeStyle = P.a1 + "88"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "700 32px system-ui,sans-serif"; ctx.fillText(String(it[1]), x + cw / 2, cy + 38);
    ctx.fillStyle = P.a1; ctx.font = "600 15px system-ui,sans-serif"; ctx.fillText(it[0], x + cw / 2, cy + 63);
  });
  ctx.textAlign = "left";
  /* skills, trait, gear */
  ctx.fillStyle = P.a1; ctx.font = "700 15px system-ui,sans-serif"; ctx.fillText("SKILLS", 40, 912);
  ctx.fillStyle = "#fff"; ctx.font = "500 21px system-ui,sans-serif";
  ctx.fillText(h.skills.map(function (k) { return k + " " + fmtMod(skillMod(h, k, fx)); }).join("   ·   "), 40, 940);
  ctx.fillStyle = P.a1; ctx.font = "700 15px system-ui,sans-serif"; ctx.fillText("ABILITY", 40, 976);
  ctx.fillStyle = "#fff"; ctx.font = "500 19px system-ui,sans-serif";
  wrapText(ctx, C.special.name + ": " + C.special.desc, 40, 1002, 720, 25, 2);
  ctx.fillStyle = P.a1; ctx.font = "700 15px system-ui,sans-serif"; ctx.fillText("GEAR & TRAIT", 40, 1062);
  ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.font = "500 17px system-ui,sans-serif";
  wrapText(ctx, R.trait[0] + " · " + C.gear.slice(0, 3).join(", "), 40, 1086, 720, 22, 1);
  ctx.restore();
  /* frame */
  ctx.lineWidth = 6; ctx.strokeStyle = bg2; rr(ctx, 3, 3, W - 6, H - 6, 34); ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.font = "600 13px system-ui,sans-serif"; ctx.textAlign = "right"; ctx.fillText("VEILSPAN 2049 · D&D ADVENTURE", W - 40, H - 24); ctx.textAlign = "left";
  return cv;
}
