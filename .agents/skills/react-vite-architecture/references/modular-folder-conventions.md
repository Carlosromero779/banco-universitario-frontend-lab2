# Convenciones Modulares de Carpetas, Activos y Rutas

## 1. Frontera estricta entre Fase I y Fase II

| Área | Fase I (Parcial II — Portal Institucional) | Fase II (Parcial III — Banca en Línea) |
| --- | --- | --- |
| Datos | `src/data/*.js` (estático local, sin red) | API REST en Golang vía `src/features/*/services/` |
| Vistas | `src/pages/institutional/`, `src/pages/transition/`, `src/pages/shells/`, `src/pages/NotFoundPage.jsx` | `src/features/{auth,dashboard,movements,transfers,contacts,profile}/pages/` |
| Componentes | `src/components/common/` (base) y `src/components/institutional/` | `src/components/common/` (carga/feedback), `src/components/banking/` y `src/features/*/components/` |
| Layouts | `src/layouts/InstitutionalLayout.jsx` | `src/layouts/AuthLayout.jsx` y `src/layouts/BankingLayout.jsx` |
| Estado | Estado local React (`useState`) | React Context API (`src/context/AuthContext.jsx`, `AuthProvider.jsx`) |

### Distribución del dominio `movements` (vista confirmada en Figma)

- `src/features/dashboard/`: `DashboardPage.jsx`, `BalanceSummaryCard.jsx` y `accountService.js` (resumen de cuenta y vista general).
- `src/features/movements/`: `MovementsPage.jsx`, `MovementsFilterBar.jsx`, `MovementsTable.jsx`, `MovementsPaginationControl.jsx` y `movementsService.js` (o consumo reutilizado de `accountService.js` si comparten endpoints).

## 2. Convenciones de nomenclatura

- **Componentes, páginas y layouts:** `PascalCase.jsx` con `export default`. Hoja de estilos hermana co-ubicada con el mismo nombre (`BranchSelector.jsx` + `BranchSelector.css`).
- **Datos, hooks, servicios y utilidades:** `camelCase.js` con named exports (`export const`).
  - Hooks: siempre inician con `use` (`useActiveSection.js`, `useAuth.js`, `useDebounce.js`).
  - Servicios de dominio: siempre terminan en `Service.js` (`authService.js`, `accountService.js`, `movementsService.js`, `transferService.js`, `contactService.js`, `profileService.js`).
- **Constantes y variables de entorno:** `UPPER_SNAKE_CASE` (`ROUTES`, `TRANSITION_DELAY_MS`, `AUTH_STORAGE_KEY`, `VITE_API_BASE_URL`, `VITE_APP_NAME`).
- **Activos gráficos:** nombres en `kebab-case`; `.svg` para vectores y `.webp`/`.png` optimizados (`< 250 KB`) para fotografías en `src/assets/images/{brand,hero,services,about,locations,auth}/`.

## 3. Decisiones cerradas del Portal Institucional (Fase I)

1. **Orden unificado One-Page:** `1. Inicio (#inicio)` -> `2. Servicios (#servicios)` -> `3. Nosotros (#nosotros)` -> `4. Ubícanos (#ubicanos)`, seguido de los CTAs `Regístrate` y `Banca en Línea`. Debe coincidir exactamente en `src/data/navigation.js`, `useActiveSection.js` y `HomePage.jsx`.
2. **Catálogo de Servicios (`src/data/services.js`):** exactamente 3 tarjetas agrupadas (*Depósitos y retiros en efectivo*, *Cobro de becas estudiantiles*, *Pago de matrículas y transferencias sin comisión*). No desglosar en 5 tarjetas.
3. **Sección Ubícanos (`src/data/branches.js`):** imagen estática `src/assets/images/locations/venezuela-branches-map.png` + `BranchSelector.jsx` con estado local.
4. **Footer (`src/data/contact.js`):** isotipo, disparador del Aviso Legal, `Av. Universidad, Edificio Banco Universitario, piso 12, Caracas, Venezuela`, teléfono `+58 212-555-5555`, fax `+58 212-555-5556`, correo `info@bancouniversitario.com.ve` y redes Facebook, Instagram y Twitter (`@bancouniversitariove`).
5. **Aviso Legal (`LegalNoticeModal.jsx`):** modal centrado y desplazable de React-Bootstrap controlado por `InstitutionalLayout.jsx` con `src/data/legalNotice.js`. Prohibido crear ruta `/aviso-legal`.

## 4. Rutas y uso obligatorio de `<Outlet />` (`src/routes/AppRouter.jsx`)

- Fase I:
  - `/` -> `InstitutionalLayout` -> `HomePage`
  - `/acceso-banca` -> sin layout -> `BankingTransitionPage` (lee `location.state?.target` o `?destino=login|registro`, fallback `ROUTES.LOGIN`, navega con `{ replace: true }` tras `TRANSITION_DELAY_MS = 1500`).
  - `/banca/login` y `/banca/registro` -> en Fase I renderizan `BankingPlaceholderPage` sin layout con botón «Volver al inicio» (`/`).
  - `*` -> sin layout -> `NotFoundPage`.
- Fase II (rutas anidadas):

```jsx
<Routes>
  <Route element={<InstitutionalLayout/>}>
    <Route path="/" element={<HomePage/>} />
  </Route>
  <Route path="/acceso-banca" element={<BankingTransitionPage/>} />

  <Route element={<PublicOnlyRoute/>}>
    <Route element={<AuthLayout/>}>
      <Route path="/banca/login" element={<LoginPage/>} />
      <Route path="/banca/registro" element={<RegisterPage/>} />
      <Route path="/banca/recuperar-contrasena" element={<ForgotPasswordPage/>} />
    </Route>
  </Route>

  <Route element={<ProtectedRoute/>}>
    <Route element={<BankingLayout/>}>
      <Route path="/banca" element={<Navigate replace to="/banca/dashboard"/>} />
      <Route path="/banca/dashboard" element={<DashboardPage/>} />
      <Route path="/banca/movimientos" element={<MovementsPage/>} />
      <Route path="/banca/transferencias" element={<TransfersPage/>} />
      <Route path="/banca/contactos" element={<ContactsPage/>} />
      <Route path="/banca/perfil" element={<ProfilePage/>} />
    </Route>
  </Route>

  <Route path="*" element={<NotFoundPage/>} />
</Routes>
```

- `AuthLayout.jsx`: panel izquierdo fijo (`AuthBrandPanel.jsx` con `BrandLogo` y fotografía de `src/assets/images/auth/`); panel derecho dinámico `<Outlet />`.
- `BankingLayout.jsx`: `BankingSidebar.jsx` izquierdo (`<NavLink>` hacia `DASHBOARD`, `MOVEMENTS`, `TRANSFERS`, `CONTACTS`, `PROFILE`) y `BankingTopbar.jsx` superior (usuario + Cerrar Sesión) siempre montados; `<main>` con `<Outlet />` para las vistas privadas.