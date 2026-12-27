// İnternet varken hep yeni sürüm gelir; yokken son kaydedilen açılır.
const DEPO = 'bacup-v1'
const ANA = new URL('./', self.location).href

async function anaSayfayiKaydet(cevap) {
  const depo = await caches.open(DEPO)
  const html = await cevap.clone().text()
  const dosyalar = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map(m => new URL(m[1], ANA).href)
  // Önce dosyalar, sonra sayfa: yarım kalan sürüm açılmasın
  for (const d of dosyalar) if (!(await depo.match(d))) await depo.add(d)
  await depo.put(ANA, cevap)
  for (const k of await depo.keys()) if (k.url.includes('/assets/') && !dosyalar.includes(k.url)) await depo.delete(k)
}

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil(fetch(ANA, { cache: 'no-store' }).then(anaSayfayiKaydet))
})
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))

self.addEventListener('fetch', e => {
  const { request } = e
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    const ana = url.origin + url.pathname === ANA
    e.respondWith(
      fetch(request).then(c => {
        if (ana && c.ok) e.waitUntil(anaSayfayiKaydet(c.clone()).catch(() => {}))
        return c
      }).catch(async () => (await caches.match(ANA)) || Response.error())
    )
  } else if (url.pathname.includes('/assets/')) {
    e.respondWith(caches.match(request.url).then(c => c || fetch(request)))
  }
})
