---
name: react-bootstrap-ui
description: Sistema CSS en 3 capas, React-Bootstrap, Bootstrap 5, react-icons, responsividad por fase, accesibilidad y estándares UX/carga del Banco Universitario. Usar al maquetar secciones, crear hojas .css, formularios, modales, esqueletos, spinners o ajustar breakpoints.
---

# UI, CSS en 3 Capas y UX (React-Bootstrap + Bootstrap 5)

Aplica esta skill en toda tarea visual, de maquetación, estilos CSS, iconografía (`react-icons`), formularios, estados de carga y accesibilidad.

## Reglas obligatorias

1. **Orden inalterable en `src/main.jsx` (RNF-06):**
   1. `import 'bootstrap/dist/css/bootstrap.min.css';`
   2. `import './styles/variables.css';`
   3. `import './styles/custom-theme.css';`
   4. `import App from './App.jsx';`
2. **Tokens corporativos (fuente única de verdad):** Consultar siempre `src/styles/variables.css` (cuando exista) para conocer los tokens reales `--bu-*` (colores primario, secundario, terciario y derivados, fondos, tipografías `Montserrat` y `Montserrat Alternates`, radios y altura de navbar) y sus reasignaciones de Bootstrap (`--bs-primary`, `--bs-primary-rgb`, `--bs-secondary`, `--bs-secondary-rgb`, `--bs-body-bg`, `--bs-body-font-family`, `--bs-font-sans-serif`). Prohibido hardcodear códigos hexadecimales o fuentes sueltas en `custom-theme.css` o en hojas `ComponentName.css`: usar siempre las variables CSS definidas en `src/styles/variables.css` (y si aún no existe ese archivo, crearlo primero tomando los valores exactos desde Figma).
3. **Limpieza CSS estricta:** Prefijo `.bu-` obligatorio en toda clase propia (`bloque__elemento--modificador`). Prohibido `!important`, prohibido estilos estáticos en línea (`style={{ ... }}`), prohibido Tailwind CSS y Sass/LESS.
4. **Layout y unidades:** Flexbox para alineaciones unidimensionales (barras, menús, botoneras, listas desplegables); Grid (12 columnas de React-Bootstrap o CSS Grid) para estructuras bidimensionales (tarjetas, secciones a columnas, Footer, AuthLayout, Dashboard). Usar `rem`, `em`, `%`, `vh`, `vw`; reservar `px` solo para bordes de `1px`/`2px` y cortes `@media`.
5. **Iconografía única:** Solo `react-icons` (`fi`, `fa`).
6. **Accesibilidad :** Atributo `alt` descriptivo en toda `<img>`, `:focus-visible` de alto contraste, navegación por teclado y atributos ARIA (`aria-expanded`, `aria-controls`, trampa de foco en modales).

## Verificación

- Comprobar que `src/main.jsx` respete el orden de importación CSS de las 3 capas.
- Confirmar que colores y tipografías provengan de los tokens en `src/styles/variables.css` (sin valores hexadecimales o fuentes hardcodeadas en componentes), sin `!important`, sin `style={{ ... }}` estáticos y con prefijo `.bu-`, y ejecutar `npm run lint` y `npm run build`.

## Referencias detalladas

- Para breakpoints de Fase I (móvil, tableta `md` y escritorio `lg+`) y shell exclusivo de escritorio en Fase II (`.bu-banking-desktop-shell`), lee [responsive-breakpoints-by-phase.md](./references/responsive-breakpoints-by-phase.md).
- Para formularios, etiquetas permanentes, validación inline, medidor de fortaleza y carga en 3 niveles (Fase II), lee [ui-ux-forms-and-loading-states.md](./references/ui-ux-forms-and-loading-states.md).
