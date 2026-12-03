(function () {
  const state = { module: "all", sub: "all", source: "all", keyword: "" };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function sourceCounts(list) {
    const counts = {};
    list.forEach((n) => { counts[n.source] = (counts[n.source] || 0) + 1; });
    return counts;
  }

  function filteredNews() {
    return NEWS.filter((n) => {
      if (state.module !== "all" && n.module !== state.module) return false;
      if (state.sub !== "all" && n.sub !== state.sub) return false;
      if (state.source !== "all" && n.source !== state.source) return false;
      if (state.keyword) {
        const kw = state.keyword.toLowerCase();
        const hay = (n.module + " " + n.sub + " " + n.title + " " + n.desc + " " + n.source).toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderSourceChips() {
    const counts = sourceCounts(NEWS);
    let html = `<button class="chip ${state.source === "all" ? "active" : ""}" data-source="all">全部 <span class="chip-count">${NEWS.length}</span></button>`;
    SOURCES.forEach((s) => {
      if (!counts[s]) return;
      const c = SOURCE_COLORS[s] || "#888";
      html += `<button class="chip ${state.source === s ? "active" : ""}" data-source="${s}"><span class="dot" style="background:${c}"></span>${s} <span class="chip-count">${counts[s]}</span></button>`;
    });
    $("#source-chips").innerHTML = html;
  }

  function newsCardHTML(n) {
    const color = SOURCE_COLORS[n.source] || "#888";
    return `
      <article class="news-card" style="--accent:${color}">
        <div class="news-source" style="background:${color}22;color:${color}">${n.source}</div>
        <h3 class="news-title">${n.title}</h3>
        <p class="news-desc">${n.desc}</p>
        <a class="news-link" href="${n.url}" target="_blank" rel="noopener noreferrer">阅读原文 <span class="arrow">↗</span></a>
      </article>`;
  }

  function renderModuleGrid() {
    const grid = $("#module-grid");
    grid.innerHTML = "";
    MODULES.forEach((m) => {
      const list = NEWS.filter((n) => n.module === m.id);
      const card = document.createElement("div");
      card.className = "module-card";
      card.style.setProperty("--accent", m.color);
      card.dataset.module = m.id;
      card.innerHTML = `
        <div class="module-icon">${m.icon}</div>
        <h3 class="module-name">${m.name}</h3>
        <p class="module-desc">${m.desc}</p>
        <div class="module-meta">${list.length} 条资讯 · ${m.subs.length} 个子版块</div>
      `;
      card.addEventListener("click", () => openModule(m.id));
      grid.appendChild(card);
    });
  }

  function renderModuleDetail(id) {
    const mod = MODULES.find((m) => m.id === id);
    const header = $("#module-header");
    header.innerHTML = `
      <div class="module-header-inner" style="--accent:${mod.color}">
        <div class="module-icon big">${mod.icon}</div>
        <div>
          <h2 class="module-header-name">${mod.name}</h2>
          <p class="module-header-desc">${mod.desc}</p>
        </div>
      </div>
    `;

    const subCounts = {};
    NEWS.filter((n) => n.module === id).forEach((n) => {
      subCounts[n.sub] = (subCounts[n.sub] || 0) + 1;
    });
    let chipsHTML = `<button class="chip ${state.sub === "all" ? "active" : ""}" data-sub="all">全部 <span class="chip-count">${NEWS.filter((n) => n.module === id).length}</span></button>`;
    mod.subs.forEach((s) => {
      chipsHTML += `<button class="chip ${state.sub === s ? "active" : ""}" data-sub="${s}"><span class="dot" style="background:${mod.color}"></span>${s} <span class="chip-count">${subCounts[s] || 0}</span></button>`;
    });
    $("#sub-chips").innerHTML = chipsHTML;

    const listEl = $("#news-list");
    const list = filteredNews();
    listEl.innerHTML = list.length
      ? list.map((n) => newsCardHTML(n)).join("")
      : `<div class="empty">暂无符合条件的 AI 资讯，换个关键词试试～</div>`;
  }

  function render() {
    renderSourceChips();
    if (state.module === "all") {
      $("#view-modules").classList.remove("hidden");
      $("#view-module").classList.add("hidden");
      renderModuleGrid();
    } else {
      $("#view-modules").classList.add("hidden");
      $("#view-module").classList.remove("hidden");
      renderModuleDetail(state.module);
    }
    $("#stat-news").textContent = NEWS.length;
    $("#stat-modules").textContent = MODULES.length;
    $("#stat-sources").textContent = SOURCES.length;
  }

  function openModule(id) {
    state.module = id;
    state.sub = "all";
    render();
    setTimeout(() => $("#view-module").scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function resetView() {
    state.module = "all";
    state.sub = "all";
    state.source = "all";
    state.keyword = "";
    const input = $("#search-input");
    if (input) input.value = "";
    render();
    setTimeout(() => $("#view-modules").scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const homeBtn = e.target.closest("[data-action='home']");
      if (homeBtn) { resetView(); return; }
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        if (navBtn.dataset.nav === "modules") { resetView(); return; }
        if (navBtn.dataset.nav === "sources") { document.getElementById("sources-section").scrollIntoView({ behavior: "smooth" }); return; }
      }
      const modCard = e.target.closest("[data-module]");
      if (modCard) { openModule(modCard.dataset.module); return; }
      const subBtn = e.target.closest("[data-sub]");
      if (subBtn) { state.sub = subBtn.dataset.sub; render(); return; }
      const srcBtn = e.target.closest("[data-source]");
      if (srcBtn) { state.source = srcBtn.dataset.source; render(); return; }
    });

    const searchInput = $("#search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.keyword = e.target.value.trim();
        if (state.module !== "all") renderModuleDetail(state.module);
        else renderModuleGrid();
      });
    }

    $("#back-btn").addEventListener("click", () => { resetView(); });
  }

  function init() {
    renderSourceChips();
    renderModuleGrid();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
