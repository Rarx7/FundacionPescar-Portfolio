// Punto de entrada principal del portafolio.
// Importa los estilos, los datos y cada sección para armar la página en #app.

import './styles/variables.css';
import './styles/global.css';

import { portfolioData } from './data/portfolioData.js';
import { renderNavbar } from './sections/navbar.js';
import { renderIntro } from './sections/intro.js';
import { renderAbout } from './sections/about.js';
import { renderSkills } from './sections/skills.js';
import { renderProjects } from './sections/projects.js';
import { renderContact, setupContactForm } from './sections/contact.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderNavbar(portfolioData.brand, portfolioData.navLinks)}
  <main>
    ${renderIntro(portfolioData.intro)}
    ${renderAbout(portfolioData.about)}
    ${renderSkills(portfolioData.skillGroups)}
    ${renderProjects(portfolioData.projects)}
    ${renderContact(portfolioData.contact)}
  </main>
  <footer class="footer">
    <div class="container">
      <p>${portfolioData.footer}</p>
    </div>
  </footer>
`;

// Activamos el comportamiento del formulario luego de insertarlo en el DOM.
setupContactForm(portfolioData.contact.formEndpoint);
