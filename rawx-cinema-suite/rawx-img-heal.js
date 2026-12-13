(function () {
  if (window.__RAWX_IMG_HEAL__) return;
  window.__RAWX_IMG_HEAL__ = true;

  var ALL_IMAGES = [];
  var NAME_MAP = {};

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i) | 0;
    return Math.abs(h);
  }

  function resolveReplacement(img) {
    if (!ALL_IMAGES.length) return null;
    var rawSrc = img.getAttribute("src") || "";
    var fileName = decodeURIComponent(rawSrc.split("?")[0].split("/").pop() || "").toLowerCase();

    // 1. Exact case-insensitive filename match in assets/images/
    if (fileName && NAME_MAP[fileName]) {
      return encodeURI(NAME_MAP[fileName]);
    }

    // 2. Keyword match based on alt text (bodysuit, set, activewear, harness, etc.)
    var alt = (img.getAttribute("alt") || "").toLowerCase();
    var kw = "";
    if (alt.indexOf("set") !== -1) kw = "2set";
    else if (alt.indexOf("active") !== -1 || alt.indexOf("legging") !== -1) kw = "activewear";
    else if (alt.indexOf("harness") !== -1) kw = "harness";
    else if (alt.indexOf("tee") !== -1) kw = "tee";

    var pool = kw ? ALL_IMAGES.filter(function (p) { return p.toLowerCase().indexOf(kw) !== -1; }) : ALL_IMAGES;
    if (!pool.length) pool = ALL_IMAGES;

    var seed = hashStr(alt || rawSrc || String(Math.random()));
    return encodeURI(pool[seed % pool.length]);
  }

  function healImg(img) {
    if (!img || img.tagName !== "IMG") return;
    if (img.dataset.rxhHealed === "1") return;

    var src = img.getAttribute("src") || "";
    // Fix unencoded spaces or relative path issues first
    if (src && src.indexOf(" ") !== -1 && img.dataset.rxhEncoded !== "1") {
      img.dataset.rxhEncoded = "1";
      img.src = encodeURI(src);
      return;
    }

    var fixed = resolveReplacement(img);
    if (fixed && fixed !== img.getAttribute("src")) {
      img.dataset.rxhHealed = "1";
      img.src = fixed;
      if (!img.style.objectFit) img.style.objectFit = "cover";
    }
  }

  function scanBroken() {
    document.querySelectorAll("img").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) {
        healImg(img);
      }
    });
  }

  // Capture image load errors globally (does not touch existing app listeners)
  window.addEventListener("error", function (e) {
    if (e && e.target && e.target.tagName === "IMG") {
      healImg(e.target);
    }
  }, true);

  fetch("/rawx-cinema-suite/image-index.json")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || !Array.isArray(data.images)) return;
      ALL_IMAGES = data.images;
      ALL_IMAGES.forEach(function (p) {
        var base = p.split("/").pop().toLowerCase();
        NAME_MAP[base] = p;
      });
      scanBroken();
      setTimeout(scanBroken, 800);
      setTimeout(scanBroken, 2200);

      if ("MutationObserver" in window) {
        var mo = new MutationObserver(function () { scanBroken(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    })
    .catch(function () {});
})();
