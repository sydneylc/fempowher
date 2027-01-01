/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 *
 * Interactive 360-degree 3D viewer for OB/GYN procedure tools.
 * Zero external dependencies: native WebGL per-pixel Phong smooth shading
 * (100% silky-smooth brushed stainless steel, zero wireframe grids or facets)
 * with full mouse + touch drag rotation across all angles.
 */

import React, { useState, useRef, useEffect } from 'https://esm.sh/react@18.3.1';

const h = React.createElement;

function parseHexNorm(hex) {
  const c = String(hex || '#CBD5E1').replace('#', '');
  const f = c.length === 3 ? c[0] + c[0] + c[1] + c[1] + c[2] + c[2] : c.padEnd(6, '0');
  return [
    (parseInt(f.slice(0, 2), 16) || 200) / 255,
    (parseInt(f.slice(2, 4), 16) || 208) / 255,
    (parseInt(f.slice(4, 6), 16) || 220) / 255
  ];
}

// Quaternion helpers for smooth gimbal-free 360-degree rotation
function quatMultiply(a, b) {
  return [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]
  ];
}

function quatFromAxisAngle(ax, ay, az, rad) {
  const half = rad * 0.5;
  const s = Math.sin(half);
  const len = Math.hypot(ax, ay, az) || 1;
  return [(ax / len) * s, (ay / len) * s, (az / len) * s, Math.cos(half)];
}

function quatNormalize(q) {
  const len = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
}

function quatToMat4(q) {
  const [x, y, z, w] = q;
  const x2 = x + x, y2 = y + y, z2 = z + z;
  const xx = x * x2, xy = x * y2, xz = x * z2;
  const yy = y * y2, yz = y * z2, zz = z * z2;
  const wx = w * x2, wy = w * y2, wz = w * z2;
  return new Float32Array([
    1 - (yy + zz), xy + wz, xz - wy, 0,
    xy - wz, 1 - (xx + zz), yz + wx, 0,
    xz + wy, yz - wx, 1 - (xx + yy), 0,
    0, 0, 0, 1
  ]);
}

function makePerspectiveMat4(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0
  ]);
}

function makeDefaultQuat(toolId) {
  if (toolId === 'speculum') {
    const qy = quatFromAxisAngle(0, 1, 0, -0.56);
    const qx = quatFromAxisAngle(1, 0, 0, 0.22);
    return quatNormalize(quatMultiply(qx, qy));
  }
  if (toolId === 'uterine_sound') {
    const qz = quatFromAxisAngle(0, 0, 1, -0.22);
    const qy = quatFromAxisAngle(0, 1, 0, -0.55);
    const qx = quatFromAxisAngle(1, 0, 0, 0.14);
    return quatNormalize(quatMultiply(qx, quatMultiply(qy, qz)));
  }
  if (toolId === 'tenaculum') {
    const qy = quatFromAxisAngle(0, 1, 0, -0.24);
    const qx = quatFromAxisAngle(1, 0, 0, 0.08);
    return quatNormalize(quatMultiply(qx, qy));
  }
  if (toolId === 'iud_device') {
    const qy = quatFromAxisAngle(0, 1, 0, -0.16);
    const qx = quatFromAxisAngle(1, 0, 0, 0.08);
    return quatNormalize(quatMultiply(qx, qy));
  }
  if (toolId === 'medical_scissors') {
    const qz = quatFromAxisAngle(0, 0, 1, 0.16);
    const qy = quatFromAxisAngle(0, 1, 0, -0.16);
    const qx = quatFromAxisAngle(1, 0, 0, 0.10);
    return quatNormalize(quatMultiply(qx, quatMultiply(qy, qz)));
  }
  const qy = quatFromAxisAngle(0, 1, 0, -0.40);
  const qx = quatFromAxisAngle(1, 0, 0, 0.16);
  return quatNormalize(quatMultiply(qx, qy));
}

// Smooth vertex-normal geometry accumulator (positions, smooth vertex normals, vertex colors)
function createMeshBuilder() {
  return { pos: [], norm: [], col: [] };
}

function pushTri(mb, p0, n0, p1, n1, p2, n2, rgb) {
  mb.pos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
  mb.norm.push(n0[0], n0[1], n0[2], n1[0], n1[1], n1[2], n2[0], n2[1], n2[2]);
  mb.col.push(rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2]);
}

function computeTriNormal(a, b, c) {
  const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
  const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
  const nx = e1y * e2z - e1z * e2y;
  const ny = e1z * e2x - e1x * e2z;
  const nz = e1x * e2y - e1y * e2x;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

function addSmoothGridSurface(mb, grid, rgb, flipWinding = false) {
  const rows = grid.length;
  const cols = grid[0].length;
  // Compute averaged smooth per-vertex normals across adjacent quads -> 100% silky smooth!
  const vNorms = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => [0, 0, 0])
  );

  for (let i = 0; i < rows - 1; i++) {
    for (let j = 0; j < cols - 1; j++) {
      const p00 = grid[i][j];
      const p10 = grid[i + 1][j];
      const p11 = grid[i + 1][j + 1];
      const p01 = grid[i][j + 1];
      const nA = flipWinding ? computeTriNormal(p00, p01, p11) : computeTriNormal(p00, p10, p11);
      const nB = flipWinding ? computeTriNormal(p00, p11, p10) : computeTriNormal(p00, p11, p01);
      const nx = nA[0] + nB[0], ny = nA[1] + nB[1], nz = nA[2] + nB[2];
      [
        [i, j],
        [i + 1, j],
        [i + 1, j + 1],
        [i, j + 1]
      ].forEach(([ri, ci]) => {
        vNorms[ri][ci][0] += nx;
        vNorms[ri][ci][1] += ny;
        vNorms[ri][ci][2] += nz;
      });
    }
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const n = vNorms[i][j];
      const len = Math.hypot(n[0], n[1], n[2]) || 1;
      n[0] /= len; n[1] /= len; n[2] /= len;
    }
  }

  for (let i = 0; i < rows - 1; i++) {
    for (let j = 0; j < cols - 1; j++) {
      const p00 = grid[i][j], n00 = vNorms[i][j];
      const p10 = grid[i + 1][j], n10 = vNorms[i + 1][j];
      const p11 = grid[i + 1][j + 1], n11 = vNorms[i + 1][j + 1];
      const p01 = grid[i][j + 1], n01 = vNorms[i][j + 1];
      if (flipWinding) {
        pushTri(mb, p00, n00, p01, n01, p11, n11, rgb);
        pushTri(mb, p00, n00, p11, n11, p10, n10, rgb);
      } else {
        pushTri(mb, p00, n00, p10, n10, p11, n11, rgb);
        pushTri(mb, p00, n00, p11, n11, p01, n01, rgb);
      }
    }
  }
}

function addFlatQuad(mb, p0, p1, p2, p3, rgb) {
  const n = computeTriNormal(p0, p1, p2);
  pushTri(mb, p0, n, p1, n, p2, n, rgb);
  pushTri(mb, p0, n, p2, n, p3, n, rgb);
}

function addRoundedBox(mb, cx, cy, cz, sx, sy, sz, hex, transformFn = null) {
  const rgb = parseHexNorm(hex);
  const hx = sx / 2, hy = sy / 2, hz = sz / 2;
  const raw = [
    [cx - hx, cy - hy, cz - hz],
    [cx + hx, cy - hy, cz - hz],
    [cx + hx, cy + hy, cz - hz],
    [cx - hx, cy + hy, cz - hz],
    [cx - hx, cy - hy, cz + hz],
    [cx + hx, cy - hy, cz + hz],
    [cx + hx, cy + hy, cz + hz],
    [cx - hx, cy + hy, cz + hz]
  ];
  const v = transformFn ? raw.map(transformFn) : raw;
  addFlatQuad(mb, v[4], v[5], v[6], v[7], rgb);
  addFlatQuad(mb, v[1], v[0], v[3], v[2], rgb);
  addFlatQuad(mb, v[0], v[4], v[7], v[3], rgb);
  addFlatQuad(mb, v[5], v[1], v[2], v[6], rgb);
  addFlatQuad(mb, v[3], v[7], v[6], v[2], rgb);
  addFlatQuad(mb, v[0], v[1], v[5], v[4], rgb);
}

