// Theme toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "☀️ حالت روشن" : "🌙 حالت تیره";
  themeToggle.setAttribute("aria-pressed", String(isDark));
});

// Sync sorting (sidebar and top select)
const sortSelect = document.getElementById("sort");
const sortTopSelect = document.getElementById("sortTop");
[sortSelect, sortTopSelect].forEach(sel => {
  sel.addEventListener("change", (e) => {
    sortTopSelect.value = e.target.value;
    sortSelect.value = e.target.value;
    applySort(e.target.value);
  });
});

// Search
const searchInput = document.getElementById("search");
searchInput.addEventListener("input", () => applyFilters());

// Post modal
const modal = document.getElementById("postModal");
const modalClose = modal.querySelector(".close");
modalClose.addEventListener("click", () => closeModal());
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

// Open modal when clicking a post card or hitting Enter
document.querySelectorAll(".post-card").forEach(card => {
  card.addEventListener("click", () => openModalFromCard(card));
  card.addEventListener("keydown", (e) => { if (e.key === "Enter") openModalFromCard(card); });
});

// Helpers
function openModalFromCard(card) {
  const title = card.dataset.title || card.querySelector(".post-title")?.textContent;
  const category = card.dataset.category || card.querySelector(".category")?.textContent;
  const meta = card.querySelector(".meta")?.textContent;

  modal.querySelector(".modal-title").textContent = title || "عنوان پست";
  modal.querySelector(".modal-category").textContent = category || "دسته‌بندی";
  modal.querySelector(".modal-meta").textContent = meta || "";
  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}

// Sorting & filtering
function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const cards = Array.from(document.querySelectorAll(".post-card"));
  let visibleCount = 0;

  cards.forEach(card => {
    const title = (card.dataset.title || "").toLowerCase();
    const cat = (card.dataset.category || "").toLowerCase();
    const excerpt = (card.querySelector(".post-excerpt")?.textContent || "").toLowerCase();

    const match = title.includes(q) || cat.includes(q) || excerpt.includes(q);
    card.style.display = match ? "" : "none";
    if (match) visibleCount++;
  });

  document.getElementById("viewingCount").textContent = `نمایش ${visibleCount} پست`;
}

function applySort(mode) {
  const grid = document.querySelector(".posts-grid");
  const cards = Array.from(document.querySelectorAll(".post-card"));

  const getDateValue = (card) => new Date(`${card.dataset.date}T${card.dataset.time || "00:00"}`).getTime();

  cards.sort((a, b) => {
    const av = getDateValue(a);
    const bv = getDateValue(b);
    switch (mode) {
      case "date_asc":
      case "time_asc":
        return av - bv;
      case "date_desc":
      case "time_desc":
        return bv - av;
      default:
        return 0;
    }
  });

  // Re-append in new order
  cards.forEach(c => grid.appendChild(c));
}

// Initialize
applyFilters();
applySort(sortSelect.value);
