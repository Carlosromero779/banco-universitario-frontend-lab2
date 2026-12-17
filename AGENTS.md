# AGENTS.md — Contrato Técnico Frontend | Banco Universitario (Equipo 4)

## 1. Stack Cerrado y Restricciones
- Stack único: Vite + React.js (JavaScript puro .jsx/.js, PROHIBIDO TypeScript) + React Router + React-Bootstrap / Bootstrap 5 + CSS propio + react-icons + Axios (SOLO activo en Fase II).
- Prohibido instalar Tailwind CSS, Sass, Redux, Zustand o librerías externas de mapas.

## 2. Aislamiento por Fases  y Organización de Carpetas
- Fase I ( Portal Institucional): 100 % estático alimentado desde `src/data/*.js`. Componentes en `src/components/institutional/`, layout en `src/layouts/InstitutionalLayout.jsx`. PROHIBIDO importar `src/services/` o ejecutar llamadas HTTP en Fase I.
- Fase II ( Banca en Línea): Arquitectura modular por dominio en `src/features/{auth,dashboard,movements,transfers,contacts,profile}/{pages,components,services}` consumiendo exclusivamente `src/services/apiClient.js` y `src/services/endpoints.js`.

## 3. Reutilización Obligatoria de Layouts Persistentes (<Outlet />)
- `AuthLayout.jsx` (`/banca/login`, `/banca/registro`, `/banca/recuperar-contrasena`): Split-screen donde el panel izquierdo (logo, identidad y foto institucional) permanece SIEMPRE fijo y persistente; `<Outlet />` cambia únicamente el formulario derecho.
- `BankingLayout.jsx` (`/banca/dashboard`, `/banca/movimientos`, `/banca/transferencias`, `/banca/contactos`, `/banca/perfil`): `BankingSidebar` izquierdo y `BankingTopbar` superior (con Cerrar Sesión) permanecen SIEMPRE fijos; `<Outlet />` cambia únicamente el área central de trabajo.

## 4. Sistema CSS en 3 Capas, Maquetación y Unidades
- Orden inalterable en `src/main.jsx`: `bootstrap.min.css` -> `./styles/variables.css` -> `./styles/custom-theme.css` -> `App.jsx`.
- Paleta: En variables.css.
- Prefijo `.bu-` obligatorio en todas las clases propias. PROHIBIDO `!important` y estilos estáticos en línea (`style={{...}}`).
- Maquetación: Flexbox obligatorio para barras, menús y alineaciones unidimensionales; Grid (12 columnas de React-Bootstrap / CSS Grid) para tarjetas y secciones bidimensionales.
- Unidades: Uso obligatorio de unidades relativas (`rem`, `em`, `%`, `vh`, `vw`), evitando anchos o altos rígidos en `px`.

## 5. Responsividad Diferenciada
- Fase I (Portal Institucional): Responsive completo obligatorio en móvil (`<768px`), tableta (`md`: `768px–991.98px`) y escritorio (`lg+`: `>=992px`).
- Fase II (Banca en Línea): Exclusivo de escritorio mediante `.bu-banking-desktop-shell` (`min-width: 992px` / `1200px` / `1400px` / `1920px`).

## 6. Estándares UX y Accesibilidad
- Atributo `alt` descriptivo en toda etiqueta `<img>` y controles interactivos con soporte de teclado/ARIA.
- En Fase II: `<Form.Label>` permanentes, validación inline por campo, medidor de fortaleza de clave y carga en 3 niveles (`BankingTransitionPage`, `SkeletonLoader`, spinner en botones).

## 7. Flujo Git y Calidad
- Ramas `feature/BU-XX-<descripcion-corta>` desde `develop`. Commits atómicos bajo Conventional Commits (`tipo(BU-XX): descripcion`). `npm run build` sin errores antes de abrir PR.