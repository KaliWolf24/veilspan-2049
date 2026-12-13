/* Veilspan: seeded procedural portraits (SVG). Same hero -> same portrait, every time. */
var SKIN = {
  def: ["#f6dcc8", "#e9bf9d", "#cf9a6f", "#a8734a", "#7b4e30", "#54341f"],
  tidekin: ["#86d9cf", "#7cc4d8", "#6fb0cf"], glowborn: ["#dff3f6", "#c4e8ee", "#b5e0e8"], skydrifter: ["#f8e2d0", "#f0cfb8", "#e6bba2"],
  quartzfolk: ["#f4cfd8", "#ebbccd", "#e3aec4"], splicer: null, holoborn: ["#d6dcff", "#e6d9ff", "#cfe9ff"], slowborn: ["#cf8f5c", "#bb7b4c", "#d9a47a"],
  glasskin: ["#e6ad5e", "#dd9d4c", "#efc07c"], mossfolk: ["#aebd8e", "#99ab7d", "#bcc99f"], antlerkin: ["#ecd8c0", "#d3b295", "#a07a5b"],
  emberkin: ["#3d2b28", "#4d352f", "#2c211f"], ringborn: ["#bcaed9", "#a595c8", "#d3c7ea"]
};
var HAIRS = ["#17121d", "#2a1c15", "#46301f", "#6a4b2f", "#c9b68c", "#dadae8", "#f3f3f8"];
function hexRgb(h) { h = h.replace("#", ""); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
function mixHex(a, b, t) {
  var x = hexRgb(a), y = hexRgb(b);
  return "#" + [0, 1, 2].map(function (i) { var v = Math.round(x[i] + (y[i] - x[i]) * t); return (v < 16 ? "0" : "") + v.toString(16); }).join("");
}
function f1(n) { return (Math.round(n * 10) / 10).toString(); }

function sigilPolys(seed, cx, cy, sc) {
  var r = mulberry(seed * 31 + 7); var n = 5 + Math.floor(r() * 5); var p1 = [], p2 = [];
  for (var i = 0; i < n; i++) {
    var ang = (i / n) * Math.PI * 2 - Math.PI / 2, r1 = (30 + r() * 14) * sc, r2 = (12 + r() * 14) * sc, ang2 = ang + Math.PI / n;
    p1.push(f1(cx + Math.cos(ang) * r1) + "," + f1(cy + Math.sin(ang) * r1));
    p2.push(f1(cx + Math.cos(ang2) * r2) + "," + f1(cy + Math.sin(ang2) * r2));
  }
  return { outer: p1.join(" "), inner: p2.join(" ") };
}
function bgMotif(dim, r, a1, a2) {
  var s = "", i, x, y;
  if (dim === "lumeria") {
    for (i = 0; i < 18; i++) s += '<circle cx="' + f1(r() * 300) + '" cy="' + f1(r() * 400) + '" r="' + f1(1 + r() * 4) + '" fill="none" stroke="' + a1 + '" stroke-opacity=".5"/>';
    for (i = 0; i < 3; i++) { x = 40 + r() * 220; y = 40 + r() * 140; s += '<path d="M' + f1(x - 16) + ' ' + f1(y) + ' Q' + f1(x) + ' ' + f1(y - 26) + ' ' + f1(x + 16) + ' ' + f1(y) + ' Z" fill="' + a2 + '" fill-opacity=".25"/><path d="M' + f1(x - 8) + ' ' + f1(y) + ' q-3 22 2 36 M' + f1(x) + ' ' + f1(y) + ' q2 26 -2 40 M' + f1(x + 8) + ' ' + f1(y) + ' q3 20 -1 32" stroke="' + a1 + '" stroke-opacity=".35" fill="none"/>'; }
    s += '<path d="M0 360 L20 300 L40 350 L60 280 L90 360 L110 320 L140 380 L300 380 L300 400 L0 400Z" fill="' + a1 + '" fill-opacity=".12"/>';
  } else if (dim === "halcyon") {
    for (i = 0; i < 9; i++) { x = r() * 300; y = r() * 300; var w = 8 + r() * 18; s += '<polygon points="' + f1(x) + ',' + f1(y - w * 1.6) + ' ' + f1(x + w) + ',' + f1(y) + ' ' + f1(x) + ',' + f1(y + w * 1.2) + ' ' + f1(x - w) + ',' + f1(y) + '" fill="' + (i % 2 ? a1 : a2) + '" fill-opacity="' + f1(0.18 + r() * 0.22) + '" stroke="' + a1 + '" stroke-opacity=".35"/>'; }
    s += '<ellipse cx="150" cy="330" rx="190" ry="40" fill="' + a2 + '" fill-opacity=".18"/><circle cx="240" cy="70" r="26" fill="' + a1 + '" fill-opacity=".35"/>';
  } else if (dim === "neonveil") {
    for (i = 0; i < 12; i++) { x = r() * 300; var h = 80 + r() * 250; var wd = 12 + r() * 26; s += '<rect x="' + f1(x) + '" y="' + f1(400 - h) + '" width="' + f1(wd) + '" height="' + f1(h) + '" fill="#05030c" fill-opacity=".55"/>'; for (var k = 0; k < 6; k++) s += '<rect x="' + f1(x + 3 + r() * (wd - 6)) + '" y="' + f1(400 - h + 6 + r() * (h - 20)) + '" width="3" height="2" fill="' + (r() < 0.5 ? a1 : a2) + '" fill-opacity=".8"/>'; }
    for (i = 0; i < 40; i++) { x = r() * 300; y = r() * 400; s += '<line x1="' + f1(x) + '" y1="' + f1(y) + '" x2="' + f1(x - 3) + '" y2="' + f1(y + 14) + '" stroke="' + a2 + '" stroke-opacity=".35"/>'; }
  } else if (dim === "amberlag") {
    s += '<circle cx="70" cy="60" r="20" fill="' + a1 + '" fill-opacity=".55"/><circle cx="118" cy="48" r="11" fill="' + a2 + '" fill-opacity=".5"/>';
    s += '<path d="M300 30 C 230 0 170 50 190 120 C 215 70 260 60 300 90Z" fill="' + a1 + '" fill-opacity=".22"/>';
    for (i = 0; i < 3; i++) s += '<path d="M0 ' + (300 + i * 24) + ' Q75 ' + (270 + i * 22) + ' 150 ' + (305 + i * 24) + ' T300 ' + (295 + i * 24) + ' V400 H0Z" fill="' + a2 + '" fill-opacity="' + f1(0.14 + i * 0.07) + '"/>';
    for (i = 0; i < 24; i++) s += '<circle cx="' + f1(r() * 300) + '" cy="' + f1(r() * 400) + '" r="1" fill="' + a1 + '" fill-opacity=".7"/>';
  } else if (dim === "aurelith") {
    for (i = 0; i < 3; i++) s += '<path d="M0 ' + (50 + i * 28) + ' C90 ' + (10 + i * 20) + ' 190 ' + (90 + i * 22) + ' 300 ' + (30 + i * 26) + ' L300 ' + (70 + i * 26) + ' C190 ' + (130 + i * 20) + ' 90 ' + (50 + i * 22) + ' 0 ' + (92 + i * 28) + 'Z" fill="' + (i % 2 ? a2 : a1) + '" fill-opacity="' + f1(0.2 + i * 0.05) + '"/>';
    for (i = 0; i < 6; i++) { x = i * 55 + r() * 25; s += '<rect x="' + f1(x) + '" y="120" width="' + f1(8 + r() * 14) + '" height="300" fill="#03140f" fill-opacity=".6"/>'; }
    for (i = 0; i < 22; i++) s += '<circle cx="' + f1(r() * 300) + '" cy="' + f1(r() * 400) + '" r="' + f1(0.8 + r() * 1.8) + '" fill="' + a1 + '" fill-opacity=".8"/>';
  } else {
    s += '<circle cx="225" cy="85" r="46" fill="' + a2 + '" fill-opacity=".35"/><ellipse cx="225" cy="85" rx="86" ry="14" transform="rotate(-18 225 85)" fill="none" stroke="' + a2 + '" stroke-opacity=".6" stroke-width="3"/>';
    s += '<path d="M0 330 C70 300 120 360 190 320 S270 340 300 310 V400 H0Z" fill="' + a2 + '" fill-opacity=".35"/><path d="M0 345 C70 315 120 375 190 335 S270 355 300 325" fill="none" stroke="' + a1 + '" stroke-width="2.5" stroke-opacity=".8"/>';
    for (i = 0; i < 30; i++) s += '<circle cx="' + f1(r() * 300) + '" cy="' + f1(r() * 400) + '" r="' + f1(0.8 + r() * 1.6) + '" fill="' + a1 + '" fill-opacity="' + f1(0.4 + r() * 0.5) + '"/>';
  }
  return s;
}

function portraitSVG(c, size) {
  var R = RACE_BY[c.race], C = CLASS_BY[c.cls], d = dimOf(R.dim), P = d.pal, a1 = P.a1, a2 = P.a2;
  var r = mulberry((c.seed * 7919) ^ hashStr(c.race + c.cls));
  var pick = function (a) { return a[Math.floor(r() * a.length)]; };
  var skin = pick(SKIN[c.race] || SKIN.def), skinD = mixHex(skin, "#000000", 0.42), skinL = mixHex(skin, "#ffffff", 0.3);
  var hair = pick(HAIRS); if (r() < 0.22) hair = mixHex(a1, "#ffffff", 0.2);
  var hairD = mixHex(hair, "#000000", 0.45);
  var style = Math.floor(r() * 6), shW = 0.92 + r() * 0.16;
  var cloth = mixHex(C.color, P.bg, 0.62), clothL = mixHex(C.color, "#ffffff", 0.12);
  var id = "p" + ((c.seed * 31 + hashStr(c.race + c.cls)) >>> 0).toString(36);
  var o = [];
  o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="' + (size || 300) + '" height="' + Math.round((size || 300) * 4 / 3) + '" role="img" aria-label="Portrait of ' + String(c.name || "hero").replace(/[<>&"]/g, "") + '">');
  o.push('<defs><linearGradient id="' + id + 'bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + P.bg2 + '"/><stop offset=".55" stop-color="' + P.bg + '"/><stop offset="1" stop-color="#02030a"/></linearGradient>');
  o.push('<radialGradient id="' + id + 'au" cx=".5" cy=".36" r=".55"><stop offset="0" stop-color="' + a1 + '" stop-opacity=".7"/><stop offset=".5" stop-color="' + a2 + '" stop-opacity=".25"/><stop offset="1" stop-color="' + a2 + '" stop-opacity="0"/></radialGradient>');
  o.push('<radialGradient id="' + id + 'sk" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="' + skinL + '"/><stop offset=".55" stop-color="' + skin + '"/><stop offset="1" stop-color="' + skinD + '"/></radialGradient>');
  o.push('<linearGradient id="' + id + 'cl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + clothL + '"/><stop offset=".6" stop-color="' + cloth + '"/><stop offset="1" stop-color="' + mixHex(cloth, "#000000", 0.5) + '"/></linearGradient>');
  o.push('<linearGradient id="' + id + 'hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + mixHex(hair, "#ffffff", 0.18) + '"/><stop offset="1" stop-color="' + hairD + '"/></linearGradient>');
  o.push('<linearGradient id="' + id + 'rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + a1 + '" stop-opacity=".55"/><stop offset=".45" stop-color="' + a1 + '" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>');
  o.push('<radialGradient id="' + id + 'vg" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>');
  o.push('<filter id="' + id + 'gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>');
  o.push('<filter id="' + id + 'bl"><feGaussianBlur stdDeviation="9"/></filter></defs>');
  var GL = ' filter="url(#' + id + 'gl)"';
  o.push('<rect width="300" height="400" fill="url(#' + id + 'bg)"/>');
  o.push(bgMotif(d.id, r, a1, a2));
  o.push('<rect width="300" height="400" fill="url(#' + id + 'au)"/>');
  var sg = sigilPolys(c.seed, 150, 150, 2.1);
  o.push('<g opacity=".5"><circle cx="150" cy="150" r="108" fill="none" stroke="' + a1 + '" stroke-opacity=".5" stroke-dasharray="1 7" stroke-width="2"/><circle cx="150" cy="150" r="124" fill="none" stroke="' + a2 + '" stroke-opacity=".28"/><polygon points="' + sg.outer + '" fill="' + a1 + '" fill-opacity=".07" stroke="' + a1 + '" stroke-opacity=".5"/><polygon points="' + sg.inner + '" fill="' + a2 + '" fill-opacity=".12" stroke="' + a2 + '" stroke-opacity=".5"/></g>');
  var cls = c.cls, rc = c.race, i, x, y;
  /* behind-head extras */
  if (cls === "glassmonk") { for (i = 0; i < 9; i++) { var an = -Math.PI / 2 + (i - 4) * 0.34; var x1 = 150 + Math.cos(an) * 62, y1 = 142 + Math.sin(an) * 62, x2 = 150 + Math.cos(an) * (108 + (i % 2) * 14), y2 = 142 + Math.sin(an) * (108 + (i % 2) * 14); o.push('<polygon points="' + f1(x1) + ',' + f1(y1) + ' ' + f1(x2) + ',' + f1(y2) + ' ' + f1(150 + Math.cos(an + 0.12) * 66) + ',' + f1(142 + Math.sin(an + 0.12) * 66) + '" fill="' + a1 + '" fill-opacity=".55" stroke="#fff" stroke-opacity=".5" stroke-width=".6"/>'); } }
  if (cls === "cinderknight") o.push('<path d="M150 62 C 95 20 70 70 96 112 C 108 90 126 82 150 82 C 174 82 192 90 204 112 C 230 70 205 20 150 62Z" fill="' + a1 + '" fill-opacity=".45"' + GL + '/>');
  if (cls === "auroraranger") o.push('<path d="M232 170 C 262 240 262 330 232 400" fill="none" stroke="#5a3b22" stroke-width="5"/><line x1="232" y1="170" x2="232" y2="400" stroke="' + a1 + '" stroke-width="1.2"' + GL + '/>');
  if (rc === "antlerkin") {
    var an1 = '', side;
    [-1, 1].forEach(function (sd) {
      var bx = 150 + sd * 30, by = 98;
      an1 += '<path d="M' + bx + ' ' + by + ' C ' + (bx + sd * 6) + ' 60 ' + (bx + sd * 22) + ' 38 ' + (bx + sd * 30) + ' 10 M' + (bx + sd * 8) + ' 68 C ' + (bx + sd * 26) + ' 66 ' + (bx + sd * 42) + ' 56 ' + (bx + sd * 52) + ' 36 M' + (bx + sd * 15) + ' 46 C ' + (bx + sd * 6) + ' 34 ' + (bx + sd * 8) + ' 26 ' + (bx + sd * 4) + ' 14 M' + (bx + sd * 22) + ' 38 C ' + (bx + sd * 38) + ' 34 ' + (bx + sd * 52) + ' 22 ' + (bx + sd * 56) + ' 8" fill="none" stroke="' + mixHex("#e9ecf5", a1, 0.18) + '" stroke-width="4.2" stroke-linecap="round"/>';
    });
    o.push(an1);
  }
  if (rc === "ringborn") o.push('<ellipse cx="150" cy="86" rx="72" ry="16" transform="rotate(-8 150 86)" fill="none" stroke="' + a2 + '" stroke-width="3.2"' + GL + '/>');
  if (cls === "neonrogue") o.push('<path d="M92 156 C 82 90 120 56 150 56 C 180 56 218 90 208 156 C 214 210 190 240 150 244 C 110 240 86 210 92 156Z" fill="#0b0816" stroke="' + a1 + '" stroke-opacity=".7" stroke-width="1.4"/>');
  if (cls === "auroraranger") o.push('<path d="M96 160 C 84 94 120 60 150 60 C 180 60 216 94 204 160 C 208 206 186 232 150 236 C 114 232 92 206 96 160Z" fill="' + mixHex("#173b2a", P.bg, 0.3) + '" stroke="' + a1 + '" stroke-opacity=".6"/>');
  /* long hair behind */
  var longHair = style === 1 || style === 5 || rc === "skydrifter";
  if (longHair && cls !== "neonrogue" && cls !== "auroraranger") {
    o.push('<path d="M104 130 C 80 180 76 250 92 300 C 110 280 120 230 116 170Z M196 130 C 220 180 224 250 208 300 C 190 280 180 230 184 170Z M104 106 C 110 70 190 70 196 106 L196 150 L104 150Z" fill="url(#' + id + 'hr)"/>');
  }
  /* body */
  o.push('<g transform="translate(150 400) scale(' + f1(shW) + ' 1) translate(-150 -400)">');
  o.push('<path d="M22 400 C 24 316 70 262 150 250 C 230 262 276 316 278 400Z" fill="url(#' + id + 'cl)" stroke="' + a1 + '" stroke-opacity=".55"/>');
  o.push('<path d="M22 400 C 24 316 70 262 150 250 C 230 262 276 316 278 400" fill="none" stroke="' + a1 + '" stroke-opacity=".8" stroke-width="1.6"' + GL + '/>');
  o.push('</g>');
  o.push('<path d="M133 196 L133 252 C 140 262 160 262 167 252 L167 196Z" fill="' + skinD + '"/>');
  o.push('<path d="M133 226 C 142 238 158 238 167 226 L167 252 C 160 262 140 262 133 252Z" fill="#000" fill-opacity=".28"/>');
  /* class gear on body */
  if (cls === "loomweaver") {
    o.push('<path d="M150 252 L150 400 M150 262 L104 400 M150 262 L196 400 M150 280 L70 400 M150 280 L230 400" stroke="' + a1 + '" stroke-opacity=".6" stroke-width=".9" fill="none"' + GL + '/>');
    o.push('<path d="M118 255 L150 300 L182 255" fill="none" stroke="' + a2 + '" stroke-width="2.4"' + GL + '/>');
    for (i = 0; i < 3; i++) o.push('<ellipse cx="' + f1(60 + r() * 180) + '" cy="' + f1(300 + r() * 80) + '" rx="' + f1(18 + r() * 12) + '" ry="' + f1(5 + r() * 4) + '" transform="rotate(' + f1(r() * 60 - 30) + ' 150 340)" fill="none" stroke="' + a1 + '" stroke-opacity=".7"/>');
  } else if (cls === "tidecaller") {
    o.push('<ellipse cx="82" cy="288" rx="40" ry="26" transform="rotate(-24 82 288)" fill="' + mixHex(a1, P.bg, 0.55) + '" stroke="' + a1 + '" stroke-width="1.4"/><path d="M60 290 C 70 276 96 278 98 292 C 92 300 74 300 70 292 C 74 286 86 286 88 292" fill="none" stroke="#fff" stroke-opacity=".6"/>');
    for (i = 0; i < 6; i++) o.push('<path d="M' + (112 + i * 15) + ' 262 q7 14 14 0" fill="none" stroke="' + a1 + '" stroke-opacity=".8" stroke-width="1.6"/>');
    o.push('<circle cx="150" cy="318" r="8" fill="#fff" fill-opacity=".9"' + GL + '/><circle cx="150" cy="318" r="14" fill="none" stroke="' + a1 + '" stroke-opacity=".6"/>');
  } else if (cls === "neonrogue") {
    o.push('<path d="M108 252 L98 290 L150 300 L202 290 L192 252 L150 276Z" fill="#0b0816" stroke="' + a2 + '" stroke-width="1.4"/><path d="M60 400 L236 290" stroke="' + a2 + '" stroke-width="2.6"' + GL + '/><rect x="196" y="284" width="16" height="10" rx="2" transform="rotate(-30 204 289)" fill="' + a1 + '"' + GL + '/>');
  } else if (cls === "glassmonk") {
    o.push('<path d="M60 400 L170 262 M240 400 L120 262 M100 400 L200 280" stroke="' + mixHex("#f0e4c6", cloth, 0.2) + '" stroke-width="9" opacity=".85"/><polygon points="150,296 160,312 150,328 140,312" fill="' + a1 + '" stroke="#fff" stroke-opacity=".7"' + GL + '/>');
  } else if (cls === "auroraranger") {
    for (i = 0; i < 9; i++) { x = 66 + i * 21 + r() * 6; y = 282 + (i % 3) * 14; o.push('<ellipse cx="' + f1(x) + '" cy="' + f1(y) + '" rx="13" ry="5.5" transform="rotate(' + f1(-30 + r() * 60) + ' ' + f1(x) + ' ' + f1(y) + ')" fill="' + mixHex("#2f7a4c", a1, 0.2) + '" stroke="' + a1 + '" stroke-opacity=".6"/>'); }
    o.push('<circle cx="150" cy="318" r="7" fill="' + a2 + '"' + GL + '/>');
  } else {
    o.push('<path d="M20 334 C 20 276 54 262 94 270 C 108 296 92 330 60 340Z" fill="#17101a" stroke="' + a2 + '" stroke-width="2"/><path d="M280 334 C 280 276 246 262 206 270 C 192 296 208 330 240 340Z" fill="#17101a" stroke="' + a2 + '" stroke-width="2"/><path d="M34 316 L88 284 M44 330 L90 300 M266 316 L212 284 M256 330 L210 300" stroke="' + a1 + '" stroke-width="1.6"' + GL + '/><path d="M114 250 C 120 276 180 276 186 250 L186 276 C 168 292 132 292 114 276Z" fill="#17101a" stroke="' + a2 + '" stroke-width="1.6"/>');
  }
  /* race body features */
  if (rc === "quartzfolk") {
    [[56, 280, 1], [244, 280, -1], [90, 262, 1], [210, 262, -1]].forEach(function (s) { o.push('<polygon points="' + s[0] + ',' + s[1] + ' ' + (s[0] + s[2] * 8) + ',' + (s[1] - 40) + ' ' + (s[0] + s[2] * 22) + ',' + (s[1] - 2) + '" fill="' + a1 + '" fill-opacity=".7" stroke="#fff" stroke-opacity=".7" stroke-width=".8"/>'); });
  }
  if (rc === "mossfolk") { for (i = 0; i < 16; i++) { x = (i % 2 ? 66 : 200) + r() * 40; y = 268 + r() * 34; o.push('<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(4 + r() * 6) + '" fill="' + mixHex("#4f8a3c", a1, 0.18 + r() * 0.2) + '" fill-opacity=".9"/>'); } }
  if (rc === "tidekin") o.push('<path d="M138 214 q-3 12 0 24 M143 214 q-3 12 0 26 M157 214 q3 12 0 26 M162 214 q3 12 0 24" fill="none" stroke="' + a1 + '" stroke-width="1.2"' + GL + '/>');
  if (rc === "emberkin") o.push('<path d="M140 206 l4 12 l-5 8 l6 14 M162 210 l-3 10 l5 9" fill="none" stroke="' + a1 + '" stroke-width="1.8"' + GL + '/>');
  if (rc === "slowborn") for (i = 0; i < 8; i++) o.push('<circle cx="' + f1(212 + r() * 6) + '" cy="' + f1(270 + i * 16) + '" r="1.6" fill="' + a1 + '"' + GL + '/>');
  /* head */
  var face = "M110 140 C110 98 130 90 150 90 C170 90 190 98 190 140 C190 176 172 204 150 207 C128 204 110 176 110 140Z";
  if (rc === "tidekin") o.push('<path d="M112 140 L88 118 L108 160Z M188 140 L212 118 L192 160Z" fill="' + a1 + '" fill-opacity=".55" stroke="' + a1 + '"/>');
  else o.push('<ellipse cx="110" cy="150" rx="6" ry="11" fill="' + skinD + '"/><ellipse cx="190" cy="150" rx="6" ry="11" fill="' + skinD + '"/>');
  o.push('<path d="' + face + '" fill="url(#' + id + 'sk)"/>');
  o.push('<path d="' + face + '" fill="url(#' + id + 'rim)"/>');
  /* face details */
  var eyeY = 148;
  o.push('<path d="M120 ' + (eyeY - 10) + ' Q132 ' + (eyeY - 15) + ' 144 ' + (eyeY - 9) + ' M156 ' + (eyeY - 9) + ' Q168 ' + (eyeY - 15) + ' 180 ' + (eyeY - 10) + '" fill="none" stroke="' + hairD + '" stroke-width="3.2" stroke-linecap="round"/>');
  var eyeCol = r() < 0.5 ? a1 : a2;
  [[132, 0], [168, 1]].forEach(function (e) {
    var cx = e[0];
    if (rc === "splicer" && e[1] === 1) { o.push('<rect x="' + (cx - 9) + '" y="' + (eyeY - 6) + '" width="18" height="12" rx="3" fill="#050812" stroke="' + a1 + '"/><circle cx="' + cx + '" cy="' + eyeY + '" r="4.2" fill="' + a1 + '"' + GL + '/>'); }
    else { o.push('<path d="M' + (cx - 10) + ' ' + eyeY + ' Q' + cx + ' ' + (eyeY - 8) + ' ' + (cx + 10) + ' ' + eyeY + ' Q' + cx + ' ' + (eyeY + 6) + ' ' + (cx - 10) + ' ' + eyeY + 'Z" fill="#0b0a12"/><circle cx="' + cx + '" cy="' + eyeY + '" r="3.8" fill="' + eyeCol + '"' + GL + '/><circle cx="' + (cx - 1.2) + '" cy="' + (eyeY - 1.2) + '" r="1" fill="#fff"/>'); }
  });
  o.push('<path d="M150 150 C 148 166 146 170 144 174 C 148 177 152 177 156 174" fill="none" stroke="' + skinD + '" stroke-width="2" stroke-linecap="round"/>');
  var mood = pick([0, 1, 2]);
  o.push('<path d="M134 188 ' + (mood === 0 ? 'Q150 194 166 188' : mood === 1 ? 'Q150 186 166 190' : 'Q150 198 166 188') + '" fill="none" stroke="' + mixHex(skinD, "#7a2230", 0.4) + '" stroke-width="2.4" stroke-linecap="round"/>');
  /* race face features */
  if (rc === "glowborn" || rc === "tidekin") for (i = 0; i < 12; i++) o.push('<circle cx="' + f1((i % 2 ? 122 : 160) + r() * 18) + '" cy="' + f1(160 + r() * 18) + '" r="' + f1(0.9 + r() * 1.1) + '" fill="' + a1 + '"' + GL + '/>');
  if (rc === "splicer") o.push('<path d="M176 160 h-14 v12 h-10 M170 150 v20 M184 166 h-8" fill="none" stroke="' + a1 + '" stroke-width="1.2"' + GL + '/>');
  if (rc === "emberkin") o.push('<path d="M120 112 l6 14 l-4 10 l8 12 M172 118 l-4 12 l6 8" fill="none" stroke="' + a1 + '" stroke-width="1.8"' + GL + '/><circle cx="150" cy="120" r="2" fill="' + a2 + '"' + GL + '/>');
  if (rc === "slowborn") o.push('<path d="M144 110 h12 l-6 8z M144 126 h12 l-6 -8z" fill="' + a1 + '"' + GL + '/>');
  if (rc === "glasskin") { for (i = 0; i < 6; i++) o.push('<path d="M' + f1(112 + r() * 76) + ' ' + f1(96 + r() * 100) + ' L' + f1(112 + r() * 76) + ' ' + f1(96 + r() * 100) + '" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>'); o.push('<path d="' + face + '" fill="' + a1 + '" fill-opacity=".1"/>'); }
  if (rc === "mossfolk") for (i = 0; i < 6; i++) o.push('<circle cx="' + f1(116 + r() * 14) + '" cy="' + f1(176 + r() * 24) + '" r="' + f1(2 + r() * 3) + '" fill="#4f8a3c"/>');
  if (rc === "quartzfolk") o.push('<polygon points="150,94 140,118 160,118" fill="' + a1 + '" fill-opacity=".8" stroke="#fff" stroke-opacity=".7"/>');
  if (rc === "holoborn") { o.push('<path d="' + face + '" fill="none" stroke="' + a1 + '" stroke-opacity=".7" transform="translate(-3 0)"/><path d="' + face + '" fill="none" stroke="' + a2 + '" stroke-opacity=".7" transform="translate(3 1)"/>'); for (i = 0; i < 9; i++) o.push('<line x1="104" y1="' + (96 + i * 12) + '" x2="196" y2="' + (96 + i * 12) + '" stroke="' + a1 + '" stroke-opacity=".16"/>'); }
  /* hair front */
  if (cls !== "neonrogue" && cls !== "auroraranger") {
    var hr = 'url(#' + id + 'hr)';
    if (style === 0) o.push('<path d="M108 126 C 104 80 130 64 154 66 C 182 66 198 88 192 126 C 184 100 170 92 150 94 C 130 94 116 102 108 126Z" fill="' + hr + '"/>');
    else if (style === 1) o.push('<path d="M106 134 C 100 82 130 62 152 64 C 184 64 202 90 194 134 C 190 108 176 96 156 98 C 140 112 116 108 106 134Z" fill="' + hr + '"/>');
    else if (style === 2) o.push('<path d="M108 126 C 104 82 130 68 150 68 C 176 68 198 84 192 126 C 182 100 168 94 150 94 C 130 94 116 104 108 126Z" fill="' + hr + '"/><circle cx="150" cy="58" r="15" fill="' + hr + '"/>');
    else if (style === 3) { var sp = ''; for (i = 0; i < 7; i++) sp += '<polygon points="' + (116 + i * 11) + ',92 ' + (122 + i * 11) + ',' + (40 + (i % 3) * 14) + ' ' + (130 + i * 11) + ',92" fill="' + hr + '"/>'; o.push(sp); }
    else if (style === 5) o.push('<path d="M104 140 C 98 78 140 56 176 70 C 200 82 200 112 194 140 C 186 112 160 96 128 106 C 118 114 110 126 104 140Z" fill="' + hr + '"/>');
    if (rc === "skydrifter") for (i = 0; i < 5; i++) o.push('<path d="M' + f1(112 + r() * 76) + ' 90 q' + f1(-20 + r() * 40) + ' -' + f1(20 + r() * 26) + ' ' + f1(-10 + r() * 20) + ' -' + f1(44 + r() * 20) + '" fill="none" stroke="' + a1 + '" stroke-opacity=".7" stroke-width="2"/>');
    if (rc === "mossfolk") o.push('<path d="M110 100 C 130 70 170 70 190 100" fill="none" stroke="#4f8a3c" stroke-width="3"/>' + [0, 1, 2, 3, 4].map(function (k) { return '<circle cx="' + (118 + k * 16) + '" cy="' + (84 + (k % 2) * 6) + '" r="4" fill="#79c05a"/>'; }).join(""));
  }
  if (rc === "ringborn") o.push('<path d="M78 90 A72 16 -8 0 1 222 80" fill="none" stroke="' + a2 + '" stroke-width="3.2"' + GL + '/>');
  /* class head gear (front) */
  if (cls === "neonrogue") {
    o.push('<path d="M92 156 C 86 108 112 88 150 88 C 188 88 214 108 208 156 L196 150 C 198 116 180 104 150 104 C 120 104 102 116 104 150Z" fill="#0b0816" stroke="' + a1 + '" stroke-opacity=".7"/><rect x="114" y="' + (eyeY - 6) + '" width="72" height="11" rx="5" fill="' + a1 + '" fill-opacity=".35" stroke="' + a1 + '" stroke-width="1.4"' + GL + '/>');
  } else if (cls === "auroraranger") {
    o.push('<path d="M96 160 C 84 100 116 76 150 76 C 184 76 216 100 204 160 L194 154 C 196 112 178 96 150 96 C 122 96 104 112 106 154Z" fill="' + mixHex("#173b2a", P.bg, 0.3) + '" stroke="' + a1 + '" stroke-opacity=".7"/>');
    for (i = 0; i < 5; i++) o.push('<ellipse cx="' + (112 + i * 19) + '" cy="' + (86 - (i % 2) * 5) + '" rx="10" ry="4.4" transform="rotate(' + (-40 + i * 20) + ' ' + (112 + i * 19) + ' 86)" fill="' + mixHex("#2f7a4c", a1, 0.3) + '" stroke="' + a1 + '" stroke-opacity=".7"/>');
    o.push('<path d="M206 108 q16 -28 6 -52 q-14 22 -6 52Z" fill="' + a2 + '" fill-opacity=".85" stroke="#fff" stroke-opacity=".6"/>');
  } else if (cls === "cinderknight") {
    o.push('<path d="M104 118 C 104 82 126 70 150 70 C 174 70 196 82 196 118 L196 104 C 190 86 172 80 150 80 C 128 80 110 86 104 104Z" fill="#17101a" stroke="' + a2 + '" stroke-width="2"/><path d="M146 70 L150 100 L154 70Z" fill="' + a1 + '"' + GL + '/>');
  } else if (cls === "glassmonk") {
    o.push('<polygon points="150,104 156,114 150,124 144,114" fill="' + a1 + '" stroke="#fff" stroke-opacity=".8"' + GL + '/>');
  } else if (cls === "loomweaver") {
    o.push('<path d="M104 112 Q150 80 196 112" fill="none" stroke="' + a2 + '" stroke-width="2.4"' + GL + '/><circle cx="150" cy="96" r="3.4" fill="' + a1 + '"' + GL + '/>');
  } else if (cls === "tidecaller") {
    o.push('<path d="M104 118 C 112 96 188 96 196 118" fill="none" stroke="' + a1 + '" stroke-width="2.4"/>' + [0, 1, 2, 3, 4].map(function (k) { return '<circle cx="' + (118 + k * 16) + '" cy="' + (104 - Math.abs(k - 2) * -1 + 2) + '" r="3" fill="#fff" fill-opacity=".9"/>'; }).join(""));
  }
  /* aura sparks in front */
  for (i = 0; i < 26; i++) o.push('<circle cx="' + f1(r() * 300) + '" cy="' + f1(r() * 400) + '" r="' + f1(0.6 + r() * 1.8) + '" fill="' + (r() < 0.5 ? a1 : a2) + '" fill-opacity="' + f1(0.3 + r() * 0.6) + '"/>');
  o.push('<rect width="300" height="400" fill="url(#' + id + 'vg)"/>');
  o.push('</svg>');
  return o.join("");
}
function portraitURI(c, size) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(portraitSVG(c, size)); }
