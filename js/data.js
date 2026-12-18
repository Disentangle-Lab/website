/**
 * DISENTANGLE LAB — Verified Research Catalog, Experiment Log & Bilingual Data
 * All repositories, arXiv IDs, Zenodo DOIs, metrics, and contact details are sourced
 * from the Disentangle-Lab GitHub organization.
 */

window.DISENTANGLE_DATA = {
  config: {
    githubOrgUrl: "https://github.com/Disentangle-Lab",
    orcidUrl: "https://orcid.org/0009-0003-0749-4971",
    explorerUrl: "https://disentangle-lab.github.io/khipu-structural-graphs/",
    portfolioUrl: "https://mcontreras.space/",
    contactEmail: "research@disentanglelab.com"
  },

  i18n: {
    es: {
      "brand.sub": "Cuaderno de laboratorio · Técnico",
      "nav.experiments": "Cuaderno",
      "nav.research": "Líneas",
      "nav.publications": "Archivo",
      "nav.artifacts": "Repositorios",
      "nav.charter": "Práctica",

      "aria.mainNav": "Navegación principal",
      "aria.langSelector": "Selector de idioma",
      "aria.menuToggle": "Abrir o cerrar menú de navegación",
      "aria.expFilters": "Filtrar experimentos por estado",
      "aria.pubFilters": "Filtrar publicaciones por tema",

      "theme.toDark": "Tema oscuro",
      "theme.toLight": "Tema claro",
      "theme.ariaLabel": "Cambiar tema de color",

      "hero.badge": "SYS.01 · INVESTIGACIÓN",
      "hero.domainTag": "Grafos estructurales · Khipu · Lenguas de bajo recurso",
      "hero.title": "Desenredando los hilos de la <em>comunicación</em> humana.",
      "author.line": "Maria Contreras — investigadora independiente",
      "author.bio":
        "Arte, antropología e ingeniería de machine learning aplicadas a sistemas de registro antiguos y lenguas subrepresentadas.",
      "hero.lead":
        "Disentangle Lab investiga gramáticas estadísticas, grafos estructurales y modelos lingüísticos de bajos recursos mediante controles pareados, auditorías de datos y pre-registro abierto.",
      "hero.ctaPrimary": "Bitácora de experimentos",
      "hero.ctaGithub": "Organización en GitHub",
      "hero.meta1Label": "Corpus y alcance",
      "hero.meta1Value": "619 khipus (OKR/KFG) · Quechua · Puquina · Mochica · Cholón · Sechura · Egipcio Antiguo",
      "hero.meta2Label": "Archivo",
      "hero.meta2Value": "3 preprints en arXiv · 11 DOIs en Zenodo",
      "hero.meta3Label": "Ciencia abierta",
      "hero.meta3Value": "Código abierto · Pre-registro · Reproducible",
      "hero.stat1Kicker": "01 · KHIPUS",
      "hero.stat1Label": "Khipus (OKR/KFG · 54,403 cuerdas)",
      "hero.stat2Kicker": "02 · BAJO RECURSO",
      "hero.stat2Label": "Lenguas · Quechua, Puquina, Mochica, Cholón, Sechura, Egipcio",
      "hero.stat3Kicker": "03 · TOKENIZACIÓN",
      "hero.stat3Label": "PRPE MorphAcc · QuechuaTok",
      "hero.stat4Kicker": "04 · ARCHIVO",
      "hero.stat4Label": "3 preprints arXiv · 11 DOIs Zenodo",

      "figure.label": "FIG. 01 — DEL NUDO A LA GRILLA",
      "figure.toggleGrid": "Grilla",
      "figure.toggleReset": "Reiniciar",
      "figure.caption":
        "<strong>LÁMINA 01.</strong> Grilla de píxeles con semilla fija (nudos sobre cuerdas). Pulsa <em>Grilla</em> para alternar entre el estado anudado y el esquema ortogonal.",
      "figure.stateEntangled": "LÁMINA 01 · NUDO → GRILLA AL DESPLAZAR",
      "figure.stateResolved": "LÁMINA 01 · GRILLA ORTOGONAL RESUELTA",
      "figure.svgFooter": "DISENTANGLE LAB // TOPOLOGÍA A ESQUEMA ORTOGONAL",
      "figure.svgTitle": "Lámina técnica 01: de hilos entrelazados a grilla ortogonal",
      "figure.svgDesc":
        "Dibujo técnico monocromo que muestra siete cuerdas entrelazadas y cinco nodos de nudo que se alinean progresivamente en una grilla ortogonal coordenada de 4 filas (R0 a R3) por 5 columnas (C1 a C4 y Σ), ilustrando la transformación de una topología anudada en un esquema estructurado.",

      "exp.index": "01 — CUADERNO",
      "exp.marginTag": "NOTA DE MÉTODO",
      "exp.marginNote":
        "Resultados nulos y experimentos fallidos se documentan con el mismo rigor que los hallazgos replicados: cada fallo fija el siguiente diseño experimental.",
      "exp.title": "Índice de experimentos y decisiones",
      "exp.lead":
        "Registro verificado de pruebas en curso, replicaciones cruzadas e hipótesis descartadas extraídas directamente de los repositorios de Disentangle Lab.",
      "exp.filterAll": "Todos",
      "exp.filterInProgress": "En curso",
      "exp.filterReplicated": "Replicado",
      "exp.filterFailed": "Fallido",
      "exp.statusInProgress": "En curso",
      "exp.statusReplicated": "Replicado",
      "exp.statusFailed": "Fallido",
      "exp.decisionLabel": "Decisión / Aprendizaje",
      "exp.repoLink": "Ver repositorio ↗",
      "exp.empty": "No hay experimentos registrados bajo este estado.",

      "research.index": "02 — LÍNEAS",
      "research.marginTag": "ALCANCE",
      "research.marginNote":
        "De grafos de khipus (OKR/KFG) a tokenización morfológica (Quechua, Egipcio Antiguo) y compresión KV-cache multilingüe.",
      "research.title": "Ejes de investigación",
      "research.lead":
        "Programas activos en sistemas de registro antiguos, lenguas de bajos recursos e interpretabilidad de modelos de lenguaje.",

      "pub.index": "03 — ARCHIVO",
      "pub.marginTag": "PREPRINTS & DOIs",
      "pub.marginNote":
        "Preprints en arXiv y notas técnicas archivadas con DOI permanente en Zenodo.",
      "pub.title": "Publicaciones y notas técnicas",
      "pub.lead":
        "Preprints, auditorías de corpus y estudios reproducibles con enlace directo a arXiv, Zenodo y código fuente.",
      "pub.searchLabel": "Buscar publicaciones",
      "pub.searchPlaceholder": "Buscar título, DOI o tema...",
      "pub.filterAll": "Todas",
      "pub.filterKhipu": "Khipu",
      "pub.filterGlyphs": "Jeroglíficos",
      "pub.filterLowResource": "Bajo recurso",
      "pub.filterLlm": "KV-Cache / LLM",
      "pub.empty": "No se encontraron publicaciones que coincidan con el filtro actual.",
      "pub.citeBtn": "Citar (BibTeX)",
      "pub.copyBtn": "Copiar",
      "pub.copiedBtn": "Copiado ✓",
      "pub.readNote": "Ver artículo / DOI",

      "artifacts.index": "04 — REPOSITORIOS",
      "artifacts.marginTag": "CÓDIGO Y LICENCIAS",
      "artifacts.marginNote":
        "Los 10 repositorios de investigación en github.com/Disentangle-Lab cuentan con licencia abierta y DOI permanente en Zenodo (además de datasets y modelos abiertos en Hugging Face, cada uno con su DOI).",
      "artifacts.title": "Repositorios, licencias y exploradores",
      "artifacts.lead":
        "Código fuente abierto, paquetes instalables y visores interactivos publicados en GitHub Pages.",
      "artifacts.colId": "ID",
      "artifacts.colResource": "Repositorio",
      "artifacts.colDomain": "Alcance",
      "artifacts.colLicense": "Licencia",
      "artifacts.colLink": "Acceso y DOI",
      "artifacts.openGithub": "GitHub ↗",
      "artifacts.openHf": "Hugging Face ↗",
      "artifacts.openDoi": "DOI ↗",
    "artifacts.openHfDoi": "DOI HF ↗",

      "charter.index": "05 — PRÁCTICA",
      "charter.marginTag": "COMPLEMENTARIEDAD",
      "charter.marginNote":
        "Investigación independiente que dialoga y complementa la ingeniería de ML en industria.",
      "charter.title": "Investigación complementaria al ML en industria",
      "charter.lead":
        "Cómo el rigor experimental de Disentangle Lab y la práctica de ingeniería aplicada se fortalecen mutuamente.",
      "charter.p1":
        "Disentangle Lab funciona como un espacio de investigación independiente y abierto que complementa el trabajo diario en ingeniería de machine learning. Lejos de estar aislado de la industria, aplica la misma disciplina de evaluación, reproducibilidad y pruebas automatizadas a preguntas de largo aliento en lingüística de bajos recursos y arqueología computacional.",
      "charter.p2":
        "Estudiar dónde fallan los tokenizadores en quechua o egipcio antiguo, o cómo los sesgos de calibración del KV-cache degradan lenguas minorizadas, produce herramientas e intuiciones técnicas que revierten directamente en sistemas de ML más robustos e interpretables.",

      "footer.desc":
        "Investigación independiente liderada por Maria Contreras en grafos estructurales, sistemas de registro antiguos y lenguas de bajos recursos.",
      "footer.colLinks": "Enlaces verificados",
      "footer.portfolio": "Portafolio — Maria Contreras",
      "footer.explorer": "Explorador de Grafos de Khipu ↗",
      "footer.email": "Contacto: research@disentanglelab.com",
      "footer.colColophon": "Especificación",
      "footer.licenseText": "Código: Apache-2.0 · Textos: CC BY 4.0",
      "footer.edition": "Monocromo estricto · Sin rastreadores",
      "footer.backToTop": "↑ Volver arriba",
      "footer.separation": "Ciencia abierta · Artefactos reproducibles"
    },

    en: {
      "brand.sub": "Lab Notebook · Technical",
      "nav.experiments": "Notebook",
      "nav.research": "Tracks",
      "nav.publications": "Archive",
      "nav.artifacts": "Repositories",
      "nav.charter": "Practice",

      "aria.mainNav": "Main navigation",
      "aria.langSelector": "Language selector",
      "aria.menuToggle": "Toggle navigation menu",
      "aria.expFilters": "Filter experiments by status",
      "aria.pubFilters": "Filter publications by topic",

      "theme.toDark": "Dark theme",
      "theme.toLight": "Light theme",
      "theme.ariaLabel": "Toggle color theme",

      "hero.badge": "SYS.01 · RESEARCH",
      "hero.domainTag": "Structural Graphs · Khipu · Low-Resource Languages",
      "hero.title": "Untangling the threads of human <em>communication</em>.",
      "author.line": "Maria Contreras — independent researcher",
      "author.bio":
        "Art, anthropology, and ML engineering applied to ancient record systems and under-resourced languages.",
      "hero.lead":
        "Disentangle Lab investigates statistical grammars, structural graphs, and low-resource language models through paired controls, forensic data audits, and open pre-registration.",
      "hero.ctaPrimary": "Open experiment log",
      "hero.ctaGithub": "GitHub Organization",
      "hero.meta1Label": "Corpora & Scope",
      "hero.meta1Value": "619 khipus (OKR/KFG) · Quechua · Puquina · Mochica · Cholón · Sechura · Earlier Egyptian",
      "hero.meta2Label": "Archive",
      "hero.meta2Value": "3 arXiv preprints · 11 Zenodo DOIs",
      "hero.meta3Label": "Open Science",
      "hero.meta3Value": "Open source · Pre-registered · Reproducible",
      "hero.stat1Kicker": "01 · KHIPUS",
      "hero.stat1Label": "Khipus (OKR/KFG · 54,403 cords)",
      "hero.stat2Kicker": "02 · LOW-RESOURCE",
      "hero.stat2Label": "Languages · Quechua, Puquina, Mochica, Cholón, Sechura, Egyptian",
      "hero.stat3Kicker": "03 · TOKENIZATION",
      "hero.stat3Label": "PRPE MorphAcc · QuechuaTok",
      "hero.stat4Kicker": "04 · ARCHIVE",
      "hero.stat4Label": "3 arXiv preprints · 11 Zenodo DOIs",

      "figure.label": "FIG. 01 — FROM KNOT TO GRID",
      "figure.toggleGrid": "Grid",
      "figure.toggleReset": "Reset",
      "figure.caption":
        "<strong>PLATE 01.</strong> Seeded pixel grid of knots on cords. Click <em>Grid</em> to toggle between the knotted state and the aligned orthogonal schema.",
      "figure.stateEntangled": "PLATE 01 · ENTANGLED → GRID ON SCROLL",
      "figure.stateResolved": "PLATE 01 · ORTHOGONAL GRID RESOLVED",
      "figure.svgFooter": "DISENTANGLE LAB // TOPOLOGY TO ORTHOGONAL SCHEMA",
      "figure.svgTitle": "Technical plate 01: from tangled threads to an orthogonal grid",
      "figure.svgDesc":
        "Monochrome technical drawing showing seven entangled cords and five knot nodes resolving into an aligned orthogonal coordinate grid of 4 rows (R0 to R3) by 5 columns (C1 to C4 and Σ), illustrating the transition from knotted topology to a structured mathematical schema.",

      "exp.index": "01 — NOTEBOOK",
      "exp.marginTag": "METHOD NOTE",
      "exp.marginNote":
        "Null results and failed runs are logged with the same rigor as replicated findings: every failure determines the next experimental control.",
      "exp.title": "Experiment index & decisions",
      "exp.lead":
        "Verified log of active probes, cross-repository replications, and discarded hypotheses drawn directly from Disentangle Lab repositories.",
      "exp.filterAll": "All",
      "exp.filterInProgress": "In progress",
      "exp.filterReplicated": "Replicated",
      "exp.filterFailed": "Failed",
      "exp.statusInProgress": "In progress",
      "exp.statusReplicated": "Replicated",
      "exp.statusFailed": "Failed",
      "exp.decisionLabel": "Decision / Takeaway",
      "exp.repoLink": "View repository ↗",
      "exp.empty": "No experiments match the selected status.",

      "research.index": "02 — TRACKS",
      "research.marginTag": "SCOPE",
      "research.marginNote":
        "From khipu structural graphs (OKR/KFG) to morphological tokenization (Quechua, Earlier Egyptian) and multilingual KV-cache compression.",
      "research.title": "Research lines",
      "research.lead":
        "Active programs spanning ancient record systems, under-resourced languages, and LLM compression interpretability.",

      "pub.index": "03 — ARCHIVE",
      "pub.marginTag": "PREPRINTS & DOIs",
      "pub.marginNote":
        "arXiv preprints and technical notes archived with permanent Zenodo DOIs.",
      "pub.title": "Publications & technical notes",
      "pub.lead":
        "Preprints, corpus concordance audits, and reproducible studies linking directly to arXiv, Zenodo, and source code.",
      "pub.searchLabel": "Search publications",
      "pub.searchPlaceholder": "Search title, DOI, or topic...",
      "pub.filterAll": "All",
      "pub.filterKhipu": "Khipu",
      "pub.filterGlyphs": "Hieroglyphs",
      "pub.filterLowResource": "Low-Resource",
      "pub.filterLlm": "KV-Cache / LLM",
      "pub.empty": "No publications match the current filter.",
      "pub.citeBtn": "Cite (BibTeX)",
      "pub.copyBtn": "Copy",
      "pub.copiedBtn": "Copied ✓",
      "pub.readNote": "View paper / DOI",

      "artifacts.index": "04 — REPOSITORIES",
      "artifacts.marginTag": "CODE & LICENSES",
      "artifacts.marginNote":
        "All 10 research repositories under github.com/Disentangle-Lab ship with open licenses and permanent Zenodo DOIs (plus open datasets and models on Hugging Face, each with its own DOI).",
      "artifacts.title": "Repositories, licenses & explorers",
      "artifacts.lead":
        "Open-source codebases, pip-installable segmenters, and interactive browsers deployed via GitHub Pages.",
      "artifacts.colId": "ID",
      "artifacts.colResource": "Repository",
      "artifacts.colDomain": "Scope",
      "artifacts.colLicense": "License",
      "artifacts.colLink": "Access & DOI",
      "artifacts.openGithub": "GitHub ↗",
      "artifacts.openHf": "Hugging Face ↗",
      "artifacts.openDoi": "DOI ↗",
    "artifacts.openHfDoi": "HF DOI ↗",

      "charter.index": "05 — PRACTICE",
      "charter.marginTag": "COMPLEMENTARITY",
      "charter.marginNote":
        "Independent open inquiry designed to complement and sharpen industry ML engineering.",
      "charter.title": "Research complementary to industry ML work",
      "charter.lead":
        "How Disentangle Lab's experimental discipline and applied ML engineering reinforce each other.",
      "charter.p1":
        "Disentangle Lab is an independent, open research practice that runs alongside and complements day-to-day ML engineering work. Rather than separating research from applied craft, it brings production habits — automated tests, schema audits, pre-registered protocols, and reproducible baselines — into computational archaeology and low-resource NLP.",
      "charter.p2":
        "Testing where subword tokenizers collapse on Quechua or Earlier Egyptian, or how KV-cache calibration bias breaks minoritized languages during decoding, yields concrete engineering insights that feed directly back into more reliable multilingual ML systems.",

      "footer.desc":
        "Independent research led by Maria Contreras across structural graphs, ancient record systems, and low-resource languages.",
      "footer.colLinks": "Verified links",
      "footer.portfolio": "Portfolio — Maria Contreras",
      "footer.explorer": "Khipu Structural Graph Explorer ↗",
      "footer.email": "Contact: research@disentanglelab.com",
      "footer.colColophon": "Specification",
      "footer.licenseText": "Code: Apache-2.0 · Writing: CC BY 4.0",
      "footer.edition": "Strict monochrome · Zero tracking",
      "footer.backToTop": "↑ Back to top",
      "footer.separation": "Open science · Reproducible artifacts"
    }
  },

  /* Real experiment log entries extracted directly from Disentangle-Lab repos */
  experiments: [
    {
      id: "EXP-010",
      date: "2026-12",
      status: "replicated",
      repoUrl: "https://github.com/Disentangle-Lab/sechura-nlp-legacy",
      title: {
        es: "Léxico histórico trazable (CLDF 1.0), comparativo Tallán y sonda zero-shot con controles de longitud en Sechura / Sec (sech1236)",
        en: "Traceable Historical Lexicon (CLDF 1.0), Tallán Comparative Data & Length-Controlled Zero-Shot Probe for Sechura / Sec (sech1236)"
      },
      summary: {
        es: "Reúne 167 unidades verificadas (81 en Sechura: 43 de Martínez Compañón c. 1790 + 38 de Richard Spruce 1863 verificadas contra Urban 2015 [CC BY 4.0], 23 con correcciones/variantes críticas; y 86 comparativas Tallán: 43 Colán + 43 Catacaos) con paridad de esquema con cholon-nlp-legacy y exportación CLDF 1.0. En una sonda zero-shot (n_boot=2000) sobre 5 tokenizadores (OpenAI BPE, XLM-R, mT5, QuBERTa), Sechura nativas (n=73) fragmenta más que el ancla de glosas castellanas de 1790 en los 5 tokenizadores (+0.51 a +0.92 tok/palabra, también en tokens/carácter), mientras Sechura vs. Cholón (MC 1790) resulta indistinguible en 4/5.",
        en: "Compiles 167 verified units (81 Sechura: 43 Martínez Compañón c. 1790 + 38 Richard Spruce 1863 verified against Urban 2015 [CC BY 4.0], 23 with critical corrections/variants; plus 86 parallel Tallán: 43 Colán + 43 Catacaos) with cholon-nlp-legacy schema parity and CLDF 1.0 export. On a zero-shot bootstrap probe (n_boot=2000) across 5 tokenizers (OpenAI BPE, XLM-R, mT5, QuBERTa), native Sechura (n=73) fragments significantly more than the 1790 Spanish gloss anchor across all 5 tokenizers (+0.51 to +0.92 tok/word, confirmed in tokens/char), while Sechura vs. Cholón (MC 1790) is indistinguishable in 4/5."
      },
      decision: {
        es: "Publicado v0.5.0 en GitHub, Hugging Face (makitty/sechura-nlp-legacy) y Zenodo (DOI 10.5281/zenodo.24949559) con licencia dual Apache-2.0 (código) / CC BY 4.0 (datos), controles de longitud (tokens/carácter) y contrastes pareados intra-estrato.",
        en: "Published v0.5.0 on GitHub, Hugging Face (makitty/sechura-nlp-legacy), and Zenodo (DOI 10.5281/zenodo.24949559) under dual license Apache-2.0 (code) / CC BY 4.0 (data), with length controls (tokens/char) and paired within-stratum contrasts."
      }
    },
    {
      id: "EXP-009",
      date: "2026-12",
      status: "replicated",
      repoUrl: "https://github.com/Disentangle-Lab/cholon-nlp-legacy",
      title: {
        es: "Corpus trazable, ortografía versionada (v1.0.0), segmentación morfológica gold y benchmark de tokenización en Cholón / Seeptsá (cht / chol1284)",
        en: "Traceable Historical Corpus, Versioned Orthography (v1.0.0), Gold Morphological Segmentation & Tokenization Benchmark for Cholón / Seeptsá (cht / chol1284)"
      },
      summary: {
        es: "Transcripción 100% verificada visualmente de 733 unidades en 259 raíces únicas (658 de Pedro de la Mata 1748 [1772] Libros I–III y V incl. verbos activos/causativos, 43 de Martínez Compañón c. 1790 y 32 de Tessmann 1930 corrigiendo 12 errores de OCR), separando glosas atestiguadas vs. análisis (gloss_status) y 638 palabras gold (175 raíces). En evaluación no circular fuera de dominio (OOD, n=68 en MC1790 + Tessmann), el segmentador por reglas (0.4638 MBA-F1, 55.9% exact, 1.23× fert.) casi duplica a Unigram-512 (0.2367) y BPE-512 (0.2312); en 5-fold CV agrupado por raíz (media ± DE): 0.8472 ± 0.0565 vs. Unigram-256 0.4882 ± 0.1289.",
        en: "100% visually verified transcription of 733 units across 259 unique stems (658 from Pedro de la Mata 1748 [1772] Books I–III & V incl. active/causative verbs, 43 from Martínez Compañón c. 1790, 32 from Tessmann 1930 fixing 12 OCR errors), separating attested vs. analytical glosses (gloss_status) and 638 gold words (175 stems). On non-circular Out-of-Domain evaluation (MC1790 + Tessmann, n=68), the rule-based segmenter (0.4638 MBA-F1, 55.9% exact, 1.23× fert.) nearly doubles Unigram-512 (0.2367) and BPE-512 (0.2312); on stem-grouped 5-fold CV (mean ± SD): 0.8472 ± 0.0565 vs. Unigram-256 0.4882 ± 0.1289."
      },
      decision: {
        es: "Publicado v0.3.0 en Hugging Face (makitty/cholon-nlp-legacy, 2 configuraciones Parquet + Datasheet + reglas ortográficas v1.0.0) reportando explícitamente raíces únicas, varianza entre folds y benchmark OOD sin circularidad.",
        en: "Published v0.3.0 on Hugging Face (makitty/cholon-nlp-legacy, 2-config Parquet + Datasheet + v1.0.0 orthography rules) explicitly reporting unique stems, fold-to-fold SD, and non-circular OOD benchmarks."
      }
    },
    {
      id: "EXP-008",
      date: "2026-12",
      status: "replicated",
      repoUrl: "https://github.com/Disentangle-Lab/mochica-nlp-legacy",
      title: {
        es: "Base CLDF + SQLite, normalización ortográfica multi-fuente, IGT Leipzig y puente paralelo Puquina ↔ Mochica (omc / moch1259)",
        en: "CLDF + SQLite Release, Multi-Source Historical Normalization, Leipzig IGT & Puquina ↔ Mochica Parallel Bridge (omc / moch1259)"
      },
      summary: {
        es: "Transcripción diplomática VLM de Oré (1607: 83 bloques Mochica, 2,033 tokens), Carrera (1644: 359 bloques P./R., 4,640 tokens + 37 cláusulas) y Villarreal (1921, Eten: 75 entradas, 48 pares cognados 1644→1921) + 590 atestaciones → 521 lexemas y 210 Leipzig IGT. PRPE-Mochica supera a Morfessor 2.0 (+13.02 pp MorphAcc: 61.77% vs. 48.75%) y LingPy cuantifica e→æ/u→æ (1607→1644) y la pérdida 100% de <ng> y <æ> + l→j (1644→1921).",
        en: "Diplomatic VLM transcription of Oré (1607: 83 Mochica blocks, 2,033 tokens), Carrera (1644: 359 P./R. blocks, 4,640 tokens + 37 prayer clauses), and Villarreal (1921, Eten: 75 entries, 48 explicit 1644→1921 cognates) + 590 attestations → 521 lexemes and 210 Leipzig IGT records. PRPE-Mochica beats Morfessor 2.0 (+13.02 pp MorphAcc: 61.77% vs. 48.75%), while LingPy quantifies e→æ/u→æ (1607→1644) and 100% <ng>/<æ> loss + l→j (1644→1921)."
      },
      decision: {
        es: "Publicado v0.6.1 como paquete CLDF validado oficialmente (pycldf=True) + SQLite (576 entradas de corpus), dataset auditado de 6 configuraciones en Hugging Face (makitty/mochica-nlp-legacy: cero homoglifos cirílicos, cero columnas nulas, Guaraní excluido) y DOI en Zenodo (10.5281/zenodo.24770362).",
        en: "Published v0.6.1 as an officially pycldf-validated CLDF + SQLite package (576 corpus entries), QA-audited 6-config Hugging Face dataset (makitty/mochica-nlp-legacy: zero Cyrillic homoglyphs, zero null columns, Guaraní excluded), and Zenodo DOI (10.5281/zenodo.24770362)."
      }
    },
    {
      id: "EXP-007",
      date: "2026-12",
      status: "replicated",
      repoUrl: "https://github.com/Disentangle-Lab/puquina-nlp-legacy",
      title: {
        es: "Digitalización diplomática 1607, corpus IGT y motor de inferencia con KV Caching persistente para Puquina (puq)",
        en: "1607 Diplomatic Digitization, Leipzig IGT Corpus & Persistent KV-Caching Inference for Puquina (puq)"
      },
      summary: {
        es: "Escaneo VLM en dos fases sobre 426 páginas de la BNP (Oré 1607: 57 páginas con Puquina → 318 bloques a 300 DPI) + extracción de 334 raíces y 90 ejemplos IGT de Emlen et al. (2023). La auditoría léxica detectó y reclasificó 10 bloques fronterizos (8 Aimara, 2 Mochica/Guaraní) y el prefijo estático de 26.2K tokens logró 100% de KV-cache hits (2.2× menos latencia) en el split test (Doctrina Christiana).",
        en: "Two-phase VLM scan across 426 BNP pages (Oré 1607: 57 Puquina pages → 318 blocks at 300 DPI) paired with 334 roots and 90 Leipzig IGT records from Emlen et al. (2023). Lexicon auditing reclassified 10 boundary blocks (8 Aimara, 2 Mochica/Guaraní), and the deterministic 26.2K-token static prefix hit 100% KV-cache reuse (2.2× speedup) on the held-out Doctrina Christiana test split."
      },
      decision: {
        es: "Publicado como dataset abierto de 3 configuraciones en Hugging Face (makitty/puquina-nlp-legacy) con splits estrictos por unidad litúrgica (cero fuga de datos) y 23 pruebas automatizadas en pytest.",
        en: "Published as an open 3-config Hugging Face dataset (makitty/puquina-nlp-legacy) with strict liturgical-unit splits (zero data leakage) and 23 automated pytest checks."
      }
    },
    {
      id: "EXP-006",
      date: "2026-11",
      status: "in-progress",
      repoUrl: "https://github.com/Disentangle-Lab/khipu-semantic-alignment",
      title: {
        es: "Verificación museográfica de enlaces entre khipus en el barrido 611 × 611 (Berlin Triptych)",
        en: "Museum Verification of Putative Split-Ledger Links in the 611 × 611 Sweep (Berlin Triptych)"
      },
      summary: {
        es: "Un barrido de números raros (~186k pares, 538 candidatos) identificó en el rango #1/538 el enlace KH0192/VA 42518 Parte 1 ↔ KH0470/VA 63038 b (y Parte 3 ↔ KH0469/VA 63038(B)), y en #3/538 el posible duplicado físico invertido KH0121/VA 24370(B) ↔ KH0473/VA 66834.",
        en: "A corpus-wide rare-number sweep (~186k pairs, 538 candidates) ranked Berlin lot links #1/538 (KH0192/VA 42518 Part 1 ↔ KH0470/VA 63038 b; Part 3 ↔ KH0469/VA 63038(B)) and putative reversed duplicate #3/538 (KH0121/VA 24370(B) ↔ KH0473/VA 66834)."
      },
      decision: {
        es: "Se publicó el visor interactivo Berlin Triptych en GitHub Pages y se programó un modelo nulo empírico de barrido completo para la versión v1.1.0 mientras se espera verificación física en colección.",
        en: "Published the interactive Berlin Triptych Viewer on GitHub Pages and scheduled a full-sweep empirical multiplicity null for v1.1.0 while physical museum verification is pending."
      }
    },
    {
      id: "EXP-005",
      date: "2026-11",
      status: "replicated",
      repoUrl: "https://github.com/Disentangle-Lab/kv-cache-low-resources",
      title: {
        es: "Sesgo de calibración multilingüe en compresión KV-cache de bajo rango (Qwen3-1.7B y Llama-3.2-3B)",
        en: "Cross-Lingual Calibration Bias in Low-Rank KV-Cache Compression (Qwen3-1.7B & Llama-3.2-3B)"
      },
      summary: {
        es: "Replicado en ambas arquitecturas: calibrar solo en inglés penaliza Severamente las Values (V) en Quechua Ayacucho (+75.1% PPL en Qwen3, +72.1% en Llama-3.2), provoca explosión QK-Norm (+153–328%) sin proteger pos 0 y colapsa la traducción qu → es hacia inglés (27.5 → 13.3–14.0 chrF++).",
        en: "Replicated across both models: English-only calibration severely penalizes Value caches (V) in Ayacucho Quechua (+75.1% PPL on Qwen3, +72.1% on Llama-3.2), causes +153–328% QK-Norm explosion without pos-0 sink protection, and collapses qu → es MT into English (27.5 → 13.3–14.0 chrF++)."
      },
      decision: {
        es: "Proteger explícitamente el token pos 0, cambiar a proyección conjunta entre cabezas (joint) y mezclar ~5k tokens del idioma objetivo (w = 0.10) elimina entre 81% y 98% de la penalización y restaura qu → es a 22.9–24.1 chrF++.",
        en: "Protecting position-0 sink, switching to shared across-head (joint) projection, and mixing ~5k target tokens (w = 0.10) closes 81–98% of the cross-lingual penalty and restores qu → es to 22.9–24.1 chrF++."
      }
    },
    {
      id: "EXP-004",
      date: "2026-11",
      status: "replicated",
      repoUrl: "https://github.com/Disentangle-Lab/khipu-okr-kfg-concordance",
      title: {
        es: "Auditoría 1-a-1 y replicación independiente de gramática intra-khipu entre OKR v2.1.0 y KFG (n = 611)",
        en: "1-to-1 Schema Audit & Independent Within-Khipu Grammar Replication Across OKR v2.1.0 and KFG (n = 611)"
      },
      summary: {
        es: "Sobre 33,752 cuerdas alineadas se verificó 100% de concordancia en torsión/anclaje y se replicó en KFG la homología tabular de color (p = 3.84×10⁻³²) y numérica (p = 3.05×10⁻³⁸), detectando además 2,313 cuerdas subsidiarias omitidas silenciosamente en khipu_summary.csv de KFG.",
        en: "Across 33,752 aligned pendants, verified 100% twist/attachment concordance, replicated tabular color (p = 3.84×10⁻³²) and numeric (p = 3.05×10⁻³⁸) homology in KFG, and exposed 2,313 subsidiary cords silently dropped in KFG's khipu_summary.csv."
      },
      decision: {
        es: "Se impuso armonización estricta CLUSTER_LEVEL = 1 (elevando el acuerdo de clústeres de 31.3% a 94.9%) y verificación de tablas crudas Excel/SQL antes de modelar entre repositorios.",
        en: "Enforced strict CLUSTER_LEVEL = 1 harmonization (lifting cluster agreement from 31.3% to 94.9%) and raw Excel/SQL verification prior to cross-archive modeling."
      }
    },
    {
      id: "EXP-003",
      date: "2026-11",
      status: "failed",
      repoUrl: "https://github.com/Disentangle-Lab/HieroTok",
      title: {
        es: "F1 morfológico intrínseco como predictor de rendimiento downstream en Egipcio Antiguo (HieroTok, 10 semillas)",
        en: "Intrinsic Morphological F1 as Predictor of Downstream POS/MT in Earlier Egyptian (HieroTok, 10 Seeds)"
      },
      summary: {
        es: "La hipótesis falló: PRPE v4 + roots obtuvo el mayor F1 intrínseco (0.894 vs. 0.189 de WordPiece 2000), pero quedó atrás en POS y MT porque dejó el 60.8% de palabras OOV con un tallo <unk> (ρ = -0.75, p = 0.002).",
        en: "Hypothesis failed: rule-based PRPE v4 + roots scored highest on intrinsic segmentation (F1 = 0.894 vs. 0.189 for WordPiece 2000) yet lagged on POS and MT because 60.8% of OOV words retained an <unk> stem (ρ = -0.75, p = 0.002)."
      },
      decision: {
        es: "Se encadenó subword fallback (PRPE v4 + roots -> WP 2000, reduciendo OOV no visto a 2.5% y sumando +6.74 pp en OOV POS) y se fusionó transliteración + signos jeroglíficos (ganando en 10/10 semillas, p ≤ 0.0098).",
        en: "Chained subword fallback (PRPE v4 + roots -> WP 2000, cutting unseen OOV pieces to 2.5% for +6.74 pp OOV POS) and introduced multimodal translit + glyphs fusion, winning 10/10 seeds (p ≤ 0.0098)."
      }
    },
    {
      id: "EXP-002",
      date: "2026-11",
      status: "failed",
      repoUrl: "https://github.com/Disentangle-Lab/khipu-semantic-alignment",
      title: {
        es: "Alineamiento pre-registrado entre khipus tabulares (primary_86) y transcripciones coloniales (Textos Andinos)",
        en: "Pre-Registered Alignment Between Tabular Khipus (primary_86) and Colonial Highland Transcriptions (Textos Andinos)"
      },
      summary: {
        es: "Resultado nulo pre-registrado (SHA-256): 0 / 30 coincidencias exactas de aridad (y 0 / 70 con |k_K − k_D| == 1) tras corrección BH-FDR frente a cinco esquemas serranos (Chucuito, Huaraz, Sacaca).",
        en: "Pre-registered null result (SHA-256): 0 / 30 exact-arity BH-FDR matches (and 0 / 70 at |k_K − k_D| == 1) against five highland Textos Andinos schemas (Chucuito, Huaraz, Sacaca)."
      },
      decision: {
        es: "El análisis de potencia confirmó 70.8% (k = 5) y 59.2% (k = 7) de detección con 20% de ruido; se aisló el desajuste geográfico (khipus mayormente costeños vs. fuentes serranas) como hipótesis de trabajo.",
        en: "Power analysis showed 70.8% (k = 5) and 59.2% (k = 7) detection power at 20% noise; isolated geographic mismatch (predominantly coastal khipus vs. highland transcriptions) as the primary bottleneck."
      }
    },
    {
      id: "EXP-001",
      date: "2026-11",
      status: "failed",
      repoUrl: "https://github.com/Disentangle-Lab/Khipu-ML",
      title: {
        es: "Agrupamiento inter-khipu global y n-gramas de tipos de nudos para clasificar procedencia (OKR, n = 619)",
        en: "Corpus-Wide Inter-Khipu Clustering & Knot-Type N-Grams for Provenance Classification (OKR, n = 619)"
      },
      summary: {
        es: "Aunque el estilo imperial tardío alcanzó F1 = 0.86, los clústeres globales colapsaron al controlar sesgos de museo/catalogador (p ≈ 3.7×10⁻²⁷⁶ en torsión U), las clases costeñas se confundieron (F1 ponderado 0.46) y los n-gramas de nudos restaron señal (ΔF1 ≈ −0.006).",
        en: "While Late Horizon imperial style reached F1 = 0.86, corpus-wide clusters collapsed once museum/cataloger confounds were controlled (p ≈ 3.7×10⁻²⁷⁶ via unrecorded twist U), coastal classes confused (weighted F1 = 0.46), and knot n-grams added negative signal (ΔF1 ≈ −0.006)."
      },
      decision: {
        es: "Se invirtió el diseño experimental en khipu-intra-grammar para que cada ejemplar actúe como su propio control pareado mediante permutaciones internas (n = 512, BH-FDR q < 0.05).",
        en: "Inverted the experimental design in khipu-intra-grammar so every specimen acts as its own paired control via within-khipu permutations and circular-shift nulls (n = 512, BH-FDR q < 0.05)."
      }
    }
  ],

  researchLines: [
    {
      numeral: "01",
      title: {
        es: "Programa de Khipus Andinos",
        en: "Andean Khipu Program"
      },
      description: {
        es: "Pipeline auto-auditado sobre OKR v2.1.0 (619 khipus, 54,403 cuerdas) y KFG: grafos tipados en NetworkX, homología tabular intra-khipu, concordancia 1-a-1 y alineamiento colonial pre-registrado.",
        en: "Self-auditing pipeline across OKR v2.1.0 (619 khipus, 54,403 cords) and KFG: typed NetworkX graphs, within-khipu tabular homology, 1-to-1 concordance audits, and pre-registered colonial alignment."
      },
      tags: {
        es: ["NetworkX", "OKR v2.1.0", "KFG", "BH-FDR"],
        en: ["NetworkX", "OKR v2.1.0", "KFG", "BH-FDR"]
      }
    },
    {
      numeral: "02",
      title: {
        es: "Lenguas de Bajo Recurso y Antiguas",
        en: "Low-Resource & Ancient Languages"
      },
      description: {
        es: "Evaluación morfológica y multimodal en Quechua Sureño (QuechuaTok, PRPE MorphAcc 83.33%), digitalización diplomática 1607 + KV Caching en Puquina (puquina-nlp-legacy), base CLDF/IGT y puente paralelo en Mochica (mochica-nlp-legacy), corpus trazable + benchmark MBA en Cholón / Seeptsá (cholon-nlp-legacy) y Egipcio Antiguo en TLA v18-premium (HieroTok, 10 semillas).",
        en: "Morphological and multimodal evaluation in Southern Quechua (QuechuaTok, PRPE MorphAcc 83.33%), 1607 diplomatic digitization + persistent KV Caching for Puquina (puquina-nlp-legacy), CLDF/IGT & parallel bridge for Mochica (mochica-nlp-legacy), traceable corpus & MBA benchmark for Cholón / Seeptsá (cholon-nlp-legacy), and Earlier Egyptian on TLA v18-premium (HieroTok, 10 seeds)."
      },
      tags: {
        es: ["Quechua", "Puquina", "Mochica", "Cholón", "Egipcio Antiguo", "CLDF", "IGT"],
        en: ["Quechua", "Puquina", "Mochica", "Cholón", "Earlier Egyptian", "CLDF", "IGT"]
      }
    },
    {
      numeral: "03",
      title: {
        es: "Compresión e Interpretabilidad LLM",
        en: "LLM Compression & Interpretability"
      },
      description: {
        es: "Diagnóstico de sesgos de calibración en compresión KV-cache de bajo rango sobre Qwen3-1.7B y Llama-3.2-3B en inglés, español, finés y quechua ayacuchano (FLORES-200, SIB-200 y traducción).",
        en: "Diagnosing cross-lingual calibration bias in low-rank KV-cache compression across Qwen3-1.7B and Llama-3.2-3B in English, Spanish, Finnish, and Ayacucho Quechua (FLORES-200, SIB-200, MT)."
      },
      tags: {
        es: ["KV-Cache", "Qwen3-1.7B", "Llama-3.2-3B", "FLORES-200"],
        en: ["KV-Cache", "Qwen3-1.7B", "Llama-3.2-3B", "FLORES-200"]
      }
    }
  ],

  publications: [
    {
      id: "sechura-nlp-legacy",
      year: "2026",
      category: "low-resource",
      kind: {
        es: "Dataset CLDF y sonda · Zenodo + Hugging Face (v0.5.0)",
        en: "CLDF Dataset & Probe · Zenodo + Hugging Face (v0.5.0)"
      },
      title: {
        es: "Sechura / Sec NLP Legacy (sech1236) y comparativo Tallán: Base trazable, CLDF 1.0 y sonda zero-shot controlada por longitud",
        en: "Sechura / Sec NLP Legacy (sech1236) & Tallán Comparative Lexicon: Traceable Database, CLDF 1.0 & Length-Controlled Zero-Shot Probe"
      },
      venue: {
        es: "Zenodo DOI: 10.5281/zenodo.24949559 · Hugging Face: makitty/sechura-nlp-legacy",
        en: "Zenodo DOI: 10.5281/zenodo.24949559 · Hugging Face: makitty/sechura-nlp-legacy"
      },
      abstract: {
        es: "Base histórica de 167 unidades verificadas (81 Sechura de Martínez Compañón c. 1790 y Spruce 1863/Urban 2015; 86 Tallán de Colán y Catacaos), CLDF 1.0 y sonda de tokenización zero-shot en 5 tokenizadores con IC 95% bootstrap pareados y control de tokens/carácter.",
        en: "Historical database of 167 verified units (81 Sechura from Martínez Compañón c. 1790 and Spruce 1863/Urban 2015; 86 Tallán from Colán and Catacaos), CLDF 1.0 wordlist, and zero-shot tokenization probe across 5 tokenizers with paired 95% bootstrap CIs and tokens/char control."
      },
      url: "https://doi.org/10.5281/zenodo.24949559",
      bibtex: `@dataset{contreras2026sechura,\n  title  = {Sechura / Sec NLP Legacy (sech1236) & Tallán Comparative Lexicon: Traceable Historical Database, CLDF Wordlist, Versioned Orthography, and Zero-Shot Evaluation Probe (v0.5.0)},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.5281/zenodo.24949559},\n  url    = {https://huggingface.co/datasets/makitty/sechura-nlp-legacy},\n  note   = {Disentangle Lab}\n}`
    },
    {
      id: "cholon-nlp-legacy",
      year: "2026",
      category: "low-resource",
      kind: {
        es: "Dataset y benchmark · Hugging Face (v0.3.0)",
        en: "Dataset & Benchmark · Hugging Face (v0.3.0)"
      },
      title: {
        es: "Cholón / Seeptsá NLP Legacy: Base histórica trazable, ortografía versionada (v1.0.0), 638 segmentaciones morfológicas gold y benchmark OOD (cht / chol1284)",
        en: "Cholón / Seeptsá NLP Legacy: Traceable Historical Database, Versioned Orthography (v1.0.0), 638 Gold Morphological Segmentations & Non-Circular OOD Benchmark (cht / chol1284)"
      },
      venue: {
        es: "DOI HF: 10.57967/hf/12214 · Hugging Face: makitty/cholon-nlp-legacy · Datasheet + CC BY 4.0",
        en: "HF DOI: 10.57967/hf/12214 · Hugging Face: makitty/cholon-nlp-legacy · Datasheet + CC BY 4.0"
      },
      abstract: {
        es: "Reúne 733 unidades verificadas visualmente (259 raíces únicas) de Pedro de la Mata (1748 [1772], Libros I–III y V), Martínez Compañón (c. 1790) y Tessmann (1930) separando texto crudo/normalizado y glosas atestiguadas/análisis, con 638 palabras gold, 5-fold CV (media ± DE) y benchmark OOD sin circularidad (0.4638 vs. 0.2367 MBA-F1).",
        en: "Compiles 733 visually verified units (259 unique stems) from Pedro de la Mata (1748 [1772], Books I–III & V), Martínez Compañón (c. 1790), and Tessmann (1930) separating diplomatic/normalized text and attested/analytical glosses, with 638 gold words, 5-fold CV (mean ± SD), and a non-circular OOD benchmark (0.4638 vs. 0.2367 MBA-F1)."
      },
      url: "https://doi.org/10.57967/hf/12214",
      bibtex: `@dataset{contreras2026cholon,\n  title  = {Cholón / Seeptsá NLP Legacy Corpus (cht / chol1284): Traceable Historical Database, Versioned Orthography, Gold Morphological Segmentation, and Non-Circular OOD Tokenization Baselines (v0.3.0)},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.57967/hf/12214},\n  url    = {https://doi.org/10.57967/hf/12214},\n  note   = {Disentangle Lab}\n}`
    },
    {
      id: "mochica-nlp-legacy",
      year: "2026",
      category: "low-resource",
      kind: {
        es: "Dataset CLDF & Pipeline · Zenodo DOI + Hugging Face",
        en: "CLDF Dataset & Pipeline · Zenodo DOI + Hugging Face"
      },
      title: {
        es: "Mochica NLP Legacy: Base CLDF + SQLite, normalización multi-fuente, IGT Leipzig y puente paralelo Puquina ↔ Mochica (omc / moch1259)",
        en: "Mochica NLP Legacy: CLDF + SQLite Lexicon, Multi-Source Normalization, Leipzig IGT & Puquina ↔ Mochica Parallel Bridge (omc / moch1259)"
      },
      venue: {
        es: "Zenodo DOI: 10.5281/zenodo.24770362 · Hugging Face: makitty/mochica-nlp-legacy · HF DOI: 10.57967/hf/12213",
        en: "Zenodo DOI: 10.5281/zenodo.24770362 · Hugging Face: makitty/mochica-nlp-legacy · HF DOI: 10.57967/hf/12213"
      },
      abstract: {
        es: "Unifica 359 bloques diplomáticos P./R. (4,640 tokens) y 37 cláusulas de oraciones de Carrera (1644, BNP), 590 atestaciones → 521 lexemas CLDF + SQLite, 210 Leipzig IGT, puente paralelo Puquina ↔ Mochica y benchmark morfológico donde PRPE-Mochica supera a Morfessor 2.0 (61.77% vs. 48.75% MorphAcc; 0.5146 vs. 0.3792 F1).",
        en: "Unifies 359 diplomatic P./R. blocks (4,640 tokens) and 37 prayer clauses from Carrera (1644, BNP), 590 attestations → 521 CLDF + SQLite lexemes, 210 Leipzig IGT records, a Puquina ↔ Mochica parallel bridge, and a morphological benchmark where PRPE-Mochica beats Morfessor 2.0 (61.77% vs. 48.75% MorphAcc; 0.5146 vs. 0.3792 F1)."
      },
      url: "https://doi.org/10.5281/zenodo.24770362",
      bibtex: `@dataset{contreras2026mochica,\n  title  = {Mochica NLP Legacy (omc / moch1259): Multi-Source Historical Corpus, CLDF Release, Puquina-Mochica Parallel Bridge, and KV-Caching Grammar Engine},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.5281/zenodo.24770362},\n  url    = {https://huggingface.co/datasets/makitty/mochica-nlp-legacy},\n  note   = {Disentangle Lab; Hugging Face DOI: 10.57967/hf/12213}\n}`
    },
    {
      id: "puquina-nlp-legacy",
      year: "2026",
      category: "low-resource",
      kind: {
        es: "Dataset & Pipeline · Zenodo DOI + Hugging Face",
        en: "Dataset & Pipeline · Zenodo DOI + Hugging Face"
      },
      title: {
        es: "Puquina NLP Legacy: Corpus diplomático 1607, IGT Leipzig, lexicón de 334 raíces e inferencia con KV Caching para el Puquina (puq)",
        en: "Puquina NLP Legacy: 1607 Diplomatic Corpus, Leipzig IGT, 334-Root Lexicon & Persistent KV-Caching Inference for Puquina (puq)"
      },
      venue: {
        es: "Zenodo DOI: 10.5281/zenodo.24769368 · Hugging Face: makitty/puquina-nlp-legacy · HF DOI: 10.57967/hf/12212",
        en: "Zenodo DOI: 10.5281/zenodo.24769368 · Hugging Face: makitty/puquina-nlp-legacy · HF DOI: 10.57967/hf/12212"
      },
      abstract: {
        es: "Reúne 318 bloques diplomáticos a 300 DPI del Rituale de Oré (1607, BNP) auditados léxicamente contra 334 raíces y 90 ejemplos IGT de Emlen et al. (2023), splits sin fuga por unidad litúrgica y un motor de KV Caching persistente (100% cache hit en 26.2K tokens, 2.2× más rápido).",
        en: "Combines 318 lexicon-audited 300 DPI diplomatic blocks from Oré's Rituale (1607, BNP), 334 lexical roots and 90 Leipzig IGT records from Emlen et al. (2023), leakage-free liturgical-unit splits, and a persistent KV-Caching grammar engine (100% cache hit on 26.2K tokens, 2.2× speedup)."
      },
      url: "https://doi.org/10.5281/zenodo.24769368",
      bibtex: `@dataset{contreras2026puquina,\n  title  = {Puquina NLP Legacy: Open Diplomatic 1607, Leipzig IGT, and Lexicon Resources with Persistent KV-Caching for Puquina (puq)},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.5281/zenodo.24769368},\n  url    = {https://huggingface.co/datasets/makitty/puquina-nlp-legacy},\n  note   = {Disentangle Lab; Hugging Face DOI: 10.57967/hf/12212}\n}`
    },
    {
      id: "arxiv-2610-38580",
      year: "2026",
      category: "khipu",
      kind: {
        es: "Preprint · arXiv:2610.38580",
        en: "Preprint · arXiv:2610.38580"
      },
      title: {
        es: "Minería de patrones estructurales en khipus incas: un reanálisis del Khipu Field Guide (KFG, n = 650)",
        en: "Structural Pattern Mining in Inka Khipus: A KFG Re-Analysis (n = 650)"
      },
      venue: {
        es: "arXiv:2610.38580 · Reanálisis KFG (n = 650)",
        en: "arXiv:2610.38580 · KFG Re-Analysis (n = 650)"
      },
      abstract: {
        es: "Reanaliza la muestra de 650 khipus del KFG controlando tamaño del khipu (42–70% de varianza) y sesgos de catalogador (HP vs. UR, p = 0.044; colinealidad AS VIF = 5.0), demuestra que UMAP+HDBSCAN no separa la muestra de modelos nulos y replica la heurística S/Z recuperando 8/10 candidatos publicados y 34 nuevos.",
        en: "Re-analyzes the 650-khipu KFG sample controlling for khipu size (42–70% of variance) and cataloger documentation confounds (HP vs. UR, p = 0.044; AS collinearity VIF = 5.0), shows UMAP+HDBSCAN fails to separate the sample from permutation/Gaussian nulls, and replicates the S/Z-knot heuristic recovering 8/10 published candidates plus 34 new ones."
      },
      url: "https://arxiv.org/abs/2610.38580",
      bibtex: `@misc{contreras2026kfg,\n  title  = {Structural Pattern Mining in Inka Khipus: A KFG Re-Analysis},\n  author = {Contreras, Maria},\n  year   = {2026},\n  eprint = {2610.38580},\n  archivePrefix = {arXiv}\n}`
    },
    {
      id: "arxiv-2607-00185",
      year: "2026",
      category: "khipu",
      kind: {
        es: "Preprint · arXiv:2607.00185",
        en: "Preprint · arXiv:2607.00185"
      },
      title: {
        es: "Khipu-ML: Clustering en el Open Khipu Repository, estilo imperial tardío y replicación de mitades en el Valle del Santa",
        en: "Khipu-ML: Clustering the Open Khipu Repository, Late Horizon Imperial Style & Santa Valley Moiety Replication"
      },
      venue: {
        es: "arXiv:2607.00185 · Zenodo DOI: 10.5281/zenodo.24619584",
        en: "arXiv:2607.00185 · Zenodo DOI: 10.5281/zenodo.24619584"
      },
      abstract: {
        es: "Extrae 27 rasgos estructurales por ejemplar en 619 khipus del OKR (54,403 cuerdas, 110,677 nudos), clasifica el estilo imperial del Horizonte Tardío (XGBoost F1 = 0.86), replica la estructura recto/verso del Valle del Santa (KH0323–KH0328) y audita sesgos de colección museográfica.",
        en: "Extracts 27 structural features per specimen across 619 OKR khipus (54,403 cords, 110,677 knots), classifies Late Horizon imperial style (XGBoost F1 = 0.86), reproduces Santa Valley recto/verso moiety structure (KH0323–KH0328), and audits museum collecting confounds."
      },
      url: "https://arxiv.org/abs/2607.00185",
      bibtex: `@misc{contreras2026khipuml,\n  title  = {Machine Learning on Inka Khipus: Clustering, Provenance, and Moiety Replication in the Open Khipu Repository},\n  author = {Contreras, Maria},\n  year   = {2026},\n  eprint = {2607.00185},\n  archivePrefix = {arXiv},\n  doi    = {10.5281/zenodo.24619584}\n}`
    },
    {
      id: "arxiv-2606-23943",
      year: "2026",
      category: "low-resource",
      kind: {
        es: "Preprint · arXiv:2606.23943",
        en: "Preprint · arXiv:2606.23943"
      },
      title: {
        es: "QuechuaTok: Benchmark de tokenización morfológica para el Quechua Sureño (BPE, Unigram, WordPiece vs. PRPE)",
        en: "QuechuaTok: Morphological Tokenization Benchmark for Southern Quechua (BPE, Unigram, WordPiece vs. PRPE)"
      },
      venue: {
        es: "arXiv:2606.23943 · Zenodo DOI: 10.5281/zenodo.24619087",
        en: "arXiv:2606.23943 · Zenodo DOI: 10.5281/zenodo.24619087"
      },
      abstract: {
        es: "Demuestra que la tasa de fertilidad por sí sola oculta errores de segmentación morfológica en lenguas aglutinantes y presenta PRPE, un segmentador basado en reglas instalable vía pip que alcanza 83.33% de MorphAcc sin entrenamiento.",
        en: "Demonstrates that fertility rate alone masks linguistically incorrect morpheme boundaries in agglutinative languages and introduces PRPE, a zero-training rule-based segmenter achieving 83.33% MorphAcc."
      },
      url: "https://arxiv.org/abs/2606.23943",
      bibtex: `@misc{contreras2026quechuatok,\n  title  = {QuechuaTok: Morphological Tokenization Benchmark for Southern Quechua},\n  author = {Contreras, Maria},\n  year   = {2026},\n  eprint = {2606.23943},\n  archivePrefix = {arXiv},\n  doi    = {10.5281/zenodo.24619087}\n}`
    },
    {
      id: "zenodo-24619732",
      year: "2026",
      category: "khipu",
      kind: {
        es: "Nota de investigación · Zenodo DOI",
        en: "Research Note · Zenodo DOI"
      },
      title: {
        es: "Grafos estructurales de khipus andinos: auditoría relacional, sumas en cuerda superior y explorador interactivo",
        en: "Structural Graphs of Andean Khipus: Relational Audit, Exact Top-Cord Sums & Interactive Explorer"
      },
      venue: {
        es: "Zenodo DOI: 10.5281/zenodo.24619732 · Explorador en vivo",
        en: "Zenodo DOI: 10.5281/zenodo.24619732 · Live Explorer"
      },
      abstract: {
        es: "Representa los 619 khipus del OKR como grafos dirigidos tipados en NetworkX, reporta 35.2% de sumas exactas en cuerdas superiores (>5× nulo, p = 0.001), audita 28 enlaces físicos frente a 13 artefactos de base de datos e incluye el Khipu Structural Graph Explorer.",
        en: "Models all 619 OKR khipus as typed NetworkX graphs, finds 35.2% exact top-cord cluster sums (>5× null, p = 0.001), audits 28 physical vs. 13 DB-artifact inter-khipu links, and ships the browser-based Khipu Structural Graph Explorer."
      },
      url: "https://doi.org/10.5281/zenodo.24619732",
      bibtex: `@misc{contreras2026khipugraphs,\n  title  = {Structural Graphs of Andean Khipus (Open Khipu Repository)},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.5281/zenodo.24619732},\n  note   = {Disentangle Lab}\n}`
    },
    {
      id: "zenodo-24610674",
      year: "2026",
      category: "khipu",
      kind: {
        es: "Manuscrito pre-registrado · Zenodo DOI",
        en: "Pre-Registered Manuscript · Zenodo DOI"
      },
      title: {
        es: "Invarianza de archivo pre-registrada, regularidades en subsidiarias y enlaces putativos entre khipus de Berlín",
        en: "Pre-Specified Archive Invariance, Candidate Subsidiary Regularities & Putative Split-Ledger Links in Inka Khipus"
      },
      venue: {
        es: "Zenodo DOI: 10.5281/zenodo.24610674 · Pre-registro SHA-256",
        en: "Zenodo DOI: 10.5281/zenodo.24610674 · SHA-256 PREREGISTRATION"
      },
      abstract: {
        es: "Evalúa invarianza cromática y numérica por archivo controlada por aridad, documenta el resultado nulo (0/30) contra Textos Andinos y reporta cinco regularidades jerárquicas en subsidiarias (R1–R5) junto a enlaces candidatos en colecciones de Berlín.",
        en: "Evaluates arity-controlled archive invariance, transparently logs the 0/30 colonial Textos Andinos null, and reports five candidate subsidiary regularities (R1–R5) alongside putative Berlin split-ledger links."
      },
      url: "https://doi.org/10.5281/zenodo.24610674",
      bibtex: `@misc{contreras2026khipualignment,\n  title  = {Pre-Specified Archive Invariance, Candidate Subsidiary Regularities, and Putative Split-Ledger Links in Inka Khipus},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.5281/zenodo.24610674},\n  note   = {Disentangle Lab}\n}`
    },
    {
      id: "zenodo-24618798",
      year: "2026",
      category: "glyphs",
      kind: {
        es: "Benchmark · Zenodo DOI",
        en: "Benchmark · Zenodo DOI"
      },
      title: {
        es: "HieroTok: Tokenización morfológica y fusión multimodal con jeroglíficos para Egipcio Antiguo (TLA v18-premium)",
        en: "HieroTok: Morphological & Multimodal Hieroglyphic Tokenization Benchmark for Earlier Egyptian"
      },
      venue: {
        es: "Zenodo DOI: 10.5281/zenodo.24618798 · 10 semillas pareadas",
        en: "Zenodo DOI: 10.5281/zenodo.24618798 · 10 matched seeds"
      },
      abstract: {
        es: "Mide recuperación morfológica, UPOS y traducción Egipcio → Alemán en 12,773 oraciones del TLA: demuestra doble disociación causal en determinativos finales (-8.29 pp OOV al omitir el último signo) y ganancias consistentes en 10/10 semillas al fusionar transliteración + jeroglíficos.",
        en: "Evaluates morphological boundary recovery, UPOS tagging, and Earlier Egyptian → German MT across 12,773 TLA sentences: uncovers causal double dissociation in word-final determinatives (-8.29 pp OOV on final-sign drop) and 10/10 seed gains from multimodal translit + glyph fusion."
      },
      url: "https://doi.org/10.5281/zenodo.24618798",
      bibtex: `@misc{contreras2026hierotok,\n  title  = {HieroTok: Morphological and Multimodal Hieroglyphic Tokenization Benchmark for Earlier Egyptian},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.5281/zenodo.24618798},\n  note   = {Disentangle Lab}\n}`
    },
    {
      id: "zenodo-24619734",
      year: "2026",
      category: "llm",
      kind: {
        es: "Estudio empírico · Zenodo DOI",
        en: "Empirical Study · Zenodo DOI"
      },
      title: {
        es: "Sesgo de calibración multilingüe en compresión KV-cache de bajo rango para lenguas de bajos recursos",
        en: "Cross-Lingual Calibration Bias in Low-Rank KV-Cache Compression for Low-Resource Languages"
      },
      venue: {
        es: "Zenodo DOI: 10.5281/zenodo.24619734 · Qwen3-1.7B & Llama-3.2-3B",
        en: "Zenodo DOI: 10.5281/zenodo.24619734 · Qwen3-1.7B & Llama-3.2-3B"
      },
      abstract: {
        es: "Contrasta compresión SVD de Keys y Values en inglés, español, finés y quechua ayacuchano: demuestra que V concentra la penalización multilingüe, pos 0 es crítico bajo QK-RMSNorm y mezclar 5k tokens de Wikipedia en proyección conjunta recupera hasta el 98% de la pérdida.",
        en: "Contrasts low-rank SVD compression of Keys vs. Values across English, Spanish, Finnish, and Ayacucho Quechua: shows Values carry severe cross-lingual bias, position-0 sink protection prevents QK-Norm explosion, and mixing 5k Wikipedia tokens in joint projection recovers up to 98% of the penalty."
      },
      url: "https://doi.org/10.5281/zenodo.24619734",
      bibtex: `@misc{contreras2026kvcache,\n  title  = {Cross-Lingual Calibration Bias in Low-Rank KV-Cache Compression for Low-Resource Languages},\n  author = {Contreras, Maria},\n  year   = {2026},\n  doi    = {10.5281/zenodo.24619734},\n  note   = {Disentangle Lab}\n}`
    }
  ],

  artifacts: [
    {
      id: "DL-01",
      name: "Khipu-ML",
      domain: {
        es: "Clustering, clasificación imperial (F1 0.86) y replicación Valle del Santa",
        en: "Corpus clustering, imperial style (F1 0.86) & Santa Valley replication"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/Khipu-ML",
      doi: "10.5281/zenodo.24619584",
      doiUrl: "https://doi.org/10.5281/zenodo.24619584"
    },
    {
      id: "DL-02",
      name: "khipu-okr-kfg-concordance",
      domain: {
        es: "Auditoría 1-a-1 OKR v2.1.0 ↔ KFG (n = 611; 33,752 cuerdas)",
        en: "1-to-1 OKR v2.1.0 ↔ KFG concordance audit (n = 611; 33,752 pendants)"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/khipu-okr-kfg-concordance",
      doi: "10.5281/zenodo.24619587",
      doiUrl: "https://doi.org/10.5281/zenodo.24619587"
    },
    {
      id: "DL-03",
      name: "khipu-intra-grammar",
      domain: {
        es: "Permutaciones pareadas intra-khipu y homología tabular (n = 512)",
        en: "Within-khipu paired permutations & tabular homology (n = 512)"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/khipu-intra-grammar",
      doi: "10.5281/zenodo.24619730",
      doiUrl: "https://doi.org/10.5281/zenodo.24619730"
    },
    {
      id: "DL-04",
      name: "khipu-structural-graphs",
      domain: {
        es: "Grafos NetworkX, sumas en cuerda superior y Explorer en vivo",
        en: "NetworkX structural graphs, top-cord sums & Live Explorer"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/khipu-structural-graphs",
      doi: "10.5281/zenodo.24619732",
      doiUrl: "https://doi.org/10.5281/zenodo.24619732"
    },
    {
      id: "DL-05",
      name: "khipu-semantic-alignment",
      domain: {
        es: "Protocolo SHA-256 pre-registrado, regularidades R1–R5 y visor de Berlín",
        en: "SHA-256 pre-registered invariance, R1–R5 & Berlin Triptych Viewer"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/khipu-semantic-alignment",
      doi: "10.5281/zenodo.24610674",
      doiUrl: "https://doi.org/10.5281/zenodo.24610674"
    },
    {
      id: "DL-06",
      name: "QuechuaTok",
      domain: {
        es: "Benchmark de tokenización morfológica para Quechua Sureño (PRPE)",
        en: "Morphological tokenization benchmark for Southern Quechua (PRPE)"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/QuechuaTok",
      doi: "10.5281/zenodo.24619087",
      doiUrl: "https://doi.org/10.5281/zenodo.24619087"
    },
    {
      id: "DL-07",
      name: "HieroTok",
      domain: {
        es: "Tokenización morfológica y multimodal en Egipcio Antiguo (TLA v18)",
        en: "Morphological & multimodal hieroglyph tokenization (TLA v18)"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/HieroTok",
      doi: "10.5281/zenodo.24618798",
      doiUrl: "https://doi.org/10.5281/zenodo.24618798"
    },
    {
      id: "DL-08",
      name: "kv-cache-low-resources",
      domain: {
        es: "Compresión KV-cache de bajo rango (en, es, fi, qu) en Qwen3 y Llama-3.2",
        en: "Low-rank KV-cache compression (en, es, fi, qu) on Qwen3 & Llama-3.2"
      },
      license: "Apache-2.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/kv-cache-low-resources",
      doi: "10.5281/zenodo.24619734",
      doiUrl: "https://doi.org/10.5281/zenodo.24619734"
    },
    {
      id: "DL-09",
      name: "puquina-nlp-legacy",
      domain: {
        es: "Corpus diplomático 1607 (BNP), IGT Leipzig, 334 raíces y KV Caching en Puquina",
        en: "1607 diplomatic corpus (BNP), Leipzig IGT, 334 roots & KV Caching for Puquina"
      },
      license: "CC BY-SA 4.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/puquina-nlp-legacy",
      doi: "10.5281/zenodo.24769368",
      doiUrl: "https://doi.org/10.5281/zenodo.24769368",
      hfDoi: "10.57967/hf/12212",
      hfDoiUrl: "https://doi.org/10.57967/hf/12212"
    },
    {
      id: "DL-10",
      name: "mochica-nlp-legacy",
      domain: {
        es: "Base CLDF + SQLite (521 lexemas), 210 IGT Leipzig, puente Puquina ↔ Mochica y KV-Cache",
        en: "CLDF + SQLite lexicon (521 lexemes), 210 Leipzig IGT, Puquina ↔ Mochica bridge & KV-Cache"
      },
      license: "CC BY-SA 4.0",
      sourceType: "github",
      url: "https://github.com/Disentangle-Lab/mochica-nlp-legacy",
      doi: "10.5281/zenodo.24770362",
      doiUrl: "https://doi.org/10.5281/zenodo.24770362",
      hfDoi: "10.57967/hf/12213",
      hfDoiUrl: "https://doi.org/10.57967/hf/12213"
    },
    {
      id: "DL-11",
      name: "cholon-nlp-legacy",
      domain: {
        es: "733 unidades (259 raíces; Mata Libros I–III & V, MC1790, Tessmann), 638 gold morfológicas y benchmark OOD",
        en: "733 units (259 stems; Mata Books I–III & V, MC1790, Tessmann), 638 gold segmentations & OOD benchmark"
      },
      license: "CC BY 4.0",
      url: "https://github.com/Disentangle-Lab/cholon-nlp-legacy",
      hfDoi: "10.57967/hf/12214",
      hfDoiUrl: "https://doi.org/10.57967/hf/12214"
    },
    {
      id: "DL-12",
      name: "quechua-chanka-unified-v2",
      domain: {
        es: "Corpus paralelo español ↔ quechua chanka (91k pares de entrenamiento; 12,206 de prueba)",
        en: "Spanish ↔ Quechua Chanka parallel corpus (91k training pairs; 12,206 test pairs)"
      },
      license: "Per-source (Rosettia: CC BY 4.0)",
      sourceType: "hf",
      url: "https://huggingface.co/datasets/makitty/quechua-chanka-unified-v2",
      doi: "10.57967/hf/12211",
      doiUrl: "https://doi.org/10.57967/hf/12211"
    },
    {
      id: "DL-13",
      name: "quechua-chanka-mt-prpe",
      domain: {
        es: "Modelo de traducción es → qu con tokenizador PRPE (MorphAcc 83.33%, BLEU 7.05, chrF 41.10)",
        en: "es → qu translation model with PRPE tokenizer (MorphAcc 83.33%, BLEU 7.05, chrF 41.10)"
      },
      license: "Apache-2.0",
      sourceType: "hf",
      url: "https://huggingface.co/makitty/quechua-chanka-mt-prpe",
      doi: "10.57967/hf/12215",
      doiUrl: "https://doi.org/10.57967/hf/12215"
    },
    {
      id: "DL-14",
      name: "quechua-chanka-mt-bpe",
      domain: {
        es: "Modelo base es → qu con BPE de 16k (MorphAcc 6.67%, BLEU 4.18, chrF 35.13)",
        en: "Baseline es → qu model with 16k BPE (MorphAcc 6.67%, BLEU 4.18, chrF 35.13)"
      },
      license: "Apache-2.0",
      sourceType: "hf",
      url: "https://huggingface.co/makitty/quechua-chanka-mt-bpe",
      doi: "10.57967/hf/12216",
      doiUrl: "https://doi.org/10.57967/hf/12216"
    },
    {
      id: "DL-15",
      name: "sechura-nlp-legacy",
      domain: {
        es: "167 unidades verificadas (81 Sechura + 86 Tallán), CLDF 1.0 y sonda zero-shot pareada en 5 tokenizadores",
        en: "167 verified units (81 Sechura + 86 Tallán), CLDF 1.0 & paired zero-shot probe across 5 tokenizers"
      },
      license: "Apache-2.0 / CC BY 4.0",
      url: "https://github.com/Disentangle-Lab/sechura-nlp-legacy",
      doi: "10.5281/zenodo.24949559",
      doiUrl: "https://doi.org/10.5281/zenodo.24949559"
    }
  ],

  charterPrinciples: [
    {
      title: {
        es: "01 / Complementariedad ML",
        en: "01 / Complementary ML Craft"
      },
      description: {
        es: "Las exigencias de evaluación, pruebas y reproducibilidad de la ingeniería de ML en industria se aplican aquí a problemas lingüísticos y arqueológicos abiertos.",
        en: "Evaluation discipline, automated testing, and reproducibility from industry ML engineering directly inform every open linguistic and archaeological pipeline."
      }
    },
    {
      title: {
        es: "02 / Controles pareados y nulos",
        en: "02 / Paired Controls & Nulls"
      },
      description: {
        es: "Cada hallazgo se contrasta contra modelos nulos intra-ejemplar, auditorías de datos faltantes y resultados negativos reportados con transparencia.",
        en: "Findings are stress-tested against within-specimen null models, missingness audits, and pre-registered negative results reported openly."
      }
    },
    {
      title: {
        es: "03 / Artefactos permanentes",
        en: "03 / Permanent Artifacts"
      },
      description: {
        es: "3 preprints abiertos en arXiv, 10 DOIs archivados en Zenodo, paquetes instalables y exploradores interactivos con licencias abiertas.",
        en: "3 open arXiv preprints, 10 archived Zenodo DOIs, pip-installable packages, and interactive browsers shipped under open licenses."
      }
    }
  ]
};
