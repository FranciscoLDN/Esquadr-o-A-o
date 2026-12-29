const CACHE='esquadrao-aco-v42-desktop-fases-especial';
/* Precache SÓ do jogo (HTML/ícones/final). As músicas (~18MB em base64
   no total) NÃO entram aqui: cada faixa é baixada sob demanda quando
   toca (lazy load, partes em musicas-b64/) e só as partes já tocadas
   ficam guardadas no cache runtime p/ tocar offline depois. */
const ASSETS=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png',
'final/final-1.webp','final/final-2.webp','final/final-3.webp','final/final-4.webp','final/final-5.webp','final/final-6.webp'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const isMusic=url.pathname.includes('/musicas-b64/')&&url.pathname.endsWith('.js');
  if(isMusic){
    /* faixa já tocada: vem do cache (offline). Nova: baixa o arquivo
       inteiro uma vez (sem Range, p/ poder guardar 200 completo) e
       guarda só essa faixa. Se falhar, devolve erro de verdade p/ o
       jogo cair no fallback sintetizado — nunca HTML no lugar da parte. */
    e.respondWith(
      caches.match(url.href,{ignoreSearch:true}).then(hit=>hit||fetch(url.href).then(res=>{
        if(res.ok&&res.status===200){
          const copy=res.clone();
          caches.open(CACHE).then(c=>c.put(url.href,copy)).catch(()=>{});
        }
        return res;
      }))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
      const copy=res.clone();
      caches.open(CACHE).then(c=>c.put(e.request,copy));
      return res;
    }).catch(()=>caches.match('index.html')))
  );
});
