// Sección 4: Contacto (links + formulario conectado a Netlify Forms).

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

        <form
          id="contact-form"
          name="contacto"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          class="contact-form"
        >
          <input type="hidden" name="form-name" value="contacto" />
          <p hidden>
            <label>No llenar este campo: <input name="bot-field" /></label>
          </p>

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

// Conecta el evento "submit" con Netlify Forms usando fetch (sin recargar la página).
export function setupContactForm() {
  const form = document.querySelector('#contact-form');
  const feedback = document.querySelector('#form-feedback');
  const submitButton = form?.querySelector('button[type="submit"]');

  if (!form || !feedback || !submitButton) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Evita que la página se recargue

    const formData = new FormData(form);
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';
    feedback.hidden = true;
    feedback.classList.remove('form-feedback-error');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor');
      }

      feedback.textContent = '¡Mensaje enviado! Gracias por escribirme, te responderé pronto.';
      feedback.hidden = false;
      form.reset();
    } catch {
      feedback.textContent =
        'No se pudo enviar el mensaje. Asegúrate de estar probándolo en la versión publicada en Netlify.';
      feedback.classList.add('form-feedback-error');
      feedback.hidden = false;
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Enviar mensaje';
    }
  });
}