function addSmoothCylinder(mb, pA, pB, rA, rB, segs, hex, opts = {}) {
  const rgb = parseHexNorm(hex);
  const dx = pB[0] - pA[0], dy = pB[1] - pA[1], dz = pB[2] - pA[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / len, uy = dy / len, uz = dz / len;
  const ref = Math.abs(uy) < 0.85 ? [0, 1, 0] : [1, 0, 0];
  let vx = uy * ref[2] - uz * ref[1];
  let vy = uz * ref[0] - ux * ref[2];
  let vz = ux * ref[1] - uy * ref[0];
  const vLen = Math.hypot(vx, vy, vz) || 1;
  vx /= vLen; vy /= vLen; vz /= vLen;
  const wx = uy * vz - uz * vy;
  const wy = uz * vx - ux * vz;
  const wz = ux * vy - uy * vx;

  const ringA = [], ringB = [], nRing = [];
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const nx = vx * ca + wx * sa;
    const ny = vy * ca + wy * sa;
    const nz = vz * ca + wz * sa;
    nRing.push([nx, ny, nz]);
    ringA.push([pA[0] + nx * rA, pA[1] + ny * rA, pA[2] + nz * rA]);
    ringB.push([pB[0] + nx * rB, pB[1] + ny * rB, pB[2] + nz * rB]);
  }
  for (let i = 0; i < segs; i++) {
    pushTri(mb, ringA[i], nRing[i], ringA[i + 1], nRing[i + 1], ringB[i + 1], nRing[i + 1], rgb);
    pushTri(mb, ringA[i], nRing[i], ringB[i + 1], nRing[i + 1], ringB[i], nRing[i], rgb);
  }
  if (opts.capA !== false && rA > 0.005) {
    const nA = [-ux, -uy, -uz];
    for (let i = 0; i < segs; i++) {
      pushTri(mb, pA, nA, ringA[i + 1], nA, ringA[i], nA, rgb);
    }
  }
  if (opts.capB !== false && rB > 0.005) {
    const nB = [ux, uy, uz];
    for (let i = 0; i < segs; i++) {
      pushTri(mb, pB, nB, ringB[i], nB, ringB[i + 1], nB, rgb);
    }
  }
}

function addSmoothTorus(mb, cx, cy, cz, majorR, minorR, majorSegs, minorSegs, planeAxis, hex) {
  const rgb = parseHexNorm(hex);
  const grid = [];
  for (let i = 0; i <= majorSegs; i++) {
    const theta = (i / majorSegs) * Math.PI * 2;
    const ct = Math.cos(theta), st = Math.sin(theta);
    const row = [];
    for (let j = 0; j <= minorSegs; j++) {
      const phi = (j / minorSegs) * Math.PI * 2;
      const cp = Math.cos(phi), sp = Math.sin(phi);
      const r = majorR + minorR * cp;
      const x = planeAxis === 'xy' ? cx + r * ct : cx + minorR * sp;
      const y = cy + r * st;
      const z = planeAxis === 'xy' ? cz + minorR * sp : cz + r * ct;
      row.push([x, y, z]);
    }
    grid.push(row);
  }
  addSmoothGridSurface(mb, grid, rgb, false);
}

// Silky-smooth ellipsoid / rounded bulb primitive (for soft organic IUD tips & eyelets)
function addSmoothSphere(mb, cx, cy, cz, rx, ry, rz, latSegs, lonSegs, hex, rotZ = 0) {
  const rgb = parseHexNorm(hex);
  const czR = Math.cos(rotZ), szR = Math.sin(rotZ);
  const grid = [];
  for (let i = 0; i <= latSegs; i++) {
    const v = (i / latSegs) * Math.PI;
    const sv = Math.sin(v), cv = Math.cos(v);
    const row = [];
    for (let j = 0; j <= lonSegs; j++) {
      const u = (j / lonSegs) * Math.PI * 2;
      const lx = rx * sv * Math.cos(u);
      const ly = ry * cv;
      const lz = rz * sv * Math.sin(u);
      const gx = cx + lx * czR - ly * szR;
      const gy = cy + lx * szR + ly * czR;
      const gz = cz + lz;
      row.push([gx, gy, gz]);
    }
    grid.push(row);
  }
  addSmoothGridSurface(mb, grid, rgb, false);
}

// Silky-smooth curved tube swept along any 3D spline with parallel-transport framing (zero kinks or seams!)
function addSmoothTubeAlongCurve(mb, pts, radii, radialSegs, hex, capEnds = true) {
  if (!pts || pts.length < 2) return;
  const rgb = parseHexNorm(hex);
  const nPts = pts.length;
  const tangents = [];
  for (let i = 0; i < nPts; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(nPts - 1, i + 1)];
    const tx = next[0] - prev[0], ty = next[1] - prev[1], tz = next[2] - prev[2];
    const len = Math.hypot(tx, ty, tz) || 1;
    tangents.push([tx / len, ty / len, tz / len]);
  }
  // Initial normal frame
  const t0 = tangents[0];
  const ref = Math.abs(t0[2]) < 0.85 ? [0, 0, 1] : [0, 1, 0];
  let nx = t0[1] * ref[2] - t0[2] * ref[1];
  let ny = t0[2] * ref[0] - t0[0] * ref[2];
  let nz = t0[0] * ref[1] - t0[1] * ref[0];
  let nLen = Math.hypot(nx, ny, nz) || 1;
  nx /= nLen; ny /= nLen; nz /= nLen;

  const grid = [];
  for (let i = 0; i < nPts; i++) {
    const t = tangents[i];
    if (i > 0) {
      // Parallel-transport previous normal onto plane perpendicular to current tangent
      const dot = nx * t[0] + ny * t[1] + nz * t[2];
      nx -= dot * t[0]; ny -= dot * t[1]; nz -= dot * t[2];
      nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen; ny /= nLen; nz /= nLen;
    }
    const bx = t[1] * nz - t[2] * ny;
    const by = t[2] * nx - t[0] * nz;
    const bz = t[0] * ny - t[1] * nx;
    const r = Array.isArray(radii) ? radii[i] : radii;
    const p = pts[i];
    const row = [];
    for (let j = 0; j <= radialSegs; j++) {
      const a = (j / radialSegs) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      row.push([
        p[0] + (nx * ca + bx * sa) * r,
        p[1] + (ny * ca + by * sa) * r,
        p[2] + (nz * ca + bz * sa) * r
      ]);
    }
    grid.push(row);
  }
  addSmoothGridSurface(mb, grid, rgb, false);

  if (capEnds) {
    const r0 = Array.isArray(radii) ? radii[0] : radii;
    const r1 = Array.isArray(radii) ? radii[nPts - 1] : radii;
    if (r0 > 0.008) {
      addSmoothSphere(mb, pts[0][0], pts[0][1], pts[0][2], r0, r0, r0, 8, radialSegs, hex);
    }
    if (r1 > 0.008) {
      addSmoothSphere(mb, pts[nPts - 1][0], pts[nPts - 1][1], pts[nPts - 1][2], r1, r1, r1, 8, radialSegs, hex);
    }
  }
}

/**
 * Silky-smooth, anatomically accurate curved duckbill speculum blade:
 * - True medical aspect ratios (Graves gracefully wider & curvier, Pederson flat & narrow, Huffman extra-slender)
 * - Curvier duckbill middle (subtle waist + curved belly arch + gentle inward duckbill spoon curve)
 * - Smooth, broadly rounded semicircular ends on BOTH top & bottom bills (NEVER pointy!)
 * - Rounded rolled metal rim connecting outer and inner surfaces with zero grid or sharp seams
 */
