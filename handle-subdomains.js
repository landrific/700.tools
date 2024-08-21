// /handle-subdomains.js
export default function middleware(req) {
  const url = new URL(req.url);
  const host = req.headers.get('host');

  // Extract the subdomain from the host
  const subdomain = host.split('.')[0];

  // Rewrite the URL to include the subdomain as a path
  url.pathname = `/${subdomain}${url.pathname}`;

  return new Response(null, {
    status: 200,
    headers: {
      'Location': url.toString(),
      'Cache-Control': 'no-cache',
    },
  });
}
