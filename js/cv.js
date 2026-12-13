// =========================================
// PÁGINA DEL CV
// Cojo los datos de cv-data.js y pinto el currículum con ellos.
// =========================================

const $ = (selector) => document.querySelector(selector);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(url, label) {
  const a = el("a", "cv__link", label);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}

function section(title) {
  const s = el("section", "cv__section");
  s.appendChild(el("h2", "cv__section-title", title));
  return s;
}

// Un puesto, proyecto o estudio: título · organización ........ fecha/enlace
function entry({ title, org, right, bullets }) {
  const item = el("div", "cv__entry");
  const head = el("div", "cv__entry-head");
  const left = el("p", "cv__entry-title", title);
  if (org) left.appendChild(el("span", "cv__entry-org", "  ·  " + org));
  head.appendChild(left);
  if (right) head.appendChild(typeof right === "string" ? el("span", "cv__entry-date", right) : right);
  item.appendChild(head);

  if (bullets && bullets.length) {
    const ul = el("ul", "cv__bullets");
    bullets.forEach((b) => ul.appendChild(el("li", null, b)));
    item.appendChild(ul);
  }
  return item;
}

function renderCV() {
  const root = $("#cv");

  // Cabecera
  const header = el("header", "cv__header");
  header.appendChild(el("h1", "cv__name", cv.name));
  header.appendChild(el("p", "cv__headline", cv.headline));
  const contact = el("p", "cv__contact");
  contact.appendChild(document.createTextNode(cv.location + "  ·  "));
  contact.appendChild(link("mailto:" + cv.email, cv.email));
  header.appendChild(contact);
  const links = el("p", "cv__contact");
  cv.links.forEach((l, i) => {
    if (i) links.appendChild(document.createTextNode("  ·  "));
    links.appendChild(link(l.url, l.label));
  });
  header.appendChild(links);
  root.appendChild(header);

  // Perfil
  const profile = section("Perfil");
  profile.appendChild(el("p", "cv__text", cv.profile));
  root.appendChild(profile);

  // Competencias
  const skills = section("Competencias técnicas");
  cv.skills.forEach((s) => {
    const p = el("p", "cv__text");
    p.appendChild(el("strong", null, s.label + ": "));
    p.appendChild(document.createTextNode(s.value));
    skills.appendChild(p);
  });
  root.appendChild(skills);

  // Proyectos
  const projects = section("Proyectos");
  cv.projects.forEach((p) =>
    projects.appendChild(entry({ title: p.title, org: p.tech, right: link(p.link.url, p.link.label), bullets: p.bullets }))
  );
  root.appendChild(projects);

  // Experiencia
  const exp = section("Experiencia");
  cv.experience.forEach((e) => exp.appendChild(entry({ title: e.title, org: e.org, right: e.dates, bullets: e.bullets })));
  root.appendChild(exp);

  // Formación
  const edu = section("Formación");
  cv.education.forEach((e) => edu.appendChild(entry({ title: e.title, org: e.org, right: e.dates })));
  root.appendChild(edu);

  // Idiomas
  const lang = section("Idiomas");
  lang.appendChild(el("p", "cv__text", cv.languages));
  root.appendChild(lang);
}

// El botón de PDF solo lo enseño si tengo el archivo subido en cv/
async function setupDownload() {
  const btn = $("#cv-download");
  try {
    const res = await fetch(cv.pdf, { method: "HEAD" });
    if (res.ok) {
      btn.href = cv.pdf;
      btn.setAttribute("download", "");
      btn.hidden = false;
    }
  } catch {
    /* si no he subido el PDF, lo dejo oculto */
  }
}

function setupNav() {
  const nav = $("#nav");
  const toggle = $("#nav-toggle");
  const links = $("#nav-links");
  const onScroll = () => nav.classList.toggle("nav--scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("nav__links--open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCV();
  setupDownload();
  setupNav();
  $("#cv-print").addEventListener("click", () => window.print());
});
