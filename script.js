const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-toggle-icon");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function updateThemeToggle() {
  const isLight = document.documentElement.dataset.theme === "light";
  themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeIcon.textContent = isLight ? "☾" : "☼";
  themeColorMeta.setAttribute("content", isLight ? "#f1f3f5" : "#101318");
}

function setNavigationOpen(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  updateThemeToggle();

  try {
    localStorage.setItem("immanuel-portfolio-theme", nextTheme);
  } catch (error) {
    console.error("Theme changed, but the preference could not be saved.", error);
  }
});

updateThemeToggle();

menuButton.addEventListener("click", () => {
  setNavigationOpen(!navLinks.classList.contains("open"));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setNavigationOpen(false);
    menuButton.focus();
  }
});

const projectFilters = document.querySelector(".project-filters");
if (projectFilters) {
  const projectCards = document.querySelectorAll(".project-grid [data-category]");
  const projectFilterStatus = document.getElementById("project-filter-status");

  projectFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;

    const selectedFilter = button.dataset.filter;
    projectFilters.querySelectorAll("button[data-filter]").forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });

    projectCards.forEach((card) => {
      card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
    });

    if (projectFilterStatus) {
      const visibleCount = Array.from(projectCards).filter((card) => !card.hidden).length;
      const cardLabel = visibleCount === 1 ? "card" : "cards";
      projectFilterStatus.textContent = selectedFilter === "all"
        ? `Showing all ${visibleCount} project and capability cards.`
        : `Showing ${visibleCount} ${cardLabel} in ${button.textContent.trim()}.`;
    }
  });
}

document.documentElement.classList.add("js-enabled");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

document.getElementById("year").textContent = new Date().getFullYear();