function addSmoothDuckbillBlade(mb, cfg) {
  const {
    isUpper,
    length,
    waistHalfW,
    bulbHalfW,
    archDepth,
    bellyCurve,
    pivotX,
    pivotY,
    angleRad,
    outerHex,
    innerHex
  } = cfg;

  const uSteps = 34; // ultra-smooth length curve
  const vSteps = 22; // ultra-smooth curved duckbill trough
  const dir = isUpper ? 1 : -1;
  const cosA = Math.cos(angleRad);
  const sinA = Math.sin(angleRad);

  const transformLocal = (lx, ly, lz) => {
    const rx = lx * cosA - ly * sinA;
    const ry = lx * sinA + ly * cosA;
    return [pivotX + rx, pivotY + ry, lz];
  };

  const gridOut = [];
  const gridIn = [];
  const thickness = 0.044;

  // Compute duckbill width & longitudinal belly curve at parameter u (0 = rear collar, 1 = rounded tip)
  const evalProfile = (u) => {
    // 1. Sleek real-world duckbill width profile (smooth rounded semicircular tip, gentle waist):
    let w = waistHalfW;
    if (u < 0.22) {
      const t = u / 0.22;
      const collarW = waistHalfW * 1.06;
      w = collarW + (waistHalfW - collarW) * (0.5 - 0.5 * Math.cos(t * Math.PI));
    } else if (u < 0.78) {
      const t = (u - 0.22) / 0.56;
      const s = 0.5 - 0.5 * Math.cos(t * Math.PI);
      w = waistHalfW + (bulbHalfW - waistHalfW) * s;
    } else {
      // Smooth rounded semicircular duckbill end cap
      const t = (u - 0.78) / 0.22;
      const semi = Math.sqrt(Math.max(0.002, 1 - t * t));
      w = bulbHalfW * semi;
    }

    // 2. Straight longitudinal rim line so upper & lower bills lie 100% FLUSH edge-to-edge when closed!
    //    (Zero banana-bow gap in the middle; smooth subtle duckbill taper toward the rounded tip.)
    const yRim = dir * 0.012;

    // 3. Shallow, realistic cross-sectional dome that fades cleanly to 0 at the rounded nose
    const noseFade = u > 0.76 ? Math.sqrt(Math.max(0.04, 1 - Math.pow((u - 0.76) / 0.24, 2))) : 1;
    const arch = archDepth * (0.85 + 0.15 * Math.sin(u * Math.PI)) * noseFade;

    return { w, yCenter: yRim, arch };
  };

  for (let iu = 0; iu <= uSteps; iu++) {
    const u = iu / uSteps;
    const xLocal = -u * length;
    const { w, yCenter, arch } = evalProfile(u);

    const rowOut = [];
    const rowIn = [];
    for (let iv = 0; iv <= vSteps; iv++) {
      const v = (iv / vSteps) * 2 - 1; // -1..+1 across width
      const zLocal = v * w;
      const archCurve = Math.cos(v * Math.PI * 0.5);
      const yBase = yCenter + dir * arch * archCurve;
      // Smoothly bevel thickness to 0 right at very tip nose so the outer & inner shells meet seamlessly
      const tEdge = u > 0.96 ? (1 - (u - 0.96) / 0.04) * thickness : thickness;
      rowOut.push(transformLocal(xLocal, yBase + dir * tEdge * 0.5, zLocal));
      rowIn.push(transformLocal(xLocal, yBase - dir * tEdge * 0.5, zLocal));
    }
    gridOut.push(rowOut);
    gridIn.push(rowIn);
  }

  const outRgb = parseHexNorm(outerHex);
  const inRgb = parseHexNorm(innerHex);
  const rimRgb = parseHexNorm('#D8E0EA');

  // Silky-smooth outer & inner curved surfaces (averaged per-vertex normals!)
  addSmoothGridSurface(mb, gridOut, outRgb, !isUpper);
  addSmoothGridSurface(mb, gridIn, inRgb, isUpper);

  // Smooth rounded left & right side rims closing blade thickness cleanly
  const leftRim = [];
  const rightRim = [];
  for (let iu = 0; iu <= uSteps; iu++) {
    leftRim.push([gridOut[iu][0], gridIn[iu][0]]);
    rightRim.push([gridIn[iu][vSteps], gridOut[iu][vSteps]]);
  }
  addSmoothGridSurface(mb, leftRim, rimRgb, !isUpper);
  addSmoothGridSurface(mb, rightRim, rimRgb, !isUpper);
}

