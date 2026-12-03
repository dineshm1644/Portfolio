/**
 * Canonical site origin used for metadata, the Open Graph image, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL in production (see .env.example). Falls back to the
 * Vercel-provided host, then to localhost for local builds.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
