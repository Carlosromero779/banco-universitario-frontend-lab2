---
name: axios-jwt-integration
description: Integración HTTP con Axios, diccionario de endpoints, interceptores JWT Bearer y manejo global de errores 401 y de negocio del Banco Universitario. Usar para impedir llamadas HTTP en Fase I (RNF-02) y para implementar servicios en src/services/ o src/features/*/services/ en Fase II.
---

# Integración Axios, JWT y Aislamiento HTTP

Aplica esta skill siempre que se evalúen imports de red, se cree `apiClient.js` / `endpoints.js` o se integre un servicio de dominio contra la API REST oficial en Golang.

## Reglas obligatorias

1. **Bloqueo total en Fase I (RNF-02):** Ningún archivo en `src/components/institutional/`, `src/pages/institutional/`, `src/pages/transition/`, `src/pages/shells/`, `src/layouts/InstitutionalLayout.jsx` o `src/data/` puede importar `src/services/` (ni `src/features/*/services/`) ni invocar `axios` o `fetch`.
2. **Cliente centralizado único (Fase II):** Toda petición HTTP pasa por `src/services/apiClient.js` usando `baseURL: import.meta.env.VITE_API_BASE_URL` y rutas declaradas en `src/services/endpoints.js`. Prohibido escribir URLs base o cabeceras `Authorization` a mano dentro de componentes o páginas.
3. **Separación de capas:** Las vistas en `src/features/*/pages` y `components` solo llaman métodos semánticos de `src/features/*/services/*Service.js`.
4. **JWT y 401 centralizados:** Usar `AUTH_STORAGE_KEY` desde `src/utils/constants.js` para persistencia del token en Fase II; inyectar `Authorization: Bearer <jwt>` en el interceptor de solicitud y limpiar sesión + redirigir a `/banca/login` ante `401 Unauthorized` en el interceptor de respuesta.
5. **No inventar contratos de API:** Al construir `src/services/endpoints.js` en Fase II, verificar cada ruta exacta contra la documentación oficial de la API REST en Golang antes de codificarla.

## Verificación

- En Fase I, confirmar que no existan importaciones de `axios`, `fetch` ni `src/services/` en módulos públicos o de transición.
- En Fase II, validar que los servicios importen rutas desde `src/services/endpoints.js` y pasen `npm run lint` y `npm run build`.

## Referencia detallada

Consulta [axios-interceptors-and-jwt.md](./references/axios-interceptors-and-jwt.md) para el flujo unidireccional en 6 capas, el patrón de `apiClient.js` y el manejo de errores de negocio (RF-09, RF-17, RF-18, RF-25).
