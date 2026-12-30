self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(svar => {
        const kopia = svar.clone();
        caches.open('inventering').then(c => c.put(e.request, kopia));
        return svar;
      })
      .catch(() => caches.match(e.request))
  );
});
