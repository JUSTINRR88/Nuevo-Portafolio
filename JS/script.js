// =====================================================
// DATOS EDITABLES: modifica estos arreglos para actualizar
// habilidades, proyectos y certificaciones sin saturar HTML.
// =====================================================

const perfil = {
  nombre: "Justin Bercian",
  correo: "justinbercian1@gmail.com"
};

const habilidades = [
  { nombre: "Notion", categoria: "Productividad", descripcion: "Organización de tareas, notas y proyectos.", simbolo: "N" },
  { nombre: "HTML5", categoria: "Desarrollo web", descripcion: "Estructura y organización del contenido web.", simbolo: "5" },
  { nombre: "CSS3", categoria: "Desarrollo web", descripcion: "Estilos visuales y diseño de páginas web.", simbolo: "3" },
  { nombre: "JavaScript", categoria: "Desarrollo web", descripcion: "Interactividad y funcionalidad dinámica.", simbolo: "JS" },
  { nombre: "Bash", categoria: "Programación", descripcion: "Comandos para automatización y gestión del sistema.", simbolo: "$" },
  { nombre: "Git", categoria: "Control de versiones", descripcion: "Seguimiento de cambios en proyectos de software.", simbolo: "git" },
  { nombre: "GitHub", categoria: "Control de versiones", descripcion: "Plataforma colaborativa para gestionar proyectos.", simbolo: "GH" },
  { nombre: "Java", categoria: "Programación", descripcion: "Programación orientada a objetos.", simbolo: "Java" },
  { nombre: "Python", categoria: "Programación", descripcion: "Lenguaje versátil para desarrollo y análisis de datos.", simbolo: "Py" },
  { nombre: "Figma", categoria: "Diseño", descripcion: "Diseño colaborativo de interfaces y prototipos.", simbolo: "F" },
  { nombre: "Ubuntu", categoria: "Sistemas operativos", descripcion: "Sistema operativo basado en Linux.", simbolo: "U" },
  { nombre: "Visual Studio Code", categoria: "Desarrollo", descripcion: "Editor de código para desarrollo de software.", simbolo: "VS" },
  { nombre: "Discord", categoria: "Comunicación", descripcion: "Comunicación y colaboración en comunidades.", simbolo: "D" },
  { nombre: "Responsive Design", categoria: "Desarrollo web", descripcion: "Adaptación de sitios web a diferentes pantallas.", simbolo: "R" }
];

const proyectos = [
  {
    titulo: "Ministerio Tabitha",
    descripcion: "Sitio web para presentar la labor de una organización sin fines de lucro, sus actividades y su propósito.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    estado: "Proyecto publicado",
    url: "https://justinrr88.github.io/Tabitha/",
    simbolo: "MT"
  },
  {
    titulo: "Landing Page Creativa",
    descripcion: "Proyecto de práctica para construir una página de presentación moderna y adaptable.",
    tecnologias: ["HTML5", "CSS3", "JavaScript"],
    estado: "Próximamente",
    url: "",
    simbolo: "LP"
  },
  {
    titulo: "Gestor de tareas",
    descripcion: "Aplicación de práctica para organizar tareas y experimentar con manipulación del DOM.",
    tecnologias: ["JavaScript", "CSS3", "HTML5"],
    estado: "Próximamente",
    url: "",
    simbolo: "GT"
  }
];

// Reemplaza los ejemplos con tus certificados reales.
// Guarda las imágenes/PDF en una carpeta llamada "certificados".
const certificados = [
  {
    titulo: "Nombre de tu certificado",
    institucion: "Nombre de la institución",
    fecha: "Año de obtención",
    descripcion: "Breve descripción de lo aprendido o del reconocimiento.",
    archivo: "",
    tipo: "Certificación"
  },
  {
    titulo: "Agrega otro certificado",
    institucion: "Institución emisora",
    fecha: "Año",
    descripcion: "Describe brevemente el curso o las habilidades adquiridas.",
    archivo: "",
    tipo: "Curso"
  }
];

