import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Fabrica de landings multicliente.
 * Un proyecto Astro, un proyecto de Cloudflare Pages por cliente.
 * Env por cliente en Cloudflare: CLIENT, SITE_URL, NODE_VERSION=22
 * Local: $env:CLIENT="vital-veterinaria"; $env:SITE_URL="https://dominio.co"; pnpm build
 */
const client = process.env.CLIENT;
/**
 * Dominio del sitio, en orden de prioridad:
 *   1. SITE_URL, explicita (dominio propio cuando exista).
 *   2. VERCEL_PROJECT_PRODUCTION_URL, el dominio estable de produccion.
 *   3. VERCEL_URL, la URL del despliegue concreto (incluye hash en previews).
 *   4. El dominio de la veterinaria, para no romper el desarrollo local.
 * Se usa la 2 antes que la 3 porque el canonical no debe apuntar al hash
 * de un despliegue que cambia en cada push.
 */
const vercelUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '';

const site =
  process.env.SITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : 'https://vital-veterinaria.pages.dev');

if (!client) {
  throw new Error(
    'Falta la variable CLIENT. Ej: $env:CLIENT="vital-veterinaria"; pnpm build'
  );
}

/**
 * Astro no expone `injectRoute` como opcion de config (solo como hook de
 * integracion). Esta integracion inyecta la landing del cliente en la raiz
 * apuntando a pages/<cliente>/index.astro, asi el HTML de cada cliente vive
 * aislado en su carpeta y la raiz del proyecto sigue siendo reutilizable.
 * Las rutas extra (404, privacidad, terminos) se inyectan solo si el cliente
 * las trae, para que un cliente nuevo pueda empezar con un solo archivo.
 */
const clientRoutes = [
  { pattern: '/', file: 'index.astro' },
  { pattern: '/404', file: '404.astro' },
  { pattern: '/privacidad/', file: 'privacidad.astro' },
  { pattern: '/terminos/', file: 'terminos.astro' },
];

const clientRoute = () => ({
  name: 'client-route',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      const dir = fileURLToPath(new URL(`./pages/${client}/`, import.meta.url));
      if (!existsSync(dir)) {
        throw new Error(`No existe pages/${client}/. Crea la carpeta del cliente antes de build.`);
      }
      for (const route of clientRoutes) {
        if (!existsSync(join(dir, route.file))) continue;
        injectRoute({ pattern: route.pattern, entrypoint: `./pages/${client}/${route.file}` });
      }
    },
  },
});

export default defineConfig({
  site,
  integrations: [clientRoute(), sitemap()],
  build: { format: 'directory' },
  // Vercel sirve con barra final (vercel.json). Canonical y sitemap deben
  // usar la misma forma para que ninguna URL del sitemap pase por un 308.
  trailingSlash: 'always',
});