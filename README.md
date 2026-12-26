# Portafolio personal — Fundación Pescar

Sitio de portafolio personal construido como proyecto de práctica de desarrollo frontend. Presenta una introducción, una selección de proyectos y opciones de contacto en una página adaptable a distintos tamaños de pantalla.

## Tecnologías

- HTML5 para la estructura base.
- CSS3 nativo, con variables globales y estilos propios.
- JavaScript vanilla con módulos ES; no utiliza React ni otras librerías de interfaz.
- [Vite](https://vite.dev/) como servidor de desarrollo y herramienta de build.

## Requisitos

- Node.js y npm instalados.

## Instalación y uso

Desde la carpeta del proyecto, instala las dependencias y ejecuta el servidor de desarrollo:

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir el sitio. Para generar y previsualizar la versión de producción:

```bash
npm run build
npm run preview
```

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente el build generado para previsualizarlo. |

## Estructura del proyecto

```text
.
├── public/
│   ├── favicon.svg          # Favicon del sitio
│   └── icons.svg            # Recursos SVG
├── src/
│   ├── data/
│   │   └── portfolioData.js # Contenido editable del portafolio
│   ├── sections/
│   │   ├── about.js         # Presentación y habilidades
│   │   ├── contact.js       # Enlaces y formulario de contacto
│   │   ├── navbar.js        # Navegación principal
│   │   └── projects.js     # Tarjetas de proyectos
│   ├── styles/
│   │   ├── global.css      # Reset y estilos generales/de secciones
│   │   └── variables.css   # Variables de diseño
│   └── main.js             # Punto de entrada: compone y monta la página
├── index.html              # Documento HTML inicial
├── package.json            # Metadatos, scripts y dependencias
├── package-lock.json       # Versiones bloqueadas de dependencias
├── .gitignore              # Archivos excluidos de Git
├── AGENTS.md               # Guía de convenciones del repositorio
└── README.md               # Esta documentación
```

## Organización y personalización

- **Contenido:** modifica `src/data/portfolioData.js` para actualizar la marca, navegación, presentación, habilidades, proyectos, enlaces de contacto y texto del pie de página.
- **Secciones:** `src/sections/` contiene funciones que generan el HTML de cada parte de la página. `src/main.js` importa estas funciones y monta su salida dentro del elemento `#app` de `index.html`.
- **Estilos:** `src/styles/variables.css` define las variables visuales; `src/styles/global.css` contiene los estilos generales y de los componentes.
- **Recursos estáticos:** los archivos de `public/` se sirven directamente desde la raíz del sitio.

## Estado actual

El portafolio contiene textos y enlaces de ejemplo que deben personalizarse en `src/data/portfolioData.js`. El formulario de contacto es visual: valida los campos requeridos en el navegador, muestra una confirmación simulada y limpia el formulario, pero todavía no envía mensajes a un servicio o backend.