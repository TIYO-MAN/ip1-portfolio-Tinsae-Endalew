"use strict";

const THEME_STORAGE_KEY = "te_portfolio_theme";

const PROJECTS = [
  {
    id: "real-estate-resource-system",
    title: "Real Estate Resource Allocation & SRS",
    category: "backend",
    summary: "Requirements specification and resource-tracking architecture designed for site-level construction planning.",
    tech: ["System Design", "SQL", "Requirements Modeling"],
    image: "images/project-realestate.svg",
    imageAlt: "Diagram card for Real Estate Resource Allocation System",
    url: "https://github.com"
  },
  {
    id: "optician-storefront-portal",
    title: "Optician Storefront & Order Prototype",
    category: "web",
    summary: "Multi-page web storefront and staff workflow supporting prescription order tracking and ETB analytics.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "images/project-optician.svg",
    imageAlt: "Preview card for Optician Storefront and Order Prototype",
    url: "https://github.com"
  },
  {
    id: "conference-management-gui",
    title: "Conference & Event Management System",
    category: "backend",
    summary: "Object-oriented desktop application with database-backed scheduling and room allocation.",
    tech: ["Java", "OOP", "Relational DB"],
    image: "images/project-conference.svg",
    imageAlt: "Preview card for Conference and Event Management System",
    url: "https://github.com"
  },
  {
    id: "embedded-sensor-node",
    title: "Embedded Sensor & Telemetry Node",
    category: "embedded",
    summary: "Microcontroller prototype reading environmental inputs with debounced alerts and serial diagnostics.",
    tech: ["Embedded C", "Sensors", "UART"],
    image: "images/project-embedded.svg",
    imageAlt: "Preview card for Embedded Sensor and Telemetry Node",
    url: "https://github.com"
  }
];

function readSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "dark" || saved === "light" ? saved : "light";
  } catch (error) {
    return "light";
  }
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // Ignore storage errors in restricted browsing modes.
  }
}

function applyTheme(theme) {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  html.setAttribute("data-theme", theme);

  if (toggleBtn) {
    const isDark = theme === "dark";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
}

function initThemeToggle() {
  const initialTheme = readSavedTheme();
  applyTheme(initialTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) {
    return;
  }

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });
}

function initMobileMenu() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggleBtn || !nav) {
    return;
  }

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function buildProjectCard(project) {
  const article = document.createElement("article");
  article.className = "card";

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt;
  img.className = "card__img";

  const title = document.createElement("h2");
  title.className = "card__title";
  title.textContent = project.title;

  const summary = document.createElement("p");
  summary.className = "card__text";
  summary.textContent = project.summary;

  const tagList = document.createElement("ul");
  tagList.className = "card__tags";
  project.tech.forEach((item) => {
    const li = document.createElement("li");
    li.className = "card__tag";
    li.textContent = item;
    tagList.appendChild(li);
  });

  const link = document.createElement("a");
  link.className = "btn btn--secondary";
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Repository";

  article.append(img, title, summary, tagList, link);
  return article;
}

function renderProjects(filter) {
  const grid = document.getElementById("projects-grid");
  if (!grid) {
    return;
  }

  const filtered = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === filter);

  grid.replaceChildren(...filtered.map(buildProjectCard));
}

function initProjectFilters() {
  const grid = document.getElementById("projects-grid");
  if (!grid) {
    return;
  }

  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  renderProjects("all");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter") || "all";
      buttons.forEach((btn) => {
        const isSelected = btn === button;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });
      renderProjects(filter);
    });
  });
}

function setFieldError(inputEl, errorId, message) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputEl) {
    inputEl.setAttribute("aria-invalid", message ? "true" : "false");
  }
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const topicSelect = document.getElementById("topic");
  const messageInput = document.getElementById("message");
  const privacyCheckbox = document.getElementById("privacy-ack");
  const statusEl = document.getElementById("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, "full-name-error", "Please enter at least 2 characters.");
      isValid = false;
    } else {
      setFieldError(nameInput, "full-name-error", "");
    }

    const emailVal = emailInput.value.trim();
    if (!emailInput.checkValidity() || emailVal.length === 0) {
      setFieldError(emailInput, "email-error", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailInput, "email-error", "");
    }

    if (!topicSelect.value) {
      setFieldError(topicSelect, "topic-error", "Please choose a topic.");
      isValid = false;
    } else {
      setFieldError(topicSelect, "topic-error", "");
    }

    const messageVal = messageInput.value.trim();
    if (messageVal.length < 15) {
      setFieldError(messageInput, "message-error", "Please write at least 15 characters.");
      isValid = false;
    } else {
      setFieldError(messageInput, "message-error", "");
    }

    if (!privacyCheckbox.checked) {
      setFieldError(privacyCheckbox, "privacy-error", "Please confirm you understand local validation.");
      isValid = false;
    } else {
      setFieldError(privacyCheckbox, "privacy-error", "");
    }

    if (!statusEl) {
      return;
    }

    if (!isValid) {
      statusEl.className = "form-status";
      statusEl.textContent = "Please fix the highlighted fields above.";
      return;
    }

    statusEl.className = "form-status is-success";
    statusEl.textContent = `Thanks, ${nameVal}. Your message passed local validation and was not sent.`;
    form.reset();
  });
}

function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initProjectFilters();
  initContactForm();
  initFooterYear();
});
