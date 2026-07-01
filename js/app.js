(() => {
  "use strict";

  const CAT_COLORS = {
    "Streaming & Hiburan": "var(--cat-streaming)",
    "Musik & Audio": "var(--cat-musik)",
    "Desain & Editing": "var(--cat-editing)",
    "AI & Produktivitas": "var(--cat-ai)",
    "Baca & Cerita": "var(--cat-baca)",
    "Media Sosial": "var(--cat-sosial)",
  };

  const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

  const els = {
    catalogRoot: document.getElementById("catalogRoot"),
    emptyState: document.getElementById("emptyState"),
    moodChips: document.getElementById("moodChips"),
    searchInput: document.getElementById("searchInput"),
    clearSearch: document.getElementById("clearSearch"),
    resetFilters: document.getElementById("resetFilters"),
    statProduk: document.getElementById("statProduk"),
    statKategori: document.getElementById("statKategori"),
    statMulai: document.getElementById("statMulai"),
  };

  let DATA = null;
  let activeMood = "Semua";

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

  function buildMoodChips() {
    const frag = document.createDocumentFragment();
    DATA.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.mood = cat.mood;
      btn.style.setProperty("--cat-color", CAT_COLORS[cat.nama] || "var(--brand-solid)");
      btn.innerHTML = `<span class="chip-dot"></span>${cat.mood}`;
      btn.addEventListener("click", () => {
        activeMood = activeMood === cat.mood ? "Semua" : cat.mood;
        render();
      });
      frag.appendChild(btn);
    });
    els.moodChips.appendChild(frag);

    els.moodChips.querySelector('[data-mood="Semua"]').addEventListener("click", () => {
      activeMood = "Semua";
      render();
    });
  }

  function productCard(p, query) {
    const details = document.createElement("details");
    details.className = "product-card";
    const color = CAT_COLORS[p.kategori] || "var(--brand-solid)";
    details.style.setProperty("--cat-color", color);

    const fiturHtml = p.fitur && p.fitur.length ? `
      <div class="fitur-block">
        <div class="fitur-title">Fitur</div>
        <ul class="fitur-list">
          ${p.fitur.map((f) => `
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 13L9.5 17.5L19 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>${escapeHtml(f)}</span>
            </li>
          `).join("")}
        </ul>
      </div>
    ` : "";

    const packagesHtml = p.paket.map((pkg) => `
      <div class="pkg-group">
        <div class="pkg-name">${escapeHtml(pkg.nama)}</div>
        ${pkg.items.map((it) => `
          <div class="pkg-item">
            <span class="pkg-durasi">${escapeHtml(it.durasi)}</span>
            <span class="pkg-harga">${rupiah(it.harga)}</span>
          </div>
        `).join("")}
      </div>
    `).join("");

    details.innerHTML = `
      <summary>
        <span class="product-badge">${escapeHtml(p.produk.charAt(0).toUpperCase())}</span>
        <span class="product-info">
          <p class="product-name">${highlight(p.produk, query)}</p>
          <p class="product-from">mulai <span class="price-mono">${rupiah(p.hargaMulai)}</span></p>
        </span>
        <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </summary>
      <div class="package-list">${fiturHtml}${packagesHtml}</div>
    `;
    return details;
  }

  function matches(product, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    if (product.produk.toLowerCase().includes(q)) return true;
    return product.paket.some((pkg) => pkg.nama.toLowerCase().includes(q));
  }

  function render() {
    const query = els.searchInput.value.trim();
    els.clearSearch.hidden = query.length === 0;

    // update chip active state
    els.moodChips.querySelectorAll(".chip").forEach((chip) => {
      const isAll = chip.dataset.mood === "Semua";
      const isActive = isAll ? activeMood === "Semua" : chip.dataset.mood === activeMood;
      chip.classList.toggle("chip-active", isActive);
    });

    els.catalogRoot.innerHTML = "";
    let totalShown = 0;

    DATA.categories.forEach((cat) => {
      if (activeMood !== "Semua" && cat.mood !== activeMood) return;

      const products = DATA.products.filter(
        (p) => p.kategori === cat.nama && matches(p, query)
      );
      if (products.length === 0) return;

      totalShown += products.length;
      const color = CAT_COLORS[cat.nama] || "var(--brand-solid)";

      const section = document.createElement("section");
      section.className = "cat-section";
      section.style.setProperty("--cat-color", color);
      section.innerHTML = `
        <div class="cat-header" style="--cat-color:${color}">
          <h2 class="cat-title">${escapeHtml(cat.nama)}</h2>
          <span class="cat-mood" style="--cat-color:${color}">mood: ${escapeHtml(cat.mood)}</span>
          <span class="cat-count">${products.length} produk</span>
        </div>
      `;

      const grid = document.createElement("div");
      grid.className = "card-grid";
      products.forEach((p) => grid.appendChild(productCard(p, query)));
      section.appendChild(grid);
      els.catalogRoot.appendChild(section);
    });

    els.emptyState.hidden = totalShown !== 0;
  }

  function setupStats() {
    const allPrices = DATA.products.map((p) => p.hargaMulai);
    els.statProduk.textContent = DATA.products.length;
    els.statKategori.textContent = DATA.categories.length;
    els.statMulai.textContent = rupiah(Math.min(...allPrices));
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
      activeMood = "Semua";
      render();
    });
  }

  async function init() {
    try {
      const res = await fetch("data/catalog.json");
      DATA = await res.json();
    } catch (err) {
      els.catalogRoot.innerHTML = `<p style="color:var(--text-muted);padding:40px 0;text-align:center">Gagal memuat data katalog.</p>`;
      return;
    }
    setupStats();
    buildMoodChips();
    setupEvents();
    render();
  }

  init();
})();
