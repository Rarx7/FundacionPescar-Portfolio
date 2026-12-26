// Sección 1: Barra de navegación superior.
// Recibe el nombre de la marca y la lista de enlaces desde portfolioData.js.

export function renderNavbar(brand, navLinks) {
  const linksHtml = navLinks
    .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`)
    .join('');

  return `
    <header class="navbar">
      <div class="container navbar-inner">
        <a href="#sobre-mi" class="navbar-brand">${brand}</a>
        <nav aria-label="Navegación principal">
          <ul class="navbar-links">
            ${linksHtml}
          </ul>
        </nav>
      </div>
    </header>
  `;
}
