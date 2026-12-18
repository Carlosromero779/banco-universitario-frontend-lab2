# Interceptores Axios, Ciclo JWT y Comunicación en 6 Capas (Fase II)

> Bloqueo RNF-02: No implementar ni importar estos archivos durante la Fase I (Parcial II).

## 1. Flujo unidireccional en 6 capas

1. **Enrutamiento y guardianes (`src/routes/`):** `AppRouter.jsx`, `PublicOnlyRoute.jsx` (evita volver a `/banca/login` con sesión activa) y `ProtectedRoute.jsx` (exige JWT válido en `AuthContext`).
2. **Layouts persistentes (`src/layouts/`):** `AuthLayout.jsx` y `BankingLayout.jsx` montan paneles fijos y proyectan la página en `<Outlet />`.
3. **Vistas y componentes (`src/features/*/pages`, `components`):** administran estado UI, muestran `SkeletonLoader`, bloquean botones con `LoadingSpinner` y muestran alertas con `ApiFeedbackAlert`. No manipulan URLs ni cabeceras HTTP.
4. **Servicios de dominio (`src/features/*/services/*Service.js`):** `authService`, `accountService`, `movementsService`, `transferService`, `contactService` y `profileService` referencian exclusivamente constantes de `src/services/endpoints.js`.
5. **Cliente HTTP (`src/services/apiClient.js`):** instancia Axios con `baseURL: import.meta.env.VITE_API_BASE_URL` e interceptores globales.
6. **Backend API REST (Golang + PostgreSQL):** lógica transaccional y respuestas JSON estandarizadas.

## 2. Reglas de los interceptores en `src/services/apiClient.js`

- **Interceptor de solicitud (Request):** lee el JWT usando `AUTH_STORAGE_KEY` (`src/utils/constants.js`) y adjunta `Authorization: Bearer <jwt>` cuando exista token vigente.
- **Interceptor de respuesta (Response):**
  - En `2xx`: retorna la carga útil limpia (`response.data`).
  - En `401 Unauthorized`: limpia el token almacenado, notifica a `AuthProvider` (mediante un callback registrado para evitar importaciones circulares) y ejecuta la transición segura hacia `/banca/login` con mensaje de sesión expirada.
  - En errores de negocio (`400`, `404`, `409`, `422`, etc.): extrae el mensaje estándar enviado por la API para renderizarlo en `ApiFeedbackAlert.jsx` (RNF-07), cubriendo casos como:
    - Código de 6 dígitos inválido (RF-09)
    - Cuenta destino inexistente (RF-17)
    - Saldo insuficiente (RF-18)
    - Alias duplicado en contactos (RF-25)

```js
// Estructura de referencia para Fase II (src/services/apiClient.js)
import axios from 'axios';
import { AUTH_STORAGE_KEY } from '../utils/constants.js';

let onUnauthorizedCallback = null;

export const registerUnauthorizedHandler = (handler) => {
  onUnauthorizedCallback = handler;
};

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    if (status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      if (typeof onUnauthorizedCallback === 'function') {
        onUnauthorizedCallback();
      }
    }
    return Promise.reject(error);
  },
);
```

- **Seguridad de entorno:** `VITE_API_BASE_URL` proviene siempre de `.env` (referenciado en `.env.example`), nunca hardcodeado en el repositorio.
- **Almacenamiento:** confirmar en Fase II si el equipo mantiene `localStorage` o `sessionStorage` para `AUTH_STORAGE_KEY` y encapsular el acceso para no dispersarlo en componentes.