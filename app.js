const data = window.BLOG_DATA || {};
const site = data.site || {};
const entries = Array.isArray(data.entries) ? data.entries : [];
const categories = Array.isArray(data.categories) ? data.categories : [];
let activeCategory = "Tất cả";
let searchTerm = "";
const $ = (selector) => document.querySelector(selector);
const esc = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const formatDate = (value = "") => {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("vi-VN", {day:"2-digit", month:"2-digit", year:"numeric"}).format(date);
};

function renderSite() {
  document.title = site.name || "Góc Tri Thức";
  $("#brandName").textContent = site.name || "Góc Tri Thức";
  $("#brandMark").textContent = site.mark || "G";
  $("#tagline").textContent = site.tagline || "Kho tri thức cá nhân";
  const title = site.title || "Gom điều hay.\nNối thành hiểu biết.";
  const titleEl = $("#heroTitle");
  titleEl.replaceChildren();
  const pieces = title.split("\n");
  pieces.forEach((piece, index) => {
    if (index) titleEl.append(document.createElement("br"));
    const span = document.createElement("span");
    span.textContent = piece;
    if (piece === site.highlight) span.className = "highlight";
    titleEl.append(span);
  });
  $("#heroDescription").textContent = site.description || "";
  $("#aboutTitle").textContent = site.aboutTitle || "";
  $("#aboutText").textContent = site.aboutText || "";
  $("#footerText").textContent = site.footer || "";
  const menu = Array.isArray(data.menu) ? data.menu : [];
  $("#mainNav").innerHTML = menu.map((item, i) => `<a class="${i === 0 ? "active" : ""}" href="${esc(item.href || "#top")}">${esc(item.label || "Menu")}</a>`).join("");
  $("#categoryMetric").textContent = String(categories.length).padStart(2, "0");
  $("#entryMetric").textContent = String(entries.length).padStart(2, "0");
  $("#panelCount").textContent = String(entries.length).padStart(2, "0");
  renderFilters();
  renderTopics();
  renderCards();
}

function renderFilters() {
  const counts = Object.fromEntries(categories.map((category) => [category, entries.filter((entry) => entry.category === category).length]));
  const options = ["Tất cả", ...categories];
  $("#categoryFilters").innerHTML = options.map((category) => `
    <button type="button" class="filter-item ${activeCategory === category ? "on" : ""}" data-category="${esc(category)}">
      <span>${esc(category)}</span><small>${category === "Tất cả" ? entries.length : (counts[category] || 0)}</small>
    </button>`).join("");
  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      renderCards();
      $("#sidebar").classList.remove("open");
      $("#filterToggle").setAttribute("aria-expanded", "false");
    });
  });
}

function renderTopics() {
  $("#topicTiles").innerHTML = categories.map((category, index) => {
    const count = entries.filter((entry) => entry.category === category).length;
    return `<button class="topic-tile" type="button" data-topic="${esc(category)}"><small>${String(index + 1).padStart(2, "0")}</small><strong>${esc(category)}</strong><span>${count} ghi chép ↗</span></button>`;
  }).join("");
  document.querySelectorAll("[data-topic]").forEach((button) => button.addEventListener("click", () => {
    activeCategory = button.dataset.topic;
    renderFilters();
    renderCards();
    document.querySelector("#library").scrollIntoView({behavior:"smooth"});
  }));
}

function dual(vi, en) { return `${esc(vi || "")}${en ? `<span class="english-copy"><small>EN</small>${esc(en)}</span>` : ""}`; }

