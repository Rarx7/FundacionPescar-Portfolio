// Punto de entrada principal del portafolio.
// Decide si mostrar la vista principal (5 secciones) o la vista de detalle de un proyecto
// según el hash de la URL (#proyecto/<id>).

import './styles/variables.css';
import './styles/global.css';

import { portfolioData } from './data/portfolioData.js';
import { renderNavbar } from './sections/navbar.js';
import { renderIntro } from './sections/intro.js';
import { renderAbout } from './sections/about.js';
import { renderSkills } from './sections/skills.js';
import { renderProjects } from './sections/projects.js';
import { renderProjectDetail } from './sections/projectDetail.js';
import { renderContact, setupContactForm } from './sections/contact.js';

const app = document.querySelector('#app');

function renderHome() {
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

  setupContactForm(portfolioData.contact.formEndpoint);
}

function renderDetail(projectId) {
  const project = portfolioData.projects.find((item) => item.id === projectId);

  app.innerHTML = `
    ${renderNavbar(portfolioData.brand, portfolioData.navLinks)}
    <main>
      ${renderProjectDetail(project)}
    </main>
    <footer class="footer">
      <div class="container">
        <p>${portfolioData.footer}</p>
      </div>
    </footer>
  `;

  window.scrollTo({ top: 0 });
}

let currentView = null;

function handleRoute() {
  const hash = window.location.hash;

  if (hash.startsWith('#proyecto/')) {
    const projectId = hash.slice('#proyecto/'.length);
    currentView = 'detail';
    renderDetail(projectId);
    return;
  }

  // Solo re-renderizamos el inicio si no estaba ya visible
  // (así los links internos #sobre-mi, #skills, etc. no reinician las animaciones ni el formulario).
  if (currentView !== 'home') {
    currentView = 'home';
    renderHome();
  }

  if (hash && hash !== '#') {
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

window.addEventListener('hashchange', handleRoute);
handleRoute();
