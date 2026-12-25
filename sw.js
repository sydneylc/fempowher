/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey
 *
 * Licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0).
 * SPDX-License-Identifier: CC-BY-4.0
 * https://creativecommons.org/licenses/by/4.0/
 */

// Self-cleaning Service Worker for development so latest changes always appear immediately
const CACHE_VERSION = 'fempowher-dev-clean-v8';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) => {
          if (client.url && 'navigate' in client) {
            client.navigate(client.url);
          }
        });
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request, { cache: 'no-store' }));
});
