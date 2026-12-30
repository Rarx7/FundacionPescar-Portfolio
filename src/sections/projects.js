// Sección 4: Proyectos (vista principal).
// Cada tarjeta muestra un GIF (o placeholder), título y una descripción de 1 renglón.
// Al hacer clic navega a #proyecto/<id>, donde se muestra el detalle completo.

export function renderProjects(projects) {
  const cardsHtml = projects
    .map((project) => {
      const hasMedia = project.showMedia !== false;
      const mediaHtml = hasMedia
        ? `<div class="project-media">
            ${
              project.coverGif
                ? `<img src="${project.coverGif}" alt="Vista previa de ${project.title}" class="project-gif" loading="lazy" />`
                : `<div class="gif-placeholder" aria-hidden="true"><span>GIF placeholder</span></div>`
            }
          </div>`
        : '';

      const descHtml = hasMedia
        ? `<p class="project-short-desc">${project.shortDescription}</p>`
        : `<p class="project-full-desc">${project.description}</p>`;

      return `
        <a href="#proyecto/${project.id}" class="panel project-card project-card-link">
          ${mediaHtml}
          <h3>${project.title}</h3>
          ${descHtml}
          <span class="project-card-cta">Ver detalle →</span>
        </a>
      `;
    })
    .join('');

  return `
    <section id="proyectos" class="container">
      <h2 class="section-title">Proyectos</h2>
      <p class="section-subtitle">Haz clic en cualquier tarjeta para ver el detalle, galería y tecnologías.</p>
      <div class="projects-grid">
        ${cardsHtml}
      </div>
    </section>
  `;
}
