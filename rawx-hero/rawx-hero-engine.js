(function () {
  if (window.__RAWX_CINEMA_HERO_V2__) return;
  window.__RAWX_CINEMA_HERO_V2__ = true;

  var SLIDE_MS = 8000;

  var PAGES = {
    d2c: {
      mode: "d2c",
      badge: "RAWx // D2C FLAGSHIP STOREFRONT",
      ctaPrimary: "ENTER STOREFRONT ↓",
      ctaSecondaryText: "WHOLESALE TERMINAL →",
      ctaSecondaryHref: "index-b2b.html",
      specs: [
        ["ORIGIN", "DHAKA, BD"],
        ["STANDARD", "ZERO-DEVIATION"],
        ["DISPATCH", "D2C DIRECT"],
        ["TOLERANCE", "±1.2MM"]
      ],
      slides: [
        { tag: "ORIGIN",      l1: "NO MARKUP",   l2: "SECOND-SKIN",   sub: "Direct-from-atelier intimates, harness geometry, and heavyweight apparel engineered without retail middlemen." },
        { tag: "INTIMATES",   l1: "ATELIER",     l2: "INTIMATES",     sub: "Precision-cut contours crafted in Dhaka with high-recovery technical stretch and flatlock discipline." },
        { tag: "HARNESS",     l1: "HARNESS",     l2: "GEOMETRY",      sub: "Architectural strapping paired with 316L surgical stainless hardware—zero zinc alloy, zero shortcuts." },
        { tag: "CONTOUR",     l1: "KINETIC",     l2: "CONTOUR",       sub: "Built for movement. Every seam tension-tested from master block to final silhouette." },
        { tag: "PRECISION",   l1: "ZERO",        l2: "DEVIATION",     sub: "±1.2mm stitch tolerance across every drop. Engineered like industrial hardware, worn like skin." },
        { tag: "NOCTURNE",    l1: "MIDNIGHT",    l2: "SILHOUETTE",    sub: "Obsidian-first palettes designed for high-contrast editorial presence and after-hours motion." },
        { tag: "TEXTILE",     l1: "HEAVYWEIGHT", l2: "COMBED COTTON", sub: "220–300 GSM combed cotton blanks and dual-tone garment dyes produced directly on our Dhaka floor." },
        { tag: "HARDWARE",    l1: "SURGICAL",    l2: "316L STEEL",    sub: "Full-grain vegetable-tanned leather accents fused with solid brass and marine-grade steel clasps." },
        { tag: "DROP",        l1: "RAWx",        l2: "DIRECT DROP",   sub: "Skip five layers of global markup. Commission or shop straight from the HANDS & HEAD production line." }
      ]
    },
    b2b: {
      mode: "b2b",
      badge: "RAWx // B2B WHOLESALE TERMINAL",
      ctaPrimary: "OPEN WHOLESALE DESK ↓",
      ctaSecondaryText: "INSPECT ARCHIVE →",
      ctaSecondaryHref: "index-about.html",
      specs: [
        ["MOQ", "120 PCS / STYLE"],
        ["PROTOTYPE", "72 HOURS"],
        ["LEAD TIME", "25-35 DAYS"],
        ["TERMS", "FOB / EXW"]
      ],
      slides: [
        { tag: "OEM",         l1: "DHAKA TO GLOBAL", l2: "OEM ENGINE",     sub: "Factory-direct intimates, technical bodywear, and full-grain leather hardware built for global brands." },
        { tag: "MOQ 120",     l1: "MOQ 120 PCS",     l2: "FACTORY DIRECT", sub: "Low-barrier commercial minimums designed for emerging labels and rapid capsule validation." },
        { tag: "72H PROTO",   l1: "72-HOUR",         l2: "PROTOTYPE",      sub: "From tech-pack or reference frame to physical Dhaka sample in three days flat." },
        { tag: "QA SPEC",     l1: "PRECISION",       l2: "±1.2MM SPEC",    sub: "Three-checkpoint physical QA protocol covering pattern nesting, hardware pull-tests, and seam integrity." },
        { tag: "PRIVATE",     l1: "PRIVATE",         l2: "LABEL SCALE",    sub: "Swap fabrics, trims, 316L hardware, and woven branding per purchase order without rebuilding blocks." },
        { tag: "LEATHER",     l1: "FULL-GRAIN",      l2: "LEATHER FLOOR",  sub: "Genuine cowhide and buffalo hide leather goods—zero synthetic PU, zero compromise on export grade." },
        { tag: "EXPORT",      l1: "EXPORT",          l2: "COMPLIANCE",     sub: "25+ years of Bangladesh RMG and leather export execution trusted across Japan, Europe, and North America." },
        { tag: "LOGISTICS",   l1: "FOB / EXW",       l2: "DISPATCH",       sub: "Transparent landed costing with rapid Dhaka air-freight sampling and container-ready bulk dispatch." },
        { tag: "SYSTEMS",     l1: "HANDS & HEAD",    l2: "INFRASTRUCTURE", sub: "Direct factory floor access without broker friction. Pull specs, pin frames, and commission immediately." }
      ]
    },
    archive: {
      mode: "archive",
      badge: "RAWx // LIVING ARCHIVE & VAULT",
      ctaPrimary: "BROWSE 609+ FRAMES ↓",
      ctaSecondaryText: "D2C STOREFRONT →",
      ctaSecondaryHref: "index.html",
      specs: [
        ["INDEX", "609+ FRAMES"],
        ["ORIGIN", "DHAKA, BD"],
        ["SYNC", "LIVE ASSETS"],
        ["STATUS", "ACTIVE VAULT"]
      ],
      slides: [
        { tag: "VAULT",       l1: "RAWx ARCHIVE", l2: "LIVING VAULT",   sub: "Every frame below is a live production specimen—inspect silhouette engineering or pull factory specs directly." },
        { tag: "609+ INDEX",  l1: "609+ FRAMES",  l2: "MASTER INDEX",   sub: "Searchable visual ledger spanning two-piece sets, activewear, bodysuits, harnesses, and intimates." },
        { tag: "PATTERNS",    l1: "PATTERN",      l2: "ENGINEERING",    sub: "Master blocks graded for global fit profiles with zero-deviation CAD nesting." },
        { tag: "MATERIALS",   l1: "MATERIAL",     l2: "LIBRARY",        sub: "Archived textile weights, matte microfibers, full-grain hides, and surgical steel trim references." },
        { tag: "MOTION",      l1: "MOTION",       l2: "STUDIES",        sub: "Real-time video reels demonstrating drape, recovery, and silhouette tension under studio lighting." },
        { tag: "SPECIMENS",   l1: "ATELIER",      l2: "SPECIMENS",      sub: "Pin any reference frame to your procurement board to generate instant production briefs." },
        { tag: "HERITAGE",    l1: "DHAKA",        l2: "ORIGIN 2006",    sub: "Two decades of HANDS & HEAD manufacturing intelligence distilled into one unified visual archive." },
        { tag: "TECH-PACK",   l1: "TECH-PACK",    l2: "BLUEPRINTS",     sub: "Convert archived visual studies into actionable BOMs, stitch maps, and 72-hour physical samples." },
        { tag: "REEL VAULT",  l1: "INFINITE",     l2: "REEL VAULT",     sub: "Continuous cinema playback across 100+ saved studio reels—zero dead ends, zero static brochure feel." }
      ]
    }
  };

  function detectPageKey() {
    var p = (window.location.pathname || "").toLowerCase();
    if (p.indexOf("index-b2b") !== -1) return "b2b";
    if (p.indexOf("index-about") !== -1) return "archive";
    return "d2c";
  }

  function scrambleText(el, finalText) {
    if (!el) return;
    if (el.__rxhTimer) clearInterval(el.__rxhTimer);
    var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//#-_";
    var frame = 0;
    var total = 18;
    el.__rxhTimer = setInterval(function () {
      var out = "";
      for (var i = 0; i < finalText.length; i++) {
        if (finalText[i] === " " || finalText[i] === "-" || finalText[i] === "/") {
          out += finalText[i];
        } else if (i < (frame / total) * finalText.length) {
          out += finalText[i];
        } else {
          out += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      el.textContent = out;
      frame++;
      if (frame > total) {
        clearInterval(el.__rxhTimer);
        el.textContent = finalText;
      }
    }, 24);
  }

  function measureFixedHeaderHeight() {
    var maxBottom = 0;
    document.querySelectorAll("header, nav, .top-nav, .global-nav, .switcher-bar").forEach(function (el) {
      var st = window.getComputedStyle(el);
      if (st.position === "fixed" || st.position === "sticky") {
        var r = el.getBoundingClientRect();
        if (r.top <= 40 && r.height > 10 && r.height < 180) {
          if (r.bottom > maxBottom) maxBottom = r.bottom;
        }
      }
    });
    return maxBottom > 20 ? Math.ceil(maxBottom + 18) : 28;
  }

  function mountHero() {
    if (!document.body || document.getElementById("rawx-cinema-hero")) return;
    var key = detectPageKey();
    var cfg = PAGES[key];

    var hero = document.createElement("section");
    hero.id = "rawx-cinema-hero";
    hero.setAttribute("data-rxh-mode", cfg.mode);
    hero.style.setProperty("--rxh-dur", (SLIDE_MS / 1000) + "s");

    var filmstripHtml = cfg.slides.map(function (s, i) {
      var num = String(i + 1).padStart(2, "0");
      return '<button type="button" class="rxh-ch-btn' + (i === 0 ? " is-active" : "") + '" data-rxh-slide="' + i + '">' +
        '<span class="rxh-ch-num">' + num + '</span>' +
        '<span class="rxh-ch-lbl">' + s.tag + '</span>' +
        '<span class="rxh-ch-prog"></span>' +
      '</button>';
    }).join("");

    var specsHtml = cfg.specs.map(function (s) {
      return '<div class="rxh-spec-item"><span class="rxh-spec-label">' + s[0] + '</span><span class="rxh-spec-val">' + s[1] + '</span></div>';
    }).join("");

    hero.innerHTML =
      '<div class="rxh-bg-wrap">' +
        '<video class="rxh-bg-layer" id="rxh-vid-a" muted loop playsinline preload="auto"></video>' +
        '<video class="rxh-bg-layer" id="rxh-vid-b" muted loop playsinline preload="auto"></video>' +
        '<img class="rxh-bg-layer" id="rxh-img-fb" alt="RAWx Cinema Frame" />' +
      '</div>' +
      '<div class="rxh-bg-overlay"></div>' +
      '<div class="rxh-top">' +
        '<div class="rxh-live-pill"><span class="rxh-dot"></span><span>' + cfg.badge + '</span></div>' +
        '<div class="rxh-top-controls">' +
          '<button type="button" class="rxh-mini-btn" id="rxh-prev">◀</button>' +
          '<button type="button" class="rxh-mini-btn" id="rxh-playpause">❚❚</button>' +
          '<button type="button" class="rxh-mini-btn" id="rxh-next">▶</button>' +
          '<button type="button" class="rxh-mini-btn" id="rxh-shuffle">SHUFFLE VID ↻</button>' +
          '<button type="button" class="rxh-mini-btn" id="rxh-sound">MUTE</button>' +
          '<button type="button" class="rxh-mini-btn" id="rxh-toggle-btn">HIDE HERO</button>' +
        '</div>' +
      '</div>' +
      '<div class="rxh-stage">' +
        '<div class="rxh-kicker"><span class="rxh-slide-counter" id="rxh-counter">01 / 09</span><span id="rxh-kicker-txt">' + cfg.slides[0].tag + ' // DHAKA STUDIO</span></div>' +
        '<h1 class="rxh-title">' +
          '<span class="rxh-line"><span class="rxh-line-inner" id="rxh-t1">' + cfg.slides[0].l1 + '</span></span>' +
          '<span class="rxh-line"><span class="rxh-line-inner" id="rxh-t2">' + cfg.slides[0].l2 + '</span></span>' +
        '</h1>' +
        '<p class="rxh-sub" id="rxh-sub">' + cfg.slides[0].sub + '</p>' +
        '<div class="rxh-cta-row">' +
          '<button type="button" class="rxh-cta rxh-primary" id="rxh-scroll-down">' + cfg.ctaPrimary + '</button>' +
          '<a class="rxh-cta" href="' + cfg.ctaSecondaryHref + '">' + cfg.ctaSecondaryText + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="rxh-filmstrip" id="rxh-filmstrip">' + filmstripHtml + '</div>' +
      '<div class="rxh-footer">' +
        '<div class="rxh-specs">' + specsHtml + '</div>' +
        '<div class="rxh-portals">' +
          '<a class="rxh-portal-link' + (key === "d2c" ? " is-current" : "") + '" href="index.html">01 D2C</a>' +
          '<a class="rxh-portal-link' + (key === "b2b" ? " is-current" : "") + '" href="index-b2b.html">02 WHOLESALE</a>' +
          '<a class="rxh-portal-link' + (key === "archive" ? " is-current" : "") + '" href="index-about.html">03 ARCHIVE</a>' +
        '</div>' +
      '</div>';

    var topNav = document.querySelector("header, nav, .top-nav, .global-nav, .switcher-bar");
    if (topNav && topNav.parentNode === document.body) {
      topNav.insertAdjacentElement("afterend", hero);
    } else {
      document.body.insertBefore(hero, document.body.firstChild);
    }

    // Auto-clear fixed header height so top bar never clips hero telemetry
    var topPad = measureFixedHeaderHeight();
    hero.style.setProperty("--rxh-top-pad", topPad + "px");

    var vidA = document.getElementById("rxh-vid-a");
    var vidB = document.getElementById("rxh-vid-b");
    var imgFb = document.getElementById("rxh-img-fb");
    var activeSlot = "a";

    var t1 = document.getElementById("rxh-t1");
    var t2 = document.getElementById("rxh-t2");
    var subEl = document.getElementById("rxh-sub");
    var counterEl = document.getElementById("rxh-counter");
    var kickerEl = document.getElementById("rxh-kicker-txt");
    var chButtons = Array.from(hero.querySelectorAll(".rxh-ch-btn"));

    var state = {
      idx: 0,
      paused: false,
      muted: true,
      timer: null,
      videos: [],
      images: [],
      pageOffset: key === "d2c" ? 0 : key === "b2b" ? 9 : 18,
      vidSalt: 0
    };

    function playMediaForSlide(slideIdx) {
      if (state.videos.length > 0) {
        var vIdx = (state.pageOffset + slideIdx + state.vidSalt) % state.videos.length;
        var rawUrl = state.videos[vIdx];
        var safeUrl = encodeURI(rawUrl);

        var nextVid = activeSlot === "a" ? vidB : vidA;
        var currVid = activeSlot === "a" ? vidA : vidB;

        nextVid.muted = state.muted;
        nextVid.src = safeUrl;
        nextVid.load();

        var reveal = function () {
          nextVid.classList.add("is-active");
          currVid.classList.remove("is-active");
          imgFb.classList.remove("is-active");
          activeSlot = activeSlot === "a" ? "b" : "a";
          setTimeout(function () { try { currVid.pause(); } catch (e) {} }, 900);
        };

        nextVid.oncanplay = function () {
          nextVid.oncanplay = null;
          nextVid.play().then(reveal).catch(reveal);
        };
        nextVid.onerror = function () {
          if (state.images.length) {
            imgFb.src = encodeURI(state.images[slideIdx % state.images.length]);
            imgFb.classList.add("is-active");
          }
        };
        nextVid.play().catch(function () {});
      } else if (state.images.length > 0) {
        imgFb.src = encodeURI(state.images[(state.pageOffset + slideIdx) % state.images.length]);
        imgFb.classList.add("is-active");
      }
    }

    function restartTimer() {
      if (state.timer) clearInterval(state.timer);
      if (state.paused) return;
      state.timer = setInterval(function () {
        goToSlide((state.idx + 1) % 9);
      }, SLIDE_MS);
    }

    function goToSlide(newIdx) {
      state.idx = ((newIdx % 9) + 9) % 9;
      var s = cfg.slides[state.idx];

      counterEl.textContent = String(state.idx + 1).padStart(2, "0") + " / 09";
      kickerEl.textContent = s.tag + " // " + cfg.mode.toUpperCase() + " REEL";
      subEl.textContent = s.sub;

      t1.classList.remove("is-entering");
      t2.classList.remove("is-entering");
      void t1.offsetWidth;
      t1.classList.add("is-entering");
      t2.classList.add("is-entering");
      scrambleText(t1, s.l1);
      setTimeout(function () { scrambleText(t2, s.l2); }, 110);

      chButtons.forEach(function (btn, i) {
        btn.classList.remove("is-active");
        if (i === state.idx) {
          void btn.offsetWidth;
          btn.classList.add("is-active");
        }
      });

      playMediaForSlide(state.idx);
      restartTimer();
    }

    // Wire filmstrip buttons
    chButtons.forEach(function (btn, i) {
      btn.onclick = function () { goToSlide(i); };
    });

    // Wire top controls
    document.getElementById("rxh-prev").onclick = function () { goToSlide(state.idx - 1); };
    document.getElementById("rxh-next").onclick = function () { goToSlide(state.idx + 1); };

    var ppBtn = document.getElementById("rxh-playpause");
    ppBtn.onclick = function () {
      state.paused = !state.paused;
      hero.classList.toggle("is-paused", state.paused);
      ppBtn.textContent = state.paused ? "▶" : "❚❚";
      ppBtn.classList.toggle("is-on", state.paused);
      var curr = activeSlot === "a" ? vidA : vidB;
      if (state.paused) {
        if (state.timer) clearInterval(state.timer);
        try { curr.pause(); } catch (e) {}
      } else {
        try { curr.play().catch(function () {}); } catch (e) {}
        restartTimer();
      }
    };

    document.getElementById("rxh-shuffle").onclick = function () {
      state.vidSalt += Math.max(1, Math.floor(Math.random() * 17));
      playMediaForSlide(state.idx);
      scrambleText(t2, cfg.slides[state.idx].l2);
    };

    var soundBtn = document.getElementById("rxh-sound");
    soundBtn.onclick = function () {
      state.muted = !state.muted;
      vidA.muted = state.muted;
      vidB.muted = state.muted;
      soundBtn.textContent = state.muted ? "MUTE" : "SOUND ON";
      soundBtn.classList.toggle("is-on", !state.muted);
    };

    var toggleBtn = document.getElementById("rxh-toggle-btn");
    toggleBtn.onclick = function () {
      var collapsed = hero.classList.toggle("rxh-collapsed");
      toggleBtn.textContent = collapsed ? "SHOW HERO" : "HIDE HERO";
    };

    document.getElementById("rxh-scroll-down").onclick = function () {
      var nextEl = hero.nextElementSibling;
      if (nextEl) nextEl.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollBy({ top: hero.offsetHeight, behavior: "smooth" });
    };

    // Title hover scramble
    t1.addEventListener("mouseenter", function () { scrambleText(t1, cfg.slides[state.idx].l1); });
    t2.addEventListener("mouseenter", function () { scrambleText(t2, cfg.slides[state.idx].l2); });

    // Mouse Parallax Spotlight
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var xPct = ((e.clientX - r.left) / r.width) * 100;
      var yPct = ((e.clientY - r.top) / r.height) * 100;
      hero.style.setProperty("--rxh-mx", xPct.toFixed(1) + "%");
      hero.style.setProperty("--rxh-my", yPct.toFixed(1) + "%");
      hero.style.setProperty("--rxh-px", ((xPct - 50) * -0.22).toFixed(1) + "px");
      hero.style.setProperty("--rxh-py", ((yPct - 50) * -0.22).toFixed(1) + "px");
    });

    // Keyboard Left/Right arrows when hero is visible
    window.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;
      if (window.scrollY > hero.offsetHeight * 0.75) return;
      if (e.key === "ArrowRight") goToSlide(state.idx + 1);
      else if (e.key === "ArrowLeft") goToSlide(state.idx - 1);
    });

    // Load saved video/image pool and boot Slide 01
    fetch("/rawx-hero/hero-media.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data) {
          state.videos = Array.isArray(data.videos) ? data.videos : [];
          state.images = Array.isArray(data.images) ? data.images : [];
        }
        goToSlide(0);
      })
      .catch(function () { goToSlide(0); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountHero, { once: true });
  } else {
    mountHero();
  }
})();
