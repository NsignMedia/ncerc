import { CorsOptions } from 'cors';
import { env } from './env';

const clean = (url: string) => url.trim().replace(/\/+$/, '');

/** https://ncerc.ac.in also allows https://www.ncerc.ac.in, and the other way round. */
const withWww = (url: string): string[] => {
  try {
    const u = new URL(url);
    const host = u.hostname.startsWith('www.') ? u.hostname.slice(4) : `www.${u.hostname}`;
    return [clean(url), clean(`${u.protocol}//${host}${u.port ? `:${u.port}` : ''}`)];
  } catch {
    return [clean(url)];
  }
};

const allowedOrigins = new Set([
  ...withWww(env.NCERC_WEBSITE_URL),
  clean(env.ADMIN_FRONTEND_URL),
  ...env.EXTRA_ALLOWED_ORIGINS.split(',').filter(Boolean).map(clean),
]);

const warned = new Set<string>();

export const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(clean(origin))) return callback(null, true);

    if (!warned.has(origin)) {
      warned.add(origin);
      console.warn(`CORS blocked origin "${origin}". Allowed: ${[...allowedOrigins].join(', ')}`);
    }
    return callback(null, false); // no CORS headers, but no server error either
  },
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400,
};