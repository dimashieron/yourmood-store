(() => {
  "use strict";

  const ICONS = {
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    check: '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 12.2l2.4 2.4 4.6-5.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    chat: '<path d="M4 5.5h16v10H9l-4 3.5v-3.5H4v-10z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    refresh: '<path d="M4 12a8 8 0 0 1 13.6-5.7M20 12a8 8 0 0 1-13.6 5.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M17 4v3.5h-3.5M7 20v-3.5h3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    tag: '<path d="M12.5 3.5H5v7.5L14.5 21l7.5-7.5L12.5 3.5z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="9" cy="8" r="1.4" fill="currentColor"/>',
    pencil: '<path d="M4 20l1-4.5L15.5 5 19 8.5 8.5 19 4 20z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    presentation: '<rect x="3.5" y="4.5" width="17" height="11" rx="1.5" stroke="currentColor" stroke-width="1.7"/><path d="M12 15.5V20M8.5 20h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    format: '<path d="M5 4.5h14M5 9h14M5 13.5h9M5 18h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    profile: '<circle cx="12" cy="8.5" r="3.3" stroke="currentColor" stroke-width="1.7"/><path d="M5 20c1-3.6 4-5.5 7-5.5s6 1.9 7 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    book: '<path d="M5 4.5h6.5v15H5a1.5 1.5 0 0 1-1.5-1.5v-12A1.5 1.5 0 0 1 5 4.5zM19 4.5h-6.5v15H19a1.5 1.5 0 0 0 1.5-1.5v-12A1.5 1.5 0 0 0 19 4.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1 0 1.7-.8 1.7-1.7 0-.45-.18-.85-.46-1.15-.28-.3-.46-.7-.46-1.15 0-.9.75-1.65 1.7-1.65H16A4.5 4.5 0 0 0 20.5 11c0-4.14-3.8-7.5-8.5-7.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.7" cy="10.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="7" r="1.1" fill="currentColor"/><circle cx="14.5" cy="7" r="1.1" fill="currentColor"/><circle cx="16.3" cy="10.5" r="1.1" fill="currentColor"/>',
  };

  const CAT_COLORS = [
    "var(--joki-1)", "var(--joki-2)", "var(--joki-3)",
    "var(--joki-4)", "var(--joki-5)", "var(--joki-6)",
  ];

  const els = {
    root: document.getElementById("jokiRoot"),
    emptyState: document.getElementById("emptyState"),
    searchInput: document.getElementById("searchInput"),
    clearSearch: document.getElementById("clearSearch"),
    resetFilters: document.getElementById("resetFilters"),
    trustGrid: document.getElementById("trustGrid"),
    jokiCount: document.getElementById("jokiCount"),
    jokiCatatan: document.getElementById("jokiCatatan"),
    waHero: document.getElementById("waHero"),
  };

  let DATA = null;

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function highlight(text, query) {
    if (!query) return escapeHtml(text);
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return escapeHtml(text);
    const before = escapeHtml(text.slice(0, idx));
    const match = escapeHtml(text.slice(idx, idx + query.length));
    const after = escapeHtml(text.slice(idx + query.length));
    return `${before}<mark>${match}</mark>${after}`;
  }

  function icon(name, size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function buildTrust() {
    els.trustGrid.innerHTML = DATA.keunggulan.map((k) => `
      <div class="trust-item">
        <div class="trust-icon">${icon(k.icon, 20)}</div>
        <span>${escapeHtml(k.judul)}</span>
      </div>
    `).join("");
  }

  function buildContact() {
    const url = `https://wa.me/${DATA.kontak.wa}?text=${encodeURIComponent("Halo yourmood, saya mau tanya soal joki tugas")}`;
    els.waHero.href = url;
    els.jokiCatatan.textContent = DATA.catatan;
  }

  function render() {
    const query = els.searchInput.value.trim();
    els.clearSearch.hidden = query.length === 0;
    const q = query.toLowerCase();

    els.root.innerHTML = "";
    let totalShown = 0;

    DATA.kategori.forEach((cat, i) => {
      const items = cat.item.filter((it) => !q || it.nama.toLowerCase().includes(q));
      if (items.length === 0) return;

      totalShown += items.length;
      const color = CAT_COLORS[i % CAT_COLORS.length];

      const section = document.createElement("section");
      section.className = "cat-section";
      section.innerHTML = `
        <div class="cat-header" style="--cat-color:${color}">
          <span class="task-cat-icon" style="--cat-color:${color}">${icon(cat.icon, 18)}</span>
          <h2 class="cat-title">${escapeHtml(cat.nama)}</h2>
          <span class="cat-count">${items.length} item</span>
        </div>
        <div class="task-card" style="--cat-color:${color}">
          <div class="task-list">
            ${items.map((it) => `
              <div class="task-row">
                <span class="task-name">${highlight(it.nama, query)}</span>
                <span class="task-price">${escapeHtml(it.harga)}</span>
              </div>
            `).join("")}
          </div>
          ${cat.highlight && !q ? `
            <div class="highlight-box" style="--cat-color:${color}">
              <span class="highlight-tag">${escapeHtml(cat.highlight.label)}</span>
              <p class="highlight-title">${escapeHtml(cat.highlight.judul)}</p>
              <p class="highlight-sub">${escapeHtml(cat.highlight.sub)}</p>
              <p class="highlight-price">${escapeHtml(cat.highlight.harga)}</p>
            </div>
          ` : ""}
        </div>
      `;
      els.root.appendChild(section);
    });

    els.emptyState.hidden = totalShown !== 0;
  }

  function setupEvents() {
    let debounce;
    els.searchInput.addEventListener("input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(render, 90);
    });
    els.clearSearch.addEventListener("click", () => {
      els.searchInput.value = "";
      els.searchInput.focus();
      render();
    });
    els.resetFilters.addEventListener("click", () => {
      els.searchInput.value = "";
      render();
    });
  }

  async function init() {
    try {
      const res = await fetch("data/joki-tugas.json");
      DATA = await res.json();
    } catch (err) {
      els.root.innerHTML = `<p style="color:var(--text-muted);padding:40px 0;text-align:center">Gagal memuat data layanan.</p>`;
      return;
    }
    const totalItem = DATA.kategori.reduce((sum, c) => sum + c.item.length, 0);
    els.jokiCount.textContent = `${DATA.kategori.length} kategori layanan \u00b7 ${totalItem} item harga`;
    buildTrust();
    buildContact();
    setupEvents();
    render();
  }

  init();
})();
