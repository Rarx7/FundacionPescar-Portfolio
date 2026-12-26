// Datos provisorios del portafolio.
// Edita este archivo para personalizar tu información sin tocar el diseño ni la lógica.

export const portfolioData = {
  brand: 'Tu Nombre',
  navLinks: [
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Contacto', href: '#contacto' },
  ],
  about: {
    badge: 'Disponible para oportunidades',
    title: 'Hola, soy Tu Nombre',
    subtitle: 'Desarrollador Web en formación',
    description:
      'Estoy dando mis primeros pasos en el desarrollo frontend construyendo sitios claros, rápidos y adaptables a cualquier pantalla con HTML, CSS y JavaScript vanilla.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'Responsive Design'],
  },
  projects: [
    {
      title: 'Proyecto 1 — Landing Page',
      description:
        'Página de presentación responsiva enfocada en buena lectura, jerarquía visual y navegación sencilla.',
      tags: ['HTML', 'CSS'],
      demoUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Proyecto 2 — Lista de Tareas',
      description:
        'Aplicación simple para agregar, marcar y eliminar tareas usando manipulación del DOM con JavaScript.',
      tags: ['JavaScript', 'DOM'],
      demoUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'Proyecto 3 — Este Portafolio',
      description:
        'Mi primer portafolio personal organizado en módulos ES con Vite, sin librerías externas.',
      tags: ['Vite', 'JS Vanilla'],
      demoUrl: '#',
      repoUrl: '#',
    },
  ],
  contact: {
    title: 'Contacto',
    description:
      '¿Tienes una consulta, propuesta o quieres conectar? Puedes escribirme por cualquiera de estos medios o usar el formulario.',
    links: [
      { label: 'Email', href: 'mailto:tu-correo@ejemplo.com' },
      { label: 'GitHub', href: 'https://github.com/tu-usuario' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/tu-usuario' },
    ],
  },
  footer: '© 2026 Tu Nombre — Hecho con HTML, CSS y JavaScript vanilla.',
};
