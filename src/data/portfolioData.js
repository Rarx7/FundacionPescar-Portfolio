// Datos del portafolio de Ramiro Mouro.
// Edita este archivo para actualizar tu información sin tocar el diseño ni la lógica.

export const portfolioData = {
  brand: 'Ramiro Mouro',
  navLinks: [
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Contacto', href: '#contacto' },
  ],
  about: {
    badge: 'José Mármol, Buenos Aires · Disponible para oportunidades',
    title: 'Hola, soy Ramiro Mouro',
    subtitle: 'Diseñador y Programador de Simuladores Virtuales',
    description:
      'Diseñador y Programador de Simuladores Virtuales y estudiante de la Licenciatura en Sistemas (UNLa), con interés en desarrollarme en IT y Sistemas. Cuento con conocimientos de programación orientada a objetos, arquitectura de sistemas y experiencia en soporte técnico freelance y proyectos con Unity.',
    skills: [
      'C#',
      'C++',
      'Python',
      'JavaScript',
      'SQL',
      'GDScript',
      'Unity',
      'Godot',
      'Git',
      'GitHub',
      'JSON',
      'POO',
      'Arquitectura limpia',
      'Soporte IT',
    ],
  },
  projects: [
    {
      title: 'Arrange the Heaven',
      description:
        'Videojuego de aventura (proyecto final). IA de enemigos con Hierarchical Task Networks (HTN) en Unity y C#, desarrollo de audio, tutorial, diálogos, diseño de niveles y sistemas de gameplay.',
      tags: ['Unity', 'C#', 'HTN', 'Gameplay'],
      demoUrl: '#', // Reemplazar con el link de la demo cuando esté disponible
      repoUrl: 'https://github.com/Rarx7',
    },
    {
      title: 'Back In The Woods',
      description:
        'Videojuego de terror 2.5D (proyecto intermedio). Arquitectura de movimiento e IA con máquinas de estados finitos (FSM), mecánicas físicas, audio, interacción, diálogos, niveles/puzzles y música original.',
      tags: ['FSM', 'IA', 'Puzzles', 'Audio'],
      demoUrl: '#',
      repoUrl: 'https://github.com/Rarx7',
    },
    {
      title: 'Haters Hunter',
      description:
        'Proyecto de simulación y puzzles (proyecto intermedio). Lectura y selección aleatoria de datos desde JSON y Excel, integrando un parser desarrollado con el equipo.',
      tags: ['JSON', 'Excel', 'Parser', 'Simulación'],
      demoUrl: '#',
      repoUrl: 'https://github.com/Rarx7',
    },
    {
      title: 'Blockbuster',
      description:
        'Videojuego arcade para Android (proyecto intermedio). Lógica de bloques, sonido, mecánicas centrales y efectos visuales (Trails).',
      tags: ['Android', 'Arcade', 'Trails'],
      demoUrl: '#',
      repoUrl: 'https://github.com/Rarx7',
    },
    {
      title: 'Portafolio Personal',
      description:
        'Este sitio web, desarrollado desde cero con HTML, CSS y JavaScript vanilla organizado en módulos ES con Vite, sin librerías externas.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Vite'],
      demoUrl: 'https://ramiro-mouro.netlify.app',
      repoUrl: 'https://github.com/Rarx7',
    },
  ],
  contact: {
    title: 'Contacto',
    description:
      '¿Tienes una consulta, propuesta o quieres conectar? Puedes escribirme por cualquiera de estos medios o usar el formulario.',
    links: [
      { label: 'Email', href: 'mailto:rarmouro@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/Rarx7' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ramiro-mouro-244b522b3' },
    ],
  },
  footer: '© 2026 Ramiro Mouro — Hecho con HTML, CSS y JavaScript vanilla.',
};
