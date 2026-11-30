const CACHE='yakkha-animated-v4';
const CORE=['./','./3d.html','./index.html','./style.css','./manifest.webmanifest','./three-game.js','./assets/hela-sigil.svg','./assets/ember-spark.svg','./assets/stone-pattern.svg','./assets/mist-pattern.svg'];
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);try{const r=await fetch(THREE_URL,{mode:'cors'});if(r.ok)await c.put(THREE_URL,r)}catch(e){}await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin===location.origin||e.request.url===THREE_URL){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(e.request);if(hit)return hit;try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch(err){return hit||Response.error()}})())}});