function renderCards() {
  const term = searchTerm.trim().toLocaleLowerCase("vi");
  let matches = entries.filter((entry) => {
    const inCategory = activeCategory === "Tất cả" || entry.category === activeCategory;
    const searchable = [entry.title, entry.titleEn, entry.category, entry.excerpt, entry.excerptEn, entry.source, entry.insight, entry.insightEn, entry.reflection, ...(entry.tags || [])].join(" ").toLocaleLowerCase("vi");
    return inCategory && (!term || searchable.includes(term));
  });
  const sort = $("#sortSelect").value;
  matches = [...matches].sort((a, b) => {
    if (sort === "az") return (a.title || "").localeCompare(b.title || "", "vi");
    const diff = new Date(b.date || 0) - new Date(a.date || 0);
    return sort === "oldest" ? -diff : diff;
  });
  $("#resultCount").textContent = `${matches.length} mục`;
  $("#resultsHeading").textContent = activeCategory === "Tất cả" ? "Ghi chép trong thư viện" : activeCategory;
  $("#cards").innerHTML = matches.length ? matches.map((entry) => `
    <article class="card">
      ${entry.image ? `<figure class="card-visual"><img src="${esc(entry.image)}" alt="${esc(entry.imageAlt || entry.title || "Ảnh minh họa")}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.closest('.card-visual').classList.add('image-failed');this.remove()"><figcaption>Ảnh minh họa</figcaption></figure>` : ""}
      <div class="card-content">
        <div class="card-top"><span class="category-pill">${esc(entry.category || "Ghi chép")}</span><span class="date-label">${esc(formatDate(entry.date || ""))}</span></div>
        <h3 class="name">${esc(entry.title || "Chưa có tiêu đề")}</h3>
        <div class="domain">${esc(entry.source || "Ghi chép cá nhân")}</div>
        <p class="card-excerpt">${dual(entry.excerpt, entry.excerptEn)}</p>
        ${entry.coreValue ? `<div class="core-preview"><strong>Giá trị cốt lõi · Core value</strong><p>${dual(entry.coreValue, entry.coreValueEn)}</p></div>` : ""}
        <div class="tags"><span class="tag">${esc(entry.category || "Chưa phân loại")}</span>${(entry.tags || []).slice(0,2).map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>
        <div class="card-bottom"><button class="detail-link" type="button" data-entry="${entries.indexOf(entry)}">Đọc nội dung ↗</button></div>
      </div>
    </article>`).join("") : `<div class="empty"><div class="empty-icon">✳</div><b>${entries.length ? "Chưa tìm thấy ghi chép phù hợp" : "Thư viện đang chờ ghi chép đầu tiên"}</b><p>${entries.length ? "Thử từ khóa khác hoặc xóa bộ lọc chủ đề." : "Thêm một mục vào mảng entries trong site-data.js. Phần hướng dẫn có sẵn trong README."}</p><a href="README.md">Xem cách cập nhật ↗</a></div>`;
  document.querySelectorAll("[data-entry]").forEach((button) => button.addEventListener("click", () => openEntry(Number(button.dataset.entry))));
}

function openEntry(index) {
  const entry = entries[index];
  if (!entry) return;
  const section = (heading, value, english) => value ? `<section class="modal-section"><h3>${esc(heading)}</h3><p>${dual(value, english)}</p></section>` : "";
  const source = entry.sourceUrl ? `<a href="${esc(entry.sourceUrl)}" target="_blank" rel="noreferrer">${esc(entry.source || "Mở nguồn tham khảo")} ↗</a>` : esc(entry.source || "Nguồn chưa ghi");
  $("#modal").innerHTML = `<div class="modal-head"><div class="modal-meta">${esc(entry.category || "Ghi chép")} · ${esc(formatDate(entry.date || ""))}</div><button class="modal-close" type="button" aria-label="Đóng">×</button></div><h2 id="modalTitle">${esc(entry.title || "Ghi chép")}</h2><p class="modal-source">Nguồn: ${source}</p>${entry.image ? `<img class="modal-visual" src="${esc(entry.image)}" alt="${esc(entry.imageAlt || entry.title || "Ảnh minh họa")}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ""}${section("Giá trị cốt lõi · Core value", entry.coreValue, entry.coreValueEn)}${section("Nội dung chính · Key takeaways", entry.insight || entry.excerpt, entry.insightEn || entry.excerptEn)}${section("Suy ngẫm của mình · Personal reflection", entry.reflection, entry.reflectionEn)}${section("Cách áp dụng · Practical application", entry.application, entry.applicationEn)}${entry.tags?.length ? `<div class="modal-tags">${entry.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>` : ""}`;
  $("#modalWrap").classList.add("open");
  $("#modal .modal-close").addEventListener("click", () => $("#modalWrap").classList.remove("open"));
}

$("#searchInput").addEventListener("input", (event) => { searchTerm = event.target.value; renderCards(); });
$("#sortSelect").addEventListener("change", renderCards);
$("#clearFilters").addEventListener("click", () => { activeCategory = "Tất cả"; searchTerm = ""; $("#searchInput").value = ""; renderFilters(); renderCards(); });
$("#filterToggle").addEventListener("click", () => {
  const open = $("#sidebar").classList.toggle("open");
  $("#filterToggle").setAttribute("aria-expanded", String(open));
});
$("#modalWrap").addEventListener("click", (event) => { if (event.target.id === "modalWrap") event.currentTarget.classList.remove("open"); });
$("#themeToggle").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("goc-tri-thuc-theme", dark ? "dark" : "light");
  $("#themeIcon").textContent = dark ? "☀" : "☾";
  $("#themeText").textContent = dark ? "Sáng" : "Tối";
});
if (localStorage.getItem("goc-tri-thuc-theme") === "dark") {
  document.body.classList.add("dark");
  $("#themeIcon").textContent = "☀";
  $("#themeText").textContent = "Sáng";
}
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#searchInput").focus(); }
  if (event.key === "Escape") $("#modalWrap").classList.remove("open");
});
$("#mobileNavToggle").addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open");
  $("#mobileNavToggle").setAttribute("aria-expanded", String(open));
  $("#mobileNavToggle").setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  $("#mobileNavToggle").textContent = open ? "×" : "☰";
});
$("#mainNav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    $("#mainNav").classList.remove("open");
    $("#mobileNavToggle").setAttribute("aria-expanded", "false");
    $("#mobileNavToggle").setAttribute("aria-label", "Mở menu");
    $("#mobileNavToggle").textContent = "☰";
  }
});
renderSite();

