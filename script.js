/**
 * ============================================================================
 * PORTFOLIO APPLICATION LOGIC (script.js)
 * ============================================================================
 * Pure vanilla JavaScript — zero external dependencies, works directly over
 * file:// when double-clicking index.html.
 *
 * Modules:
 *   1. Helpers & Security  (escapeHtml, safeUrl, safeImgSrc, storage helpers)
 *   2. State Management    (active profile data, filter, quote index, modals)
 *   3. Renderers           (hero, about, work, experience, impact, contact)
 *   4. Interactive Logic   (filters, project modal, quote switcher, schema)
 *   5. Contact Form        (validation + localStorage notes drawer)
 *   6. Motion & Navigation (scroll progress, IntersectionObserver, counters)
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    notes: "professor_portfolio_saved_notes_v1",
    schemaOverride: "professor_portfolio_schema_override_v1"
  };

  const REQUIRED_SECTIONS = [
    "identity",
    "highlights",
    "capabilities",
    "projects",
    "experience",
    "achievements",
    "featuredInitiatives",
    "quotes",
    "contact"
  ];

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    data: null,
    activeCategory: "All",
    filteredProjects: [],
    currentModalIndex: -1,
    activeQuoteIndex: 0,
    lastFocusedElement: null,
    countersAnimated: false
  };

  /* ------------------------------------------------------------------------
   * 1. Helpers & Security
   * ---------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (trimmed.startsWith("#")) return trimmed;
    if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
    // Allow relative local paths without leading slash or traversal tricks
    if (!/^[a-z]+:/i.test(trimmed) && !trimmed.startsWith("//")) {
      return trimmed.replace(/^\/+/, "");
    }
    return "";
  }

  function padIndex(num) {
    return String(num).padStart(2, "0");
  }

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function removeStorage(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (_err) {
      // Ignore storage errors in restricted environments
    }
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildFallbackPlate(indexLabel, title, meta) {
    const plate = document.createElement("div");
    plate.className = "fallback-plate";

    const idx = document.createElement("span");
    idx.className = "fallback-plate-index";
    idx.textContent = indexLabel || "ARCHIVE PLATE";

    const heading = document.createElement("p");
    heading.className = "fallback-plate-title";
    heading.textContent = title || "Editorial Study";

    const foot = document.createElement("span");
    foot.className = "fallback-plate-meta";
    foot.textContent = meta || "Typographic plate";

    plate.append(idx, heading, foot);
    return plate;
  }

  function createMediaElement(src, alt, fallbackIndex, fallbackTitle, fallbackMeta) {
    const cleaned = safeUrl(src);
    if (!cleaned) {
      return buildFallbackPlate(fallbackIndex, fallbackTitle, fallbackMeta);
    }

    const img = document.createElement("img");
    img.src = cleaned;
    img.alt = alt || fallbackTitle || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", function () {
      const parent = img.parentNode;
      if (parent) {
        parent.replaceChild(
          buildFallbackPlate(fallbackIndex, fallbackTitle, fallbackMeta),
          img
        );
      }
    });
    return img;
  }

  function isValidSchema(candidate) {
    if (!candidate || typeof candidate !== "object") {
      return { ok: false, error: "Root JSON value must be an object." };
    }
    const missing = REQUIRED_SECTIONS.filter((key) => !(key in candidate));
    if (missing.length > 0) {
      return {
        ok: false,
        error: "Missing required top-level keys: " + missing.join(", ")
      };
    }
    if (!candidate.identity || typeof candidate.identity !== "object") {
      return { ok: false, error: "'identity' must be an object." };
    }
    if (!Array.isArray(candidate.projects) || candidate.projects.length === 0) {
      return { ok: false, error: "'projects' must be a non-empty array." };
    }
    return { ok: true };
  }

  function loadInitialData() {
    const override = readStorage(STORAGE_KEYS.schemaOverride, null);
    if (override && isValidSchema(override).ok) {
      return deepClone(override);
    }
    return deepClone(PORTFOLIO_DATA);
  }

  /* ------------------------------------------------------------------------
   * 2. DOM Renderers
   * ---------------------------------------------------------------------- */
  function renderIdentityAndHero(identity) {
    document.title = identity.pageTitle || identity.brandWordmark || "Academic Portfolio";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && identity.metaDescription) {
      metaDesc.setAttribute("content", identity.metaDescription);
    }

    document.getElementById("brandWordmark").textContent = identity.brandWordmark || "Portfolio";
    document.getElementById("heroEyebrow").textContent = identity.eyebrow || "";
    document.getElementById("heroHeadline").textContent = identity.headline || "";
    document.getElementById("heroSummary").textContent = identity.summary || "";
    document.getElementById("heroMeta").textContent = identity.metaLine || "";

    const primaryCta = document.getElementById("heroPrimaryCta");
    primaryCta.textContent = identity.primaryCtaLabel || "Explore Work";
    primaryCta.setAttribute("href", safeUrl(identity.primaryCtaHref) || "#work");

    const secondaryCta = document.getElementById("heroSecondaryCta");
    secondaryCta.textContent = identity.secondaryCtaLabel || "Experience";
    secondaryCta.setAttribute("href", safeUrl(identity.secondaryCtaHref) || "#experience");

    const heroMediaFrame = document.getElementById("heroMediaFrame");
    heroMediaFrame.innerHTML = "";
    const heroMedia = createMediaElement(
      identity.heroImage,
      identity.heroImageAlt,
      "PORTRAIT / PLATE",
      identity.brandWordmark,
      identity.eyebrow
    );
    if (heroMedia.tagName === "IMG") {
      heroMedia.loading = "eager";
    }
    heroMediaFrame.appendChild(heroMedia);

    document.getElementById("heroCaption").textContent = identity.heroCaption || "";
    document.getElementById("footerCopy").textContent =
      identity.footerCopyright || identity.brandWordmark || "";
  }

  function renderHighlights(highlights) {
    const strip = document.getElementById("highlightsStrip");
    strip.innerHTML = "";
    const list = Array.isArray(highlights) ? highlights : [];

    list.forEach((item) => {
      const card = document.createElement("div");
      card.className = "highlight-item";

      const valueEl = document.createElement("span");
      valueEl.className = "highlight-value";
      valueEl.textContent = item.value || "";
      if (typeof item.countTo === "number" && Number.isFinite(item.countTo)) {
        valueEl.dataset.countTo = String(item.countTo);
        valueEl.dataset.suffix = item.suffix || "";
        valueEl.dataset.finalText = item.value || "";
      }

      const labelEl = document.createElement("span");
      labelEl.className = "highlight-label";
      labelEl.textContent = item.label || "";

      const detailEl = document.createElement("span");
      detailEl.className = "highlight-detail";
      detailEl.textContent = item.detail || "";

      card.append(valueEl, labelEl, detailEl);
      strip.appendChild(card);
    });
  }

  function animateCounters() {
    if (state.countersAnimated) return;
    state.countersAnimated = true;

    const counters = document.querySelectorAll(".highlight-value[data-count-to]");
    if (prefersReducedMotion || !counters.length) return;

    const duration = 1150;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Exponential ease-out for calm editorial settling
      const eased = 1 - Math.pow(1 - progress, 3);

      counters.forEach((el) => {
        const target = Number(el.dataset.countTo);
        const suffix = el.dataset.suffix || "";
        const finalText = el.dataset.finalText || String(target) + suffix;
        if (progress < 1) {
          const current = Math.round(target * eased);
          el.textContent = String(current) + suffix;
        } else {
          el.textContent = finalText;
        }
      });

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    }

    window.requestAnimationFrame(tick);
  }

  function renderAboutAndCapabilities(identity, capabilities) {
    document.getElementById("aboutHeading").textContent = identity.aboutHeading || "Biography";

    const proseWrap = document.getElementById("aboutParagraphs");
    proseWrap.innerHTML = "";
    const paragraphs = Array.isArray(identity.aboutParagraphs) ? identity.aboutParagraphs : [];
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      proseWrap.appendChild(p);
    });

    const eduBlock = document.getElementById("educationBlock");
    eduBlock.innerHTML = "";
    const education = Array.isArray(identity.education) ? identity.education : [];
    if (education.length > 0) {
      const heading = document.createElement("h3");
      heading.className = "education-heading";
      heading.textContent = "Education";
      eduBlock.appendChild(heading);

      const list = document.createElement("ul");
      list.className = "education-list";
      education.forEach((ed) => {
        const li = document.createElement("li");
        li.className = "education-item";
        li.innerHTML =
          '<span class="education-year">' + escapeHtml(ed.year) + "</span>" +
          '<div class="education-detail">' +
          "<strong>" + escapeHtml(ed.degree) + "</strong>" +
          "<span>" + escapeHtml(ed.institution) + (ed.note ? " — " + escapeHtml(ed.note) : "") + "</span>" +
          "</div>";
        list.appendChild(li);
      });
      eduBlock.appendChild(list);
    }

    const capList = document.getElementById("capabilitiesList");
    capList.innerHTML = "";
    (Array.isArray(capabilities) ? capabilities : []).forEach((cap, idx) => {
      const li = document.createElement("li");
      li.className = "capability-item";
      li.innerHTML =
        '<span class="capability-num">' + escapeHtml(cap.number || padIndex(idx + 1)) + "</span>" +
        "<div>" +
        '<h3 class="capability-title">' + escapeHtml(cap.title) + "</h3>" +
        '<p class="capability-desc">' + escapeHtml(cap.description) + "</p>" +
        "</div>";
      capList.appendChild(li);
    });
  }

  function getCategories(projects) {
    const seen = new Set();
    const list = ["All"];
    projects.forEach((proj) => {
      if (proj.category && !seen.has(proj.category)) {
        seen.add(proj.category);
        list.push(proj.category);
      }
    });
    return list;
  }

  function renderFilterBar() {
    const bar = document.getElementById("filterBar");
    bar.innerHTML = "";
    const categories = getCategories(state.data.projects || []);

    if (!categories.includes(state.activeCategory)) {
      state.activeCategory = "All";
    }

    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-tab" + (cat === state.activeCategory ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", cat === state.activeCategory ? "true" : "false");
      btn.textContent = cat;
      btn.addEventListener("click", function () {
        if (state.activeCategory === cat) return;
        state.activeCategory = cat;
        updateFilterTabStates();
        switchWorkCategory();
      });
      bar.appendChild(btn);
    });
  }

  function updateFilterTabStates() {
    document.querySelectorAll(".filter-tab").forEach((btn) => {
      const active = btn.textContent === state.activeCategory;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function switchWorkCategory() {
    const stage = document.getElementById("workStage");
    if (prefersReducedMotion) {
      renderProjects();
      return;
    }
    stage.classList.add("is-switching");
    window.setTimeout(function () {
      renderProjects();
      window.requestAnimationFrame(function () {
        stage.classList.remove("is-switching");
      });
    }, 180);
  }

  function bindCardInteraction(el, index) {
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.addEventListener("click", function () {
      openProjectModal(index, el);
    });
    el.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectModal(index, el);
      }
    });
  }

  function renderProjects() {
    const allProjects = Array.isArray(state.data.projects) ? state.data.projects : [];
    const filtered =
      state.activeCategory === "All"
        ? allProjects
        : allProjects.filter((p) => p.category === state.activeCategory);

    state.filteredProjects = filtered;

    const featuredEl = document.getElementById("featuredWork");
    const gridEl = document.getElementById("workGrid");
    featuredEl.innerHTML = "";
    gridEl.innerHTML = "";

    // Replace node listeners cleanly by cloning when re-rendering featured card
    const freshFeatured = featuredEl.cloneNode(false);
    featuredEl.parentNode.replaceChild(freshFeatured, featuredEl);

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.className = "saved-note-empty";
      empty.textContent = "No case studies match this category.";
      gridEl.appendChild(empty);
      return;
    }

    // Featured lead item
    const lead = filtered[0];
    const leadMedia = document.createElement("div");
    leadMedia.className = "featured-media";
    leadMedia.appendChild(
      createMediaElement(
        lead.image,
        lead.imageAlt,
        "FEATURED · " + (lead.category || "STUDY"),
        lead.title,
        lead.year
      )
    );

    const leadBody = document.createElement("div");
    leadBody.className = "featured-body";
    leadBody.innerHTML =
      "<div>" +
      '<div class="work-kicker">' +
      "<span>" + escapeHtml(lead.category) + " · Featured</span>" +
      '<span class="work-year">' + escapeHtml(lead.year) + "</span>" +
      "</div>" +
      '<h3 class="featured-title">' + escapeHtml(lead.title) + "</h3>" +
      '<p class="work-summary">' + escapeHtml(lead.summary) + "</p>" +
      "</div>" +
      '<div class="work-metric-line">' +
      "<span>" + escapeHtml(lead.metric || lead.venues || "") + "</span>" +
      '<span class="work-read-more">Read Case Study &rarr;</span>' +
      "</div>";

    freshFeatured.append(leadMedia, leadBody);
    bindCardInteraction(freshFeatured, 0);

    // Remaining 2-column grid
    filtered.slice(1).forEach((proj, offset) => {
      const realIndex = offset + 1;
      const card = document.createElement("article");
      card.className = "work-card";

      const media = document.createElement("div");
      media.className = "work-card-media";
      media.appendChild(
        createMediaElement(
          proj.image,
          proj.imageAlt,
          padIndex(realIndex + 1) + " · " + (proj.category || "STUDY"),
          proj.title,
          proj.year
        )
      );

      const body = document.createElement("div");
      body.className = "work-card-body";
      body.innerHTML =
        '<div class="work-kicker">' +
        "<span>" + escapeHtml(proj.category) + "</span>" +
        '<span class="work-year">' + escapeHtml(proj.year) + "</span>" +
        "</div>" +
        '<h3 class="work-card-title">' + escapeHtml(proj.title) + "</h3>" +
        '<p class="work-summary">' + escapeHtml(proj.summary) + "</p>" +
        '<div class="work-metric-line">' +
        "<span>" + escapeHtml(proj.metric || proj.venues || "") + "</span>" +
        '<span class="work-read-more">Inspect &rarr;</span>' +
        "</div>";

      card.append(media, body);
      bindCardInteraction(card, realIndex);
      gridEl.appendChild(card);
    });
  }

  function renderExperienceAndAwards(experience, achievements) {
    const timelineList = document.getElementById("timelineList");
    timelineList.innerHTML = "";
    (Array.isArray(experience) ? experience : []).forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item";
      li.innerHTML =
        '<span class="timeline-period">' + escapeHtml(item.period) + "</span>" +
        "<div>" +
        '<h4 class="timeline-role">' + escapeHtml(item.role) + "</h4>" +
        '<p class="timeline-org">' + escapeHtml(item.organization) + "</p>" +
        '<p class="timeline-note">' + escapeHtml(item.note) + "</p>" +
        "</div>";
      timelineList.appendChild(li);
    });

    const awardsList = document.getElementById("awardsList");
    awardsList.innerHTML = "";
    (Array.isArray(achievements) ? achievements : []).forEach((award) => {
      const li = document.createElement("li");
      li.className = "award-item";
      li.innerHTML =
        '<span class="award-year">' + escapeHtml(award.year) + "</span>" +
        "<div>" +
        '<span class="award-title">' + escapeHtml(award.title) + "</span>" +
        '<span class="award-org">' + escapeHtml(award.organization) + "</span>" +
        "</div>";
      awardsList.appendChild(li);
    });
  }

  function renderQuotes(quotes) {
    const quoteModule = document.getElementById("quoteModule");
    const list = Array.isArray(quotes) ? quotes : [];
    if (list.length === 0) {
      quoteModule.hidden = true;
      return;
    }
    quoteModule.hidden = false;

    if (state.activeQuoteIndex >= list.length) {
      state.activeQuoteIndex = 0;
    }

    const indexBar = document.getElementById("quoteIndexBar");
    indexBar.innerHTML = "";
    indexBar.style.gridTemplateColumns =
      "repeat(" + Math.min(Math.max(list.length, 1), 4) + ", minmax(0, 1fr))";

    list.forEach((q, idx) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "quote-dot-tab" + (idx === state.activeQuoteIndex ? " is-active" : "");
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", idx === state.activeQuoteIndex ? "true" : "false");
      tab.textContent = q.shortLabel || padIndex(idx + 1) + " · " + (q.author || "Quote");
      tab.addEventListener("click", function () {
        setQuote(idx);
      });
      indexBar.appendChild(tab);
    });

    paintQuoteContent(list[state.activeQuoteIndex], list.length);
  }

  function paintQuoteContent(q, total) {
    document.getElementById("quoteText").textContent = "“" + (q.text || "") + "”";
    document.getElementById("quoteAuthor").textContent = q.author || "";
    document.getElementById("quoteSource").textContent = q.source || "";
    document.getElementById("quoteCounter").textContent =
      padIndex(state.activeQuoteIndex + 1) + " / " + padIndex(total);

    document.querySelectorAll(".quote-dot-tab").forEach((tab, idx) => {
      const active = idx === state.activeQuoteIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function setQuote(nextIndex) {
    const list = Array.isArray(state.data.quotes) ? state.data.quotes : [];
    if (list.length === 0) return;

    const normalized = (nextIndex + list.length) % list.length;
    if (normalized === state.activeQuoteIndex) return;
    state.activeQuoteIndex = normalized;

    const viewport = document.getElementById("quoteViewport");
    if (prefersReducedMotion) {
      paintQuoteContent(list[normalized], list.length);
      return;
    }

    viewport.classList.add("is-switching");
    window.setTimeout(function () {
      paintQuoteContent(list[normalized], list.length);
      window.requestAnimationFrame(function () {
        viewport.classList.remove("is-switching");
      });
    }, 190);
  }

  function renderImpact(initiatives) {
    const grid = document.getElementById("impactGrid");
    grid.innerHTML = "";
    (Array.isArray(initiatives) ? initiatives : []).forEach((item) => {
      const card = document.createElement("article");
      card.className = "impact-card";

      const url = safeUrl(item.url);
      const linkHtml = url
        ? '<a class="impact-link" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(item.linkLabel || "Learn More") + " &nearr;</a>"
        : "";

      card.innerHTML =
        '<div class="impact-meta">' +
        "<span>" + escapeHtml(item.category) + "</span>" +
        "<span>" + escapeHtml(item.year) + "</span>" +
        "</div>" +
        '<h3 class="impact-title">' + escapeHtml(item.title) + "</h3>" +
        '<p class="impact-desc">' + escapeHtml(item.description) + "</p>" +
        linkHtml;
      grid.appendChild(card);
    });
  }

  function renderContact(contact) {
    document.getElementById("contactIntro").textContent = contact.intro || "";

    const list = document.getElementById("contactList");
    list.innerHTML = "";

    const rows = [
      { label: "Affiliation", value: contact.affiliation, href: "" },
      { label: "Email", value: contact.email, href: contact.email ? "mailto:" + contact.email : "" },
      { label: "Office Phone", value: contact.phone, href: contact.phone ? "tel:" + contact.phone.replace(/[^+\d]/g, "") : "" },
      { label: "Office Address", value: contact.office, href: "" }
    ];

    rows.forEach((row) => {
      if (!row.value) return;
      const wrap = document.createElement("div");
      wrap.className = "contact-row";
      const valHtml = row.href
        ? '<a href="' + escapeHtml(safeUrl(row.href)) + '">' + escapeHtml(row.value) + "</a>"
        : escapeHtml(row.value);
      wrap.innerHTML = "<dt>" + escapeHtml(row.label) + "</dt><dd>" + valHtml + "</dd>";
      list.appendChild(wrap);
    });

    const linksWrap = document.getElementById("publicLinks");
    linksWrap.innerHTML = "";
    (Array.isArray(contact.links) ? contact.links : []).forEach((lnk) => {
      const url = safeUrl(lnk.url);
      if (!url) return;
      const a = document.createElement("a");
      a.className = "public-link";
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = lnk.label || url;
      linksWrap.appendChild(a);
    });

    const select = document.getElementById("inquirySubject");
    select.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select a subject...";
    select.appendChild(placeholder);

    const subjects = Array.isArray(contact.subjects) && contact.subjects.length
      ? contact.subjects
      : ["Research Collaboration", "Guest Lecture", "General Inquiry"];
    subjects.forEach((subj) => {
      const opt = document.createElement("option");
      opt.value = subj;
      opt.textContent = subj;
      select.appendChild(opt);
    });
  }

  function renderAll() {
    const d = state.data;
    renderIdentityAndHero(d.identity);
    renderHighlights(d.highlights);
    renderAboutAndCapabilities(d.identity, d.capabilities);
    renderFilterBar();
    renderProjects();
    renderExperienceAndAwards(d.experience, d.achievements);
    renderQuotes(d.quotes);
    renderImpact(d.featuredInitiatives);
    renderContact(d.contact);
    renderSavedNotes();
  }

  /* ------------------------------------------------------------------------
   * 3. Case Study Detail Modal
   * ---------------------------------------------------------------------- */
  function openProjectModal(index, triggerEl) {
    const projects = state.filteredProjects;
    if (!projects.length || index < 0 || index >= projects.length) return;

    state.lastFocusedElement = triggerEl || document.activeElement;
    state.currentModalIndex = index;

    populateProjectModal(projects[index], index, projects.length);

    const modal = document.getElementById("projectModal");
    modal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(function () {
      modal.classList.add("is-open");
      document.getElementById("closeProjectModal").focus();
    });
  }

  function populateProjectModal(proj, index, total) {
    document.getElementById("modalCategory").textContent = proj.category || "Research";
    document.getElementById("modalYear").textContent = proj.year || "";
    document.getElementById("modalTitle").textContent = proj.title || "";
    document.getElementById("modalSubtitle").textContent = proj.subtitle || proj.summary || "";

    const mediaWrap = document.getElementById("modalMedia");
    mediaWrap.innerHTML = "";
    mediaWrap.appendChild(
      createMediaElement(
        proj.image,
        proj.imageAlt,
        padIndex(index + 1) + " · " + (proj.category || "CASE STUDY"),
        proj.title,
        proj.year
      )
    );

    const metaGrid = document.getElementById("modalMetaGrid");
    metaGrid.innerHTML = "";
    [
      { label: "Role", value: proj.role },
      { label: "Publication / Venue", value: proj.venues },
      { label: "Collaborators", value: proj.collaborators }
    ].forEach((m) => {
      if (!m.value) return;
      const dl = document.createElement("dl");
      dl.className = "modal-meta-item";
      dl.innerHTML = "<dt>" + escapeHtml(m.label) + "</dt><dd>" + escapeHtml(m.value) + "</dd>";
      metaGrid.appendChild(dl);
    });
    metaGrid.hidden = metaGrid.children.length === 0;

    document.getElementById("modalOverview").textContent = proj.overview || proj.summary || "";
    document.getElementById("modalApproach").textContent = proj.approach || "";

    const contribEl = document.getElementById("modalContributions");
    contribEl.innerHTML = "";
    (Array.isArray(proj.contributions) ? proj.contributions : []).forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      contribEl.appendChild(li);
    });

    const outcomeEl = document.getElementById("modalOutcomes");
    outcomeEl.innerHTML = "";
    (Array.isArray(proj.outcomes) ? proj.outcomes : []).forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      outcomeEl.appendChild(li);
    });

    const quoteBlock = document.getElementById("modalQuoteBlock");
    if (proj.quote && proj.quote.text) {
      document.getElementById("modalQuoteText").textContent = "“" + proj.quote.text + "”";
      document.getElementById("modalQuoteCite").textContent = proj.quote.cite || "";
      quoteBlock.hidden = false;
    } else {
      quoteBlock.hidden = true;
    }

    const linksWrap = document.getElementById("modalLinks");
    linksWrap.innerHTML = "";
    (Array.isArray(proj.links) ? proj.links : []).forEach((lnk) => {
      const url = safeUrl(lnk.url);
      if (!url) return;
      const a = document.createElement("a");
      a.className = "btn-text";
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = (lnk.label || "Reference") + " ↗";
      linksWrap.appendChild(a);
    });

    document.getElementById("modalIndexLabel").textContent =
      padIndex(index + 1) + " / " + padIndex(total);

    document.getElementById("projectModalBody").scrollTop = 0;
  }

  function stepProjectModal(delta) {
    const total = state.filteredProjects.length;
    if (total === 0) return;
    state.currentModalIndex = (state.currentModalIndex + delta + total) % total;
    populateProjectModal(
      state.filteredProjects[state.currentModalIndex],
      state.currentModalIndex,
      total
    );
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    window.setTimeout(function () {
      modal.hidden = true;
      const anyOpen = document.querySelector(".modal-backdrop.is-open");
      if (!anyOpen) {
        document.body.classList.remove("modal-open");
      }
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
    }, prefersReducedMotion ? 0 : 210);
  }

  /* ------------------------------------------------------------------------
   * 4. Adapt Profile Schema Modal
   * ---------------------------------------------------------------------- */
  function openSchemaModal() {
    state.lastFocusedElement = document.activeElement;
    const modal = document.getElementById("schemaModal");
    const textarea = document.getElementById("schemaTextarea");
    const status = document.getElementById("schemaStatus");

    textarea.value = JSON.stringify(state.data, null, 2);
    status.textContent = "";
    status.classList.remove("is-error");

    modal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(function () {
      modal.classList.add("is-open");
      document.getElementById("closeSchemaModal").focus();
    });
  }

  function setSchemaStatus(message, isError) {
    const status = document.getElementById("schemaStatus");
    status.textContent = message;
    status.classList.toggle("is-error", Boolean(isError));
  }

  function copySchemaJson() {
    const text = document.getElementById("schemaTextarea").value;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          setSchemaStatus("JSON copied to clipboard.", false);
        },
        function () {
          fallbackCopy(text);
        }
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const temp = document.getElementById("schemaTextarea");
    temp.focus();
    temp.select();
    try {
      document.execCommand("copy");
      setSchemaStatus("JSON copied to clipboard.", false);
    } catch (_err) {
      setSchemaStatus("Press Ctrl/Cmd+C to copy the selected JSON.", false);
    }
  }

  function exportSchemaJson() {
    const text = document.getElementById("schemaTextarea").value;
    const blob = new Blob([text], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setSchemaStatus("Exported portfolio-data.json.", false);
  }

  function loadStarterTemplate() {
    if (typeof PORTFOLIO_STARTER_TEMPLATE === "object") {
      document.getElementById("schemaTextarea").value = JSON.stringify(
        PORTFOLIO_STARTER_TEMPLATE,
        null,
        2
      );
      setSchemaStatus("Loaded starter template. Click 'Apply JSON Live' to preview it.", false);
    }
  }

  function applySchemaLive() {
    const raw = document.getElementById("schemaTextarea").value.trim();
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      setSchemaStatus("Invalid JSON syntax: " + err.message, true);
      return;
    }

    const check = isValidSchema(parsed);
    if (!check.ok) {
      setSchemaStatus(check.error, true);
      return;
    }

    state.data = deepClone(parsed);
    state.activeCategory = "All";
    state.activeQuoteIndex = 0;
    state.countersAnimated = true;
    writeStorage(STORAGE_KEYS.schemaOverride, parsed);
    renderAll();
    setSchemaStatus("Applied live! Portfolio updated and saved in localStorage.", false);
  }

  function resetSchemaDefault() {
    removeStorage(STORAGE_KEYS.schemaOverride);
    state.data = deepClone(PORTFOLIO_DATA);
    state.activeCategory = "All";
    state.activeQuoteIndex = 0;
    state.countersAnimated = true;
    document.getElementById("schemaTextarea").value = JSON.stringify(state.data, null, 2);
    renderAll();
    setSchemaStatus("Reset to the default verified profile from data.js.", false);
  }

  /* ------------------------------------------------------------------------
   * 5. Validated Contact Form & localStorage Notes
   * ---------------------------------------------------------------------- */
  function setFieldError(fieldId, errorId, message) {
    const input = document.getElementById(fieldId);
    const err = document.getElementById(errorId);
    const wrapper = input.closest(".form-field");
    err.textContent = message;
    wrapper.classList.toggle("has-error", Boolean(message));
  }

  function handleContactSubmit(event) {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const org = document.getElementById("senderOrg").value.trim();
    const subject = document.getElementById("inquirySubject").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    const status = document.getElementById("formStatus");

    let valid = true;

    if (name.length < 2) {
      setFieldError("senderName", "errName", "Please enter your full name.");
      valid = false;
    } else {
      setFieldError("senderName", "errName", "");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setFieldError("senderEmail", "errEmail", "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError("senderEmail", "errEmail", "");
    }

    setFieldError("senderOrg", "errOrg", "");

    if (!subject) {
      setFieldError("inquirySubject", "errSubject", "Please select a subject.");
      valid = false;
    } else {
      setFieldError("inquirySubject", "errSubject", "");
    }

    if (message.length < 10) {
      setFieldError("senderMessage", "errMessage", "Please write at least 10 characters.");
      valid = false;
    } else {
      setFieldError("senderMessage", "errMessage", "");
    }

    if (!valid) {
      status.textContent = "Please review the highlighted fields above.";
      return;
    }

    const notes = readStorage(STORAGE_KEYS.notes, []);
    notes.unshift({
      id: Date.now(),
      name: name,
      email: email,
      organization: org || "Not specified",
      subject: subject,
      message: message,
      timestamp: new Date().toLocaleString()
    });
    writeStorage(STORAGE_KEYS.notes, notes);

    document.getElementById("contactForm").reset();
    status.textContent = "Note validated and saved locally in your browser.";
    renderSavedNotes();
  }

  function renderSavedNotes() {
    const notes = readStorage(STORAGE_KEYS.notes, []);
    const countEl = document.getElementById("savedNotesCount");
    const listEl = document.getElementById("savedNotesList");
    const clearBtn = document.getElementById("clearSavedNotes");

    countEl.textContent = String(notes.length);
    clearBtn.hidden = notes.length === 0;
    listEl.innerHTML = "";

    if (notes.length === 0) {
      const empty = document.createElement("li");
      empty.className = "saved-note-empty";
      empty.textContent = "No saved notes yet. Submit the form above to record a note locally.";
      listEl.appendChild(empty);
      return;
    }

    notes.forEach((note) => {
      const li = document.createElement("li");
      li.className = "saved-note-item";
      li.innerHTML =
        '<div class="saved-note-head">' +
        "<strong>" + escapeHtml(note.name) + " · " + escapeHtml(note.organization) + "</strong>" +
        "<span>" + escapeHtml(note.timestamp) + "</span>" +
        "</div>" +
        '<p class="saved-note-meta">' + escapeHtml(note.subject) + " — " + escapeHtml(note.email) + "</p>" +
        '<p class="saved-note-body">' + escapeHtml(note.message) + "</p>";
      listEl.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
   * 6. Scroll Progress, Reveals & Navigation Listeners
   * ---------------------------------------------------------------------- */
  function setupScrollProgress() {
    const bar = document.getElementById("scrollProgress");
    let ticking = false;

    function update() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function setupObservers() {
    const reveals = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      animateCounters();
      return;
    }

    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    // Trigger metric counters once the hero highlights strip enters view
    const strip = document.getElementById("highlightsStrip");
    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            counterObserver.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    counterObserver.observe(strip);

    // Track active section in header nav
    const navLinks = document.querySelectorAll(".nav-link[data-nav]");
    const trackedIds = Array.from(navLinks).map((a) => a.dataset.nav);
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((lnk) => {
              lnk.classList.toggle("is-active", lnk.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    trackedIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) navObserver.observe(section);
    });
  }

  function setupEvents() {
    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");

    function closeMobileMenu() {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    }

    menuToggle.addEventListener("click", function () {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Quote switcher controls
    document.getElementById("quotePrev").addEventListener("click", function () {
      setQuote(state.activeQuoteIndex - 1);
    });
    document.getElementById("quoteNext").addEventListener("click", function () {
      setQuote(state.activeQuoteIndex + 1);
    });

    // Project modal controls
    document.getElementById("closeProjectModal").addEventListener("click", function () {
      closeModal("projectModal");
    });
    document.getElementById("modalPrevBtn").addEventListener("click", function () {
      stepProjectModal(-1);
    });
    document.getElementById("modalNextBtn").addEventListener("click", function () {
      stepProjectModal(1);
    });
    document.getElementById("projectModal").addEventListener("click", function (event) {
      if (event.target.id === "projectModal") closeModal("projectModal");
    });

    // Schema modal controls
    document.getElementById("openSchemaBtn").addEventListener("click", openSchemaModal);
    document.getElementById("closeSchemaModal").addEventListener("click", function () {
      closeModal("schemaModal");
    });
    document.getElementById("schemaModal").addEventListener("click", function (event) {
      if (event.target.id === "schemaModal") closeModal("schemaModal");
    });
    document.getElementById("copySchemaBtn").addEventListener("click", copySchemaJson);
    document.getElementById("exportSchemaBtn").addEventListener("click", exportSchemaJson);
    document.getElementById("loadTemplateBtn").addEventListener("click", loadStarterTemplate);
    document.getElementById("applySchemaBtn").addEventListener("click", applySchemaLive);
    document.getElementById("resetSchemaBtn").addEventListener("click", resetSchemaDefault);

    // Keyboard navigation for modals and mobile menu
    document.addEventListener("keydown", function (event) {
      const projectOpen = !document.getElementById("projectModal").hidden;
      const schemaOpen = !document.getElementById("schemaModal").hidden;

      if (event.key === "Escape") {
        if (projectOpen) closeModal("projectModal");
        else if (schemaOpen) closeModal("schemaModal");
        else if (!mobileDrawer.hidden) closeMobileMenu();
      } else if (projectOpen && event.key === "ArrowLeft") {
        event.preventDefault();
        stepProjectModal(-1);
      } else if (projectOpen && event.key === "ArrowRight") {
        event.preventDefault();
        stepProjectModal(1);
      }
    });

    // Contact form & saved notes controls
    document.getElementById("contactForm").addEventListener("submit", handleContactSubmit);
    [
      ["senderName", "errName", "input"],
      ["senderEmail", "errEmail", "input"],
      ["senderOrg", "errOrg", "input"],
      ["inquirySubject", "errSubject", "change"],
      ["senderMessage", "errMessage", "input"]
    ].forEach(function (entry) {
      document.getElementById(entry[0]).addEventListener(entry[2], function () {
        setFieldError(entry[0], entry[1], "");
      });
    });

    const toggleNotesBtn = document.getElementById("toggleSavedNotes");
    const savedNotesPanel = document.getElementById("savedNotesPanel");
    toggleNotesBtn.addEventListener("click", function () {
      const isExpanded = toggleNotesBtn.getAttribute("aria-expanded") === "true";
      toggleNotesBtn.setAttribute("aria-expanded", String(!isExpanded));
      savedNotesPanel.hidden = isExpanded;
    });

    document.getElementById("clearSavedNotes").addEventListener("click", function () {
      removeStorage(STORAGE_KEYS.notes);
      renderSavedNotes();
      document.getElementById("formStatus").textContent = "Saved notes cleared from localStorage.";
    });
  }

  /* ------------------------------------------------------------------------
   * 7. Boot
   * ---------------------------------------------------------------------- */
  function init() {
    if (typeof PORTFOLIO_DATA !== "object" || PORTFOLIO_DATA === null) {
      document.getElementById("heroHeadline").textContent =
        "Unable to load portfolio data from data.js";
      return;
    }
    state.data = loadInitialData();
    renderAll();
    setupEvents();
    setupScrollProgress();
    setupObservers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