function buildToolMesh(toolId, opts = {}) {
  const mb = createMeshBuilder();

  if (toolId === 'speculum') {
    const sizeId = opts.speculumSize || 'graves';
    const openFrac = Math.max(0, Math.min(1, Number(opts.bladeOpen ?? 0.36)));

    // Realistic sleek medical speculum proportions:
    // Straight longitudinal bills that nest 100% FLUSH together when closed for smooth insertion!
    // - Huffman / Pediatric: extra-slender shorter flat bills with rounded tips
    // - Pederson: flat, narrow sleek bills with rounded tips
    // - Long Pederson: same flat, narrow sleek blades as Pederson, extended in length
    // - Graves: wider, curved blades with smooth rounded tips
    const dims =
      sizeId === 'pederson'
        ? { length: 2.12, waistHalfW: 0.21, bulbHalfW: 0.23, archDepth: 0.055, bellyCurve: 0, cxOff: 0.34 }
        : sizeId === 'long_pederson'
          ? { length: 2.62, waistHalfW: 0.21, bulbHalfW: 0.23, archDepth: 0.055, bellyCurve: 0, cxOff: 0.56 }
          : sizeId === 'huffman'
            ? { length: 1.98, waistHalfW: 0.145, bulbHalfW: 0.16, archDepth: 0.045, bellyCurve: 0, cxOff: 0.32 }
            : { length: 2.16, waistHalfW: 0.28, bulbHalfW: 0.33, archDepth: 0.095, bellyCurve: 0, cxOff: 0.34 };

    const cxOff = dims.cxOff;
    const cyOff = 0.22;

    const steelBright = '#E6ECF3';
    const steelMid = '#C8D2DE';
    const steelInner = '#9AA7B8';

    // At openFrac = 0, both blades sit 100% FLUSH edge-to-edge into one sleek closed speculum!
    // As openFrac increases (0..1), a real speculum opens BOTH by:
    //   1. Elevating the upper blade vertically along the open-center side yoke tracks (opening the
    //      rear viewing window WIDE so the clinician can clearly look straight through to the cervix), AND
    //   2. Tilting the blades open toward the distal tips inside the vaginal canal.
    const upperLift = openFrac * (sizeId === 'huffman' ? 0.42 : sizeId === 'graves' ? 0.60 : 0.52);
    const lowerDrop = openFrac * (sizeId === 'huffman' ? 0.10 : sizeId === 'graves' ? 0.16 : 0.13);
    const upperAngle = -openFrac * 0.22;
    const lowerAngle = openFrac * 0.08;

    const upperBaseY = 0.145 + cyOff + upperLift;
    const lowerBaseY = 0.105 + cyOff - lowerDrop;

    addSmoothDuckbillBlade(mb, {
      isUpper: true,
      length: dims.length,
      waistHalfW: dims.waistHalfW,
      bulbHalfW: dims.bulbHalfW,
      archDepth: dims.archDepth,
      bellyCurve: dims.bellyCurve,
      pivotX: 0.44 + cxOff,
      pivotY: upperBaseY,
      angleRad: upperAngle,
      outerHex: steelBright,
      innerHex: steelInner
    });

    addSmoothDuckbillBlade(mb, {
      isUpper: false,
      length: dims.length,
      waistHalfW: dims.waistHalfW,
      bulbHalfW: dims.bulbHalfW,
      archDepth: dims.archDepth,
      bellyCurve: dims.bellyCurve,
      pivotX: 0.44 + cxOff,
      pivotY: lowerBaseY,
      angleRad: lowerAngle,
      outerHex: steelMid,
      innerHex: '#8796AA'
    });

    // Open-center rear U-yoke frame (100% HOLLOW & UNOBSTRUCTED in the center so you can look
    // straight down the opened blades from the clinician's end to the cervix!)
    const yokeHalfZ = dims.waistHalfW + 0.095;
    const px = 0.47 + cxOff;
    const yokeBottomY = lowerBaseY - dims.archDepth - 0.16;
    const yokeTrackTopY = Math.max(upperBaseY + dims.archDepth + 0.14, 0.56 + cyOff);

    // Left & right vertical open side-yoke rails (strictly on outer sides ±yokeHalfZ, zero center bar!)
    addSmoothCylinder(mb, [px, yokeTrackTopY, -yokeHalfZ], [px + 0.04, yokeBottomY, -yokeHalfZ], 0.056, 0.062, 16, steelMid);
    addSmoothCylinder(mb, [px, yokeTrackTopY, yokeHalfZ], [px + 0.04, yokeBottomY, yokeHalfZ], 0.056, 0.062, 16, steelMid);

    // Bottom saddle bridge strictly BELOW the lower blade (never blocking the viewing opening!)
    addSmoothCylinder(mb, [px + 0.04, yokeBottomY, -yokeHalfZ], [px + 0.04, yokeBottomY, yokeHalfZ], 0.066, 0.066, 16, steelMid);
    // Short lower blade side attachment tabs from lower blade edges to outer rails
    addSmoothCylinder(mb, [px - 0.03, lowerBaseY - 0.02, -dims.waistHalfW], [px + 0.01, lowerBaseY - 0.04, -yokeHalfZ], 0.042, 0.046, 14, steelMid);
    addSmoothCylinder(mb, [px - 0.03, lowerBaseY - 0.02, dims.waistHalfW], [px + 0.01, lowerBaseY - 0.04, yokeHalfZ], 0.042, 0.046, 14, steelMid);

    // Upper blade rear side-collar arms + raised top arch strictly ABOVE the upper blade (zero center obstruction!)
    const upperArchTopY = upperBaseY + dims.archDepth + 0.20;
    addSmoothCylinder(mb, [px - 0.03, upperBaseY + 0.02, -dims.waistHalfW], [px, upperBaseY + 0.04, -yokeHalfZ], 0.042, 0.048, 14, steelBright);
    addSmoothCylinder(mb, [px - 0.03, upperBaseY + 0.02, dims.waistHalfW], [px, upperBaseY + 0.04, yokeHalfZ], 0.042, 0.048, 14, steelBright);
    addSmoothCylinder(mb, [px, upperBaseY + 0.04, -yokeHalfZ], [px + 0.03, upperArchTopY, -yokeHalfZ * 0.56], 0.048, 0.048, 16, steelBright);
    addSmoothCylinder(mb, [px + 0.03, upperArchTopY, -yokeHalfZ * 0.56], [px + 0.03, upperArchTopY, yokeHalfZ * 0.56], 0.048, 0.048, 16, steelBright);
    addSmoothCylinder(mb, [px + 0.03, upperArchTopY, yokeHalfZ * 0.56], [px, upperBaseY + 0.04, yokeHalfZ], 0.048, 0.048, 16, steelBright);

    // Exterior-only side pivot screws on left & right outer cheeks (NEVER crossing through the open viewing tunnel!)
    addSmoothCylinder(mb, [px, upperBaseY + 0.04, -yokeHalfZ - 0.075], [px, upperBaseY + 0.04, -yokeHalfZ + 0.015], 0.052, 0.052, 16, '#EDF2F7');
    addSmoothCylinder(mb, [px, upperBaseY + 0.04, yokeHalfZ - 0.015], [px, upperBaseY + 0.04, yokeHalfZ + 0.075], 0.052, 0.052, 16, '#EDF2F7');

    // Smooth contoured downward grip handle extending cleanly below the bottom saddle
    const handleCenterY = yokeBottomY - 0.62;
    addRoundedBox(mb, px + 0.05, handleCenterY, 0, 0.15, 1.18, 0.19, steelMid);
    addSmoothCylinder(mb, [px + 0.05, yokeBottomY - 1.21, -0.065], [px + 0.05, yokeBottomY - 1.21, 0.065], 0.088, 0.088, 16, steelBright);

    // Front thumb lever arm attached cleanly below the lower blade (never crossing the viewing window)
    const leverTilt = -0.10 - openFrac * 0.22;
    const lx0 = px - 0.18;
    const ly0 = yokeBottomY - 0.04;
    const leverRot = ([x, y, z]) => {
      const dx = x - lx0, dy = y - ly0;
      return [
        lx0 + dx * Math.cos(leverTilt) - dy * Math.sin(leverTilt),
        ly0 + dx * Math.sin(leverTilt) + dy * Math.cos(leverTilt),
        z
      ];
    };
    addRoundedBox(mb, lx0, yokeBottomY - 0.44, 0, 0.11, 0.82, 0.15, steelBright, leverRot);

    // Rear angled adjustment screw rod + smooth round thumb nut strictly BELOW the open viewing window
    const screwStartY = yokeBottomY - 0.14;
    addSmoothCylinder(mb, [px - 0.02, screwStartY, 0], [px + 0.78, screwStartY - 0.30, 0], 0.038, 0.038, 16, '#64748B');
    addSmoothCylinder(mb, [px + 0.38, screwStartY - 0.15, 0], [px + 0.50, screwStartY - 0.20, 0], 0.165, 0.165, 24, '#D8E0EA');
    addSmoothCylinder(mb, [px + 0.74, screwStartY - 0.28, 0], [px + 0.82, screwStartY - 0.32, 0], 0.050, 0.042, 16, '#475569');
    return mb;
  }

  if (toolId === 'tenaculum') {
    // Sleek Schroeder single-tooth tenaculum forceps:
    // - Flush flat rectangular box-lock joint (ZERO circular pivot or screw!)
    // - Long slender tapering shafts
    // - Sharply bent inward-curving opposing single-tooth pointed tips
    // - Interlocking serrated ratchet catch + outward surgical finger rings
    const steelBright = '#E6ECF3';
    const steelMid = '#CBD5E1';
    const steelTip = '#94A3B8';

    // 1. Sleek flush rectangular box-lock joint where both halves cross cleanly
    addRoundedBox(mb, 0, 0.28, 0, 0.165, 0.36, 0.072, steelBright);
    // Subtle diagonal transition shoulders where upper prongs & lower shanks emerge flush from box-lock
    addSmoothCylinder(mb, [-0.045, 0.43, -0.012], [-0.072, 0.56, -0.008], 0.040, 0.036, 16, steelBright, { capA: false, capB: false });
    addSmoothCylinder(mb, [0.045, 0.43, 0.012], [0.072, 0.56, 0.008], 0.040, 0.036, 16, steelMid, { capA: false, capB: false });
    addSmoothCylinder(mb, [-0.048, 0.13, 0.012], [-0.088, -0.06, 0.008], 0.042, 0.038, 16, steelMid, { capA: false, capB: false });
    addSmoothCylinder(mb, [0.048, 0.13, -0.012], [0.088, -0.06, -0.008], 0.042, 0.038, 16, steelBright, { capA: false, capB: false });

    // 2. Slender upper jaws rising straight & sleek from box-lock, making a crisp tight ~90-degree
    // rounded bend straight inward into smoothly tapered opposing single-tooth pointed tips
    // (one continuous silky-smooth spline tube, zero seams or bulbous loops!)
    const buildUpperProng = (sideSign, shaftColor) => {
      const s = sideSign;
      const zOff = sideSign < 0 ? -0.005 : 0.005;
      const pts = [];
      const radii = [];

      // Straight slender tapering prong rising from box-lock to outer bend shoulder
      const shaftSegs = 12;
      for (let i = 0; i <= shaftSegs; i++) {
        const t = i / shaftSegs;
        pts.push([s * (0.068 + t * 0.192), 0.52 + t * 0.98, zOff]);
        radii.push(0.036 - t * 0.009);
      }

      // Tight smooth rounded ~90-degree elbow bend turning sharply inward (cubic Bezier)
      const b0 = [s * 0.260, 1.500, zOff];
      const b1 = [s * 0.278, 1.588, zOff];
      const b2 = [s * 0.258, 1.622, zOff];
      const b3 = [s * 0.188, 1.608, zOff];
      const bendSegs = 10;
      for (let i = 1; i <= bendSegs; i++) {
        const t = i / bendSegs;
        const u = 1 - t;
        pts.push([
          u * u * u * b0[0] + 3 * u * u * t * b1[0] + 3 * u * t * t * b2[0] + t * t * t * b3[0],
          u * u * u * b0[1] + 3 * u * u * t * b1[1] + 3 * u * t * t * b2[1] + t * t * t * b3[1],
          zOff
        ]);
        radii.push(0.027 - t * 0.006);
      }

      // Straight-curved needle-tapered single tooth pointing cleanly across toward the opposing tip
      const tipSegs = 10;
      for (let i = 1; i <= tipSegs; i++) {
        const t = i / tipSegs;
        const x = s * (0.188 - t * 0.156); // stops at ±0.032 leaving a crisp visible gap between opposing points
        const y = 1.608 - t * 0.044 - t * t * 0.014;
        pts.push([x, y, zOff]);
        radii.push(Math.max(0.0022, 0.021 * Math.pow(1 - t, 1.05)));
      }

      addSmoothTubeAlongCurve(mb, pts, radii, 18, shaftColor, false);
    };
    buildUpperProng(-1, steelBright);
    buildUpperProng(1, steelMid);

    // 3. Long slender straight-tapering lower shanks flaring to the ratchet & finger rings
    const buildLowerShank = (sideSign, shaftColor) => {
      const s = sideSign;
      const zOff = sideSign < 0 ? 0.006 : -0.006;
      const pts = [
        { p: [s * 0.088, -0.06, zOff], r: 0.038 },
        { p: [s * 0.152, -0.44, zOff], r: 0.036 },
        { p: [s * 0.215, -0.82, zOff], r: 0.035 },
        { p: [s * 0.278, -1.16, zOff], r: 0.035 },
        // Curved neck smoothly flowing outward into the surgical finger ring
        { p: [s * 0.325, -1.24, zOff], r: 0.036 },
        { p: [s * 0.405, -1.28, zOff], r: 0.036 }
      ];
      for (let i = 0; i < pts.length - 1; i++) {
        addSmoothCylinder(mb, pts[i].p, pts[i + 1].p, pts[i].r, pts[i + 1].r, 16, shaftColor, {
          capA: false,
          capB: false
        });
      }
      // Smooth outward surgical finger ring
      addSmoothTorus(mb, s * 0.56, -1.42, zOff, 0.215, 0.038, 28, 14, 'xy', shaftColor);
    };
    buildLowerShank(-1, steelMid);
    buildLowerShank(1, steelBright);

    // 4. Interlocking serrated ratchet catch right between lower shanks above the finger rings
    addRoundedBox(mb, -0.145, -1.18, 0.014, 0.25, 0.056, 0.036, steelMid);
    addRoundedBox(mb, 0.145, -1.18, -0.014, 0.25, 0.056, 0.036, steelBright);
    // Tiny stepped locking teeth along the ratchet bars
    [-0.19, -0.13, -0.07].forEach((tx) => {
      addRoundedBox(mb, tx, -1.15, 0.014, 0.022, 0.036, 0.042, '#94A3B8');
    });
    [0.07, 0.13, 0.19].forEach((tx) => {
      addRoundedBox(mb, tx, -1.21, -0.014, 0.022, 0.036, 0.042, '#94A3B8');
    });
    return mb;
  }

  if (toolId === 'uterine_sound') {
    // Sleek, slender single-piece metallic Simpson Uterine Sound (thin graduated probe, slim handle, dainty rounded tip!)
    const steelLight = '#E6ECF3';
    const steelMid = '#CBD5E1';
    const steelDark = '#94A3B8';

    // Slim, smooth flat finger-grip handle (not bulky!)
    addRoundedBox(mb, 0, -1.06, 0, 0.145, 0.58, 0.042, steelLight);
    addSmoothSphere(mb, 0, -1.35, 0, 0.072, 0.034, 0.024, 10, 16, steelLight);
    [-1.22, -1.08, -0.94].forEach((gy) => {
      addRoundedBox(mb, 0, gy, 0.024, 0.10, 0.018, 0.008, steelDark);
      addRoundedBox(mb, 0, gy, -0.024, 0.10, 0.018, 0.008, steelDark);
    });

    // Continuous silky-smooth tapered neck + slender curved stainless-steel probe rod
    const rodPts = [];
    const rodRadii = [];
    const rodSteps = 30;
    for (let i = 0; i <= rodSteps; i++) {
      const t = i / rodSteps;
      const y = -0.78 + t * 2.18; // -0.78 up to +1.40
      const curveT = Math.max(0, (t - 0.36) / 0.64);
      const x = Math.pow(curveT, 2.0) * 0.32;
      const z = Math.pow(curveT, 1.8) * 0.06;
      // Smooth slim taper from handle junction (0.046) right into delicate 3mm-style probe (0.027 -> 0.020)
      const r = t < 0.14
        ? 0.046 - (t / 0.14) * 0.019
        : 0.027 - ((t - 0.14) / 0.86) * 0.007;
      rodPts.push([x, y, z]);
      rodRadii.push(r);
    }
    addSmoothTubeAlongCurve(mb, rodPts, rodRadii, 18, steelLight, false);

    // Subtle fine flush centimeter graduation rings along the slender curved rod
    [9, 13, 17, 21, 24, 27].forEach((idx) => {
      const pA = rodPts[idx];
      const pB = rodPts[idx + 1];
      const midA = [pA[0] + (pB[0] - pA[0]) * 0.25, pA[1] + (pB[1] - pA[1]) * 0.25, pA[2] + (pB[2] - pA[2]) * 0.25];
      const midB = [pA[0] + (pB[0] - pA[0]) * 0.55, pA[1] + (pB[1] - pA[1]) * 0.55, pA[2] + (pB[2] - pA[2]) * 0.55];
      const rBand = rodRadii[idx] + 0.0025;
      addSmoothCylinder(mb, midA, midB, rBand, rBand, 16, '#475569', { capA: false, capB: false });
    });

    // Dainty, smooth rounded olive tip
    const tipBase = rodPts[rodSteps];
    const prevPt = rodPts[rodSteps - 1];
    const tdx = tipBase[0] - prevPt[0], tdy = tipBase[1] - prevPt[1], tdz = tipBase[2] - prevPt[2];
    const tLen = Math.hypot(tdx, tdy, tdz) || 1;
    const tipCenter = [
      tipBase[0] + (tdx / tLen) * 0.032,
      tipBase[1] + (tdy / tLen) * 0.032,
      tipBase[2] + (tdz / tLen) * 0.032
    ];
    const tipAngle = Math.atan2(tdy, tdx) - Math.PI * 0.5;
    addSmoothSphere(mb, tipCenter[0], tipCenter[1], tipCenter[2], 0.034, 0.046, 0.034, 14, 18, '#F8FAFC', tipAngle);
    return mb;
  }

  if (toolId === 'insertion_tube') {
    addSmoothCylinder(mb, [0, -0.35, 0], [0, 1.45, 0], 0.10, 0.09, 24, '#BAE6FD');
    addSmoothCylinder(mb, [0, 0.95, 0], [0, 1.48, 0], 0.055, 0.045, 16, '#FFFFFF');
    addRoundedBox(mb, 0, 0.45, 0, 0.56, 0.16, 0.26, '#0284C7');
    addRoundedBox(mb, 0, -0.95, 0, 0.44, 1.15, 0.22, '#FEF08A');
    addRoundedBox(mb, 0, -0.82, 0.13, 0.24, 0.38, 0.10, '#0284C7');
    addSmoothTorus(mb, 0, -1.66, 0, 0.22, 0.055, 24, 12, 'xy', '#FDE047');
    return mb;
  }

  if (toolId === 'iud_device') {
    const isCopper = opts.iudVariant === 'copper';
    // Soft pearl-white polyethylene frame (matches real Mirena/Kyleena & Copper IUDs: zero sharp corners!)
    const pearlWhite = '#F4F2EE';
    const sleeveCream = '#F1ECE0';
    const warmCopper = '#C96F3B';
    const stringCol = isCopper ? '#5C88B8' : '#7A6860';

    // Cubic Bezier helper for smooth graceful arched T-arms
    const cubicPt = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
        u * u * u * p0[2] + 3 * u * u * t * p1[2] + 3 * u * t * t * p2[2] + t * t * t * p3[2]
      ];
    };

    // Left & Right smoothly arched flexible arms sweeping softly from the central neck to rounded teardrop bulbs
    [-1, 1].forEach((side) => {
      const armPts = [];
      const armRadii = [];
      const segs = 26;
      const p0 = [0, 0.62, 0];
      const p1 = [side * 0.03, 1.04, 0];
      const p2 = [side * 0.48, 1.12, 0];
      const p3 = [side * 0.96, 0.86, 0];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        armPts.push(cubicPt(p0, p1, p2, p3, t));
        // Soft slight taper along the slender flexible arm, then gently flaring into the rounded teardrop tip
        const r = t < 0.82 ? 0.058 - t * 0.011 : 0.049 + ((t - 0.82) / 0.18) * 0.022;
        armRadii.push(r);
      }
      addSmoothTubeAlongCurve(mb, armPts, armRadii, 18, pearlWhite, false);
      // Cute smooth rounded teardrop comfort bulb at each arm tip
      addSmoothSphere(mb, side * 0.99, 0.84, 0, 0.115, 0.072, 0.066, 14, 18, pearlWhite, side * -0.44);
    });

    // Smooth central vertical stem with gentle top collar blend
    const stemPts = [];
    const stemRadii = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const y = 0.72 - t * 1.56; // 0.72 down to -0.84
      stemPts.push([0, y, 0]);
      stemRadii.push(0.056);
    }
    addSmoothTubeAlongCurve(mb, stemPts, stemRadii, 18, pearlWhite, true);
    addSmoothSphere(mb, 0, 0.74, 0, 0.072, 0.072, 0.062, 12, 16, pearlWhite);

    if (isCopper) {
      // Neat, fine, continuous glossy copper wire helix snugly coiled around the vertical stem
      const coilPts = [];
      const turns = 24;
      const stepsPerTurn = 12;
      const totalSteps = turns * stepsPerTurn;
      const yTop = 0.56;
      const yBot = -0.62;
      const helixR = 0.082;
      for (let i = 0; i <= totalSteps; i++) {
        const f = i / totalSteps;
        const ang = f * turns * Math.PI * 2;
        const y = yTop + (yBot - yTop) * f;
        coilPts.push([Math.cos(ang) * helixR, y, Math.sin(ang) * helixR]);
      }
      addSmoothTubeAlongCurve(mb, coilPts, 0.023, 10, warmCopper, true);
    } else {
      // Smooth, softly-tapered pearl-cream cylindrical hormone reservoir sleeve (rounded shoulders, zero sharp edges!)
      const sleevePts = [];
      const sleeveRadii = [];
      const sSteps = 26;
      const yTop = 0.58;
      const yBot = -0.62;
      for (let i = 0; i <= sSteps; i++) {
        const f = i / sSteps;
        const y = yTop + (yBot - yTop) * f;
        // Soft rounded fillet at both ends of the hormone sleeve
        let r = 0.108;
        if (f < 0.12) {
          const e = f / 0.12;
          r = 0.060 + 0.048 * Math.sin(e * Math.PI * 0.5);
        } else if (f > 0.88) {
          const e = (1 - f) / 0.12;
          r = 0.060 + 0.048 * Math.sin(e * Math.PI * 0.5);
        }
        sleevePts.push([0, y, 0]);
        sleeveRadii.push(r);
      }
      addSmoothTubeAlongCurve(mb, sleevePts, sleeveRadii, 22, sleeveCream, false);
    }

    // Cute smooth rounded bottom eyelet bulb + delicate open eyelet loop
    addSmoothSphere(mb, 0, -0.84, 0, 0.082, 0.092, 0.062, 12, 16, pearlWhite);
    addSmoothTorus(mb, 0, -0.95, 0, 0.078, 0.030, 24, 12, 'xy', pearlWhite);

    // Two soft, ultra-delicate gracefully curving retrieval threads (matching real IUD strings)
    const strLeftPts = [];
    const strRightPts = [];
    for (let i = 0; i <= 18; i++) {
      const f = i / 18;
      const y = -1.02 - f * 0.76;
      strLeftPts.push([
        -0.055 * Math.sin(f * Math.PI * 1.15) - f * 0.04,
        y,
        0.025 * Math.sin(f * Math.PI)
      ]);
      strRightPts.push([
        0.065 * Math.sin(f * Math.PI * 0.95) + f * 0.07,
        y,
        -0.025 * Math.sin(f * Math.PI)
      ]);
    }
    addSmoothTubeAlongCurve(mb, strLeftPts, 0.012, 8, stringCol, true);
    addSmoothTubeAlongCurve(mb, strRightPts, 0.012, 8, stringCol, true);
    // Tiny soft thread knot just beneath the eyelet
    addSmoothSphere(mb, 0.005, -1.10, 0, 0.024, 0.022, 0.022, 8, 10, stringCol);
    return mb;
  }

  // medical_scissors: Real Long Curved OB/GYN String Scissors (70% long slender shanks + outward oval rings, 30% short gently curved blunt blades)
  const sLight = '#E6ECF3';
  const sMid = '#CBD5E1';
  const sDark = '#94A3B8';

  const buildCurvedBlade = (openDeg, zOff, hex) => {
    const rgb = parseHexNorm(hex);
    const rad = (openDeg * Math.PI) / 180;
    const cR = Math.cos(rad), sR = Math.sin(rad);
    const pivX = -0.58;
    const pivY = 0.0;
    const len = 1.04; // ~30% of full instrument length
    const segsU = 22;
    const segsV = 12;
    const grid = [];
    for (let i = 0; i <= segsU; i++) {
      const u = i / segsU; // 0 at pivot -> 1 at rounded blunt tip
      const lx = -u * len;
      // Graceful gentle upward surgical curve along the blade
      const curveY = 0.115 * Math.pow(u, 2.05);
      // Smoothly tapered blade height (wide at pivot, sleek & blunt-rounded at tip)
      const tipRound = u > 0.88 ? Math.sqrt(Math.max(0.01, 1 - Math.pow((u - 0.88) / 0.12, 2))) : 1;
      const halfH = (0.044 * (1 - u * 0.56)) * tipRound;
      const halfT = (0.016 * (1 - u * 0.52)) * Math.max(0.45, tipRound);
      const row = [];
      for (let j = 0; j <= segsV; j++) {
        const phi = (j / segsV) * Math.PI * 2;
        const dy = Math.sin(phi) * halfH;
        // Flat inner cutting face, smoothly convex outer spine
        const dz = Math.cos(phi) * halfT;
        const rx = pivX + lx * cR - (curveY + dy) * sR;
        const ry = pivY + lx * sR + (curveY + dy) * cR;
        const rz = zOff + dz;
        row.push([rx, ry, rz]);
      }
      grid.push(row);
    }
    addSmoothGridSurface(mb, grid, rgb, false);
  };

  // Lower/front curved blade + upper/back curved blade slightly open at ~14 degrees
  buildCurvedBlade(-1.5, 0.013, sLight);
  buildCurvedBlade(-14.5, -0.013, sDark);

  // Sleek flush pivot shoulder & tiny flush screw head (zero chunky block!)
  addSmoothSphere(mb, -0.58, 0.0, 0.0, 0.095, 0.052, 0.028, 12, 18, sMid);
  addSmoothCylinder(mb, [-0.58, 0.0, -0.030], [-0.58, 0.0, 0.030], 0.026, 0.026, 18, '#64748B');

  // Helper for smooth closed oval surgical finger ring
  const addOvalFingerRing = (cx, cy, cz, rx, ry, tubeR, hex) => {
    const rPts = [];
    const segs = 32;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      rPts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, cz]);
    }
    addSmoothTubeAlongCurve(mb, rPts, tubeR, 14, hex, false);
  };

  // Long, ultra-slender upper straight shank (~70% length) flowing smoothly into outward upper finger ring
  const upperShankPts = [];
  const upperShankR = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const x = -0.54 + t * 1.88; // -0.54 to +1.34
    const y = 0.018 + t * 0.165;
    upperShankPts.push([x, y, -0.012]);
    upperShankR.push(0.031 - t * 0.004);
  }
  addSmoothTubeAlongCurve(mb, upperShankPts, upperShankR, 16, sLight, true);
  addOvalFingerRing(1.44, 0.305, -0.012, 0.155, 0.132, 0.024, sLight);

  // Long, ultra-slender lower straight shank (~70% length) flowing smoothly into outward lower finger ring
  const lowerShankPts = [];
  const lowerShankR = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const x = -0.54 + t * 1.88; // -0.54 to +1.34
    const y = -0.018 - t * 0.235;
    lowerShankPts.push([x, y, 0.012]);
    lowerShankR.push(0.031 - t * 0.004);
  }
  addSmoothTubeAlongCurve(mb, lowerShankPts, lowerShankR, 16, sMid, true);
  addOvalFingerRing(1.44, -0.375, 0.012, 0.155, 0.132, 0.024, sMid);
  return mb;
}

