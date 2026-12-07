
//I utilized AI for coding assistance to clarify topics and ensured I followed lab instructions. 
// JavaScript code based on the lab rubric and class walkthroughs.

// Change the page heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe Menu";


// Select the welcome note and its button
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Hide or show the welcome note
noteBtn.addEventListener("click", () => {
    const isHidden = note.classList.toggle("d-none");

    noteBtn.textContent = isHidden ? "Show note" : "Hide note";
    noteBtn.setAttribute("aria-expanded", !isHidden);
});


// Select the dark mode button
const themeBtn = document.querySelector("#themeBtn");

// Switch between light and dark mode
themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";

    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");

    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});


// PART C: CARDS FROM AN ARRAY

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");
const savedIds = [];


// Return the correct price label
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    }

    return "$" + price;
}


// Create the HTML for one menu card
function cardHTML(item) {
    const isSaved = savedIds.includes(item.id);

    return `
        <div class="col-12 md:col-6 lg:col-4">
            <div class="card h-100">
                <div class="card-body d-flex flex-column">

                    <h3 class="card-title">${item.title}</h3>

                    <p>${item.category} · ${priceLabel(item.price)}</p>

                    <button
                        type="button"
                        class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}"
                        data-id="${item.id}"
                        aria-pressed="${isSaved}">
                        ${isSaved ? "Saved" : "Save"}
                    </button>

                </div>
            </div>
        </div>
    `;
}


// Draw the menu cards and update the result count
function renderItems(list) {
    if (list.length === 0) {
        tourList.innerHTML = "<p>No menu items match your search.</p>";
    } else {
        tourList.innerHTML = list.map(cardHTML).join("");
    }

    count.textContent = `Showing ${list.length} of ${items.length} items`;
}


// Use one listener for all Save buttons
tourList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");

    if (!btn) {
        return;
    }

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }

    savedCount.textContent = savedIds.length;
});


// SEARCH AND CATEGORY FILTERS

let activeCategory = "All";
let query = "";


// Filter menu items by category and search text
function update() {
    const shown = items.filter(item =>
        (activeCategory === "All" ||
        item.category === activeCategory) &&
        item.title.toLowerCase().includes(query)
    );

    renderItems(shown);
}


// Select the category buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Update the active category when a filter is clicked
for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;

        for (const button of filterButtons) {
            const isActive = button === btn;

            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", isActive);
        }

        update();
    });
}


// Select the search input
const searchBox = document.querySelector("#searchBox");

// Update the cards as the user types
searchBox.addEventListener("input", event => {
    query = event.target.value.toLowerCase();
    update();
});


// Display the full menu when the page loads
savedCount.textContent = savedIds.length;
update();