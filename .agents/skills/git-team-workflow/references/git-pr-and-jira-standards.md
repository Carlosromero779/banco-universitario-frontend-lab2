# Estándares Git, Pull Requests y Gobernanza Jira (Equipo 4)

## 1. Protocolo de integración limpia

1. **Partir siempre de `develop` actualizado:**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/BU-XX-<descripcion-corta>
   ```
   Para correcciones usar el prefijo `fix/BU-XX-<descripcion-corta>`. Nunca hacer `git push` directo a `main` o `develop`.
2. **Commits atómicos (Conventional Commits):**
   - Entre 3 y 4 commits enfocados por ticket: `tipo(BU-XX): descripcion concisa sin punto final`.
   - Tipos permitidos: `feat`, `style`, `fix`, `refactor`, `chore`, `docs`.
3. **Verificación local obligatoria antes de abrir PR:**
   - Ejecutar `npm run lint` y `npm run build` sin errores ni advertencias.
   - Revisar `git diff` para confirmar que no se modificaron archivos fuera del alcance del ticket ni quedaron URLs, tokens o archivos `.env`.
4. **Regla de fusión y aprobaciones (RNF-09):**
   - Integrar hacia `develop` exclusivamente con **Merge Commit (`--no-ff`)**; prohibido *Squash and Merge*.
   - **Aprobadores:** Carlos Romero (Tech Lead, aprobador principal) y Daniela Márquez (respaldo y aprobadora **obligatoria** en los PRs de Carlos Romero). Prohibido auto-aprobarse.

## 2. Checklist obligatorio de `.github/pull_request_template.md`

Todo Pull Request debe completar la plantilla oficial del repositorio:

- **Metadatos:** Ticket Jira (`BU-XX`), fase afectada (Fase I o Fase II) y descripción breve de los archivos modificados.
- **Tipo de cambio:** Marcar el tipo correspondiente (`feat`, `style`, `fix`, `refactor`, `chore`, `docs`).
- **Checklist técnico obligatorio:**
  - Build y lint limpios (`npm run build` y `npm run lint` sin errores ni advertencias en consola).
  - Cascada y limpieza CSS: cero `!important`, cero `style={{ ... }}` estáticos y 100 % de clases propias con prefijo `.bu-`.
  - Maquetación moderna: Flexbox (unidimensional), Grid (bidimensional) y unidades relativas (`rem`, `em`, `%`, `vh`, `vw`).
  - Aislamiento RNF-02: cero importaciones desde `src/services/` y cero peticiones HTTP en componentes institucionales, de transición o `src/data/`.
  - Responsividad y accesibilidad: validado en móvil (`< 768px`), tableta (`md: 768px–991.98px`) y escritorio (`lg+: >= 992px`), con `alt` descriptivos en toda `<img>`.
- **Flujo Git y aprobación:** rama desde `develop`, commits atómicos, Merge Commit (`--no-ff`) y revisor asignado (Carlos Romero o Daniela Márquez).
