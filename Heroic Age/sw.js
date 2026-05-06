const CACHE = 'heroic-age-v1';

const ASSETS = [
  '/heroic-age/heroes_fighter.html',
  '/heroic-age/manifest.json',
  '/heroic-age/images/IMG_3235.PNG',
  '/heroic-age/images/icon-192.png',
  '/heroic-age/images/icon-512.png',
  // Walk frames
  '/heroic-age/images/frame_001.png',
  '/heroic-age/images/frame_002.png',
  '/heroic-age/images/frame_003.png',
  '/heroic-age/images/frame_004.png',
  '/heroic-age/images/frame_005.png',
  '/heroic-age/images/frame_006.png',
  '/heroic-age/images/frame_007.png',
  '/heroic-age/images/frame_008.png',
  '/heroic-age/images/frame_009.png',
  '/heroic-age/images/frame_010.png',
  '/heroic-age/images/frame_011.png',
  '/heroic-age/images/frame_012.png',
  '/heroic-age/images/frame_013.png',
  '/heroic-age/images/frame_014.png',
  '/heroic-age/images/frame_015.png',
  '/heroic-age/images/frame_016.png',
  '/heroic-age/images/frame_017.png',
  '/heroic-age/images/frame_018.png',
  '/heroic-age/images/frame_019.png',
  '/heroic-age/images/frame_020.png',
  // Static sprites
  '/heroic-age/images/A-attack1.png',
  '/heroic-age/images/A-attack2.png',
  '/heroic-age/images/A-attack3.png',
  '/heroic-age/images/A-attacka.png',
  '/heroic-age/images/A-attackb.png',
  '/heroic-age/images/A-attackc.png',
  '/heroic-age/images/A-bash.png',
  '/heroic-age/images/A-back.png',
  '/heroic-age/images/A-block.png',
  '/heroic-age/images/A-hit1.png',
  '/heroic-age/images/A-hit2.png',
  '/heroic-age/images/A-hit3.png',
  '/heroic-age/images/A-stun.png',
  '/heroic-age/images/A-dead.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
