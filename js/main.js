// AI disclosure: ChatGPT generated the initial solution for this lab using
// the supplied starter files, assignment instructions and course walkthroughs.

// Part B: Change the page.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe | Our Menu";
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");

// Toggle the welcome note and its accessibility state.
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});

// Switch between light and dark mode.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// Part C: Cards from the array.
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const savedIds = [];

// Return the required price label.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return "$" + price;
}

// Build a card from menu data and restore its saved state.
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${item.title}</h3>
          <p>${item.category} · ${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary mt-auto save-btn ${isSaved ? "is-saved" : ""}"
            data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}

// Handle all Save buttons with one listener on their container.
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");
  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);
  savedCount.textContent = savedIds.length;
});

// Part D: Filter and search.
let activeCategory = "All";
let query = "";
const count = document.querySelector("#count");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchBox = document.querySelector("#searchBox");

// Draw matching cards and announce the result count.
function renderItems(list) {
  if (list.length === 0) {
    tourList.innerHTML = "<p>No items match your search.</p>";
  } else {
    tourList.innerHTML = list.map(cardHTML).join("");
  }
  count.textContent = `Showing ${list.length} of ${items.length} items`;
}

// Apply both the category and search text together.
function update() {
  const shown = items.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    item.title.toLowerCase().includes(query)
  );
  renderItems(shown);
}

// Set the active category and update the displayed cards.
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    filterButtons.forEach(button => {
      const isActive = button === btn;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive);
    });
    update();
  });
});

// Search without distinguishing upper and lower case.
searchBox.addEventListener("input", event => {
  query = event.target.value.trim().toLowerCase();
  update();
});
update();
