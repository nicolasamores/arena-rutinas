const appUrl = new URL('./Arena_Kinesiologia.html', self.location.href);

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.mode !== 'navigate' || url.origin !== appUrl.origin || url.pathname !== appUrl.pathname) return;

  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ARENA Rutinas</title><main style="max-width:32rem;margin:15vh auto;padding:1rem;font:1rem system-ui;color:#115b30"><h1>Sin conexión</h1><p>Conectate a internet para acceder a las rutinas y a las fichas de ARENA.</p><a href="./Arena_Kinesiologia.html">Volver a intentar</a></main></html>',
    {status: 503, headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}}
  )));
});
