// Sección 2: Sobre mí general + formación académica, cursos/certificaciones y experiencia.

function renderTimelineItems(items) {
  return items
    .map((item) => {
      const detailsHtml = item.details?.length
        ? `<ul class="timeline-details">${item.details.map((d) => `<li>${d}</li>`).join('')}</ul>`
        : '';

      const downloadHtml = item.fileUrl
        ? `<a href="${item.fileUrl}" class="btn btn-secondary btn-xs" download>Descargar PDF</a>`
        : '';

      return `
        <li class="timeline-item">
          <div class="timeline-header">
            <h4>${item.title}</h4>
            <span class="badge">${item.period}</span>
          </div>
          <div class="timeline-meta">
            <p class="timeline-institution">${item.institution}</p>
            ${downloadHtml}
          </div>
          ${detailsHtml}
        </li>
      `;
    })
    .join('');
}

export function renderAbout(about) {
  return `
    <section id="sobre-mi" class="container">
      <h2 class="section-title">Sobre mí</h2>
      <div class="panel about-general">
        <p class="about-description">${about.description}</p>

        <div class="about-details-grid">
          <div class="about-block">
            <h3>Formación académica</h3>
            <ul class="timeline-list">
              ${renderTimelineItems(about.education)}
            </ul>
          </div>

          <div class="about-block">
            <h3>Cursos y certificaciones</h3>
            <ul class="timeline-list">
              ${renderTimelineItems(about.certifications)}
            </ul>
          </div>

          <div class="about-block about-block-full">
            <h3>Experiencia</h3>
            <ul class="timeline-list">
              ${renderTimelineItems(about.experience)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}
