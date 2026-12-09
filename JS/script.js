//  Menú 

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

  // Al elegir una sección, se cierra el menú

  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
}

//  Proyectos

function createProjectCard(project) {
  const sections = project.sections.map((section) => `
    <div class="project-card__block">
      <h4 class="project-card__label">${section.label}</h4>
      <ul class="project-card__list">
        ${section.items.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </div>`).join('');

  const stack = project.stack.map((tech) => `<li class="chip">${tech}</li>`).join('');

  const links = project.links.length
    ? `<div class="project-card__links">${project.links.map((link) =>
        `<a class="btn btn--secondary btn--sm" href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>`
      ).join('')}</div>`
    : '';

  return `
    <article class="project-card" id="${project.id}">

      <p class="status">${project.status}</p>

      <h3 class="project-card__name">${project.name}</h3>

      <p class="project-card__subtitle">${project.subtitle}</p>

      <p>${project.summary}</p>

      <div class="project-card__block">
        <h4 class="project-card__label">Mi participación</h4>
        <p class="project-card__role">${project.role}</p>
      </div>

      ${sections}

      <div class="project-card__block">
        <h4 class="project-card__label">Tecnologías</h4>
        <ul class="chips">${stack}</ul>
      </div>

      ${links}

    </article>`;
}

async function loadProjects() {
  const container = document.querySelector('#projects-grid');
  if (!container) return;

  try {
    const response = await fetch('data/projects.json');
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);
    const data = await response.json();
    container.innerHTML = data.projects.map(createProjectCard).join('');
  } catch (error) {
    console.error('No se pudieron cargar los proyectos:', error);
    container.innerHTML =
      '<p class="projects__error">No se pudieron cargar los proyectos. Intenta recargar la página.</p>';
  }
}

// ---------------------------------

initNav();
loadProjects();
