self.addEventListener('install',e=>{self.skipWaiting()}); self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k))); await self.clients.claim()})())}); self.addEventListener('fetch',e=>{});

// Version 5 : module de programmation et dossiers de visites.