// =====================================================
// RENDERIZADO DE SECCIONES
// =====================================================

const skillsGrid = document.querySelector("#skills-grid");
const skillFilters = document.querySelector("#skill-filters");
const projectsGrid = document.querySelector("#projects-grid");
const certificatesGrid = document.querySelector("#certificates-grid");

function renderSkills(filter = "Todas") {
  const filtered = filter === "Todas"
    ? habilidades
    : habilidades.filter(skill => skill.categoria === filter);

  skillsGrid.innerHTML = filtered.map(skill => `
    <article class="skill-card">
      <div class="skill-symbol" aria-hidden="true">${skill.simbolo}</div>
      <h3>${skill.nombre}</h3>
      <p>${skill.descripcion}</p>
      <span class="skill-category">${skill.categoria}</span>
    </article>
  `).join("");
}

function renderSkillFilters() {
  const categories = ["Todas", ...new Set(habilidades.map(skill => skill.categoria))];

  skillFilters.innerHTML = categories.map((category, index) => `
    <button class="filter-button ${index === 0 ? "active" : ""}" type="button"
      data-filter="${category}" aria-pressed="${index === 0}">
      ${category}
    </button>
  `).join("");

  skillFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    skillFilters.querySelectorAll(".filter-button").forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderSkills(button.dataset.filter);
  });
}

function renderProjects() {
  projectsGrid.innerHTML = proyectos.map(project => {
    const published = Boolean(project.url);
    return `
      <article class="project-card">
        <div class="project-topline">
          <div class="project-icon" aria-hidden="true">${project.simbolo}</div>
          <span class="status-label ${published ? "" : "pending"}">${project.estado}</span>
        </div>
        <h3>${project.titulo}</h3>
        <p>${project.descripcion}</p>
        <div class="tag-list">
          ${project.tecnologias.map(tech => `<span>${tech}</span>`).join("")}
        </div>
        ${published
          ? `<a class="card-link" href="${project.url}" target="_blank" rel="noopener noreferrer">Visitar proyecto ↗</a>`
          : `<span class="card-link">En desarrollo</span>`}
      </article>
    `;
  }).join("");
}

function renderCertificates() {
  certificatesGrid.innerHTML = certificados.map(certificate => `
    <article class="certificate-card">
      <p class="certificate-meta">${certificate.tipo} · ${certificate.fecha}</p>
      <h3>${certificate.titulo}</h3>
      <p><strong>${certificate.institucion}</strong></p>
      <p>${certificate.descripcion}</p>
      ${certificate.archivo
        ? `<a class="card-link" href="${certificate.archivo}" target="_blank" rel="noopener noreferrer">Ver certificado ↗</a>`
        : `<span class="card-link">Añade el archivo del certificado</span>`}
    </article>
  `).join("");
}

// =====================================================
// FUNCIONALIDADES GENERALES
// =====================================================

document.querySelectorAll('[data-profile="name"]').forEach(element => {
  element.textContent = perfil.nombre;
});

document.querySelector("#contact-email-link").textContent = perfil.correo;
document.querySelector("#contact-email-link").href = `mailto:${perfil.correo}`;
document.querySelector("#current-year").textContent = new Date().getFullYear();

renderSkillFilters();
renderSkills();
renderProjects();
renderCertificates();

// Menú móvil
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Formulario: abre el programa de correo del visitante.
// Cambia perfil.correo por tu dirección real.
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const subject = formData.get("subject").trim();
  const message = formData.get("message").trim();

  const body = `Nombre: ${name}\nCorreo: ${email}\n\n${message}`;
  const mailto = `mailto:${perfil.correo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formMessage.textContent = "Se abrirá tu aplicación de correo para enviar el mensaje.";
  window.location.href = mailto;
});

console.log("Portafolio cargado correctamente.");
