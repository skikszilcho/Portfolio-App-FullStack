// Backend origin for API calls.
// Azure Static Web Apps (Free plan) cannot proxy /api/* to an external backend,
// so the browser calls the backend directly (CORS is allowed via CLIENT_URL).
// Empty in local dev and Docker, where the Vite/nginx proxy handles /api/*.
export const API_BASE = import.meta.env.VITE_API_BASE_URL || '';
