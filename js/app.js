/**
 * DISENTANGLE LAB — Flat Stat Poster Interactive Controller
 * - Native prefers-color-scheme dark mode with manual toggle override
 * - Bilingual ES/EN switcher
 * - Deterministic seeded pixel-grid motif (knots on cords) — action-only toggle
 * - Semantic 4-color line mapping across stat blocks, tracks, and B&W list markers
 */

(function () {
  "use strict";

  const DATA = window.DISENTANGLE_DATA;
  if (!DATA) return;

  const LANG_KEY = "disentangle_lab_lang";
  const THEME_KEY = "disentangle_lab_theme";
  const ACCENT_COLORS = ["#2E9E6B", "#2F6FDE", "#FFB800", "#FF3D8B"];

  const savedLang = localStorage.getItem(LANG_KEY);
  let currentLang = savedLang === "en" || savedLang === "es" ? savedLang : "en";

  const darkSchemeQuery = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;
  const savedTheme = localStorage.getItem(THEME_KEY);
  let explicitTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : null;

  let currentExpFilter = "all";
  let currentPubFilter = "all";
  let currentPubSearch = "";
  let manualGridLock = false;

  // DOM References
  const langButtons = document.querySelectorAll("[data-lang]");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  const motifSvg = document.getElementById("motif-svg");
  const motifToggle = document.getElementById("motif-toggle");
  const svgStateText = document.getElementById("svg-state-text");

  const expFilters = document.getElementById("exp-filters");
  const expList = document.getElementById("exp-list");
  const researchGrid = document.getElementById("research-grid");
  const pubFilters = document.getElementById("pub-filters");
  const pubSearch = document.getElementById("pub-search");
  const pubList = document.getElementById("pub-list");
  const artifactsTbody = document.getElementById("artifacts-tbody");
  const charterPrinciples = document.getElementById("charter-principles");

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

  // Deterministic PRNG (Mulberry32) so pixel grids render identically on every load
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let res = Math.imul(a ^ (a >>> 15), 1 | a);
      res = (res + Math.imul(res ^ (res >>> 7), 61 | res)) ^ res;
      return ((res ^ (res >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Populate seeded knot-on-cords pixel textures inside color blocks
  function populateKnotTextures(root) {
    const scope = root || document;
    const ns = "http://www.w3.org/2000/svg";
    scope.querySelectorAll(".knot-texture").forEach((svg) => {
      if (svg.childNodes.length > 0) return;
      const seed = Number(svg.getAttribute("data-seed")) || 42;
      const rand = mulberry32(seed);
      const cols = 12;
      const rows = 10;
      const cellW = 200 / cols;
      const cellH = 200 / rows;

      for (let c = 0; c < cols; c++) {
        const x = Math.round(c * cellW + cellW / 2);
        const line = document.createElementNS(ns, "line");
        line.setAttribute("x1", String(x));
        line.setAttribute("y1", "0");
        line.setAttribute("x2", String(x));
        line.setAttribute("y2", "200");
        line.setAttribute("stroke", "currentColor");
        line.setAttribute("stroke-width", "1");
        line.setAttribute("opacity", "0.45");
        svg.appendChild(line);

        for (let r = 0; r < rows; r++) {
          if (rand() < 0.24) {
            const rect = document.createElementNS(ns, "rect");
            rect.setAttribute("x", String(x - 3));
            rect.setAttribute("y", String(Math.round(r * cellH + cellH / 2 - 3)));
            rect.setAttribute("width", "6");
            rect.setAttribute("height", "6");
            rect.setAttribute("fill", "currentColor");
            svg.appendChild(rect);
          }
        }
      }
    });
  }

  // Action-only seeded knot-on-cords visualization (Plate 01)
  function renderMotifPlate() {
    if (!motifSvg) return;
    const ns = "http://www.w3.org/2000/svg";

    // Preserve accessibility title/desc while redrawing geometry
    Array.from(motifSvg.children).forEach((child) => {
      const tag = child.tagName.toLowerCase();
      if (tag !== "title" && tag !== "desc") {
        motifSvg.removeChild(child);
      }
    });

    const rand = mulberry32(42);
    const cords = 15;
    const padX = 24;
    const spanX = 420 - padX * 2;
    const spacing = spanX / (cords - 1);

    // Primary horizontal cord
    const mainCord = document.createElementNS(ns, "line");
    mainCord.setAttribute("x1", "16");
    mainCord.setAttribute("y1", "26");
    mainCord.setAttribute("x2", "404");
    mainCord.setAttribute("y2", "26");
    mainCord.setAttribute("stroke", "currentColor");
    mainCord.setAttribute("stroke-width", "2");
    motifSvg.appendChild(mainCord);

    // Optional orthogonal row guides when resolved
    if (manualGridLock) {
      for (let row = 0; row < 5; row++) {
        const gy = 52 + row * 34;
        const guide = document.createElementNS(ns, "line");
        guide.setAttribute("x1", "16");
        guide.setAttribute("y1", String(gy));
        guide.setAttribute("x2", "404");
        guide.setAttribute("y2", String(gy));
        guide.setAttribute("stroke", "currentColor");
        guide.setAttribute("stroke-width", "1");
        guide.setAttribute("opacity", "0.22");
        motifSvg.appendChild(guide);
      }
    }

    for (let i = 0; i < cords; i++) {
      const x = Math.round(padX + i * spacing);
      const rawLen = 96 + Math.floor(rand() * 96);
      const cordLen = manualGridLock ? 176 : rawLen;

      const cord = document.createElementNS(ns, "line");
      cord.setAttribute("x1", String(x));
      cord.setAttribute("y1", "26");
      cord.setAttribute("x2", String(x));
      cord.setAttribute("y2", String(26 + cordLen));
      cord.setAttribute("stroke", "currentColor");
      cord.setAttribute("stroke-width", "1.4");
      cord.setAttribute("opacity", manualGridLock ? "0.35" : "0.75");
      motifSvg.appendChild(cord);

      const knots = 2 + Math.floor(rand() * 4);
      for (let k = 0; k < knots; k++) {
        const yRaw = 46 + Math.floor(rand() * (rawLen - 28));
        const yGrid = 52 + k * 34;
        const y = manualGridLock ? yGrid : yRaw;

        const sq = document.createElementNS(ns, "rect");
        sq.setAttribute("x", String(x - 4.5));
        sq.setAttribute("y", String(y - 4.5));
        sq.setAttribute("width", "9");
        sq.setAttribute("height", "9");
        sq.setAttribute("fill", k === 0 ? ACCENT_COLORS[i % 4] : "currentColor");
        motifSvg.appendChild(sq);
      }
    }

    if (svgStateText) {
      svgStateText.textContent = manualGridLock
        ? t("figure.stateResolved")
        : t("figure.label");
    }
  }

  // Semantic color mapping (reused across all lists & tables)
  function getCategoryColorClass(category) {
    switch (category) {
      case "khipu":
        return "color-sq--khipu";
      case "low-resource":
        return "color-sq--lang";
      case "glyphs":
      case "llm":
        return "color-sq--tok";
      default:
        return "color-sq--papers";
    }
  }

  function inferColorClassFromText(text) {
    const s = String(text || "").toLowerCase();
    if (s.includes("khipu")) return "color-sq--khipu";
    if (s.includes("kv-cache") || s.includes("tok") || s.includes("hierotok") || s.includes("llm")) {
      return "color-sq--tok";
    }
    if (
      s.includes("puquina") ||
      s.includes("mochica") ||
      s.includes("cholon") ||
      s.includes("sechura") ||
      s.includes("quechua") ||
      s.includes("egyptian")
    ) {
      return "color-sq--lang";
    }
    return "color-sq--papers";
  }

  function getEffectiveTheme() {
    if (explicitTheme) return explicitTheme;
    return darkSchemeQuery && darkSchemeQuery.matches ? "dark" : "light";
  }

  function applyTheme() {
    if (explicitTheme) {
      document.documentElement.setAttribute("data-theme", explicitTheme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    if (themeToggle) {
      const isDark = getEffectiveTheme() === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", t("theme.ariaLabel"));
      themeToggle.textContent = isDark ? t("theme.toLight") : t("theme.toDark");
    }
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== key) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (val !== key) el.innerHTML = val;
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
    renderMotifPlate();
  }

  /* 01 — Experiment Log (B&W + small semantic color square per line) */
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
        const sqClass = inferColorClassFromText(`${exp.repoUrl} ${exp.title.en}`);
        return `
          <article class="exp-card">
            <div class="exp-top-row">
              <span class="exp-id-wrap">
                <span class="color-sq ${sqClass}" aria-hidden="true"></span>
                <span class="exp-id-date">${escapeHtml(exp.id)} · ${escapeHtml(exp.date)}</span>
              </span>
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

  /* 02 — Research Lines (One flat semantic color block per line) */
  function renderResearchLines() {
    if (!researchGrid) return;

    const blockClasses = ["block-khipu", "block-lang", "block-tok"];
    const seeds = [505, 606, 707];

    researchGrid.innerHTML = DATA.researchLines
      .map((line, idx) => {
        const blockCls = blockClasses[idx] || "block-paper";
        const seed = seeds[idx] || 808;
        const tags = (line.tags[currentLang] || [])
          .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
          .join("");

        return `
          <article class="research-card ${blockCls}">
            <svg class="knot-texture" data-seed="${seed}" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true"></svg>
            <div>
              <div class="research-numeral">${escapeHtml(line.numeral)}</div>
              <h3>${escapeHtml(line.title[currentLang])}</h3>
              <p>${escapeHtml(line.description[currentLang])}</p>
            </div>
            <ul class="tag-list">${tags}</ul>
          </article>
        `;
      })
      .join("");

    populateKnotTextures(researchGrid);
  }

  /* 03 — Publications (Strict B&W + small semantic color square per line) */
  function renderPubFilters() {
    if (!pubFilters) return;

    const filters = [
      { id: "all", label: t("pub.filterAll"), sq: "" },
      { id: "khipu", label: t("pub.filterKhipu"), sq: "color-sq--khipu" },
      { id: "glyphs", label: t("pub.filterGlyphs"), sq: "color-sq--tok" },
      { id: "low-resource", label: t("pub.filterLowResource"), sq: "color-sq--lang" },
      { id: "llm", label: t("pub.filterLlm"), sq: "color-sq--tok" }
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
            ${f.sq ? `<span class="color-sq ${f.sq}" aria-hidden="true"></span>` : ""}
            <span>${escapeHtml(f.label)}</span>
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
        const sqClass = getCategoryColorClass(pub.category);
        return `
          <article class="pub-item" data-pub-id="${escapeHtml(pub.id)}">
            <div class="pub-meta-col">
              <div class="pub-year-row">
                <span class="color-sq ${sqClass}" aria-hidden="true"></span>
                <span class="pub-year">${escapeHtml(pub.year)}</span>
              </div>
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

  /* 04 — Repositories Table (Strict B&W + small semantic color square) */
  function renderArtifacts() {
    if (!artifactsTbody) return;

    artifactsTbody.innerHTML = DATA.artifacts
      .map((item) => {
        const sqClass = inferColorClassFromText(`${item.name} ${item.domain.en}`);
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
            <td>
              <span class="artifact-id-cell">
                <span class="color-sq ${sqClass}" aria-hidden="true"></span>
                <span class="mono-label">${escapeHtml(item.id)}</span>
              </span>
            </td>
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
    populateKnotTextures(document);
  }

  // Event Listeners (action-only interactions)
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
      const nextTheme = getEffectiveTheme() === "dark" ? "light" : "dark";
      explicitTheme = nextTheme;
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme();
    });
  }

  if (darkSchemeQuery && typeof darkSchemeQuery.addEventListener === "function") {
    darkSchemeQuery.addEventListener("change", () => {
      if (!explicitTheme) applyTheme();
    });
  }

  if (motifToggle) {
    motifToggle.addEventListener("click", () => {
      manualGridLock = !manualGridLock;
      motifToggle.setAttribute("aria-pressed", String(manualGridLock));
      motifToggle.textContent = manualGridLock ? t("figure.toggleReset") : t("figure.toggleGrid");
      renderMotifPlate();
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

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  renderAll();
})();
