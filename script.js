const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const menuToggle = document.getElementById("menuToggle");
const navLinksList = document.getElementById("navLinks");
const navLinks = document.querySelectorAll(".nav-link");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const currentYearEl = document.getElementById("currentYear");

const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalOkBtn = document.getElementById("modalOkBtn");

const PROJECT_DETAILS = {
  "TaskFlow Planner":
    "TaskFlow Planner uses semantic HTML5, CSS Grid, and vanilla JavaScript drag-and-drop events with localStorage persistence so tasks remain saved across browser refreshes.",
  "Lumina Landing Page":
    "Lumina Landing Page showcases responsive CSS variable theming, smooth scrolling, and accessible modal dialogs built without any third-party frameworks.",
  "WeatherNow Dashboard":
    "WeatherNow Dashboard demonstrates asynchronous Fetch API requests, error handling for invalid city queries, and instant Celsius/Fahrenheit toggling.",
  "DevNotes Markdown Editor":
    "DevNotes Markdown Editor provides a clean split-screen workspace with live keyword filtering, tag badges, and offline storage."
};

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") {
    applyTheme(saved);
    return;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  const isOpen = navLinksList.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Active section highlight while scrolling
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// Project filtering
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Project preview modal
function openModal(projectName) {
  modalTitle.textContent = projectName;
  modalDescription.textContent =
    PROJECT_DETAILS[projectName] || "Interactive demo built with HTML, CSS, and JavaScript.";
  projectModal.hidden = false;
  closeModalBtn.focus();
}

function closeModal() {
  projectModal.hidden = true;
}

document.querySelectorAll(".js-demo-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openModal(link.dataset.project);
  });
});

closeModalBtn.addEventListener("click", closeModal);
modalOkBtn.addEventListener("click", closeModal);
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !projectModal.hidden) closeModal();
});

// Contact form validation
function setFieldError(id, message) {
  const errorEl = document.getElementById(id);
  if (errorEl) errorEl.textContent = message;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.className = "form-status";

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  let valid = true;

  if (name.length < 2) {
    setFieldError("nameError", "Please enter at least 2 characters.");
    valid = false;
  } else {
    setFieldError("nameError", "");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setFieldError("emailError", "Please enter a valid email address.");
    valid = false;
  } else {
    setFieldError("emailError", "");
  }

  if (message.length < 10) {
    setFieldError("messageError", "Message should be at least 10 characters.");
    valid = false;
  } else {
    setFieldError("messageError", "");
  }

  if (!valid) {
    formStatus.textContent = "Please fix the highlighted fields.";
    formStatus.classList.add("error");
    return;
  }

  formStatus.textContent = `Thanks, ${name}! Your message has been recorded.`;
  formStatus.classList.add("success");
  contactForm.reset();
});

// Initialize
currentYearEl.textContent = new Date().getFullYear();
initTheme();
