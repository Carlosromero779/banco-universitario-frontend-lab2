# Breakpoints y Estrategia Responsiva por Fase (RNF-05)

## 1. Arquitectura CSS en 3 capas

- **Capa 1 (`src/styles/variables.css`):** fuente única de verdad para tokens `--bu-*` (paleta completa: colores primario, secundario, terciario, derivados y fondos; tipografías `Montserrat` y `Montserrat Alternates`; radios, espaciados y altura de navbar) y sobrescritura de tokens `--bs-*` de Bootstrap.
- **Capa 2 (`src/styles/custom-theme.css`):** tematiza `.btn-primary`, `.btn-secondary`, `.btn-outline-primary` (vía `--bs-btn-*`), botones propios `.bu-*`, `html { scroll-behavior: smooth; }`, compensación de ancla con `scroll-margin-top` usando el token de altura del navbar de `variables.css`, `:focus-visible` y `.bu-banking-desktop-shell`.
- **Capa 3 (`ComponentName.css`):** estilos co-ubicados con prefijo `.bu-` y cero `!important`.

## 2. Fase I — Portal Institucional y Transición (Responsive completo)

Es obligatorio maquetar y validar los tres rangos sin omitir el breakpoint intermedio `md`:

| Dispositivo | Breakpoint Bootstrap | Viewport | Comportamiento requerido |
| --- | --- | --- | --- |
| Móvil | `xs` / `sm` | `< 768px` | `InstitutionalNavbar` colapsable (hamburguesa con CTAs arriba y enlaces debajo); `HeroCarousel` con texto legible en bloque inferior; `ServicesSection`, `AboutSection`, `LocationsSection` y `Footer` apilados en 1 columna (`xs={12}`). |
| Tableta | `md` | `768px – 991.98px` | Adaptación fluida intermedia obligatoria: grilla equilibrada sin estrangulamiento tipográfico (`md={4}` o `md={6}` centrado), mapa de Venezuela escalado con `img-fluid`, áreas táctiles de `BranchSelector` `>= 2.75rem` y `Footer` balanceado sin desbordamiento. |
| Escritorio | `lg` / `xl` / `xxl` | `>= 992px` | Barra fija horizontal con enlaces centrados y CTAs a la derecha; `HeroCarousel` panorámico con overlay lateral; 3 tarjetas de `ServicesSection` en fila (`lg={4}`); `AboutSection` y `LocationsSection` a 2 columnas; `Footer` en 3 columnas. |

## 3. Fase II — Banca en Línea (Exclusivo de escritorio)

`AuthLayout.jsx` y `BankingLayout.jsx` envuelven su contenido en `.bu-banking-desktop-shell` (`min-width: 62rem` / `992px`, con `overflow-x: auto` de seguridad) para evitar que las tablas financieras y paneles fijos colapsen en pantallas estrechas.

| Categoría | Umbral `min-width` | Breakpoint | Ajuste esperado |
| --- | --- | --- | --- |
| Laptops compactas (13") | `992px` | `lg` | Umbral mínimo operativo: `BankingSidebar` compacto visible y scroll horizontal interno en `MovementsTable` si hace falta. |
| Laptops HD (14"–15.6") | `1200px` | `xl` | Distribución cómoda a 2 columnas para saldo, transferencias y agenda de contactos. |
| Canvas Base Figma | `1400px` (`1440px`) | `xxl` | Proporción ideal de paneles, tipografías y espaciados del prototipo transaccional. |
| Full HD / Panorámicos | `1920px` | `@media (min-width: 1920px)` | `max-width` centrado en el contenedor interno de `<Outlet />` para evitar estiramiento excesivo. |