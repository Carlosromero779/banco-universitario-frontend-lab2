- **Ticket Jira:** `BU-XX`
- **Fase afectada:**
  - [ ] Fase I (Parcial II — Portal Web Institucional)
  - [ ] Fase II (Parcial III — Banca en Línea)
- **Descripción breve:**

<!-- Resume qué implementa o corrige este PR y qué archivos principales modifica. -->

## Tipo de cambio

- [ ] `feat`: Nueva sección, componente o estructura de datos
- [ ] `style`: Maquetación CSS `.bu-`, Flexbox/Grid o ajustes responsivos
- [ ] `fix`: Corrección de defectos visuales, de scroll o navegación
- [ ] `refactor`: Mejora interna de código sin alterar comportamiento
- [ ] `chore`: Configuración, dependencias, linters o plantillas
- [ ] `docs`: Documentación en `README.md`, `AGENTS.md` o skills

## Checklist técnico obligatorio

- [ ] **Build limpio:** `npm run build` y `npm run lint` finalizan sin errores ni advertencias en consola del navegador.
- [ ] **Cascada y limpieza CSS:** Cero uso de `!important`, cero estilos estáticos en línea (`style={{ ... }}`) y 100 % de clases propias con prefijo `.bu-`.
- [ ] **Maquetación moderna:** Uso correcto de Flexbox (unidimensional), Grid (bidimensional) y unidades relativas (`rem`, `em`, `%`, `vh`, `vw`) sin dimensiones rígidas en `px`.
- [ ] **Aislamiento:** Cero importaciones desde `src/services/` y cero peticiones HTTP en componentes institucionales, de transición o `src/data/`.
- [ ] **Responsividad y Accesibilidad:** Verificación visual aprobada en móvil (`< 768px`), tableta (`md: 768px–991.98px`) y escritorio (`lg+: >= 992px`), con atributos `alt` descriptivos en todas las imágenes.

## Flujo Git y aprobación

- [ ] La rama parte de `develop` actualizado y sigue el formato `feature/BU-XX-<descripcion>` o `fix/BU-XX-<descripcion>`.
- [ ] Los commits son atómicos y siguen Conventional Commits (`tipo(BU-XX): descripcion`).
- [ ] La integración a `develop` se hará con **Merge Commit (`--no-ff`)** (prohibido *Squash and Merge*).
- [ ] El revisor es **Carlos Romero** (aprobador principal) o **Daniela Márquez**