const VERT_SHADER_SRC = `
  attribute vec3 aPos;
  attribute vec3 aNorm;
  attribute vec3 aCol;
  uniform mat4 uModel;
  uniform mat4 uProj;
  uniform float uCamDist;
  varying vec3 vNorm;
  varying vec3 vCol;
  varying vec3 vViewPos;
  void main() {
    vec4 worldPos = uModel * vec4(aPos, 1.0);
    vec4 viewPos = vec4(worldPos.x, worldPos.y, worldPos.z - uCamDist, 1.0);
    vViewPos = viewPos.xyz;
    vNorm = normalize((uModel * vec4(aNorm, 0.0)).xyz);
    vCol = aCol;
    gl_Position = uProj * viewPos;
  }
`;

const FRAG_SHADER_SRC = `
  precision mediump float;
  varying vec3 vNorm;
  varying vec3 vCol;
  varying vec3 vViewPos;
  void main() {
    vec3 N = normalize(vNorm);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(-vViewPos);
    // Warm top-left key light + soft cool right fill light for brushed stainless steel look
    vec3 L1 = normalize(vec3(-0.45, 0.72, 0.65));
    vec3 L2 = normalize(vec3(0.68, -0.25, 0.48));
    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 28.0);
    // Subtle dark silhouette fresnel edge so silver metal reads crisply on white studio canvas
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float rimDark = mix(0.66, 1.0, smoothstep(0.0, 0.34, ndotv));
    vec3 base = vCol * (0.46 + 0.56 * diff1 + 0.22 * diff2) * rimDark;
    vec3 specCol = vec3(1.0, 0.99, 1.0) * spec1 * 0.42;
    gl_FragColor = vec4(clamp(base + specCol, 0.0, 1.0), 1.0);
  }
`;

