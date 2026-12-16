# Plataforma Web Integral — Banco Universitario

**Universidad Centroccidental Lisandro Alvarado (UCLA) — Decanato de Ciencias y Tecnología**.

## Equipo 4

| Integrante | Rol |
| --- | --- |
| Carlos Daniel Romero Suárez | Tech Lead y Aprobador Principal de PRs |
| Alejandro Fajardo De La Vega | Frontend Developer |
| Carlos Alberto Flores León | Frontend Developer |
| Daniela Sofia Márquez Arias | Frontend Developer y Aprobadora de PRs de Respaldo |

---

## Arquitectura Híbrida por Fases

- **Fase I ( Portal Web Institucional):** Arquitectura orientada a componentes por sección, datos estáticos locales (`src/data/*.js`), sistema CSS corporativo en 3 capas y adaptabilidad responsiva completa en móvil (`< 768px`), tableta (`md: 768px–991.98px`) y escritorio (`lg+: >= 992px`). Incluye la pantalla de transición `/acceso-banca` y cascarones temporales para `/banca/login` y `/banca/registro`.
- **Fase II ( Banca en Línea):** Arquitectura Modular Orientada a Funcionalidades (`src/features/`) con layouts persistentes mediante rutas anidadas (`<Outlet />` en `AuthLayout` y `BankingLayout`), cliente HTTP Axios centralizado con interceptores JWT/401 y entorno exclusivo de escritorio (`.bu-banking-desktop-shell`, mínimo `992px`).

## Stack Tecnológico Cerrado

- **Bundler y entorno:** Vite + Node.js / npm
- **Librería UI y lenguaje:** React.js (JavaScript puro ES6+ `.jsx` / `.js`)
- **Enrutamiento SPA:** `react-router-dom`
- **UI y estilos:** React-Bootstrap + Bootstrap 5 + CSS3 propio en 3 capas
- **Iconografía:** `react-icons`
- **Cliente HTTP (solo Fase II):** Axios (`axios`)
- **Calidad y gestión:** ESLint + Prettier + Git / GitHub + Jira
---

## Estructura General del Repositorio

```text
banco-universitario-web/
├── .agents/skills/          # Skills de asistencia IA versionadas
├── .github/                 # Plantilla obligatoria de Pull Requests
├── public/                  # Activos estáticos con ruta fija (favicon.svg)
├── src/
│   ├── assets/              # Imágenes y fuentes optimizadas (ES Modules)
│   ├── styles/              # variables.css y custom-theme.css (orden estricto en main.jsx)
│   ├── data/                # [Fase I] Datos estáticos locales (prohibido usar API)
│   ├── components/          # common/, institutional/ [Fase I] y banking/ [Fase II]
│   ├── layouts/             # InstitutionalLayout [Fase I], AuthLayout y BankingLayout [Fase II]
│   ├── pages/               # Vistas públicas, transición, cascarones y NotFoundPage
│   ├── features/            # [Fase II] Módulos auth, dashboard, transfers, contacts y profile
│   ├── context/             # [Fase II] Estado global de sesión JWT
│   ├── routes/              # AppRouter y guardianes de ruta [Fase II]
│   ├── services/            # [Fase II] Instancia Axios y diccionario de endpoints
│   ├── hooks/               # Custom hooks (useActiveSection, etc.)
│   ├── utils/               # constants.js y utilidades puras [Fase II]
│   ├── App.jsx
│   └── main.jsx
├── .env.example             # Plantilla de variables de entorno
├── AGENTS.md                # Contrato técnico maestro para asistentes de IA
└── README.md
```

---

## Instalación y Comandos Locales

### 1. Clonar e instalar dependencias

```bash
git clone https://github.com/Carlosromero779/banco-universitario-frontend-lab2.git
cd banco-universitario-frontend-lab2
npm install
```

### 2. Configurar variables de entorno

Crea el archivo local `.env` a partir de la plantilla (el archivo `.env` no se sube a Git):

```bash
# Linux / macOS / Git Bash
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

En la **Fase I**, no se realizan peticiones HTTP, por lo que `VITE_API_BASE_URL` permanece como valor de referencia hasta iniciar la Fase II.

### 3. Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo local de Vite con HMR |
| `npm run build` | Genera la compilación de producción en `dist/` |
| `npm run lint` | Ejecuta el análisis estático con ESLint |
| `npm run preview` | Sirve localmente la compilación generada en `dist/` |

---

## Convenciones de Estilos y Nomenclatura

- **Componentes, páginas y layouts:** `PascalCase.jsx` (`export default`) junto a su hoja `PascalCase.css` co-ubicada.
- **Datos, hooks, servicios y utilidades:** `camelCase.js` (named exports `export const`).
- **Constantes y variables de entorno:** `UPPER_SNAKE_CASE`.
- **Orden obligatorio CSS en `src/main.jsx`:**
  1. `bootstrap/dist/css/bootstrap.min.css`
  2. `./styles/variables.css`
  3. `./styles/custom-theme.css`
  4. `App.jsx`
- **Reglas CSS:** Prefijo `.bu-` obligatorio en clases propias, cero `!important`, cero estilos estáticos en línea (`style={{ ... }}`), Flexbox para alineaciones unidimensionales, Grid para distribuciones bidimensionales y unidades relativas (`rem`, `em`, `%`, `vh`, `vw`).

---

## Ecosistema de Desarrollo Asistido por IA

- **`AGENTS.md`:** Contrato técnico normativo de lectura obligatoria para cualquier editor o asistente de IA.
- **`.agents/skills/`:** Cuatro skills versionadas (`react-vite-architecture`, `react-bootstrap-ui`, `axios-jwt-integration` y `git-team-workflow`).
- **Servidores MCP locales** (configurados fuera de Git con tokens personales en variables de entorno):
  - **Figma MCP:** Inspección de nodos Desktop y Móvil en modo lectura.
  - **Context7 MCP:** Documentación vigente de las librerías instaladas en `package.json`.
  - **GitHub MCP:** Auditoría de diffs y revisión de PRs contra `develop`.
  - **Jira MCP:** Consulta de criterios de aceptación de tickets `BU-XX` y seguimiento en el tablero Scrum.
