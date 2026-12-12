/**
 * Adresse publique du site, utilisée pour les adresses de référence (canoniques), le sitemap
 * et les aperçus de partage. En production, c'est toujours le nom de domaine définitif,
 * jamais l'adresse technique en .vercel.app.
 */
const PRODUCTION_URL = 'https://www.puressencebio.com';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === 'production' ? PRODUCTION_URL : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'http://localhost:3000'
).replace(/\/$/, '');
