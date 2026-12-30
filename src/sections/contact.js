// Sección 4: Contacto (links + formulario conectado a Formspree).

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
          action="${contact.formEndpoint}"
          method="POST"
          class="contact-form"
        >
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

// Conecta el evento "submit" con Formspree usando fetch (sin recargar la página).
export function setupContactForm(formEndpoint) {
  const form = document.querySelector('#contact-form');
  const feedback = document.querySelector('#form-feedback');
  const submitButton = form?.querySelector('button[type="submit"]');

  if (!form || !feedback || !submitButton) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Evita que la página se recargue

    if (!formEndpoint || formEndpoint.includes('TU_FORM_ID')) {
      feedback.textContent =
        'Falta configurar tu endpoint de Formspree en src/data/portfolioData.js.';
      feedback.classList.add('form-feedback-error');
      feedback.hidden = false;
      return;
    }

    const formData = new FormData(form);
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';
    feedback.hidden = true;
    feedback.classList.remove('form-feedback-error');

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMsg = data?.errors?.map((err) => err.message).join(', ');
        throw new Error(errorMsg || 'No se pudo enviar el mensaje.');
      }

      feedback.textContent = '¡Mensaje enviado! Gracias por escribirme, te responderé pronto.';
      feedback.hidden = false;
      form.reset();
    } catch (error) {
      feedback.textContent =
        error.message || 'Ocurrió un error al enviar el mensaje. Intenta nuevamente.';
      feedback.classList.add('form-feedback-error');
      feedback.hidden = false;
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Enviar mensaje';
    }
  });
}
