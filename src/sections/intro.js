// Sección 1: Introducción (Hero).
// Muestra nombre, rol, bio corta y botones rápidos de navegación + descarga de CV en PDF.

export function renderIntro(intro) {
  return `
    <section id="inicio" class="container">
      <div class="panel about-panel">
        <div>
          <span class="badge">${intro.badge}</span>
        </div>
        <div>
          <h1 class="about-title">${intro.title}</h1>
          <p class="about-role">${intro.subtitle}</p>
        </div>
        <p class="about-description">${intro.shortBio}</p>
        <div class="about-actions">
          <a href="#sobre-mi" class="btn btn-secondary">Sobre mí</a>
          <a href="#skills" class="btn btn-secondary">Skills</a>
          <a href="#proyectos" class="btn btn-secondary">Proyectos</a>
          <a href="#contacto" class="btn btn-secondary">Contacto</a>
          <a href="${intro.cvUrl}" class="btn btn-primary" download>Descargar CV (PDF)</a>
        </div>
      </div>
    </section>
  `;
}
