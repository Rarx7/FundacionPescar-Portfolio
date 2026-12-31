// Datos del portafolio de Ramiro Mouro.
// Edita este archivo para actualizar tu información, agregar/quitar GIFs o proyectos
// sin tener que tocar la lógica ni el diseño de las secciones.

// Resuelve rutas de archivos dentro de public/ respetando el `base` de Vite
// (funciona tanto en npm run dev como en GitHub Pages).
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const portfolioData = {
  brand: 'Ramiro Mouro',

  // Sección 1: Introducción (Hero)
  intro: {
    badge: 'José Mármol, Buenos Aires · Disponible para oportunidades',
    title: 'Hola, soy Ramiro Mouro',
    subtitle: 'Diseñador y Programador de Simuladores Virtuales',
    shortBio:
      'Estudiante de la Licenciatura en Sistemas (UNLa), enfocado en desarrollo de software, sistemas e IT.',
    cvUrl: asset('cv/Ramiro-Mouro-CV.pdf'), // Coloca tu PDF en public/cv/Ramiro-Mouro-CV.pdf
  },

  // Sección 2: Sobre mí general + Formación académica y certificaciones
  about: {
    description:
      'Diseñador y Programador de Simuladores Virtuales y estudiante de la Licenciatura en Sistemas (UNLa), con interés en desarrollarme en IT y Sistemas. Cuento con conocimientos de programación orientada a objetos, arquitectura de sistemas y experiencia en soporte técnico freelance y proyectos con Unity.',
    education: [
      {
        title: 'Licenciatura en Sistemas',
        institution: 'Universidad Nacional de Lanús (UNLa)',
        period: '2026 - en formación',
      },
      {
        title: 'Diseñador y Programador de Simuladores Virtuales (Graduado)',
        institution: 'Escuela de Arte Multimedial Da Vinci',
        period: '2025',
      },
      {
        title: 'Bachiller en Ciencias Naturales (Graduado)',
        institution: 'Colegio Modelo Mármol',
        period: '2019',
      },
    ],
    certifications: [
      {
        title: 'Desarrollo Web Full Stack y Habilidades Profesionales',
        institution: 'Beca Fundación Pescar / JPMorgan',
        period: 'En curso - Abril 2027',
      },
      {
        title: 'Certificado de Inglés C1',
        institution: 'EF SET',
        period: 'Certificado',
        fileUrl: asset('certificates/EF-SET-C1.pdf'), // Coloca tu PDF en public/certificates/
      },
    ],
    experience: [
      {
        title: 'Soporte Técnico IT Freelance a Domicilio',
        institution: 'Autónomo',
        period: 'Freelance',
        details: [
          'Diagnóstico de fallas, ensamblado y mantenimiento de computadoras de escritorio y portátiles.',
          'Instalación, configuración y optimización de sistemas operativos, controladores y software.',
        ],
      },
    ],
  },

  // Sección 3: Skills agrupadas por categoría
  skillGroups: [
    {
      category: 'Lenguajes',
      items: ['C#', 'C++', 'C', 'Python', 'SQL (básico)', 'GDScript', 'Assembly (PIC16F628A)'],
    },
    {
      category: 'Fundamentos',
      items: ['JavaScript', 'Go', 'PHP'],
    },
    {
      category: 'Motores y herramientas',
      items: ['Unity', 'Godot', 'Git', 'GitHub', 'JSON'],
    },
    {
      category: 'Conceptos y metodología',
      items: ['POO', 'Arquitectura de sistemas', 'Arquitectura limpia', 'Integración crítica de IA'],
    },
    {
      category: 'Soporte IT e idiomas',
      items: ['Diagnóstico de hardware', 'Sistemas operativos', 'Español (nativo)', 'Inglés (C1)'],
    },
  ],

  // Sección 4: Proyectos
  // Para agregar o quitar GIFs, coloca los archivos en public/gifs/ y edita solo la lista `gifs`.
  // Si `src` está vacío (''), la página muestra un recuadro placeholder automáticamente.
  projects: [
    {
      id: 'arrange-the-heaven',
      title: 'Arrange the Heaven',
      shortDescription: 'Videojuego de aventura en Unity con IA de enemigos HTN.',
      description:
        'Videojuego de aventura (proyecto final). IA de enemigos con Hierarchical Task Networks (HTN) en Unity y C#, desarrollo de audio, tutorial, diálogos, diseño de niveles y sistemas de gameplay.',
      tags: ['Unity', 'C#', 'HTN', 'Gameplay'],
      role: 'Programador y diseñador de gameplay (proyecto final en equipo).',
      problem:
        'Crear enemigos con comportamientos tácticos variados y coherentes sin volver rígida ni difícil de mantener la lógica de IA.',
      solution:
        'Implementé IA con Hierarchical Task Networks (HTN) en Unity y C#, junto con los sistemas de audio, tutorial, diálogos, diseño de niveles y mecánicas centrales.',
      coverGif: asset('gifs/arrange1.gif'),
      gifs: [
        { src: asset('gifs/arrange1.gif'), alt: 'Demo principal de Arrange the Heaven' },
        { src: asset('gifs/arrange2.gif') },
        { src: asset('gifs/arrange3.gif') },
      ],
    },
    {
      id: 'back-in-the-woods',
      title: 'Back In The Woods',
      shortDescription: 'Videojuego de terror 2.5D con IA basada en FSM.',
      description:
        'Videojuego de terror 2.5D (proyecto intermedio). Arquitectura de movimiento e IA con máquinas de estados finitos (FSM), mecánicas físicas, audio, interacción, diálogos, niveles/puzzles y música original.',
      tags: ['FSM', 'IA', 'Puzzles', 'Audio'],
      role: 'Programador de movimiento/IA, diseño de niveles y audio.',
      problem:
        'Lograr transiciones limpias entre estados de movimiento e IA mientras se integraban puzzles físicos y ambientación sonora en un entorno 2.5D.',
      solution:
        'Estructuré el movimiento y la IA con máquinas de estados finitos (FSM), e integré mecánicas físicas, diálogos, interacción, puzzles y música original.',
      coverGif: asset('gifs/back1.gif'),
      gifs: [
        { src: asset('gifs/back2.gif'), alt: 'Gameplay de Back In The Woods' },
        { src: asset('gifs/back3.gif') },
        { src: asset('gifs/back4.gif') },
      ],
    },
    {
      id: 'haters-hunter',
      title: 'Haters Hunter',
      shortDescription: 'Simulación y puzzles con carga de datos desde JSON y Excel.',
      description:
        'Proyecto de simulación y puzzles (proyecto intermedio). Lectura y selección aleatoria de datos desde JSON y Excel, integrando un parser desarrollado con el equipo.',
      tags: ['JSON', 'Excel', 'Parser', 'Simulación'],
      role: 'Integración de datos y lógica de simulación.',
      problem:
        'Manejar gran variedad de casos y textos sin hardcodear todo manualmente dentro del código del juego.',
      solution:
        'Implementé la lectura y selección aleatoria de datos desde archivos JSON y Excel, integrando un parser construido junto al equipo.',
      coverGif: asset('gifs/haters.gif'),
      gifs: [
        { src: asset('gifs/haters.gif'), alt: 'Vista general de Haters Hunter' },
      ],
    },
    {
      id: 'blockbuster',
      title: 'Blockbuster',
      shortDescription: 'Videojuego arcade para Android con efectos visuales Trails.',
      description:
        'Videojuego arcade para Android (proyecto intermedio). Lógica de bloques, sonido, mecánicas centrales y efectos visuales (Trails).',
      tags: ['Android', 'Arcade', 'Trails'],
      role: 'Desarrollo de mecánicas centrales, sonido y efectos visuales.',
      problem:
        'Ofrecer una experiencia arcade fluida y visualmente clara en dispositivos Android con controles simples.',
      solution:
        'Programé la lógica de bloques, el sistema de sonido, las mecánicas centrales y efectos visuales de estela (Trails) para dar mejor feedback al jugador.',
      coverGif: asset('gifs/arkanoid1.gif'),
      gifs: [
        { src: asset('gifs/arkanoid1.gif'), alt: 'Gameplay de Blockbuster en Android' },
        { src: asset('gifs/arkanoid1.gif') },
      ],
    },
    {
      id: 'portafolio-personal',
      title: 'Portafolio Personal',
      shortDescription: 'Mi web personal hecha con HTML, CSS y JS vanilla en Vite.',
      description:
        'Este sitio web, desarrollado desde cero con HTML, CSS y JavaScript vanilla organizado en módulos ES con Vite, sin librerías externas.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Vite'],
      role: 'Diseño y desarrollo frontend completo.',
      problem:
        'Contar con un portafolio claro, rápido y fácil de actualizar sin depender de frameworks complejos.',
      solution:
        'Construí una arquitectura modular con datos centralizados en portfolioData.js, variables CSS, animaciones nativas, formulario con Formspree y navegación por hash.',
      showMedia: false,
      gifs: [],
    },
  ],

  // Sección 5: Contacto
  contact: {
    title: 'Contacto',
    description:
      '¿Tienes una consulta, propuesta o quieres conectar? Puedes escribirme por cualquiera de estos medios o usar el formulario.',
    formEndpoint: 'https://formspree.io/f/xgaydjae',
    links: [
      { label: 'Email', href: 'mailto:rarmouro@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/Rarx7' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ramiro-mouro-244b522b3' },
    ],
  },
  footer: '© 2026 Ramiro Mouro — Hecho con HTML, CSS y JavaScript vanilla.',
};
