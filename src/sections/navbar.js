// Sección 1: Barra de navegación superior.
// Muestra únicamente el nombre de la marca como enlace al inicio.

export function renderNavbar(brand) {
  return `
    <header class="navbar">
      <div class="container navbar-inner">
        <a href="#inicio" class="navbar-brand">${brand}</a>
      </div>
    </header>
  `;
}
