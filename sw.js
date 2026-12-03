// guarda o jogo no aparelho: tenta a internet primeiro (para pegar versões novas) e cai na cópia se não houver
const CAIXA='fimdelinha-54ff666e66';
const ARQUIVOS=['./','index.html','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png','icone-mascara.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CAIXA).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(k=>k.startsWith(CAIXA.split('-')[0]+'-')&&k!==CAIXA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if (e.request.method!=='GET'||u.origin!==location.origin) return; // a planilha vai direto
  e.respondWith(fetch(e.request).then(r=>{ if (r.ok){ const c=r.clone(); caches.open(CAIXA).then(k=>k.put(e.request,c)); } return r; })
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
