---
name: portfolio-component
description: Crea o refactoriza secciones y componentes React del portafolio respetando CSS variables, estructura src/components y src/data, framer-motion y lucide-react.
---

# Checklist para crear o editar componentes del portafolio

1. **Separar datos de vista:**
   - Si el componente muestra listas (proyectos, habilidades, experiencia), coloca o actualiza los datos en `src/data/` y consúmelos por import o props.
2. **Estilos con variables CSS:**
   - Usa únicamente variables definidas en `src/styles/` para colores, tipografía, radios y sombras.
   - Evita estilos inline salvo valores dinámicos calculados en tiempo de ejecución.
3. **Iconos seguros (`lucide-react`):**
   - Verifica que cada icono importado exista en la versión actual de `lucide-react` instalada en `package.json`. Ante la duda, usa `Code2`, `Globe`, `Mail`, `ArrowUpRight` o `FolderGit2`.
4. **Animaciones sutiles (`framer-motion`):**
   - Usa transiciones breves y discretas (fade/slide suaves con `viewport={{ once: true }}`). No abuses de animaciones en bucle.
5. **Verificación final:**
   - Revisa que no haya imports sin usar, errores de case-sensitivity en rutas ni pantallas en blanco en consola.
   - Ejecuta o sugiere `npm run build` para validar que Vite empaqueta sin errores.