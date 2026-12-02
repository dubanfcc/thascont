/**
 * robots.txt generico de la fabrica.
 * Sirve para cualquier cliente: el sitemap se arma con el `site` del build,
 * que sale de SITE_URL (Cloudflare) o del valor por defecto.
 * Se puede desindexar un cliente con SEO_NOINDEX=1 sin tocar codigo.
 */
export const prerender = true;

export function GET({ site }: { site: URL | undefined }) {
  const origin = site?.origin ?? 'https://vital-veterinaria.pages.dev';
  const noindex = process.env.SEO_NOINDEX === '1';

  const body = noindex
    ? ['User-agent: *', 'Disallow: /', ''].join('\n')
    : [
        'User-agent: *',
        'Allow: /',
        '',
        'Sitemap: ' + origin + '/sitemap-index.xml',
        '',
      ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}