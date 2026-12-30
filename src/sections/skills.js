// Sección 3: Skills técnicas agrupadas por categoría.

export function renderSkills(skillGroups) {
  const groupsHtml = skillGroups
    .map((group) => {
      const itemsHtml = group.items
        .map((item) => `<li class="badge">${item}</li>`)
        .join('');

      return `
        <article class="panel skill-group">
          <h3>${group.category}</h3>
          <ul class="skills-list">
            ${itemsHtml}
          </ul>
        </article>
      `;
    })
    .join('');

  return `
    <section id="skills" class="container">
      <h2 class="section-title">Skills</h2>
      <p class="section-subtitle">Tecnologías, herramientas y conocimientos con los que trabajo.</p>
      <div class="skills-grid">
        ${groupsHtml}
      </div>
    </section>
  `;
}
