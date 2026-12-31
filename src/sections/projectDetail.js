// Vista de detalle de un proyecto (#proyecto/<id>).
// Muestra galería adaptable de GIFs, título, tags, rol, problema, solución y links si existen.

export function renderProjectDetail(project, prevProject = null, nextProject = null) {
  if (!project) {
    return `
      <section class="container">
        <div class="panel detail-panel">
          <h1>Proyecto no encontrado</h1>
          <p class="about-description">El enlace no coincide con ningún proyecto cargado.</p>
          <div>
            <a href="#proyectos" class="btn btn-primary">← Volver a proyectos</a>
          </div>
        </div>
      </section>
    `;
  }

  const tagsHtml = project.tags
    .map((tag) => `<li class="badge">${tag}</li>`)
    .join('');

  const gifs = Array.isArray(project.gifs) ? project.gifs : [];
  const galleryClass = gifs.length === 1 ? 'detail-gallery detail-gallery-single' : 'detail-gallery';

  const galleryHtml = gifs.length
    ? `
      <div class="${galleryClass}">
        ${gifs
          .map((gif) => {
            const mediaHtml = gif.src
              ? `<img src="${gif.src}" alt="${gif.alt || project.title}" class="project-gif" loading="lazy" />`
              : `<div class="gif-placeholder"><span>GIF placeholder</span></div>`;

            return `
              <figure class="detail-figure">
                <div class="project-media">
                  ${mediaHtml}
                </div>
                ${gif.alt ? `<figcaption class="detail-caption">${gif.alt}</figcaption>` : ''}
              </figure>
            `;
          })
          .join('')}
      </div>
    `
    : '';

  const linksHtml =
    project.demoUrl || project.repoUrl
      ? `
        <div class="about-actions">
          ${project.demoUrl ? `<a href="${project.demoUrl}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">Ver demo</a>` : ''}
          ${project.repoUrl ? `<a href="${project.repoUrl}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Ver código</a>` : ''}
        </div>
      `
      : '';

  const navHtml =
    prevProject || nextProject
      ? `
        <nav class="detail-nav" aria-label="Navegación entre proyectos">
          ${prevProject ? `<a href="#proyecto/${prevProject.id}" class="btn btn-secondary">← ${prevProject.title}</a>` : ''}
          ${nextProject ? `<a href="#proyecto/${nextProject.id}" class="btn btn-secondary detail-nav-next">${nextProject.title} →</a>` : ''}
        </nav>
      `
      : '';

  return `
    <section class="container">
      <div class="detail-back">
        <a href="#proyectos" class="btn btn-secondary">← Volver a proyectos</a>
      </div>

      <article class="panel detail-panel">
        <div class="detail-header">
          <h1 class="detail-title">${project.title}</h1>
          <ul class="skills-list" aria-label="Tecnologías y conceptos">
            ${tagsHtml}
          </ul>
        </div>

        ${galleryHtml}

        <div class="detail-info-grid">
          <div class="detail-block detail-block-full">
            <h2>Rol</h2>
            <p>${project.role || 'Por definir.'}</p>
          </div>
          <div class="detail-block">
            <h2>Problema</h2>
            <p>${project.problem || 'Por definir.'}</p>
          </div>
          <div class="detail-block">
            <h2>Solución</h2>
            <p>${project.solution || 'Por definir.'}</p>
          </div>
        </div>

        ${linksHtml}
      </article>

      ${navHtml}
    </section>
  `;
}
