# AGENTS.md — Portafolio React + Vite

## Stack y dependencias
- **Runtime / Bundler:** Node.js + Vite.
- **UI:** React (componentes funcionales + hooks).
- **Estilos:** CSS puro con variables (`styles/`). **No** usar Tailwind ni librerías de CSS-in-JS salvo orden explícita.
- **Iconos y animación:** `lucide-react` y `framer-motion`.
  - *Nota:* Si usas `lucide-react`, evita iconos de marca deprecados (como `Github`); prefiere iconos genéricos (`Code2`, `Globe`, `ExternalLink`).

## Arquitectura del proyecto
- `src/components/` → Componentes visuales reutilizables y secciones del portafolio.
- `src/data/` → Datos estáticos (proyectos, stack, links, textos). No hardcodear contenido largo dentro del JSX.
- `src/styles/` → Variables CSS globales (`:root`), reset y estilos modulares/por sección.
- `index.html` → Mantener `lang="es"`, fuente `Inter` y título correcto.

## Convenciones
- Un componente principal por archivo (`PascalCase.jsx`).
- Paleta base: fondo gris azulado, paneles blancos, acentos azules definidos mediante variables CSS (no usar colores hexadecimales sueltos en componentes).
- Accesibilidad y responsive: diseño mobile-first, etiquetas semánticas (`header`, `main`, `section`, `footer`) y `alt` descriptivo en imágenes.

## Comandos clave
- Desarrollo: `npm run dev`
- Build de producción: `npm run build`
- Preview local: `npm run preview`

## Restricciones
- No modificar `package-lock.json` manualmente.
- No leer ni indexar `node_modules/`, `dist/` ni `.vite/`.
- Si ocurre `vite:command-lock` o un error de caché en Windows, sugerir limpiar `node_modules/.vite` antes de reinstalar dependencias.