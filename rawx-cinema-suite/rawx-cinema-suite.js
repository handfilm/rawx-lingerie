(function () {
  if (window.__RAWX_CINEMA_SUITE_V1__) return;
  window.__RAWX_CINEMA_SUITE_V1__ = true;

  var BAG_KEY = "rawx_lingerie_live_brief_v1";

  function detectMode() {
    var p = (window.location.pathname || "").toLowerCase();
    if (p.indexOf("index-b2b") !== -1) return "b2b";
    if (p.indexOf("index-about") !== -1) return "archive";
    return "d2c";
  }

  function loadBag() {
    try {
      var raw = localStorage.getItem(BAG_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }

  function saveBag(items) {
    try { localStorage.setItem(BAG_KEY, JSON.stringify(items)); } catch (e) {}
    renderBagUI();
  }

  function togglePinItem(item) {
    var bag = loadBag();
    var idx = bag.findIndex(function (x) { return x.id === item.id; });
    if (idx !== -1) bag.splice(idx, 1);
    else bag.unshift(item);
    saveBag(bag);
    return idx === -1;
  }

  function isPinned(id) {
    return loadBag().some(function (x) { return x.id === id; });
  }

  function cleanLabel(url) {
    var name = (url || "").split("/").pop() || "RAWx Reel";
    return name.replace(/\.(mp4|webm|webp|jpg|jpeg|png)$/i, "").replace(/[-_]+/g, " ").toUpperCase();
  }

  var MODE = detectMode();
  var MEDIA = { videos: [], images: [] };
  var REEL_OFFSET = MODE === "d2c" ? 0 : MODE === "b2b" ? 12 : 24;
  var CURRENT_THEATER_ITEM = null;

  var XRAY_POINTS = [
    {
      id: "01", x: "32%", y: "30%",
      tab: "01 // FLATLOCK TENSION",
      title: "ZERO-DEVIATION FLATLOCK",
      desc: "Four-needle six-thread seam engineering calibrated for high-stretch recovery without skin chafing. Every contour holds ±1.2mm tolerance across bulk runs.",
      m1: ["TOLERANCE", "±1.2MM"],
      m2: ["STITCH", "4N6T LOCK"],
      m3: ["QA CHECK", "3-STAGE"]
    },
    {
      id: "02", x: "66%", y: "38%",
      tab: "02 // 316L HARDWARE",
      title: "SURGICAL 316L & SOLID BRASS",
      desc: "Harness rings, adjusters, and clasps built exclusively from marine-grade 316L stainless steel or solid brass. Zero zinc alloy, zero nickel-fade plating.",
      m1: ["ALLOY", "316L STEEL"],
      m2: ["CORROSION", "ZERO RUST"],
      m3: ["PULL TEST", "EXPORT SPEC"]
    },
    {
      id: "03", x: "45%", y: "66%",
      tab: "03 // TEXTILE RECOVERY",
      title: "SECOND-SKIN MICROFIBER",
      desc: "High-density matte technical stretch and 220–300 GSM combed cotton blocks sourced directly in Dhaka with 4-way recovery and colorfast wash testing.",
      m1: ["RECOVERY", "4-WAY HIGH"],
      m2: ["WEIGHT", "220-300 GSM"],
      m3: ["ORIGIN", "DHAKA FLOOR"]
    },
    {
      id: "04", x: "72%", y: "74%",
      tab: "04 // 72H PROTOTYPE",
      title: "DIRECT ATELIER DISPATCH",
      desc: "Skip five layers of trading brokers. Convert any pinned frame or lookbook reel directly into a physical Dhaka sample within 72 hours.",
      m1: ["SAMPLE", "72 HOURS"],
      m2: ["MOQ", "120 PCS"],
      m3: ["TERMS", "D2C / FOB"]
    }
  ];

  function buildTopSuite() {
    if (document.getElementById("rxc-top-suite")) return;
    var wrap = document.createElement("div");
    wrap.id = "rxc-top-suite";
    wrap.className = "rxc-scope";
    wrap.setAttribute("data-rxc-mode", MODE);

    var marqueeItems = [
      "RAWx SECOND-SKIN ARCHITECTURE",
      "±1.2MM STITCH TOLERANCE",
      "MOQ 120 PCS FACTORY DIRECT",
      "72-HOUR DHAKA PROTOTYPE",
      "316L SURGICAL HARDWARE",
      "ZERO RETAIL MARKUP",
      "FOB / EXW GLOBAL DISPATCH",
      "HANDS & HEAD DHAKA FLOOR"
    ];
    var trackHtml = marqueeItems.concat(marqueeItems).map(function (txt) {
      return '<span class="rxc-marquee-item"><span class="rxc-marquee-dot"></span>' + txt + '</span>';
    }).join("");

    wrap.innerHTML =
      '<div class="rxc-marquee-wrap"><div class="rxc-marquee-track">' + trackHtml + '</div></div>' +
      '<section class="rxc-section rxc-reveal" id="rxc-filmstrip-sec">' +
        '<div class="rxc-head">' +
          '<div>' +
            '<div class="rxc-kicker">LIVE STUDIO MOTION // HOVER TO PREVIEW · CLICK FOR THEATER</div>' +
            '<h2 class="rxc-h2">MOTION LOOKBOOK REELS</h2>' +
          '</div>' +
          '<div class="rxc-controls">' +
            '<button type="button" class="rxc-btn" id="rxc-reel-shuffle">SHUFFLE REELS ↻</button>' +
            '<button type="button" class="rxc-btn is-primary" id="rxc-open-bag-top">LIVE BRIEF BAG</button>' +
          '</div>' +
        '</div>' +
        '<div class="rxc-reel-strip" id="rxc-reel-strip"></div>' +
      '</section>';

    var hero = document.getElementById("rawx-cinema-hero");
    if (hero && hero.parentNode) {
      hero.insertAdjacentElement("afterend", wrap);
    } else {
      document.body.insertBefore(wrap, document.body.firstChild);
    }

    document.getElementById("rxc-reel-shuffle").onclick = function () {
      REEL_OFFSET += 11;
      renderFilmstrip();
    };
    document.getElementById("rxc-open-bag-top").onclick = function () {
      var dr = document.getElementById("rxc-bag-drawer");
      if (dr) dr.classList.add("is-open");
    };
  }

  function renderFilmstrip() {
    var strip = document.getElementById("rxc-reel-strip");
    if (!strip || !MEDIA.videos.length) return;
    strip.innerHTML = "";

    var count = Math.min(14, MEDIA.videos.length);
    for (var i = 0; i < count; i++) {
      (function (idx) {
        var rawUrl = MEDIA.videos[(REEL_OFFSET + idx) % MEDIA.videos.length];
        var safeUrl = encodeURI(rawUrl);
        var label = cleanLabel(rawUrl);
        var itemId = "vid:" + rawUrl;

        var card = document.createElement("div");
        card.className = "rxc-reel-card";
        card.innerHTML =
          '<video class="rxc-reel-vid" muted loop playsinline preload="metadata" src="' + safeUrl + '#t=0.4"></video>' +
          '<div class="rxc-reel-meta">' +
            '<div>' +
              '<div class="rxc-reel-code">REEL ' + String(idx + 1).padStart(2, "0") + '</div>' +
              '<div class="rxc-reel-name">' + label + '</div>' +
            '</div>' +
            '<button type="button" class="rxc-pin-mini' + (isPinned(itemId) ? " is-pinned" : "") + '">' + (isPinned(itemId) ? "PINNED" : "+ PIN") + '</button>' +
          '</div>';

        var vid = card.querySelector("video");
        card.addEventListener("mouseenter", function () { vid.play().catch(function () {}); });
        card.addEventListener("mouseleave", function () { try { vid.pause(); } catch (e) {} });

        var pinBtn = card.querySelector(".rxc-pin-mini");
        pinBtn.onclick = function (e) {
          e.stopPropagation();
          var nowPinned = togglePinItem({ id: itemId, title: label, url: rawUrl, source: MODE.toUpperCase() });
          pinBtn.classList.toggle("is-pinned", nowPinned);
          pinBtn.textContent = nowPinned ? "PINNED" : "+ PIN";
        };

        card.onclick = function () {
          openTheater({ id: itemId, title: label, url: rawUrl, safeUrl: safeUrl, source: MODE.toUpperCase() });
        };

        strip.appendChild(card);
      })(i);
    }
  }

  function buildBottomSuite() {
    if (document.getElementById("rxc-bottom-suite")) return;
    var wrap = document.createElement("div");
    wrap.id = "rxc-bottom-suite";
    wrap.className = "rxc-scope";
    wrap.setAttribute("data-rxc-mode", MODE);

    var hotspotsHtml = XRAY_POINTS.map(function (pt, i) {
      return '<button type="button" class="rxc-hotspot' + (i === 0 ? " is-active" : "") + '" style="left:' + pt.x + ';top:' + pt.y + '" data-rxc-x="' + i + '">' + pt.id + '</button>';
    }).join("");

    var tabsHtml = XRAY_POINTS.map(function (pt, i) {
      return '<button type="button" class="rxc-xray-tab' + (i === 0 ? " is-active" : "") + '" data-rxc-x="' + i + '">' + pt.tab + '</button>';
    }).join("");

    wrap.innerHTML =
      '<section class="rxc-section rxc-reveal">' +
        '<div class="rxc-head">' +
          '<div>' +
            '<div class="rxc-kicker">ENGINEERING BREAKDOWN // INTERACTIVE MATERIAL X-RAY</div>' +
            '<h2 class="rxc-h2">ANATOMY OF ZERO-DEVIATION</h2>' +
          '</div>' +
        '</div>' +
        '<div class="rxc-xray-grid">' +
          '<div class="rxc-xray-stage">' +
            '<img class="rxc-xray-img" id="rxc-xray-img" alt="RAWx Anatomy" />' +
            hotspotsHtml +
          '</div>' +
          '<div class="rxc-xray-panel">' +
            '<div class="rxc-xray-tabs">' + tabsHtml + '</div>' +
            '<div>' +
              '<h3 class="rxc-xray-title" id="rxc-x-title"></h3>' +
              '<p class="rxc-xray-desc" id="rxc-x-desc"></p>' +
            '</div>' +
            '<div class="rxc-xray-metrics" id="rxc-x-metrics"></div>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="rxc-section rxc-reveal">' +
        '<div class="rxc-head">' +
          '<div>' +
            '<div class="rxc-kicker">DHAKA EXECUTION ENGINE // LIVE COMMISSION ESTIMATOR</div>' +
            '<h2 class="rxc-h2">72H PROTOTYPE → GLOBAL DISPATCH</h2>' +
          '</div>' +
        '</div>' +
        '<div class="rxc-split-2">' +
          '<div class="rxc-timeline">' +
            '<div class="rxc-step"><div class="rxc-step-num">01</div><div><div class="rxc-step-title">Pin Frames & Lock BOM</div><div class="rxc-step-desc">Select looks from D2C, Wholesale, or the 609-frame Archive into your Live Brief Bag and export specs in one click.</div></div></div>' +
            '<div class="rxc-step"><div class="rxc-step-num">02</div><div><div class="rxc-step-title">72-Hour Dhaka Physical Sample</div><div class="rxc-step-desc">Master pattern CAD grading, 316L hardware fitting, and physical atelier sampling completed in 72 hours.</div></div></div>' +
            '<div class="rxc-step"><div class="rxc-step-num">03</div><div><div class="rxc-step-title">25-35D Bulk Production (FOB / EXW)</div><div class="rxc-step-desc">Three-checkpoint physical QA protocol before air or sea dispatch directly from HANDS & HEAD Dhaka.</div></div></div>' +
          '</div>' +
          '<div class="rxc-estimator">' +
            '<div>' +
              '<div class="rxc-kicker">INSTANT PRODUCTION CALCULATOR</div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px">' +
                '<span style="font-size:0.72rem;color:#a1a1aa">ORDER VOLUME</span>' +
                '<strong style="font-size:1.1rem;color:var(--rxc-accent)" id="rxc-est-qty-lbl">300 PCS</strong>' +
              '</div>' +
              '<input type="range" class="rxc-slider" id="rxc-est-slider" min="120" max="5000" step="60" value="300" />' +
              '<div style="display:flex;gap:8px;margin-top:12px">' +
                '<button type="button" class="rxc-btn is-primary" id="rxc-term-fob">FOB DHAKA</button>' +
                '<button type="button" class="rxc-btn" id="rxc-term-exw">EXW FACTORY</button>' +
              '</div>' +
            '</div>' +
            '<div class="rxc-est-grid">' +
              '<div class="rxc-metric-box"><div class="rxc-metric-k">SAMPLE TIME</div><div class="rxc-metric-v">72 HOURS</div></div>' +
              '<div class="rxc-metric-box"><div class="rxc-metric-k">BULK LEAD TIME</div><div class="rxc-metric-v" id="rxc-est-lead">25 DAYS</div></div>' +
              '<div class="rxc-metric-box"><div class="rxc-metric-k">TIER DISCOUNT</div><div class="rxc-metric-v" id="rxc-est-tier">STANDARD</div></div>' +
              '<div class="rxc-metric-box"><div class="rxc-metric-k">DISPATCH TERMS</div><div class="rxc-metric-v" id="rxc-est-terms">FOB DHAKA</div></div>' +
            '</div>' +
            '<button type="button" class="rxc-btn is-primary" id="rxc-est-add">ADD ESTIMATE TO LIVE BRIEF BAG</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    document.body.appendChild(wrap);

    function setXray(idx) {
      var pt = XRAY_POINTS[idx] || XRAY_POINTS[0];
      document.getElementById("rxc-x-title").textContent = pt.title;
      document.getElementById("rxc-x-desc").textContent = pt.desc;
      document.getElementById("rxc-x-metrics").innerHTML =
        '<div class="rxc-metric-box"><div class="rxc-metric-k">' + pt.m1[0] + '</div><div class="rxc-metric-v">' + pt.m1[1] + '</div></div>' +
        '<div class="rxc-metric-box"><div class="rxc-metric-k">' + pt.m2[0] + '</div><div class="rxc-metric-v">' + pt.m2[1] + '</div></div>' +
        '<div class="rxc-metric-box"><div class="rxc-metric-k">' + pt.m3[0] + '</div><div class="rxc-metric-v">' + pt.m3[1] + '</div></div>';
      wrap.querySelectorAll("[data-rxc-x]").forEach(function (el) {
        el.classList.toggle("is-active", parseInt(el.getAttribute("data-rxc-x"), 10) === idx);
      });
    }

    wrap.querySelectorAll("[data-rxc-x]").forEach(function (el) {
      el.onclick = function () { setXray(parseInt(el.getAttribute("data-rxc-x"), 10)); };
    });
    setXray(0);

    // Estimator logic
    var term = "FOB DHAKA";
    var slider = document.getElementById("rxc-est-slider");
    var fobBtn = document.getElementById("rxc-term-fob");
    var exwBtn = document.getElementById("rxc-term-exw");

    function updateEst() {
      var q = parseInt(slider.value, 10);
      document.getElementById("rxc-est-qty-lbl").textContent = q.toLocaleString() + " PCS";
      document.getElementById("rxc-est-lead").textContent = q <= 500 ? "25 DAYS" : q <= 1800 ? "30 DAYS" : "35 DAYS";
      document.getElementById("rxc-est-tier").textContent = q < 500 ? "LAUNCH MOQ" : q < 1500 ? "VOLUME -8%" : "SCALE -15%";
      document.getElementById("rxc-est-terms").textContent = term;
    }

    slider.oninput = updateEst;
    fobBtn.onclick = function () { term = "FOB DHAKA"; fobBtn.classList.add("is-primary"); exwBtn.classList.remove("is-primary"); updateEst(); };
    exwBtn.onclick = function () { term = "EXW FACTORY"; exwBtn.classList.add("is-primary"); fobBtn.classList.remove("is-primary"); updateEst(); };
    updateEst();

    document.getElementById("rxc-est-add").onclick = function () {
      var q = parseInt(slider.value, 10);
      togglePinItem({ id: "est:" + q + ":" + term, title: "OEM RUN: " + q + " PCS (" + term + ")", url: window.location.pathname, source: "ESTIMATOR" });
      var dr = document.getElementById("rxc-bag-drawer");
      if (dr) dr.classList.add("is-open");
    };
  }

  function buildGlobalOverlays() {
    if (document.getElementById("rxc-overlays")) return;
    var root = document.createElement("div");
    root.id = "rxc-overlays";
    root.className = "rxc-scope";
    root.setAttribute("data-rxc-mode", MODE);

    root.innerHTML =
      '<div id="rxc-curtain">RAWx // LOADING STAGE</div>' +
      '<div id="rxc-theater">' +
        '<div class="rxc-theater-box">' +
          '<div class="rxc-theater-top">' +
            '<span id="rxc-theater-title" style="color:var(--rxc-accent)">RAWx CINEMA THEATER</span>' +
            '<button type="button" class="rxc-btn" id="rxc-theater-close">CLOSE [ESC]</button>' +
          '</div>' +
          '<video id="rxc-theater-vid" controls autoplay loop playsinline></video>' +
          '<div class="rxc-theater-bar">' +
            '<span style="font-size:0.66rem;color:#a1a1aa">DHAKA STUDIO MASTER REEL · ZERO-DEVIATION SPECIMEN</span>' +
            '<div style="display:flex;gap:8px">' +
              '<button type="button" class="rxc-btn is-primary" id="rxc-theater-pin">+ PIN TO LIVE BRIEF</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<button type="button" id="rxc-bag-pill"><span>LIVE BRIEF BAG</span><span id="rxc-bag-count">0</span></button>' +
      '<div id="rxc-bag-drawer">' +
        '<div class="rxc-bag-head">' +
          '<span>RAWx // CROSS-PAGE LIVE BRIEF</span>' +
          '<button type="button" class="rxc-btn" style="padding:3px 8px" id="rxc-bag-close">X</button>' +
        '</div>' +
        '<div class="rxc-bag-list" id="rxc-bag-list"></div>' +
        '<div class="rxc-bag-foot">' +
          '<div class="rxc-bag-inputs">' +
            '<input class="rxc-input" id="rxc-buyer-name" placeholder="Your Name / Brand" />' +
            '<input class="rxc-input" id="rxc-buyer-qty" placeholder="Qty (e.g. 120 pcs)" />' +
          '</div>' +
          '<div class="rxc-bag-actions">' +
            '<button type="button" class="rxc-btn is-primary" id="rxc-export-copy">COPY BRIEF</button>' +
            '<button type="button" class="rxc-btn" id="rxc-export-wa">WHATSAPP</button>' +
            '<button type="button" class="rxc-btn" id="rxc-export-mail">EMAIL DESK</button>' +
            '<button type="button" class="rxc-btn" id="rxc-export-print">PRINT PDF</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(root);

    var theater = document.getElementById("rxc-theater");
    var tVid = document.getElementById("rxc-theater-vid");
    function closeTheater() {
      theater.classList.remove("is-open");
      try { tVid.pause(); } catch (e) {}
    }

    document.getElementById("rxc-theater-close").onclick = closeTheater;
    theater.onclick = function (e) { if (e.target === theater) closeTheater(); };
    document.getElementById("rxc-theater-pin").onclick = function () {
      if (!CURRENT_THEATER_ITEM) return;
      var pinned = togglePinItem(CURRENT_THEATER_ITEM);
      this.textContent = pinned ? "PINNED IN BRIEF ✓" : "+ PIN TO LIVE BRIEF";
      renderFilmstrip();
    };

    var bagDrawer = document.getElementById("rxc-bag-drawer");
    document.getElementById("rxc-bag-pill").onclick = function () { bagDrawer.classList.toggle("is-open"); };
    document.getElementById("rxc-bag-close").onclick = function () { bagDrawer.classList.remove("is-open"); };

    function composeBriefText() {
      var bag = loadBag();
      var buyer = (document.getElementById("rxc-buyer-name").value || "Direct Client").trim();
      var qty = (document.getElementById("rxc-buyer-qty").value || "MOQ 120 pcs / Sample").trim();
      var lines = [
        "RAWx // HANDS & HEAD PRODUCTION BRIEF",
        "Client/Brand: " + buyer,
        "Target Volume: " + qty,
        "Origin Page: " + window.location.href,
        "Pinned Items (" + bag.length + "):"
      ];
      if (!bag.length) lines.push("- General Inquiry (D2C / B2B)");
      bag.forEach(function (it, i) {
        lines.push((i + 1) + ". [" + it.source + "] " + it.title);
      });
      return lines.join("\n");
    }

    document.getElementById("rxc-export-copy").onclick = function () {
      var txt = composeBriefText();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(function () {});
      this.textContent = "COPIED ✓";
      var b = this;
      setTimeout(function () { b.textContent = "COPY BRIEF"; }, 1400);
    };

    document.getElementById("rxc-export-wa").onclick = function () {
      window.open("https://wa.me/?text=" + encodeURIComponent(composeBriefText()), "_blank", "noopener,noreferrer");
    };

    document.getElementById("rxc-export-mail").onclick = function () {
      window.location.href = "mailto:himon@handsandhead.com?subject=" + encodeURIComponent("RAWx Production Brief") + "&body=" + encodeURIComponent(composeBriefText());
    };

    document.getElementById("rxc-export-print").onclick = function () {
      var w = window.open("", "_blank");
      if (!w) return;
      w.document.write("<pre style='font-family:monospace;padding:24px;line-height:1.6'>" + composeBriefText().replace(/</g, "&lt;") + "</pre>");
      w.document.close();
      w.print();
    };

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeTheater();
        bagDrawer.classList.remove("is-open");
      }
    });

    // Cinema Curtain Transition on 3-home internal links
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || a.target === "_blank") return;
      var href = a.getAttribute("href") || "";
      if (/^(index\.html|index-b2b\.html|index-about\.html)$/i.test(href.trim())) {
        e.preventDefault();
        var curtain = document.getElementById("rxc-curtain");
        if (curtain) curtain.classList.add("is-active");
        setTimeout(function () { window.location.href = href; }, 260);
      }
    });
  }

  function openTheater(item) {
    CURRENT_THEATER_ITEM = item;
    var theater = document.getElementById("rxc-theater");
    var tVid = document.getElementById("rxc-theater-vid");
    document.getElementById("rxc-theater-title").textContent = "THEATER // " + item.title;
    var pinBtn = document.getElementById("rxc-theater-pin");
    pinBtn.textContent = isPinned(item.id) ? "PINNED IN BRIEF ✓" : "+ PIN TO LIVE BRIEF";
    tVid.src = item.safeUrl;
    theater.classList.add("is-open");
    tVid.play().catch(function () {});
  }

  function renderBagUI() {
    var bag = loadBag();
    var countEl = document.getElementById("rxc-bag-count");
    var listEl = document.getElementById("rxc-bag-list");
    if (countEl) countEl.textContent = String(bag.length);
    if (!listEl) return;

    if (!bag.length) {
      listEl.innerHTML = '<div style="font-size:0.68rem;color:#71717a;padding:12px 0">No looks pinned yet. Click + PIN on any Motion Reel or add an OEM Estimate.</div>';
      return;
    }

    listEl.innerHTML = "";
    bag.forEach(function (it) {
      var row = document.createElement("div");
      row.className = "rxc-bag-item";
      row.innerHTML =
        '<div><div style="color:var(--rxc-accent);font-size:0.56rem;font-weight:800">' + it.source + '</div><div>' + it.title + '</div></div>' +
        '<button type="button" class="rxc-btn" style="padding:3px 7px">✕</button>';
      row.querySelector("button").onclick = function () {
        togglePinItem(it);
        renderFilmstrip();
      };
      listEl.appendChild(row);
    });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll(".rxc-reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function bootSuite() {
    buildTopSuite();
    buildBottomSuite();
    buildGlobalOverlays();
    renderBagUI();
    initScrollReveal();

    fetch("/rawx-cinema-suite/suite-media.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        MEDIA.videos = Array.isArray(data.videos) ? data.videos : [];
        MEDIA.images = Array.isArray(data.images) ? data.images : [];
        renderFilmstrip();
        var xImg = document.getElementById("rxc-xray-img");
        if (xImg && MEDIA.images.length) {
          var imgIdx = MODE === "d2c" ? 4 : MODE === "b2b" ? 12 : 20;
          xImg.src = encodeURI(MEDIA.images[imgIdx % MEDIA.images.length]);
        }
      })
      .catch(function () {});
  }

  function delayedBoot() {
    setTimeout(bootSuite, 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", delayedBoot, { once: true });
  } else {
    delayedBoot();
  }
})();
