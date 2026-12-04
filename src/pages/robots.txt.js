// robots.txt – a keresőrobotoknak: mindent bejárhatnak a szerkesztőfelület kivételével, és itt az oldaltérkép
export function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const root = new URL(base, site).href;
  return new Response(
    `User-agent: *\nAllow: /\nDisallow: ${base}admin/\n\nSitemap: ${root}sitemap-index.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}
