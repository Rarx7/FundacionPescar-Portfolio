// Sección 2: Quién soy y qué hago (Hero / Sobre mí).

export function renderAbout(about) {
  const skillsHtml = about.skills
    .map((skill) => `<li class="badge">${skill}</li>`)
    .join('');

  return `
    <section id="sobre-mi" class="container">
      <div class="panel about-panel">
        <div>
          <span class="badge">${about.badge}</span>
        </div>
        <div>
          <h1 class="about-title">${about.title}</h1>
          <p class="about-role">${about.subtitle}</p>
        </div>
        <p class="about-description">${about.description}</p>
        <ul class="skills-list" aria-label="Tecnologías y herramientas">
          ${skillsHtml}
        </ul>
        <div class="about-actions">
          <a href="#proyectos" class="btn btn-primary">Ver proyectos</a>
          <a href="#contacto" class="btn btn-secondary">Contactarme</a>
        </div>
      </div>
    </section>
  `;
}
