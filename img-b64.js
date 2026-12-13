/* Veilspan image loader.
   Images carry data-img="assets/X.jpg". If the real JPEG exists it is used directly. If not
   (the repo stores base64 text copies assets/X.jpg.b64), the copy is fetched and shown instead.
   window.VSImg.url(src) gives a usable URL; VSImg.thumb(src) a small cached thumbnail. */
(function () {
  var mode = null, modeP = null, b64 = {}, thumbs = {};
  function getMode() {
    if (modeP) return modeP;
    modeP = fetch("assets/cover.jpg", { method: "HEAD" }).then(function (r) {
      var type = r.headers.get("content-type") || "";
      mode = (r.ok && type.indexOf("image/") === 0) ? "jpg" : "b64"; return mode;
    }).catch(function () { mode = "b64"; return mode; });
    return modeP;
  }
  function url(src) {
    return getMode().then(function (m) {
      if (m === "jpg" || !/\.jpg$/.test(src)) return src;
      var b = src + ".b64";
      if (!b64[b]) b64[b] = fetch(b).then(function (r) { if (!r.ok) throw new Error(b); return r.text(); }).then(function (t) { return "data:image/jpeg;base64," + t.trim(); });
      return b64[b];
    });
  }
  function thumb(src, w) {
    w = w || 160;
    if (thumbs[src]) return Promise.resolve(thumbs[src]);
    return url(src).then(function (u) {
      return new Promise(function (res, rej) {
        var im = new Image();
        im.onload = function () { var c = document.createElement("canvas"); c.width = w; c.height = Math.round(im.height * w / im.width); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); thumbs[src] = c.toDataURL("image/jpeg", 0.82); res(thumbs[src]); };
        im.onerror = rej; im.src = u;
      });
    });
  }
  window.VSImg = { url: url, thumb: thumb, cache: thumbs };
  function apply(img) {
    var src = img.getAttribute("data-img"); if (!src) return;
    var isT = img.hasAttribute("data-thumb"), key = src + (isT ? "|t" : "");
    if (img.getAttribute("data-done") === key) return;
    img.setAttribute("data-done", key);
    (isT ? thumb(src) : url(src)).then(function (u) { if (img.getAttribute("data-img") === src) img.src = u; }).catch(function () { img.src = src; });
  }
  function scan(n) {
    if (n.nodeType !== 1) return;
    if (n.tagName === "IMG" && n.hasAttribute("data-img")) apply(n);
    if (n.querySelectorAll) n.querySelectorAll("img[data-img]").forEach(apply);
  }
  new MutationObserver(function (muts) {
    muts.forEach(function (m) { if (m.type === "attributes") apply(m.target); else m.addedNodes.forEach(scan); });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-img"] });
  document.addEventListener("DOMContentLoaded", function () { scan(document.documentElement); });
})();
