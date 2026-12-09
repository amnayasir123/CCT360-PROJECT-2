
//Find the treatment card container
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
                <div class="col-4 md:col-6 lg:col-3">                   
                 <article class="card">
                        <img src="${service.image}" alt="${service.title}">

                        <div class="card-body">
                            <h3 class="card-title">${service.title}</h3>

                            <p class="card-description">${service.description}</p>

                            <div class="card-info">
                                <span>${service.duration}</span>
                                <strong>$${service.price}</strong>
                            </div>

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
                </div>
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



// Open and close FAQ answers
function toggleFAQ(event) {
    const faqButton = event.currentTarget;
    const faqAnswer = faqButton.nextElementSibling;
    const faqIcon = faqButton.querySelector("span");

    if (faqAnswer.hidden) {
        faqAnswer.hidden = false;
        faqButton.setAttribute("aria-expanded", "true");
        faqIcon.textContent = "−";
    } else {
        faqAnswer.hidden = true;
        faqButton.setAttribute("aria-expanded", "false");
        faqIcon.textContent = "+";
    }
}

// Listen for clicks on FAQ questions
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(button) {
    button.addEventListener("click", toggleFAQ);
});


// Find the contact form elements
const contactForm = document.querySelector("#contactForm");
const messageInput = document.querySelector("#message");
const charCount = document.querySelector("#charCount");
const formFeedback = document.querySelector("#formFeedback");

// Update the message character counter
function updateCharCount() {
    if (messageInput && charCount) {
        charCount.textContent =
            messageInput.value.length + "/300 characters";
    }
}

// Validate the contact form
function validateContactForm(event) {
    event.preventDefault();

    const firstName = document.querySelector("#firstName");
    const lastName = document.querySelector("#lastName");
    const email = document.querySelector("#email");
    const topic = document.querySelector("#topic");
    const consent = document.querySelector("#consent");

    if (
        firstName.value.trim() === "" ||
        lastName.value.trim() === "" ||
        email.value.trim() === "" ||
        !email.validity.valid ||
        topic.value === "" ||
        messageInput.value.trim().length < 10 ||
        !consent.checked
    ) {
        formFeedback.textContent =
            "Please complete all fields correctly. Your message must be at least 10 characters.";
    } else {
        formFeedback.textContent =
            "Thank you! Your message has been submitted.";

        contactForm.reset();
        updateCharCount();
    }
}

// Listen for changes in the message box
if (messageInput) {
    messageInput.addEventListener("input", updateCharCount);
}

// Listen for contact form submission
if (contactForm) {
    contactForm.addEventListener("submit", validateContactForm);
}

// Display the starting character count
updateCharCount();
