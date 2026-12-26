// Sección 3: Proyectos.
// Genera una tarjeta blanca por cada objeto dentro de portfolioData.projects.

export function renderProjects(projects) {
  const cardsHtml = projects
    .map((project) => {
      const tagsHtml = project.tags
        .map((tag) => `<li class="badge">${tag}</li>`)
        .join('');

      return `
        <article class="panel project-card">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <ul class="project-tags" aria-label="Tecnologías usadas">
            ${tagsHtml}
          </ul>
          <div class="project-links">
            <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Ver demo</a>
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Ver código</a>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section id="proyectos" class="container">
      <h2 class="section-title">Proyectos</h2>
      <p class="section-subtitle">Algunos trabajos provisorios para probar la estructura de tarjetas.</p>
      <div class="projects-grid">
        ${cardsHtml}
      </div>
    </section>
  `;
}