function initWebGLContext(canvas) {
  const gl =
    canvas.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: true }) ||
    canvas.getContext('experimental-webgl', { antialias: true, alpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT_SHADER_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SHADER_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  gl.useProgram(prog);
  return {
    gl,
    prog,
    aPos: gl.getAttribLocation(prog, 'aPos'),
    aNorm: gl.getAttribLocation(prog, 'aNorm'),
    aCol: gl.getAttribLocation(prog, 'aCol'),
    uModel: gl.getUniformLocation(prog, 'uModel'),
    uProj: gl.getUniformLocation(prog, 'uProj'),
    uCamDist: gl.getUniformLocation(prog, 'uCamDist'),
    posBuf: gl.createBuffer(),
    normBuf: gl.createBuffer(),
    colBuf: gl.createBuffer()
  };
}

export default function ObgynTool3DViewer({
  toolId,
  toolName,
  speculumSize = 'graves',
  onChangeSpeculumSize,
  bladeOpen = 0.36,
  onChangeBladeOpen,
  iudVariant: controlledIudVariant,
  onChangeIudVariant
}) {
  const canvasRef = useRef(null);
  const glStateRef = useRef(null);
  const meshCountRef = useRef(0);
  const quatRef = useRef(makeDefaultQuat(toolId));
  const draggingRef = useRef(false);
  const lastPtRef = useRef({ x: 0, y: 0 });
  const autoSpinRef = useRef(false);

  const [is360Active, setIs360Active] = useState(false);
  const [hasRotated, setHasRotated] = useState(false);
  const [internalIudVariant, setInternalIudVariant] = useState('hormonal');
  const iudVariant = controlledIudVariant || internalIudVariant;
  const setIudVariant = (v) => {
    setInternalIudVariant(v);
    if (onChangeIudVariant) onChangeIudVariant(v);
  };
  const [renderTick, setRenderTick] = useState(0);

  useEffect(() => {
    quatRef.current = makeDefaultQuat(toolId);
    autoSpinRef.current = false;
    setIs360Active(false);
    setHasRotated(false);
    setRenderTick((n) => n + 1);
  }, [toolId]);

  useEffect(() => {
    let rafId = null;
    const loop = () => {
      if (autoSpinRef.current && !draggingRef.current) {
        const dq = quatFromAxisAngle(0, 1, 0, 0.018);
        quatRef.current = quatNormalize(quatMultiply(dq, quatRef.current));
        setRenderTick((n) => (n + 1) % 100000);
      }
      rafId = requestAnimationFrame(loop);
    };
    if (is360Active) {
      autoSpinRef.current = true;
      rafId = requestAnimationFrame(loop);
    } else {
      autoSpinRef.current = false;
    }
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [is360Active]);

  // Upload smooth mesh buffers whenever tool / size / bladeOpen changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!glStateRef.current) {
      glStateRef.current = initWebGLContext(canvas);
    }
    const st = glStateRef.current;
    if (!st) return;

    const { gl } = st;
    const mb = buildToolMesh(toolId, { speculumSize, bladeOpen, iudVariant });
    meshCountRef.current = mb.pos.length / 3;

    gl.bindBuffer(gl.ARRAY_BUFFER, st.posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mb.pos), gl.STATIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, st.normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mb.norm), gl.STATIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, st.colBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mb.col), gl.STATIC_DRAW);

    setRenderTick((n) => (n + 1) % 100000);
  }, [toolId, speculumSize, bladeOpen, iudVariant]);

  // Render smooth WebGL frame
  useEffect(() => {
    const canvas = canvasRef.current;
    const st = glStateRef.current;
    if (!canvas || !st || meshCountRef.current === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(200, rect.width || 280);
    const cssH = Math.max(195, rect.height || 235);
    const pxW = Math.round(cssW * dpr);
    const pxH = Math.round(cssH * dpr);
    if (canvas.width !== pxW || canvas.height !== pxH) {
      canvas.width = pxW;
      canvas.height = pxH;
    }

    const { gl } = st;
    gl.viewport(0, 0, pxW, pxH);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);

    gl.useProgram(st.prog);

    const aspect = cssW / cssH;
    const proj = makePerspectiveMat4((34 * Math.PI) / 180, aspect, 0.2, 40.0);
    const model = quatToMat4(quatRef.current);
    const camDist =
      toolId === 'speculum'
        ? speculumSize === 'long_pederson'
          ? 6.08
          : 5.65
        : toolId === 'tenaculum'
          ? 5.85
          : toolId === 'uterine_sound'
            ? 6.25
            : toolId === 'medical_scissors'
              ? 6.45
              : 5.45;

    gl.uniformMatrix4fv(st.uProj, false, proj);
    gl.uniformMatrix4fv(st.uModel, false, model);
    gl.uniform1f(st.uCamDist, camDist);

    gl.bindBuffer(gl.ARRAY_BUFFER, st.posBuf);
    gl.enableVertexAttribArray(st.aPos);
    gl.vertexAttribPointer(st.aPos, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, st.normBuf);
    gl.enableVertexAttribArray(st.aNorm);
    gl.vertexAttribPointer(st.aNorm, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, st.colBuf);
    gl.enableVertexAttribArray(st.aCol);
    gl.vertexAttribPointer(st.aCol, 3, gl.FLOAT, false, 0, 0);

    gl.drawArrays(gl.TRIANGLES, 0, meshCountRef.current);
  }, [toolId, speculumSize, bladeOpen, iudVariant, renderTick]);

  const handlePointerDown = (e) => {
    const pt = e.touches ? e.touches[0] : e;
    draggingRef.current = true;
    autoSpinRef.current = false;
    lastPtRef.current = { x: pt.clientX, y: pt.clientY };
    setHasRotated(true);
    if (e.currentTarget && e.pointerId !== undefined && e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
    }
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const pt = e.touches ? e.touches[0] : e;
    const dx = pt.clientX - lastPtRef.current.x;
    const dy = pt.clientY - lastPtRef.current.y;
    lastPtRef.current = { x: pt.clientX, y: pt.clientY };

    const qY = quatFromAxisAngle(0, 1, 0, dx * 0.013);
    const qX = quatFromAxisAngle(1, 0, 0, dy * 0.013);
    quatRef.current = quatNormalize(quatMultiply(qX, quatMultiply(qY, quatRef.current)));
    setRenderTick((n) => (n + 1) % 100000);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleToggle360 = () => {
    setIs360Active((prev) => {
      const next = !prev;
      autoSpinRef.current = next;
      if (next) setHasRotated(true);
      return next;
    });
  };

  const handleResetView = () => {
    quatRef.current = makeDefaultQuat(toolId);
    autoSpinRef.current = false;
    setIs360Active(false);
    setHasRotated(false);
    setRenderTick((n) => (n + 1) % 100000);
  };

  return h(
    'div',
    {
      id: 'ObgynTool3DCard1',
      className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-3.5 shadow-sm flex flex-col justify-between h-full min-h-[295px]'
    },
    // Top Header: Tool Name on Left + 360 Circling Arrows Button on Top-Right
    h(
      'div',
      { className: 'flex items-start justify-between gap-2' },
      h(
        'div',
        { className: 'min-w-0' },
        h(
          'h3',
          { className: 'text-base sm:text-lg font-black text-[#2B2235] leading-tight' },
          toolName
        ),
        h(
          'p',
          { className: 'text-[10px] font-bold text-[#6E5D78] mt-0.5' },
          is360Active
            ? '360° view active. Drag anywhere to inspect all sides.'
            : 'Click 360° or drag image to rotate all sides.'
        )
      ),
      h(
        'div',
        { className: 'flex items-center gap-1.5 shrink-0' },
        hasRotated &&
          h(
            'button',
            {
              type: 'button',
              onClick: handleResetView,
              className: 'px-2 py-1 rounded-lg border border-[#E5DCE8] bg-[#FFFBFD] hover:bg-[#FFF0F6] text-[10px] font-extrabold text-[#6E5D78] hover:text-[#9F133A] cursor-pointer transition',
              title: 'Reset angle'
            },
            'Reset'
          ),
        h(
          'button',
          {
            type: 'button',
            id: 'ObgynTool360ToggleBtn1',
            onClick: handleToggle360,
            title: is360Active ? 'Pause 360° auto-spin (still draggable)' : 'Activate 360° interactive rotation',
            'aria-pressed': is360Active,
            className: `w-11 h-11 rounded-2xl border-2 flex flex-col items-center justify-center transition cursor-pointer select-none ${
              is360Active
                ? 'border-[#D81159] bg-[#FFF0F6] text-[#9F133A] shadow-xs ring-2 ring-[#FEACEC]'
                : 'border-[#2B2235] bg-white text-[#2B2235] hover:bg-[#FFF9FC] hover:border-[#9F133A]'
            }`
          },
          h(
            'svg',
            {
              viewBox: '0 0 28 28',
              className: `w-6 h-6 ${is360Active ? 'animate-spin' : ''}`,
              style: is360Active ? { animationDuration: '5s' } : undefined,
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: '2.2',
              strokeLinecap: 'round',
              strokeLinejoin: 'round'
            },
            h('path', { d: 'M 7 11 A 8 8 0 0 1 20.5 9.2' }),
            h('polyline', { points: '17.2,6.2 21.2,9.3 17.5,12.2' }),
            h('path', { d: 'M 21 17 A 8 8 0 0 1 7.5 18.8' }),
            h('polyline', { points: '10.8,21.8 6.8,18.7 10.5,15.8' })
          )
        )
      )
    ),

    // Interactive 360° Smooth WebGL Studio Canvas Stage
    h(
      'div',
      {
        className: `relative flex-1 min-h-[195px] my-1.5 rounded-2xl overflow-hidden border transition ${
          is360Active ? 'border-[#CF366C] ring-1 ring-[#FEACEC]' : 'border-[#F3E6EE]'
        } cursor-grab active:cursor-grabbing select-none touch-none`,
        style: {
          background: 'radial-gradient(circle at 50% 48%, #FFFFFF 0%, #FFF7FA 100%)'
        },
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerUp,
        onPointerCancel: handlePointerUp
      },
      // Subtle studio ground shadow underneath the 3D model
      h('div', {
        className: 'pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-3 w-3/5 h-4 rounded-full',
        style: { background: 'radial-gradient(ellipse at center, rgba(159,19,58,0.10) 0%, rgba(159,19,58,0) 70%)' }
      }),
      h('canvas', {
        ref: canvasRef,
        className: 'w-full h-full block relative z-10'
      }),
      h(
        'div',
        { className: 'pointer-events-none absolute bottom-1.5 right-2 z-20 px-2 py-0.5 rounded-full bg-white/90 border border-[#F3C8DA] text-[9px] font-extrabold text-[#9F133A]' },
        '360° Drag'
      )
    ),

    // Bottom Tool-Specific Interactive Controls
    toolId === 'speculum'
      ? h(
          'div',
          { className: 'space-y-1.5 pt-1 border-t border-[#F3E6EE]' },
          h(
            'div',
            { className: 'grid grid-cols-2 gap-1' },
            [
              { id: 'pederson', label: 'Pederson' },
              { id: 'long_pederson', label: 'Long Pederson' },
              { id: 'graves', label: 'Graves' },
              { id: 'huffman', label: 'Huffman' }
            ].map((sz) =>
              h(
                'button',
                {
                  key: sz.id,
                  type: 'button',
                  onClick: () => onChangeSpeculumSize && onChangeSpeculumSize(sz.id),
                  className: `py-1 px-1.5 rounded-full text-[9.5px] font-extrabold border transition cursor-pointer truncate ${
                    speculumSize === sz.id
                      ? 'bg-[#9F133A] text-white border-[#9F133A]'
                      : 'bg-[#FFFBFD] text-[#4A3B52] border-[#E5DCE8] hover:border-[#CF366C]'
                  }`
                },
                sz.label
              )
            )
          ),
          h(
            'div',
            { className: 'flex items-center gap-2' },
            h(
              'span',
              { className: 'text-[9.5px] font-extrabold text-[#6E5D78] whitespace-nowrap' },
              'Open Blades'
            ),
            h('input', {
              type: 'range',
              min: 0,
              max: 100,
              value: Math.round(bladeOpen * 100),
              onChange: (e) => onChangeBladeOpen && onChangeBladeOpen(Number(e.target.value) / 100),
              className: 'w-full accent-[#D81159] cursor-pointer h-1.5'
            })
          )
        )
      : toolId === 'iud_device'
        ? h(
            'div',
            { className: 'flex items-center gap-1.5 pt-1 border-t border-[#F3E6EE]' },
            [
              { id: 'hormonal', label: 'Hormonal IUD' },
              { id: 'copper', label: 'Copper IUD' }
            ].map((opt) =>
              h(
                'button',
                {
                  key: opt.id,
                  type: 'button',
                  onClick: () => setIudVariant(opt.id),
                  className: `flex-1 py-1 px-2 rounded-full text-[10px] font-extrabold border transition cursor-pointer ${
                    iudVariant === opt.id
                      ? 'bg-[#9F133A] text-white border-[#9F133A]'
                      : 'bg-[#FFFBFD] text-[#4A3B52] border-[#E5DCE8] hover:border-[#CF366C]'
                  }`
                },
                opt.label
              )
            )
          )
        : null
  );
}
