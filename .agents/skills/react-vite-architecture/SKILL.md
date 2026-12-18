---
name: react-vite-architecture
description: Arquitectura híbrida React + Vite (JavaScript puro ES6+) del proyecto Banco Universitario. Usar al crear, mover, organizar o revisar carpetas, rutas, layouts persistentes (<Outlet />), datos estáticos, componentes institucionales (Fase I) o módulos de negocio (Fase II).
---

# Arquitectura Híbrida React + Vite (Banco Universitario)

Aplica esta skill para mantener la estructura de carpetas, las convenciones de nombres y la separación estricta entre el Portal Institucional (Fase I) y la Banca en Línea (Fase II).

## Reglas obligatorias

1. **Stack cerrado en JS puro:** Usar únicamente archivos `.jsx` y `.js` (ES6+). Prohibido introducir TypeScript, gestores externos de estado (Redux, Zustand) o librerías de mapas externas.
2. **Aislamiento de Fase I (RNF-02):** Todo el contenido de `src/components/institutional/`, `src/pages/institutional/`, `src/pages/transition/`, `src/layouts/InstitutionalLayout.jsx` y `src/data/` consume exclusivamente datos estáticos locales. Prohibido importar `src/services/` (o `src/features/*/services/`) o invocar `axios` / `fetch`.
3. **Arquitectura modular en Fase II:** Los dominios de Banca en Línea viven en `src/features/{auth,dashboard,movements,transfers,contacts,profile}/{pages,components,services}`. No crear carpetas sueltas fuera de ese patrón.
4. **Layouts persistentes con `<Outlet />`:** En Fase II está prohibido duplicar paneles de marca, barras laterales o barras superiores dentro de cada página individual. Usar rutas anidadas con `AuthLayout` (`AuthBrandPanel` fijo) y `BankingLayout` (`BankingSidebar` y `BankingTopbar` fijos).
5. **Constantes de rutas:** Importar rutas y tiempos desde `src/utils/constants.js` (`ROUTES`, `TRANSITION_DELAY_MS`, `AUTH_STORAGE_KEY`) sin duplicar strings en los componentes.
6. **Gestión de activos:** Imágenes y vectores consumidos por componentes van en `src/assets/images/<dominio>/` e ingresan mediante `import` ES Modules. `public/` se reserva solo para rutas estáticas sin hash (`banco-universitario-website-favicon-color.svg` y `logo-comprobante-print.png`).

## Verificación

- Confirmar que los nombres de archivos (`PascalCase.jsx`/`.css` vs `camelCase.js`), rutas (`ROUTES`) y separación Fase I / Fase II respeten el contrato antes de ejecutar `npm run lint` y `npm run build`.

## Referencia detallada

Antes de crear nuevos archivos o configurar rutas, consulta [modular-folder-conventions.md](./references/modular-folder-conventions.md) para revisar el mapa completo de carpetas, nomenclatura, decisiones cerradas de Fase I y la estructura de `AppRouter.jsx`.
