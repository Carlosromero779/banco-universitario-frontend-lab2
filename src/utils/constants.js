/**
 * Mapa centralizado de rutas de la SPA Banco Universitario.
 */
export const ROUTES = Object.freeze({
  // Portal Web Institucional y pantalla de transición
    HOME: '/',
    BANKING_ACCESS: '/acceso-banca',

  // (cascarón temporal) / (activo) — Autenticación
    LOGIN: '/banca/login',
    REGISTER: '/banca/registro',

  //  Autenticación y Banca en Línea 
    FORGOT_PASSWORD: '/banca/recuperar-contrasena',
    BANKING_ROOT: '/banca',
    DASHBOARD: '/banca/dashboard',
    TRANSFERS: '/banca/transferencias',
    MOVEMENTS: '/banca/movimientos',
    CONTACTS: '/banca/contactos',
    PROFILE: '/banca/perfil',
});

/**
 * Duración (en ms) de la pantalla de transición antes de redirigir con replace.
 */
export const TRANSITION_DELAY_MS = 1500;

/**
 * Clave reservada para almacenar el token JWT en Fase II.
 */
export const AUTH_STORAGE_KEY = 'bu_auth_token';