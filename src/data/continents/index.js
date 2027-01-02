/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// Dynamic Continent & Country Lazy-Loader for FemPowHer World Map
// Loads only the continent chunk(s) intersecting the user's region or live map viewport,
// keeping initial app startup fast while preserving 100% identical rooftop pins & addresses.
// Full monolithic backup is preserved in src/data/archive/worldCentersDirectory.full.backup.js.

export const ALL_CONTINENT_KEYS = [
  'north_america',
  'south_america',
  'europe',
  'africa',
  'asia',
  'oceania'
];

export const CONTINENT_META = {
  north_america: {
    label: 'North America',
    boxes: [[7.0, -172.0, 72.0, -25.0]],
    loader: async () => {
      const mod = await import('./north_america.js?v=526');
      return mod.NORTH_AMERICA_CENTERS || [];
    }
  },
  south_america: {
    label: 'South America',
    boxes: [[-57.0, -84.0, 14.0, -32.0]],
    loader: async () => {
      const mod = await import('./south_america.js?v=526');
      return mod.SOUTH_AMERICA_CENTERS || [];
    }
  },
  europe: {
    label: 'Europe',
    boxes: [[33.5, -28.0, 80.0, 60.0]],
    loader: async () => {
      const mod = await import('./europe.js?v=533');
      return mod.EUROPE_CENTERS || [];
    }
  },
  africa: {
    label: 'Africa',
    boxes: [[-36.5, -27.0, 38.5, 65.0]],
    loader: async () => {
      const [contMod, tzMod] = await Promise.all([
        import('./africa.js?v=533'),
        import('../countries/tanzania.js?v=526')
      ]);
      return [
        ...(tzMod.TANZANIA_CENTERS || []),
        ...(contMod.AFRICA_CENTERS || [])
      ];
    }
  },
  asia: {
    label: 'Asia',
    boxes: [[-12.0, 26.0, 74.0, 180.0]],
    loader: async () => {
      const [contMod, bdMod, inMod, uzMod, mnMod] = await Promise.all([
        import('./asia.js?v=533'),
        import('../countries/bangladesh.js?v=533'),
        import('../countries/india.js?v=575'),
        import('../countries/uzbekistan.js?v=533'),
        import('../countries/mongolia.js?v=533')
      ]);
      return [
        ...(bdMod.BANGLADESH_CENTERS || []),
        ...(inMod.INDIA_CENTERS || []),
        ...(uzMod.UZBEKISTAN_CENTERS || []),
        ...(mnMod.MONGOLIA_CENTERS || []),
        ...(contMod.ASIA_CENTERS || [])
      ];
    }
  },
  oceania: {
    label: 'Oceania',
    // Split across antimeridian so Australia/NZ/Pacific and Polynesia match cleanly without overlapping Americas
    boxes: [
      [-46.0, 106.0, 17.5, 180.0],
      [-26.0, -180.0, 11.0, -108.0]
    ],
    loader: async () => {
      const mod = await import('./oceania.js?v=526');
      return mod.OCEANIA_CENTERS || [];
    }
  }
};

const loadedByContinent = new Map();
const inFlightByContinent = new Map();
let cachedMergedCenters = [];

function rebuildMergedCache() {
  const seen = new Set();
  const merged = [];
  for (const key of ALL_CONTINENT_KEYS) {
    const arr = loadedByContinent.get(key);
    if (!arr) continue;
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      if (!item || !item.id || seen.has(item.id)) continue;
      seen.add(item.id);
      merged.push(item);
    }
  }
  cachedMergedCenters = merged;
  return cachedMergedCenters;
}

function normalizeLngSpan(west, east) {
  if (east - west >= 359) return [[-180, 180]];
  let w = ((((west + 180) % 360) + 360) % 360) - 180;
  let e = ((((east + 180) % 360) + 360) % 360) - 180;
  if (w <= e) return [[w, e]];
  return [
    [w, 180],
    [-180, e]
  ];
}

function boxesIntersect(south, west, north, east, box) {
  const [bMinLat, bMinLng, bMaxLat, bMaxLng] = box;
  if (north < bMinLat || south > bMaxLat) return false;
  const spans = normalizeLngSpan(west, east);
  for (const [sW, sE] of spans) {
    if (sE >= bMinLng && sW <= bMaxLng) return true;
  }
  return false;
}

export function getContinentsForPoint(lat, lng) {
  if (typeof lat !== 'number' || typeof lng !== 'number' || Number.isNaN(lat) || Number.isNaN(lng)) {
    return ['north_america'];
  }
  const matched = [];
  for (const key of ALL_CONTINENT_KEYS) {
    const meta = CONTINENT_META[key];
    if (meta.boxes.some((b) => boxesIntersect(lat - 1.5, lng - 1.5, lat + 1.5, lng + 1.5, b))) {
      matched.push(key);
    }
  }
  if (matched.length > 0) return matched;
  // Fallback if point sits in open ocean
  if (lng < -26) return [lat >= 12 ? 'north_america' : 'south_america'];
  if (lat < -10 && lng >= 105) return ['oceania'];
  if (lat >= 35 && lng < 60) return ['europe'];
  if (lat < 35 && lng < 55) return ['africa'];
  return ['asia'];
}

export function getContinentsForBounds(south, west, north, east, zoom = 4) {
  if (zoom <= 2 || east - west >= 260) {
    return [...ALL_CONTINENT_KEYS];
  }
  const padLat = zoom <= 4 ? 6 : 2.5;
  const padLng = zoom <= 4 ? 8 : 3.5;
  const s = Math.max(-90, south - padLat);
  const n = Math.min(90, north + padLat);
  const w = west - padLng;
  const e = east + padLng;

  const matched = [];
  for (const key of ALL_CONTINENT_KEYS) {
    const meta = CONTINENT_META[key];
    if (meta.boxes.some((b) => boxesIntersect(s, w, n, e, b))) {
      matched.push(key);
    }
  }
  return matched;
}

export function getLoadedContinentKeys() {
  return Array.from(loadedByContinent.keys());
}

export function getLoadedWorldCenters() {
  return cachedMergedCenters;
}

export async function loadContinent(continentKey) {
  const meta = CONTINENT_META[continentKey];
  if (!meta) return [];
  if (loadedByContinent.has(continentKey)) {
    return loadedByContinent.get(continentKey);
  }
  if (inFlightByContinent.has(continentKey)) {
    return inFlightByContinent.get(continentKey);
  }
  const promise = meta
    .loader()
    .then((items) => {
      loadedByContinent.set(continentKey, Array.isArray(items) ? items : []);
      inFlightByContinent.delete(continentKey);
      rebuildMergedCache();
      return loadedByContinent.get(continentKey);
    })
    .catch((err) => {
      inFlightByContinent.delete(continentKey);
      console.error(`[FemPowHer] Failed to load continent chunk "${continentKey}":`, err);
      return [];
    });
  inFlightByContinent.set(continentKey, promise);
  return promise;
}

export async function loadContinents(keys) {
  const validKeys = Array.from(new Set((keys || []).filter((k) => Boolean(CONTINENT_META[k]))));
  const missing = validKeys.filter((k) => !loadedByContinent.has(k));
  if (missing.length === 0) {
    return {
      changed: false,
      centers: cachedMergedCenters,
      loadedKeys: getLoadedContinentKeys()
    };
  }
  await Promise.all(missing.map((k) => loadContinent(k)));
  return {
    changed: true,
    centers: cachedMergedCenters,
    loadedKeys: getLoadedContinentKeys()
  };
}

export async function loadAllContinents() {
  return loadContinents(ALL_CONTINENT_KEYS);
}
