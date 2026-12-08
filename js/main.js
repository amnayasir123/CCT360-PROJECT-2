
// Find the treatment card container
const serviceList = document.querySelector("#serviceList");

// Find the saved counter
const savedCount = document.querySelector("#savedCount");

// Store saved treatment IDs
let savedServices = [];

// Display all treatment cards
function displayServices() {
    if (serviceList) {
        serviceList.innerHTML = services.map(function(service) {
            return `
                <article class="card">
                    <img src="${service.image}" alt="${service.title}">

                    <div class="card-body">
                        <h3 class="card-title">${service.title}</h3>

                        <div class="card-actions">
                            <a href="detail.html" class="btn">Details</a>

                            <button type="button"
                                class="save-btn"
                                data-id="${service.id}"
                                aria-pressed="false"
                                aria-label="Save ${service.title}">
                                ♡
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");
    }
}

// Update the saved treatments counter
function updateSavedCount() {
    if (savedCount) {
        savedCount.textContent = "Saved: " + savedServices.length;
    }
}

// Save or remove a treatment when its heart button is clicked
function handleSave(event) {
    if (event.target.classList.contains("save-btn")) {
        const serviceId = Number(event.target.dataset.id);

        if (savedServices.includes(serviceId)) {
            savedServices = savedServices.filter(function(id) {
                return id !== serviceId;
            });

            event.target.textContent = "♡";
            event.target.classList.remove("is-saved");
            event.target.setAttribute("aria-pressed", "false");

        } else {
            savedServices.push(serviceId);

            event.target.textContent = "♥";
            event.target.classList.add("is-saved");
            event.target.setAttribute("aria-pressed", "true");
        }

        updateSavedCount();
    }
}


// Toggle between light and dark mode
function toggleTheme() {
    const themeBtn = document.querySelector("#themeBtn");

    if (themeBtn) {
        const currentTheme = document.documentElement.getAttribute("data-bs-theme");

        if (currentTheme === "light") {
            document.documentElement.setAttribute("data-bs-theme", "dark");
            themeBtn.textContent = "☀ Light mode";
            themeBtn.setAttribute("aria-pressed", "true");

        } else {
            document.documentElement.setAttribute("data-bs-theme", "light");
            themeBtn.textContent = "☾ Dark mode";
            themeBtn.setAttribute("aria-pressed", "false");
        }
    }
}


// Open and close the mobile navigation menu
function toggleMenu() {
    const menuBtn = document.querySelector("#menuBtn");
    const mobileMenu = document.querySelector("#mobileMenu");

    if (menuBtn && mobileMenu) {
        if (mobileMenu.hidden) {
            mobileMenu.hidden = false;
            menuBtn.setAttribute("aria-expanded", "true");
        } else {
            mobileMenu.hidden = true;
            menuBtn.setAttribute("aria-expanded", "false");
        }
    }
}

// Display cards when the page loads
displayServices();

// Listen for clicks on the treatment cards
if (serviceList) {
    serviceList.addEventListener("click", handleSave);
}

// Listen for the dark mode button
const themeBtn = document.querySelector("#themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
}

// Listen for the mobile menu button
const menuBtn = document.querySelector("#menuBtn");

if (menuBtn) {
    menuBtn.addEventListener("click", toggleMenu);
}
