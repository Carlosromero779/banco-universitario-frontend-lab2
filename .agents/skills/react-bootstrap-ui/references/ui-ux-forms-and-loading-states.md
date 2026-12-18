# Estándares UX de Formularios y Estados de Carga (Exclusivo Fase II)

> Nota: Los componentes `SkeletonLoader`, `LoadingSpinner`, `ApiFeedbackAlert`, `StepProgressIndicator`, `ConfirmActionModal`, `EmptyStateBox` y `PasswordStrengthMeter` no se programan ni importan en la Fase I (salvo `BankingTransitionPage.jsx` para la transición pública `/acceso-banca`).

## 1. Reglas obligatorias de formularios

- **Etiquetas permanentes:** usar `<Form.Label>` visible encima de cada campo. Prohibido reemplazar etiquetas con `placeholder`.
- **Validación inline por campo:** validar en tiempo real mostrando estado visual en el campo y mensaje específico inmediatamente debajo mediante `<Form.Control.Feedback type="invalid">`. Prohibido agrupar todos los errores únicamente al final del formulario.
- **Fortaleza de contraseña (`PasswordStrengthMeter.jsx`):** obligatoria en registro (RF-05), restablecimiento por olvido  y cambio de contraseña en perfil.
- **Accesibilidad:** asociar `controlId` en `<Form.Group>` para vincular `<Form.Label>` y control, y mantener soporte completo de teclado y cierre con `Esc` en modales.

```jsx
<Form.Group className="mb-3" controlId="transferAmount">
  <Form.Label>Monto a transferir</Form.Label>
  <Form.Control
    inputMode="decimal"
    isInvalid={Boolean(errors.amount)}
    onChange={handleAmountChange}
    type="text"
    value={amount}
  />
  <Form.Control.Feedback type="invalid">
    {errors.amount}
  </Form.Control.Feedback>
</Form.Group>
```

## 2. Estrategia de estados de carga en 3 niveles (RNF-07)

1. **Nivel 1 — Transición de contexto (`BankingTransitionPage.jsx`):**
   - Pantalla completa (`min-height: 100vh`) usando el token de color primario de `src/styles/variables.css`, `BrandLogo` blanco y barra animada usando el token de color secundario/acento de `src/styles/variables.css`.
   - Fase I: `«Abriendo tu banca en línea»`.
   - Fase II (reutilizada): inicio de sesión, cierre de sesión (`«Cerrando sesión de forma segura...»`) y expiración 401 (`«Tu sesión ha expirado, redirigiendo al inicio de sesión...»`).
2. **Nivel 2 — Esqueletos de lectura (`SkeletonLoader.jsx`):**
   - Construido con `Placeholder` de React-Bootstrap imitando la geometría exacta de los datos durante peticiones `GET` en `BalanceSummaryCard.jsx`, filas de `MovementsTable.jsx` (carga inicial, paginación y filtros), `ContactsAlphabeticalList.jsx` y `PersonalBankingInfoCard.jsx`.
3. **Nivel 3 — Bloqueo de botones en escritura (`LoadingSpinner.jsx` + `ApiFeedbackAlert.jsx`):**
   - En toda operación `POST`, `PUT` o `DELETE`, deshabilitar el botón (`disabled`) y mostrar un spinner inline con verbo contextual (`«Verificando cuenta...»`, `«Procesando transferencia...»`, `«Guardando contacto...»`) para impedir operaciones duplicadas.
   - Presentar confirmaciones y errores de negocio provenientes de la API en `ApiFeedbackAlert.jsx`.