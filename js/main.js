// =========================================
// LÓGICA DEL PORTFOLIO
// Cojo los datos de data.js y pinto la página con ellos.
// =========================================

const $ = (selector) => document.querySelector(selector);

// Atajo mío para crear un elemento con clase y texto en una sola línea
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ---------- Iconos SVG ----------
const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.922.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>',
  external:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
};

// La clase CSS que le toca a cada estado de proyecto
const STATUS_CLASS = {
  "En desarrollo": "status--dev",
  "Publicado": "status--published",
  "Completado": "status--done",
  "Archivado": "status--archived",
};

// =========================================
// HERO
// =========================================
function renderHero() {
  $("#profile-name").textContent = profile.name;
  $("#profile-role").textContent = profile.role;
  $("#profile-bio").textContent = profile.shortBio;
  $("#btn-github").href = profile.github;

  const photo = $("#profile-photo");
  photo.src = profile.photo;
  photo.alt = "Foto de " + profile.name;

  $("#nav-name").textContent = profile.name.toLowerCase();
  $("#footer-name").textContent = profile.name;
  $("#year").textContent = new Date().getFullYear();

  typeFocus();
}

// Efecto de "escritura" en la terminal (si el sistema pide menos animaciones, lo muestro de golpe)
function typeFocus() {
  const target = $("#focus-value");
  const text = "[" + profile.focus.map((f) => "'" + f + "'").join(", ") + "]";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    target.textContent = text;
    return;
  }

  let i = 0;
  const tick = () => {
    target.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 35);
  };
  setTimeout(tick, 600);
}

// =========================================
// STACK TÉCNICO
// =========================================
function renderStack() {
  const grid = $("#stack-grid");
  techStack.forEach((stack) => {
    const card = el("div", "card stack-card");
    card.appendChild(el("h3", "card__title", stack.category));

    const list = el("ul", "tags");
    stack.items.forEach((item) => {
      const li = el("li");
      li.appendChild(el("span", "tag", item));
      list.appendChild(li);
    });

    card.appendChild(list);
    grid.appendChild(card);
  });
}

// =========================================
// PROYECTOS
// =========================================
function linkButton(href, icon, label) {
  const a = el("a", "link-btn");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.innerHTML = ICONS[icon];
  a.appendChild(el("span", null, label));
  return a;
}

function projectCard(project) {
  const card = el("article", "card project");
  if (project.featured) card.classList.add("project--featured");

  // Cabecera: título + badges
  const header = el("header", "project__header");
  const titleWrap = el("div", "project__title-wrap");
  titleWrap.appendChild(el("h3", "project__title", project.title));
  if (project.featured) titleWrap.appendChild(el("span", "badge-featured", "Destacado"));
  header.appendChild(titleWrap);

  if (project.status) {
    const status = el("span", "status " + (STATUS_CLASS[project.status] || "status--archived"));
    status.appendChild(el("span", "status__dot"));
    status.appendChild(document.createTextNode(project.status));
    header.appendChild(status);
  }
  card.appendChild(header);

  // Descripción
  card.appendChild(el("p", "project__desc", project.description));

  // Tecnologías
  if (project.tags && project.tags.length) {
    const list = el("ul", "tags");
    list.setAttribute("aria-label", "Tecnologías");
    project.tags.forEach((tag) => {
      const li = el("li");
      li.appendChild(el("span", "tag", tag));
      list.appendChild(li);
    });
    card.appendChild(list);
  }

  // Footer con enlaces
  const footer = el("footer", "project__footer");
  if (project.github) footer.appendChild(linkButton(project.github, "github", "GitHub"));
  if (project.demo) footer.appendChild(linkButton(project.demo, "external", "Demo"));
  if (!project.github && !project.demo) footer.appendChild(el("span", "muted", "Sin enlaces aún"));
  card.appendChild(footer);

  return card;
}

function renderProjects(filter) {
  const grid = $("#projects-grid");
  grid.innerHTML = "";

  const list = filter === "Todos"
    ? projects
    : projects.filter((p) => p.tags.includes(filter));

  // Pongo los destacados primero
  [...list]
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .forEach((p) => grid.appendChild(projectCard(p)));
}

// Proyectos personales: aquí no quiero filtros, los saco en el orden de data.js
function renderPersonalProjects() {
  const grid = $("#personal-grid");
  personalProjects.forEach((p) => grid.appendChild(projectCard(p)));
}

function renderFilters() {
  const container = $("#project-filters");
  const allTags = ["Todos", ...new Set(projects.flatMap((p) => p.tags))];

  allTags.forEach((tag, i) => {
    const btn = el("button", "filter", tag);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
    btn.addEventListener("click", () => {
      container.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-selected", "false"));
      btn.setAttribute("aria-selected", "true");
      renderProjects(tag);
    });
    container.appendChild(btn);
  });
}

// =========================================
// CONTACTO
// =========================================
function renderContact() {
  $("#contact-email").href = "mailto:" + profile.email;
  $("#btn-contact").href = "mailto:" + profile.email;

  $("#copy-email").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast("Email copiado al portapapeles");
    } catch {
      showToast(profile.email);
    }
  });

  const links = $("#social-links");
  profile.social
    .filter((s) => s.url)
    .forEach((s) => {
      const a = el("a", "social-link", s.label);
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.appendChild(a);
    });
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("toast--visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("toast--visible"), 2200);
}

// =========================================
// NAVEGACIÓN Y ANIMACIONES
// =========================================
function setupNav() {
  const nav = $("#nav");
  const toggle = $("#nav-toggle");
  const links = $("#nav-links");

  // Borde inferior al hacer scroll
  const onScroll = () => nav.classList.toggle("nav--scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menú móvil
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("nav__links--open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("nav__links--open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// Hago que las secciones aparezcan suavemente al hacer scroll
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("reveal--visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  items.forEach((i) => observer.observe(i));
}

// =========================================
// ARRANQUE
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderStack();
  renderFilters();
  renderProjects("Todos");
  renderPersonalProjects();
  renderContact();
  setupNav();
  setupReveal();
});
