(() => {
  "use strict";

  const WA_NUMBER = "6285171533108";

  const ICONS = {
    rocket: '<path d="M12 2.5c2.5 1.4 4.5 4.3 4.5 8 0 2-.6 3.6-1.3 4.8L12 18l-3.2-2.7C8.1 14.1 7.5 12.5 7.5 10.5c0-3.7 2-6.6 4.5-8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="1.6" stroke="currentColor" stroke-width="1.6"/><path d="M9 17.5l-2 3M15 17.5l2 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    building: '<rect x="5" y="3.5" width="9" height="17" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="9" width="5" height="11.5" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 7h1.5M7.5 10.5h1.5M7.5 14h1.5M10.5 7h1.5M10.5 10.5h1.5M10.5 14h1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    layers: '<path d="M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 12l8 4.2 8-4.2M4 15.8l8 4.2 8-4.2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    cart: '<circle cx="9.5" cy="19" r="1.3" fill="currentColor"/><circle cx="17" cy="19" r="1.3" fill="currentColor"/><path d="M3.5 4h2l2 12h11l2-8H6.2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    bolt: '<path d="M12.5 3L6 13h5l-1 8 7-11h-5l0.5-7z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    refresh: '<path d="M4 12a8 8 0 0 1 13.6-5.7M20 12a8 8 0 0 1-13.6 5.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M17 4v3.5h-3.5M7 20v-3.5h3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    dot: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 12.2l2.4 2.4 4.6-5.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    free: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M9 9.5h4a1.8 1.8 0 1 1 0 3.6H9M9 13.1h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    support: '<path d="M4 13a8 8 0 0 1 16 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="3.2" y="13" width="4" height="5.5" rx="1.3" stroke="currentColor" stroke-width="1.6"/><rect x="16.8" y="13" width="4" height="5.5" rx="1.3" stroke="currentColor" stroke-width="1.6"/><path d="M18.8 18.5v.5a3 3 0 0 1-3 3H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  };

  const WEB_TYPES = [
    { nama: "Landing Page", desc: "1 halaman fokus konversi — promosi produk, jasa, atau event.", icon: "rocket", color: "var(--joki-1)" },
    { nama: "Company Profile", desc: "Multi-halaman: profil, layanan, portofolio, kontak.", icon: "building", color: "var(--joki-2)" },
    { nama: "Web App / Sistem", desc: "Dashboard, CRUD data, integrasi API, database custom.", icon: "layers", color: "var(--joki-3)" },
    { nama: "Toko Online", desc: "Katalog produk, keranjang belanja, integrasi pembayaran.", icon: "cart", color: "var(--joki-4)" },
    { nama: "PWA & Bot Integration", desc: "Progressive web app, integrasi Telegram / WhatsApp bot.", icon: "bolt", color: "var(--joki-5)" },
    { nama: "Maintenance & Revisi", desc: "Update konten, perbaikan bug, bantuan hosting & domain.", icon: "refresh", color: "var(--joki-6)" },
  ];

  const TRUST = [
    { judul: "Custom Sesuai Kebutuhan", icon: "dot" },
    { judul: "Konsultasi Gratis", icon: "free" },
    { judul: "Source Code Milik Kamu", icon: "code" },
    { judul: "Bisa Revisi", icon: "refresh" },
    { judul: "Support Setelah Selesai", icon: "support" },
    { judul: "Harga Transparan", icon: "dot" },
  ];

  const PREP = [
    "Jenis website & tujuannya (jualan, portofolio, sistem internal, dll.)",
    "Referensi desain atau website yang kamu suka",
    "Perkiraan jumlah halaman & fitur yang dibutuhkan",
    "Sudah punya domain/hosting sendiri atau belum",
    "Estimasi deadline / target selesai",
  ];

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function icon(name, size = 16) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function init() {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo yourmood, saya mau tanya-tanya soal jasa bikin website")}`;
    document.getElementById("waHero").href = url;

    document.getElementById("trustGrid").innerHTML = TRUST.map((t) => `
      <div class="trust-item">
        <div class="trust-icon">${icon(t.icon, 20)}</div>
        <span>${escapeHtml(t.judul)}</span>
      </div>
    `).join("");

    document.getElementById("webTypeGrid").innerHTML = WEB_TYPES.map((w) => `
      <div class="product-card web-type-card" style="--cat-color:${w.color}">
        <div class="web-type-body">
          <span class="product-badge">${icon(w.icon, 19)}</span>
          <div class="product-info">
            <p class="product-name">${escapeHtml(w.nama)}</p>
            <p class="product-from">${escapeHtml(w.desc)}</p>
          </div>
        </div>
        <div class="web-type-price">Harga: <strong>Hubungi kami</strong></div>
      </div>
    `).join("");

    document.getElementById("prepList").innerHTML = PREP.map((p) => `
      <div class="task-row">
        <span class="task-name">${escapeHtml(p)}</span>
      </div>
    `).join("");
  }

  init();
})();
