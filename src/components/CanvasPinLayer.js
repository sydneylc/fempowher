/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 *
 * High-performance Retina HTML5 Canvas Pin Layer for Leaflet.
 * Renders every single individual heart (Safe Haven), red cross (Hospital), and
 * clinic cross pin directly at its exact location (ZERO marker clustering bubbles!)
 * at 60 FPS, replacing thousands of heavy inline HTML/SVG DOM nodes.
 */

const HEART_SVG_PATH =
  'M16.2 28.4 C13.5 26.2, 4.2 19.6, 3.6 11.8 C3.1 6.4, 7.2 3.2, 11.4 3.6 C14.1 3.9, 15.6 6.2, 16.3 7.9 C17.2 6.1, 19.3 4.1, 22.4 4.3 C26.8 4.6, 29.4 8.2, 28.5 13.2 C27.3 20.1, 18.8 26.5, 16.2 28.4 Z';

const CROSS_SVG_PATH =
  'M11.2 2.8 L20.8 3.1 L20.6 11.4 L29.2 11.7 L29.4 20.8 L20.5 20.6 L20.7 29.2 L11.1 29.1 L11.3 20.5 L2.8 20.7 L2.6 11.3 L11.4 11.2 Z';

let cachedSprites = null;

function buildPinSprite(pathStr, fillHex, withHalo = false) {
  const size = 64; // High-DPI 2x source sprite for razor-sharp Retina rendering
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  ctx.save();
  // Leave a subtle 4px margin around 32x32 viewBox when halo is drawn
  const scale = withHalo ? (size - 8) / 32 : size / 32;
  const offset = withHalo ? 4 : 0;
  ctx.translate(offset, offset);
  ctx.scale(scale, scale);

  const p2d = new Path2D(pathStr);
  if (withHalo) {
    ctx.lineWidth = 4.2;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke(p2d);
  }
  ctx.fillStyle = fillHex;
  ctx.fill(p2d);
  ctx.restore();
  return c;
}

function getPinSprites() {
  if (cachedSprites) return cachedSprites;
  cachedSprites = {
    heart: buildPinSprite(HEART_SVG_PATH, '#CF366C', false),
    heartSelected: buildPinSprite(HEART_SVG_PATH, '#9F133A', true),
    hospital: buildPinSprite(CROSS_SVG_PATH, '#E30B52', false),
    hospitalSelected: buildPinSprite(CROSS_SVG_PATH, '#9F133A', true),
    clinic: buildPinSprite(CROSS_SVG_PATH, '#C4082C', false),
    clinicSelected: buildPinSprite(CROSS_SVG_PATH, '#9F133A', true)
  };
  return cachedSprites;
}

/**
 * Create a lightweight Leaflet Canvas Layer that draws all individual clinic pins
 * smoothly at 60 FPS with hover tooltips and click selection.
 */
