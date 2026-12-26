// Sección 4: Contacto (links + formulario visual simulado).

export function renderContact(contact) {
  const linksHtml = contact.links
    .map(
      (link) =>
        `<a href="${link.href}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">${link.label}</a>`
    )
    .join('');

  return `
    <section id="contacto" class="container">
      <div class="panel contact-layout">
        <div>
          <h2 class="section-title">${contact.title}</h2>
          <p class="section-subtitle">${contact.description}</p>
          <div class="contact-links">
            ${linksHtml}
          </div>
        </div>

        <form id="contact-form" class="contact-form">
          <div class="form-group">
            <label for="contact-name">Nombre</label>
            <input id="contact-name" name="name" type="text" placeholder="Tu nombre" required />
          </div>

          <div class="form-group">
            <label for="contact-email">Correo</label>
            <input id="contact-email" name="email" type="email" placeholder="tu@correo.com" required />
          </div>

          <div class="form-group">
            <label for="contact-message">Mensaje</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Escribe tu mensaje..." required></textarea>
          </div>

          <button type="submit" class="btn btn-primary">Enviar mensaje</button>
          <p id="form-feedback" class="form-feedback" hidden></p>
        </form>
      </div>
    </section>
  `;
}

// Conecta el evento "submit" del formulario visual (sin backend todavía).
export function setupContactForm() {
  const form = document.querySelector('#contact-form');
  const feedback = document.querySelector('#form-feedback');

  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // Evita que la página se recargue
    feedback.textContent =
      'Gracias por tu mensaje. Por ahora el formulario es solo visual (envío simulado).';
    feedback.hidden = false;
    form.reset();
  });
}
