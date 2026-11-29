// Base URL for static images (logo, profile photo).
// Production: the public Cloudflare R2 bucket (VITE_ASSETS_BASE_URL, no trailing slash).
// Local dev / unset: fall back to the copies in frontend/public.
export const ASSETS_BASE_URL =
  import.meta.env.VITE_ASSETS_BASE_URL || import.meta.env.BASE_URL.replace(/\/$/, '');
