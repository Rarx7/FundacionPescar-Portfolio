// Sección 2: Sobre mí general + formación académica, cursos/certificaciones y experiencia.

function renderTimelineItems(items) {
  return items
    .map((item) => {
      const detailsHtml = item.details?.length
        ? `<ul class="timeline-details">${item.details.map((d) => `<li>${d}</li>`).join('')}</ul>`
        : '';

      return `
        <li class="timeline-item">
          <div class="timeline-header">
            <h4>${item.title}</h4>
            <span class="badge">${item.period}</span>
          </div>
          <p class="timeline-institution">${item.institution}</p>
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

            <h3 class="about-subheading">Experiencia</h3>
            <ul class="timeline-list">
              ${renderTimelineItems(about.experience)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}
