/**
 * DISENTANGLE LAB — Technical Drawing Interactive Controller
 * - Scroll-driven "from knot to grid" Bezier interpolation
 * - Light / Inverted monochrome theme toggle
 * - Bilingual ES/EN switcher
 * - Experiment status log (in-progress / replicated / failed) & BibTeX citations
 */

(function () {
  "use strict";

  const DATA = window.DISENTANGLE_DATA;
  if (!DATA) return;

  const LANG_KEY = "disentangle_lab_lang";
  const THEME_KEY = "disentangle_lab_theme";

  const savedLang = localStorage.getItem(LANG_KEY);
  let currentLang = savedLang === "en" || savedLang === "es" ? savedLang : "en";

  const savedTheme = localStorage.getItem(THEME_KEY);
  let currentTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  let prefersReducedMotion = Boolean(reducedMotionQuery && reducedMotionQuery.matches);

  let currentExpFilter = "all";
  let currentPubFilter = "all";
  let currentPubSearch = "";
  let manualGridLock = false;
  let rafScheduled = false;

  // DOM References
  const siteHeader = document.getElementById("site-header");
  const langButtons = document.querySelectorAll("[data-lang]");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const motifToggle = document.getElementById("motif-toggle");
  const scrollReadout = document.getElementById("scroll-readout");
  const gridGuides = document.getElementById("grid-guides");
  const gridLabels = document.getElementById("grid-labels");
  const svgStateText = document.getElementById("svg-state-text");

  const expFilters = document.getElementById("exp-filters");
  const expList = document.getElementById("exp-list");
  const researchGrid = document.getElementById("research-grid");
  const pubFilters = document.getElementById("pub-filters");
  const pubSearch = document.getElementById("pub-search");
  const pubList = document.getElementById("pub-list");
  const artifactsTbody = document.getElementById("artifacts-tbody");
  const charterPrinciples = document.getElementById("charter-principles");

  // Scroll SVG thread geometry: [x0, y0, cx1, cy1, cx2, cy2, x1, y1]
  const THREADS = [
    {
      el: document.getElementById("thread-h0"),
      entangled: [40, 168, 120, 66, 285, 250, 384, 118],
      grid: [60, 84, 164, 84, 268, 84, 372, 84]
    },
    {
      el: document.getElementById("thread-h1"),
      entangled: [48, 102, 155, 240, 245, 86, 376, 212],
      grid: [60, 192, 164, 192, 268, 192, 372, 192]
    },
    {
      el: document.getElementById("thread-v1"),
      entangled: [118, 72, 72, 148, 148, 196, 86, 268],
      grid: [96, 84, 96, 144, 96, 204, 96, 264]
    },
    {
      el: document.getElementById("thread-v2"),
      entangled: [194, 64, 242, 134, 132, 206, 180, 268],
      grid: [164, 84, 164, 144, 164, 204, 164, 264]
    },
    {
      el: document.getElementById("thread-v3"),
      entangled: [216, 262, 190, 178, 282, 132, 248, 64],
      grid: [232, 84, 232, 144, 232, 204, 232, 264]
    },
    {
      el: document.getElementById("thread-v4"),
      entangled: [286, 66, 342, 138, 252, 212, 316, 268],
      grid: [300, 84, 300, 144, 300, 204, 300, 264]
    },
    {
      el: document.getElementById("thread-v5"),
      entangled: [358, 74, 310, 156, 386, 204, 342, 268],
      grid: [364, 84, 364, 144, 364, 204, 364, 264]
    }
  ];

  // Knot/Grid intersection squares: [cx, cy]
  const NODES = [
    { el: document.getElementById("node-1"), entangled: [108, 132], grid: [96, 138] },
    { el: document.getElementById("node-2"), entangled: [184, 162], grid: [164, 192] },
    { el: document.getElementById("node-3"), entangled: [230, 146], grid: [232, 138] },
    { el: document.getElementById("node-4"), entangled: [298, 186], grid: [300, 246] },
    { el: document.getElementById("node-5"), entangled: [352, 150], grid: [364, 192] }
  ];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    const dict = DATA.i18n[currentLang] || DATA.i18n.en;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function lerp(a, b, p) {
    return a + (b - a) * p;
  }

  function easeInOutCubic(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function getScrollProgress() {
    if (manualGridLock) return 1;
    if (prefersReducedMotion) return 0;
    const maxScroll = 320;
    const raw = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    return easeInOutCubic(raw);
  }

  function updateMotifSvg() {
    const p = getScrollProgress();

    THREADS.forEach((thread) => {
      if (!thread.el) return;
      const e = thread.entangled;
      const g = thread.grid;
      const x0 = lerp(e[0], g[0], p).toFixed(1);
      const y0 = lerp(e[1], g[1], p).toFixed(1);
      const cx1 = lerp(e[2], g[2], p).toFixed(1);
      const cy1 = lerp(e[3], g[3], p).toFixed(1);
      const cx2 = lerp(e[4], g[4], p).toFixed(1);
      const cy2 = lerp(e[5], g[5], p).toFixed(1);
      const x1 = lerp(e[6], g[6], p).toFixed(1);
      const y1 = lerp(e[7], g[7], p).toFixed(1);
      thread.el.setAttribute("d", `M ${x0} ${y0} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x1} ${y1}`);
    });

    NODES.forEach((node) => {
      if (!node.el) return;
      const cx = lerp(node.entangled[0], node.grid[0], p);
      const cy = lerp(node.entangled[1], node.grid[1], p);
      node.el.setAttribute("x", (cx - 4).toFixed(1));
      node.el.setAttribute("y", (cy - 4).toFixed(1));
    });

    if (gridGuides) {
      gridGuides.setAttribute("opacity", (0.14 + 0.28 * p).toFixed(2));
    }

    if (gridLabels) {
      const labelOpacity = Math.max(0, (p - 0.35) / 0.65);
      gridLabels.setAttribute("opacity", labelOpacity.toFixed(2));
    }

    if (scrollReadout) {
      scrollReadout.textContent = `${Math.round(p * 100)}%`;
    }

    if (svgStateText) {
      svgStateText.textContent = p >= 0.95 ? t("figure.stateResolved") : t("figure.stateEntangled");
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    if (themeToggle) {
      const isDark = currentTheme === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", t("theme.ariaLabel"));
      themeToggle.textContent = isDark ? t("theme.toLight") : t("theme.toDark");
    }
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria-label");
      el.setAttribute("aria-label", t(key));
    });

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === currentLang;
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (motifToggle) {
      motifToggle.textContent = manualGridLock ? t("figure.toggleReset") : t("figure.toggleGrid");
    }

    applyTheme();
    updateMotifSvg();
  }

  /* 01 — Experiment Log */
  function getStatusMeta(status) {
    switch (status) {
      case "replicated":
        return { label: t("exp.statusReplicated"), css: "status-badge--replicated" };
      case "failed":
        return { label: t("exp.statusFailed"), css: "status-badge--failed" };
      case "in-progress":
      default:
        return { label: t("exp.statusInProgress"), css: "status-badge--in-progress" };
    }
  }

  function renderExperimentFilters() {
    if (!expFilters) return;

    const filters = [
      { id: "all", label: t("exp.filterAll") },
      { id: "in-progress", label: t("exp.filterInProgress") },
      { id: "replicated", label: t("exp.filterReplicated") },
      { id: "failed", label: t("exp.filterFailed") }
    ];

    expFilters.innerHTML = filters
      .map(
        (f) => `
          <button
            type="button"
            class="filter-btn"
            data-exp-filter="${escapeHtml(f.id)}"
            aria-pressed="${f.id === currentExpFilter}"
          >
            ${escapeHtml(f.label)}
          </button>
        `
      )
      .join("");

    expFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentExpFilter = btn.getAttribute("data-exp-filter") || "all";
        renderExperimentFilters();
        renderExperiments();
      });
    });
  }

  function renderExperiments() {
    if (!expList) return;

    const items = (DATA.experiments || []).filter(
      (exp) => currentExpFilter === "all" || exp.status === currentExpFilter
    );

    if (items.length === 0) {
      expList.innerHTML = `<div class="empty-state">${escapeHtml(t("exp.empty"))}</div>`;
      return;
    }

    expList.innerHTML = items
      .map((exp) => {
        const badge = getStatusMeta(exp.status);
        return `
          <article class="exp-card">
            <div class="exp-top-row">
              <span class="exp-id-date">${escapeHtml(exp.id)} · ${escapeHtml(exp.date)}</span>
              <span class="status-badge ${escapeHtml(badge.css)}">${escapeHtml(badge.label)}</span>
            </div>
            <h3 class="exp-title">${escapeHtml(exp.title[currentLang])}</h3>
            <p class="exp-summary">${escapeHtml(exp.summary[currentLang])}</p>
            <div class="exp-decision">
              <span class="exp-decision-label">${escapeHtml(t("exp.decisionLabel"))}</span>
              <span>${escapeHtml(exp.decision[currentLang])}</span>
            </div>
            <a
              href="${escapeHtml(exp.repoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="exp-repo-link"
            >
              ${escapeHtml(t("exp.repoLink"))}
            </a>
          </article>
        `;
      })
      .join("");
  }

  /* 02 — Research Lines */
  function renderResearchLines() {
    if (!researchGrid) return;

    researchGrid.innerHTML = DATA.researchLines
      .map((line) => {
        const tags = (line.tags[currentLang] || [])
          .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
          .join("");

        return `
          <article class="research-card">
            <div>
              <div class="research-numeral">[${escapeHtml(line.numeral)}]</div>
              <h3>${escapeHtml(line.title[currentLang])}</h3>
              <p>${escapeHtml(line.description[currentLang])}</p>
            </div>
            <ul class="tag-list">${tags}</ul>
          </article>
        `;
      })
      .join("");
  }

  /* 03 — Publications */
  function renderPubFilters() {
    if (!pubFilters) return;

    const filters = [
      { id: "all", label: t("pub.filterAll") },
      { id: "khipu", label: t("pub.filterKhipu") },
      { id: "glyphs", label: t("pub.filterGlyphs") },
      { id: "low-resource", label: t("pub.filterLowResource") },
      { id: "llm", label: t("pub.filterLlm") }
    ];

    pubFilters.innerHTML = filters
      .map(
        (f) => `
          <button
            type="button"
            class="filter-btn"
            data-pub-filter="${escapeHtml(f.id)}"
            aria-pressed="${f.id === currentPubFilter}"
          >
            ${escapeHtml(f.label)}
          </button>
        `
      )
      .join("");

    pubFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPubFilter = btn.getAttribute("data-pub-filter") || "all";
        renderPubFilters();
        renderPublications();
      });
    });
  }

  function renderPublications() {
    if (!pubList) return;

    const query = currentPubSearch.trim().toLowerCase();
    const filtered = DATA.publications.filter((pub) => {
      const matchesCategory = currentPubFilter === "all" || pub.category === currentPubFilter;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        pub.year,
        pub.title[currentLang],
        pub.abstract[currentLang],
        pub.venue[currentLang],
        pub.kind[currentLang]
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      pubList.innerHTML = `<div class="empty-state">${escapeHtml(t("pub.empty"))}</div>`;
      return;
    }

    pubList.innerHTML = filtered
      .map((pub) => {
        const panelId = `bibtex-${pub.id}`;
        return `
          <article class="pub-item" data-pub-id="${escapeHtml(pub.id)}">
            <div class="pub-meta-col">
              <span class="pub-year">${escapeHtml(pub.year)}</span>
              <span class="pub-kind">${escapeHtml(pub.kind[currentLang])}</span>
            </div>

            <div>
              <h3 class="pub-title">${escapeHtml(pub.title[currentLang])}</h3>
              <p class="pub-venue">${escapeHtml(pub.venue[currentLang])}</p>
              <p class="pub-abstract">${escapeHtml(pub.abstract[currentLang])}</p>

              <div class="pub-actions">
                <a
                  href="${escapeHtml(pub.url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="pub-action-link"
                >
                  <span>${escapeHtml(t("pub.readNote"))}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  class="pub-action-btn"
                  data-toggle-bibtex="${escapeHtml(panelId)}"
                  aria-expanded="false"
                  aria-controls="${escapeHtml(panelId)}"
                >
                  ${escapeHtml(t("pub.citeBtn"))}
                </button>
              </div>

              <div class="pub-bibtex-panel" id="${escapeHtml(panelId)}" hidden>
                <div class="pub-bibtex-header">
                  <span class="mono-label">BibTeX</span>
                  <button
                    type="button"
                    class="pub-action-btn"
                    data-copy-bibtex="${escapeHtml(pub.id)}"
                  >
                    ${escapeHtml(t("pub.copyBtn"))}
                  </button>
                </div>
                <pre>${escapeHtml(pub.bibtex)}</pre>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    pubList.querySelectorAll("[data-toggle-bibtex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-toggle-bibtex");
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const isHidden = panel.hasAttribute("hidden");
        if (isHidden) {
          panel.removeAttribute("hidden");
          btn.setAttribute("aria-expanded", "true");
        } else {
          panel.setAttribute("hidden", "");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });

    pubList.querySelectorAll("[data-copy-bibtex]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pubId = btn.getAttribute("data-copy-bibtex");
        const pub = DATA.publications.find((item) => item.id === pubId);
        if (!pub) return;

        try {
          await navigator.clipboard.writeText(pub.bibtex);
          btn.textContent = t("pub.copiedBtn");
          setTimeout(() => {
            btn.textContent = t("pub.copyBtn");
          }, 1800);
        } catch (_err) {
          const range = document.createRange();
          const pre = btn.closest(".pub-bibtex-panel")?.querySelector("pre");
          if (pre) {
            range.selectNodeContents(pre);
            const sel = window.getSelection();
            sel?.removeAllRanges();
            sel?.addRange(range);
          }
        }
      });
    });
  }

  /* 04 — Repositories Table */
  function renderArtifacts() {
    if (!artifactsTbody) return;

    artifactsTbody.innerHTML = DATA.artifacts
      .map((item) => {
        const primaryLabel =
          item.sourceType === "hf" ? t("artifacts.openHf") : t("artifacts.openGithub");
        const doiLink = item.doiUrl
          ? `<a
                href="${escapeHtml(item.doiUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="artifact-link"
                title="${escapeHtml(item.doi || "")}"
              >
                ${escapeHtml(t("artifacts.openDoi"))}
              </a>`
          : "";
        const hfDoiLink = item.hfDoiUrl
          ? `<a
                href="${escapeHtml(item.hfDoiUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="artifact-link"
                title="${escapeHtml(item.hfDoi || "")}"
              >
                ${escapeHtml(t("artifacts.openHfDoi"))}
              </a>`
          : "";

        return `
          <tr>
            <td><span class="mono-label">${escapeHtml(item.id)}</span></td>
            <td><span class="artifact-name">${escapeHtml(item.name)}</span></td>
            <td>${escapeHtml(item.domain[currentLang])}</td>
            <td><span class="mono-label">${escapeHtml(item.license)}</span></td>
            <td>
              <div class="artifact-links">
                <a
                  href="${escapeHtml(item.url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="artifact-link"
                >
                  ${escapeHtml(primaryLabel)}
                </a>
                ${doiLink}
                ${hfDoiLink}
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  /* 05 — Practice */
  function renderCharterPrinciples() {
    if (!charterPrinciples) return;

    charterPrinciples.innerHTML = DATA.charterPrinciples
      .map(
        (p) => `
          <li>
            <span class="principle-title">${escapeHtml(p.title[currentLang])}</span>
            <p class="principle-desc">${escapeHtml(p.description[currentLang])}</p>
          </li>
        `
      )
      .join("");
  }

  function syncFooterConfigLinks() {
    const emailEl = document.querySelector('[data-i18n="footer.email"]');
    if (emailEl && DATA.config.contactEmail) {
      const prefix = currentLang === "es" ? "Contacto: " : "Contact: ";
      emailEl.textContent = `${prefix}${DATA.config.contactEmail}`;
      emailEl.setAttribute("href", `mailto:${DATA.config.contactEmail}`);
    }
  }

  function renderAll() {
    applyStaticTranslations();
    renderExperimentFilters();
    renderExperiments();
    renderResearchLines();
    renderPubFilters();
    renderPublications();
    renderArtifacts();
    renderCharterPrinciples();
    syncFooterConfigLinks();
  }

  // Event Listeners
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.getAttribute("data-lang");
      if (nextLang !== "es" && nextLang !== "en") return;
      if (nextLang === currentLang) return;
      currentLang = nextLang;
      localStorage.setItem(LANG_KEY, currentLang);
      renderAll();
    });
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      localStorage.setItem(THEME_KEY, currentTheme);
      applyTheme();
    });
  }

  if (motifToggle) {
    motifToggle.addEventListener("click", () => {
      manualGridLock = !manualGridLock;
      motifToggle.setAttribute("aria-pressed", String(manualGridLock));
      motifToggle.textContent = manualGridLock ? t("figure.toggleReset") : t("figure.toggleGrid");
      updateMotifSvg();
    });
  }

  if (pubSearch) {
    pubSearch.addEventListener("input", (event) => {
      currentPubSearch = event.target.value || "";
      renderPublications();
    });
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const willOpen = !mobileDrawer.classList.contains("is-open");
      mobileDrawer.classList.toggle("is-open", willOpen);
      menuToggle.setAttribute("aria-expanded", String(willOpen));
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", (event) => {
      prefersReducedMotion = event.matches;
      updateMotifSvg();
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (siteHeader) {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
      }
      if (!prefersReducedMotion && !rafScheduled) {
        rafScheduled = true;
        window.requestAnimationFrame(() => {
          updateMotifSvg();
          rafScheduled = false;
        });
      }
    },
    { passive: true }
  );

  // Seasonal Falling Snowballs Canvas
  const snowCanvas = document.getElementById("snow-canvas");
  let snowRafId = null;

  function initSnowfall() {
    if (!snowCanvas || !snowCanvas.getContext) return;
    const ctx = snowCanvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      snowCanvas.width = Math.floor(width * dpr);
      snowCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const flakeCount = Math.max(40, Math.min(85, Math.floor((width * height) / 22000)));
    const flakes = [];
    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.8 + Math.random() * 3.4,
        speedY: 0.45 + Math.random() * 0.95,
        driftAmp: 0.25 + Math.random() * 0.55,
        driftFreq: 0.006 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.45
      });
    }

    function drawFrame(step) {
      ctx.clearRect(0, 0, width, height);
      const isDark = currentTheme === "dark";

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (step) {
          f.y += f.speedY;
          f.phase += f.driftFreq;
          f.x += Math.sin(f.phase) * f.driftAmp;

          if (f.y - f.r > height) {
            f.y = -f.r * 2;
            f.x = Math.random() * width;
          }
          if (f.x < -f.r * 2) f.x = width + f.r * 2;
          if (f.x > width + f.r * 2) f.x = -f.r * 2;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = "rgba(255, 255, 255, " + f.alpha.toFixed(2) + ")";
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(186, 214, 242, " + (f.alpha * 0.85).toFixed(2) + ")";
          ctx.fill();
          ctx.strokeStyle = "rgba(125, 168, 212, " + (f.alpha * 0.45).toFixed(2) + ")";
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }
    }

    function tick() {
      if (prefersReducedMotion) {
        drawFrame(false);
        snowRafId = null;
        return;
      }
      drawFrame(true);
      snowRafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", () => {
      resize();
      if (prefersReducedMotion) drawFrame(false);
    });

    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", () => {
        if (snowRafId !== null) {
          window.cancelAnimationFrame(snowRafId);
          snowRafId = null;
        }
        tick();
      });
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        if (prefersReducedMotion) drawFrame(false);
      });
    }

    tick();
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderAll();
  initSnowfall();
})();
