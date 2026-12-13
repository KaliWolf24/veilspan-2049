/* Loads the site's JPEG art from base64 text copies (assets/*.jpg.b64).
   Used only if the real .jpg files are not present next to the site. */
(function () {
  var cache = {};
  function b64src(src) {
    if (!src || src.indexOf("data:") === 0 || !/\.jpg$/.test(src)) return null;
    return src + ".b64";
  }
  function load(src) {
    var b = b64src(src);
    if (!b) return Promise.resolve(src);
    if (!cache[b]) {
      cache[b] = fetch(b).then(function (r) { if (!r.ok) throw new Error("missing " + b); return r.text(); })
        .then(function (t) { return "data:image/jpeg;base64," + t.trim(); });
    }
    return cache[b];
  }
  function fix(img) {
    var src = img.getAttribute("src");
    if (!b64src(src)) return;
    img.setAttribute("data-orig", src);
    load(src).then(function (d) { img.src = d; }).catch(function () {});
  }
  // If the real jpg exists, keep normal loading. Otherwise swap in base64 copies.
  fetch("assets/cover.jpg", { method: "HEAD" }).then(function (r) {
    var type = r.headers.get("content-type") || "";
    if (r.ok && type.indexOf("image/") === 0) return;
    start();
  }).catch(function () { start(); });
  function start() {
    document.querySelectorAll("img").forEach(fix);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) {
          if (n.nodeType !== 1) return;
          if (n.tagName === "IMG") fix(n);
          n.querySelectorAll && n.querySelectorAll("img").forEach(fix);
        });
        if (m.type === "attributes" && m.target.tagName === "IMG") {
          var s = m.target.getAttribute("src");
          if (b64src(s)) fix(m.target);
        }
      });
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  }
})();
