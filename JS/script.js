//  Inicialización 
initNav();
loadProjects();

//  Menú de navegación 

export function initNav() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('#nav-menu');

  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

//  Seguridad y utilidades

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function safeURL(value = '') {
  try {
    const url = new URL(value, window.location.href);
    return ['http:', 'https:'].includes(url.protocol)
      ? escapeHTML(url.href)
      : '';
  } catch {
    return '';
  }
}

//   Tarjetas del Proyecto

function createProjectCard(project) {
  const sections = (Array.isArray(project.sections) ? project.sections : [])
    .map((section) => `
      <div class="project-card__block">
        <h4 class="project-card__label">${escapeHTML(section.label)}</h4>
        <ul class="project-card__list">
          ${(Array.isArray(section.items) ? section.items : [])
            .map((item) => `<li>${escapeHTML(item)}</li>`)
            .join('')}
        </ul>
      </div>
    `).join('');

  const stack = (Array.isArray(project.stack) ? project.stack : [])
    .map((tech) => `<li class="chip">${escapeHTML(tech)}</li>`)
    .join('');

  const links = (Array.isArray(project.links) ? project.links : [])
    .map((link) => {
      const url = safeURL(link.url);
      if (!url) return '';

      return `
        <a class="btn btn--secondary btn--sm"
           href="${url}"
           target="_blank"
           rel="noopener noreferrer">
          ${escapeHTML(link.label)}
        </a>
      `;
    }).join('');
  
  return `
    <article class="project-card" id="${escapeHTML(project.id)}">
      <p class="status">${escapeHTML(project.status)}</p>

      <h3 class="project-card__name">${escapeHTML(project.name)}</h3>

      <p class="project-card__subtitle">${escapeHTML(project.subtitle)}</p>

      <p>${escapeHTML(project.summary)}</p>

      <div class="project-card__block">
        <h4 class="project-card__label">Tecnologías</h4>
        <ul class="chips">${stack}</ul>
      </div>

      <details class="project-card__details">
        <summary class="project-card__more">
          <span class="more-open">Ver más detalles</span>
          <span class="more-close">Ver menos detalles</span>
        </summary>

        <div class="project-card__expanded">

          <div class="project-card__block">
            <h4 class="project-card__label">Mi participación</h4>
            <p class="project-card__role">${escapeHTML(project.role)}</p>
          </div>

          ${sections}

          ${links ? `<div class="project-card__links">${links}</div>` : ''}

        </div>
      </details>
    </article>
  `;
}

//  Carga de proyectos 

async function loadProjects() {
  const container = document.querySelector('#projects-grid');
  if (!container) return;

  try {
    const response = await fetch('./data/projects.json');

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data.projects)) {
      throw new Error('La estructura de projects.json no es válida.');
    }

    if (data.projects.length === 0) {
      container.innerHTML = '<p>Aún no hay proyectos disponibles.</p>';
      return;
    }

    container.innerHTML = data.projects.map(createProjectCard).join('');

  } catch (error) {
    console.error('No se pudieron cargar los proyectos:', error);

    container.innerHTML = `
      <p class="projects__error">
        No se pudieron cargar los proyectos. Intenta recargar la página.
      </p>
    `;
  }
}

// Cerrar ver más detalles en la tarjeta de proyectos con Esc

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;

  const openDetails = document.querySelectorAll(
    '.project-card__details[open]'
  );

  openDetails.forEach((detail) => {
    detail.open = false;
  });
});