export function createCanvasPinLayer(L, opts = {}) {
  const {
    isSafeHavenFacility,
    isClinicFacility,
    getTooltipHtml,
    onSelectClinic
  } = opts;

  const PinCanvasLayer = L.Layer.extend({
    initialize: function () {
      this._clinics = [];
      this._selectedId = null;
      this._renderedPins = []; // [{ clinic, cx, cy, halfSize }] in container coords
      this._hoveredClinicId = null;
      this._tooltip = null;
      this._hoverRaf = null;
      this._pendingMouseEvent = null;
      this._canvas = null;
      this._ctx = null;
      this._lastWidth = 0;
      this._lastHeight = 0;
      this._lastDpr = 1;
      this._drawnCenter = null;
      this._drawnZoom = null;
      this._drawnTopLeft = null;
    },

    setData: function (clinics, selectedId) {
      this._clinics = Array.isArray(clinics) ? clinics : [];
      this._selectedId = selectedId || null;
      if (this._map) {
        this._redraw();
      }
    },

    setSelectedId: function (selectedId) {
      if (this._selectedId === (selectedId || null)) return;
      this._selectedId = selectedId || null;
      if (this._map) {
        this._redraw();
      }
    },

    onAdd: function (map) {
      this._map = map;
      const canvas = L.DomUtil.create('canvas', 'leaflet-layer fempowher-canvas-pin-layer');
      if (map.options.zoomAnimation && L.Browser.any3d) {
        L.DomUtil.addClass(canvas, 'leaflet-zoom-animated');
      } else {
        L.DomUtil.addClass(canvas, 'leaflet-zoom-hide');
      }
      canvas.style.pointerEvents = 'none';
      canvas.style.position = 'absolute';
      canvas.style.top = '0px';
      canvas.style.left = '0px';
      canvas.style.transformOrigin = '0 0';
      canvas.style.zIndex = '450';
      this._canvas = canvas;
      this._ctx = canvas.getContext('2d');

      // Attach inside overlayPane (exact same pane Leaflet's native L.Canvas uses)
      const pane = map.getPanes().overlayPane || map.getPanes().markerPane;
      pane.appendChild(canvas);

      this._tooltip = L.tooltip({
        direction: 'top',
        offset: [0, -10],
        opacity: 0.98,
        interactive: false
      });

      map.on('moveend zoomend resize viewreset', this._redraw, this);
      map.on('zoom', this._onZoom, this);
      if (map.options.zoomAnimation && L.Browser.any3d) {
        map.on('zoomanim', this._animateZoom, this);
      }
      map.on('mousemove', this._onMouseMove, this);
      map.on('mouseout', this._onMouseOut, this);
      map.on('click', this._onMapClick, this);

      this._redraw();
    },

    onRemove: function (map) {
      if (this._hoverRaf) {
        cancelAnimationFrame(this._hoverRaf);
        this._hoverRaf = null;
      }
      if (this._tooltip && map.hasLayer(this._tooltip)) {
        map.removeLayer(this._tooltip);
      }
      if (this._canvas && this._canvas.parentNode) {
        this._canvas.parentNode.removeChild(this._canvas);
      }
      map.off('moveend zoomend resize viewreset', this._redraw, this);
      map.off('zoom', this._onZoom, this);
      map.off('zoomanim', this._animateZoom, this);
      map.off('mousemove', this._onMouseMove, this);
      map.off('mouseout', this._onMouseOut, this);
      map.off('click', this._onMapClick, this);
      if (map.getContainer()) {
        map.getContainer().style.cursor = '';
      }
      this._map = null;
      this._canvas = null;
      this._ctx = null;
      this._renderedPins = [];
      this._drawnCenter = null;
      this._drawnZoom = null;
      this._drawnTopLeft = null;
    },

    // Exact Leaflet 1.9.4 L.Renderer._updateTransform math so pins stay 100% pixel-locked
    // to map tiles during every single frame of zoom in, zoom out, and pinch-zoom!
    _updateTransform: function (center, zoom) {
      if (!this._map || !this._canvas || this._drawnZoom === null || !this._drawnCenter || !this._drawnTopLeft) {
        return;
      }
      const scale = this._map.getZoomScale(zoom, this._drawnZoom);
      const viewHalf = this._map.getSize().multiplyBy(0.5);
      const currentCenterPoint = this._map.project(this._drawnCenter, zoom);
      const destCenterPoint = this._map.project(center, zoom);
      const centerOffset = destCenterPoint.subtract(currentCenterPoint);
      const topLeftOffset = viewHalf
        .multiplyBy(-scale)
        .add(this._drawnTopLeft)
        .add(viewHalf)
        .subtract(centerOffset);
      L.DomUtil.setTransform(this._canvas, topLeftOffset, scale);
    },

    _onZoom: function () {
      if (!this._map) return;
      this._updateTransform(this._map.getCenter(), this._map.getZoom());
    },

    _animateZoom: function (e) {
      if (!this._map || !e) return;
      this._updateTransform(e.center, e.zoom);
    },

    _hitTest: function (cx, cy, extraPad = 4) {
      const pins = this._renderedPins;
      let best = null;
      let bestDistSq = Infinity;
      // Iterate in reverse so top-most drawn pins (including selected) win first
      for (let i = pins.length - 1; i >= 0; i--) {
        const p = pins[i];
        const r = Math.max(9, p.halfSize + extraPad);
        const dx = cx - p.cx;
        const dy = cy - p.cy;
        const dSq = dx * dx + dy * dy;
        if (dSq <= r * r && dSq < bestDistSq) {
          bestDistSq = dSq;
          best = p;
        }
      }
      return best;
    },

    _onMouseMove: function (e) {
      this._pendingMouseEvent = e;
      if (this._hoverRaf) return;
      this._hoverRaf = requestAnimationFrame(() => {
        this._hoverRaf = null;
        const ev = this._pendingMouseEvent;
        if (!ev || !this._map) return;
        const pt = ev.containerPoint;
        const hit = this._hitTest(pt.x, pt.y, 4);
        const container = this._map.getContainer();
        if (hit) {
          if (container) container.style.cursor = 'pointer';
          if (this._hoveredClinicId !== hit.clinic.id) {
            this._hoveredClinicId = hit.clinic.id;
            const html = getTooltipHtml ? getTooltipHtml(hit.clinic) : (hit.clinic.name?.en || '');
            const latlng = this._map.containerPointToLatLng([hit.cx, hit.cy]);
            this._tooltip.setLatLng(latlng).setContent(html);
            if (!this._map.hasLayer(this._tooltip)) {
              this._tooltip.addTo(this._map);
            }
          }
        } else {
          if (container) container.style.cursor = '';
          if (this._hoveredClinicId !== null) {
            this._hoveredClinicId = null;
            if (this._tooltip && this._map.hasLayer(this._tooltip)) {
              this._map.removeLayer(this._tooltip);
            }
          }
        }
      });
    },

    _onMouseOut: function () {
      if (!this._map) return;
      if (this._map.getContainer()) {
        this._map.getContainer().style.cursor = '';
      }
      this._hoveredClinicId = null;
      if (this._tooltip && this._map.hasLayer(this._tooltip)) {
        this._map.removeLayer(this._tooltip);
      }
    },

    _onMapClick: function (e) {
      if (!this._map || !e || !e.containerPoint) return;
      const hit = this._hitTest(e.containerPoint.x, e.containerPoint.y, 7);
      if (hit && onSelectClinic) {
        onSelectClinic(hit.clinic);
      }
    },

    _redraw: function () {
      const map = this._map;
      const canvas = this._canvas;
      const ctx = this._ctx;
      if (!map || !canvas || !ctx || map._animatingZoom) return;

      const size = map.getSize();
      if (!size || size.x <= 0 || size.y <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const topLeft = map.containerPointToLayerPoint([0, 0]);
      // Explicitly reset transform to scale(1) at exact topLeft and record reference state for _updateTransform
      L.DomUtil.setTransform(canvas, topLeft, 1);
      this._drawnTopLeft = topLeft;
      this._drawnCenter = map.getCenter();
      this._drawnZoom = map.getZoom();

      if (this._lastWidth !== size.x || this._lastHeight !== size.y || this._lastDpr !== dpr) {
        canvas.width = Math.round(size.x * dpr);
        canvas.height = Math.round(size.y * dpr);
        canvas.style.width = `${size.x}px`;
        canvas.style.height = `${size.y}px`;
        this._lastWidth = size.x;
        this._lastHeight = size.y;
        this._lastDpr = dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size.x, size.y);

      const clinics = this._clinics;
      if (!clinics || clinics.length === 0) {
        this._renderedPins = [];
        return;
      }

      const currentZoom = map.getZoom();
      const bounds = map.getBounds().pad(0.15);
      const south = bounds.getSouth();
      const north = bounds.getNorth();
      const west = bounds.getWest();
      const east = bounds.getEast();
      const spanLng = east - west;
      const fullWorldLng = spanLng >= 350;

      // 1. Fast O(N) viewport culling: ONLY layout & draw pins actually visible on screen!
      const visible = [];
      const pts = [];
      for (let i = 0; i < clinics.length; i++) {
        const c = clinics[i];
        const lat = c.lat;
        const lng = c.lng;
        if (typeof lat !== 'number' || typeof lng !== 'number') continue;
        if (lat < south || lat > north) continue;
        if (!fullWorldLng) {
          // Handle Leaflet wrapped longitudes cleanly
          let inLng = lng >= west && lng <= east;
          if (!inLng && (west < -180 || east > 180)) {
            inLng = (lng + 360 >= west && lng + 360 <= east) || (lng - 360 >= west && lng - 360 <= east);
          }
          if (!inLng) continue;
        }
        const cp = map.latLngToContainerPoint([lat, lng]);
        if (cp.x < -36 || cp.x > size.x + 36 || cp.y < -36 || cp.y > size.y + 36) continue;
        visible.push(c);
        pts.push({ x: cp.x, y: cp.y, origX: cp.x, origY: cp.y });
      }

      const n = visible.length;
      if (n === 0) {
        this._renderedPins = [];
        return;
      }

      const MAX_PIN_PX = currentZoom <= 3 ? 15.0 : currentZoom <= 5 ? 18.5 : currentZoom <= 7 ? 21.0 : 23.5;
      const MIN_PIN_PX = currentZoom <= 3 ? 6.2 : currentZoom <= 5 ? 7.4 : currentZoom <= 7 ? 8.6 : 10.0;
      const basePinPx = currentZoom <= 3 ? 8.4 : currentZoom <= 5 ? 11.0 : currentZoom <= 7 ? 13.6 : 16.2;
      const sizes = new Array(n).fill(basePinPx);

      // 2. Local Sunflower Unbundling & Non-Overlapping Relaxation ONLY when zoomed in / manageable visible pin count
      //    (keeps city/state views fanned out & crisp in <1ms, and keeps global zoom-out 100% instant at 60 FPS!)
      if (n <= 900 && currentZoom >= 5) {
        const cityGroups = new Map();
        for (let i = 0; i < n; i++) {
          const ci = visible[i];
          const key = `${Math.round(ci.lat / 0.08)}_${Math.round(ci.lng / 0.08)}`;
          let grp = cityGroups.get(key);
          if (!grp) {
            grp = [];
            cityGroups.set(key, grp);
          }
          grp.push(i);
        }

        const GOLDEN_ANGLE = 2.399963229728653;
        const spiralStepPx = Math.max(MIN_PIN_PX * 0.92, basePinPx * 0.76);

        for (const grp of cityGroups.values()) {
          const k = grp.length;
          if (k <= 1) continue;
          let cx = 0;
          let cy = 0;
          for (let m = 0; m < k; m++) {
            cx += pts[grp[m]].origX;
            cy += pts[grp[m]].origY;
          }
          cx /= k;
          cy /= k;

          // Sample cap so even a huge city stays O(k) fast
          let minInternalPx = Infinity;
          const checkCap = Math.min(k, 25);
          for (let a = 0; a < checkCap; a++) {
            for (let b = a + 1; b < checkCap; b++) {
              const d = Math.hypot(
                pts[grp[a]].origX - pts[grp[b]].origX,
                pts[grp[a]].origY - pts[grp[b]].origY
              );
              if (d < minInternalPx) minInternalPx = d;
            }
          }

          if (minInternalPx < basePinPx * 1.15) {
            if (k === 2) {
              const i0 = grp[0];
              const i1 = grp[1];
              const dx = pts[i1].origX - pts[i0].origX;
              const dy = pts[i1].origY - pts[i0].origY;
              const d = Math.hypot(dx, dy);
              const angle = d > 0.2 ? Math.atan2(dy, dx) : 0.35;
              const sep = spiralStepPx * 0.62;
              pts[i0].x = cx - Math.cos(angle) * sep;
              pts[i0].y = cy - Math.sin(angle) * sep;
              pts[i1].x = cx + Math.cos(angle) * sep;
              pts[i1].y = cy + Math.sin(angle) * sep;
            } else {
              grp.sort((a, b) => {
                const ca = visible[a];
                const cb = visible[b];
                return ca.lat !== cb.lat ? cb.lat - ca.lat : ca.lng - cb.lng;
              });
              const blend = Math.max(0, Math.min(1, (basePinPx * 1.15 - minInternalPx) / (basePinPx * 1.15)));
              for (let m = 0; m < k; m++) {
                const idx = grp[m];
                const r = spiralStepPx * 0.68 * Math.sqrt(m + 0.5);
                const theta = m * GOLDEN_ANGLE;
                pts[idx].x = pts[idx].origX * (1 - blend) + (cx + r * Math.cos(theta)) * blend;
                pts[idx].y = pts[idx].origY * (1 - blend) + (cy + r * Math.sin(theta)) * blend;
              }
            }
          }
        }

        // Fast 3-iteration spatial-hash relaxation on visible pins only
        const gridCellPx = MAX_PIN_PX * 1.7;
        for (let iter = 0; iter < 3; iter++) {
          const spGrid = new Map();
          for (let i = 0; i < n; i++) {
            const key = `${Math.floor(pts[i].x / gridCellPx)}_${Math.floor(pts[i].y / gridCellPx)}`;
            let cell = spGrid.get(key);
            if (!cell) {
              cell = [];
              spGrid.set(key, cell);
            }
            cell.push(i);
          }
          for (let i = 0; i < n; i++) {
            const gx = Math.floor(pts[i].x / gridCellPx);
            const gy = Math.floor(pts[i].y / gridCellPx);
            for (let ox = -1; ox <= 1; ox++) {
              for (let oy = -1; oy <= 1; oy++) {
                const cell = spGrid.get(`${gx + ox}_${gy + oy}`);
                if (!cell) continue;
                for (let cIdx = 0; cIdx < cell.length; cIdx++) {
                  const j = cell[cIdx];
                  if (j <= i) continue;
                  const dx = pts[j].x - pts[i].x;
                  const dy = pts[j].y - pts[i].y;
                  const dist = Math.hypot(dx, dy);
                  const minDist = (sizes[i] + sizes[j]) * 0.48 + 1.1;
                  if (dist < minDist) {
                    sizes[i] = Math.max(MIN_PIN_PX, sizes[i] * 0.96);
                    sizes[j] = Math.max(MIN_PIN_PX, sizes[j] * 0.96);
                    const overlap = minDist - dist;
                    const ux = dist > 0.001 ? dx / dist : Math.cos((i * 7 + j * 13) % 360);
                    const uy = dist > 0.001 ? dy / dist : Math.sin((i * 7 + j * 13) % 360);
                    const push = overlap * 0.5;
                    pts[i].x -= ux * push;
                    pts[i].y -= uy * push;
                    pts[j].x += ux * push;
                    pts[j].y += uy * push;
                  }
                }
              }
            }
          }
        }
      }

      // 3. Ultra-fast O(N) density-aware sizing (single spatial-grid count pass: isolated pins stay larger, dense areas stay crisp!)
      const densityCellPx = MAX_PIN_PX * 1.4;
      const densityCounts = new Map();
      for (let i = 0; i < n; i++) {
        const key = `${Math.floor(pts[i].x / densityCellPx)}_${Math.floor(pts[i].y / densityCellPx)}`;
        densityCounts.set(key, (densityCounts.get(key) || 0) + 1);
      }

      // 4. Draw EVERY visible individual heart / cross sprite onto the Canvas in ~2-5 ms!
      const sprites = getPinSprites();
      const rendered = new Array(n);
      let selectedEntry = null;

      for (let i = 0; i < n; i++) {
        const clinic = visible[i];
        const isSelected = this._selectedId === clinic.id;
        const isSafeHaven = isSafeHavenFacility ? isSafeHavenFacility(clinic) : false;
        const isClinic = isClinicFacility ? isClinicFacility(clinic) : false;

        const key = `${Math.floor(pts[i].x / densityCellPx)}_${Math.floor(pts[i].y / densityCellPx)}`;
        const localDensity = densityCounts.get(key) || 1;
        const rawSize =
          localDensity === 1
            ? MAX_PIN_PX * 0.92
            : localDensity <= 3
              ? (basePinPx + MAX_PIN_PX) * 0.5
              : localDensity <= 8
                ? basePinPx
                : MIN_PIN_PX + (basePinPx - MIN_PIN_PX) * 0.35;

        const computedSize = rawSize * (isClinic ? 0.65 : 0.9);
        const sizePx = isSelected
          ? Math.max(isClinic ? 18 : 23, computedSize + (isClinic ? 5 : 7))
          : Math.max(isClinic ? 5.2 : 6.0, computedSize);
        const half = sizePx * 0.5;
        const cx = pts[i].x;
        const cy = pts[i].y;

        rendered[i] = { clinic, cx, cy, halfSize: half };

        if (isSelected) {
          selectedEntry = { sprite: isSafeHaven ? sprites.heartSelected : isClinic ? sprites.clinicSelected : sprites.hospitalSelected, cx, cy, sizePx, half };
          continue; // Draw selected pin cleanly on top after all other pins
        }

        const sprite = isSafeHaven ? sprites.heart : isClinic ? sprites.clinic : sprites.hospital;
        ctx.drawImage(sprite, cx - half, cy - half, sizePx, sizePx);
      }

      if (selectedEntry) {
        ctx.drawImage(
          selectedEntry.sprite,
          selectedEntry.cx - selectedEntry.half,
          selectedEntry.cy - selectedEntry.half,
          selectedEntry.sizePx,
          selectedEntry.sizePx
        );
      }

      this._renderedPins = rendered;
    }
  });

  return new PinCanvasLayer();
}
