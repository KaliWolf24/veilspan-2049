/* Veilspan image loader.
   Every <img data-img="assets/X.jpg"> starts with a transparent placeholder.
   If the real JPEG exists, it is used directly. If not (for example when the
   repo only holds base64 text copies), the matching assets/X.jpg.b64 is fetched
   and shown instead. */
(function () {
  var PH = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
  var cache = {};
  var mode = null; // "jpg" or "b64"
  var waiting = [];
  function apply(img) {
    var src = img.getAttribute("data-img");
    if (!src || img.getAttribute("data-done") === src) return;
    img.setAttribute("data-done", src);
    if (mode === "jpg" || !/\.jpg$/.test(src)) { img.src = src; return; }
    var b = src + ".b64";
    if (!cache[b]) {
      cache[b] = fetch(b).then(function (r) { if (!r.ok) throw new Error(b); return r.text(); })
        .then(function (t) { return "data:image/jpeg;base64," + t.trim(); });
    }
    cache[b].then(function (d) { if (img.getAttribute("data-img") === src) img.src = d; })
      .catch(function () { img.src = src; });
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.tagName === "IMG" && root.hasAttribute("data-img")) waiting.push(root);
    if (root.querySelectorAll) root.querySelectorAll("img[data-img]").forEach(function (i) { waiting.push(i); });
    flush();
  }
  function flush() {
    if (!mode) return;
    waiting.splice(0).forEach(apply);
  }
  new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      m.addedNodes.forEach(scan);
      if (m.type === "attributes") waiting.push(m.target);
    });
    flush();
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-img"] });
  document.querySelectorAll("img[data-img]").forEach(function (i) { waiting.push(i); });
  fetch("assets/cover.jpg", { method: "HEAD" }).then(function (r) {
    var type = r.headers.get("content-type") || "";
    mode = (r.ok && type.indexOf("image/") === 0) ? "jpg" : "b64";
  }).catch(function () { mode = "b64"; }).then(flush);
  void PH;
})();
