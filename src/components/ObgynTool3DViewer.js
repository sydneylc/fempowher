/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 *
 * Interactive 360-degree 3D mesh viewer for OB/GYN procedure tools.
 * Zero external dependencies: high-DPI smooth-shaded polygon renderer (zero internal
 * wireframe grid) with full mouse + touch drag rotation across all angles.
 */

import React, { useState, useRef, useEffect } from 'https://esm.sh/react@18.3.1';

const h = React.createElement;

function parseHex(hex) {
  const c = String(hex || '#CBD5E1').replace('#', '');
  const f = c.length === 3 ? c[0] + c[0] + c[1] + c[1] + c[2] + c[2] : c.padEnd(6, '0');
  return [
    parseInt(f.slice(0, 2), 16) || 200,
    parseInt(f.slice(2, 4), 16) || 208,
    parseInt(f.slice(4, 6), 16) || 220
  ];
}

function shadeColor(hex, intensity, spec = 0) {
  const [r, g, b] = parseHex(hex);
  const k = Math.max(0.36, Math.min(1.22, intensity));
  const rr = Math.min(255, Math.round(r * k + spec * 82));
  const gg = Math.min(255, Math.round(g * k + spec * 82));
  const bb = Math.min(255, Math.round(b * k + spec * 88));
  return `rgb(${rr},${gg},${bb})`;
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

function rotatePointByQuat(p, q) {
  const [x, y, z] = p;
  const [qx, qy, qz, qw] = q;
  const ix = qw * x + qy * z - qz * y;
  const iy = qw * y + qz * x - qx * z;
  const iz = qw * z + qx * y - qy * x;
  const iw = -qx * x - qy * y - qz * z;
  return [
    ix * qw + iw * -qx + iy * -qz - iz * -qy,
    iy * qw + iw * -qy + iz * -qx - ix * -qz,
    iz * qw + iw * -qz + ix * -qy - iy * -qx
  ];
}

function makeDefaultQuat(toolId) {
  if (toolId === 'speculum') {
    const qy = quatFromAxisAngle(0, 1, 0, -0.52);
    const qx = quatFromAxisAngle(1, 0, 0, 0.20);
    return quatNormalize(quatMultiply(qx, qy));
  }
  if (toolId === 'uterine_sound') {
    const qz = quatFromAxisAngle(0, 0, 1, -0.22);
    const qy = quatFromAxisAngle(0, 1, 0, -0.55);
    const qx = quatFromAxisAngle(1, 0, 0, 0.14);
    return quatNormalize(quatMultiply(qx, quatMultiply(qy, qz)));
  }
  const qy = quatFromAxisAngle(0, 1, 0, -0.40);
  const qx = quatFromAxisAngle(1, 0, 0, 0.16);
  return quatNormalize(quatMultiply(qx, qy));
}

// Smooth surface primitives:
// Internal mesh quads use strokeAlpha = 0 (seamless fill with self-color anti-gap stroke, NO wireframe grid!)
// Crisp dark ink strokes are drawn ONLY on explicit outer contour/rim edges.
function addQuad(faces, p0, p1, p2, p3, color, opts = {}) {
  faces.push({
    type: 'poly',
    pts: [p0, p1, p2, p3],
    color,
    outline: Boolean(opts.outline),
    stroke: opts.stroke || '#2B2235',
    strokeAlpha: opts.strokeAlpha ?? 0,
    shiny: opts.shiny ?? 0.45
  });
}

function addContourLine(faces, pA, pB, color = '#2B2235', width = 1.35, alpha = 0.78) {
  faces.push({
    type: 'line',
    pts: [pA, pB],
    color,
    width,
    alpha
  });
}

function addBox(faces, cx, cy, cz, sx, sy, sz, color, transformFn = null, opts = {}) {
  const hx = sx / 2;
  const hy = sy / 2;
  const hz = sz / 2;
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
  const fOpts = { strokeAlpha: opts.strokeAlpha ?? 0.42, shiny: opts.shiny ?? 0.42 };
  addQuad(faces, v[4], v[5], v[6], v[7], color, fOpts);
  addQuad(faces, v[1], v[0], v[3], v[2], color, fOpts);
  addQuad(faces, v[0], v[4], v[7], v[3], color, fOpts);
  addQuad(faces, v[5], v[1], v[2], v[6], color, fOpts);
  addQuad(faces, v[3], v[7], v[6], v[2], color, fOpts);
  addQuad(faces, v[0], v[1], v[5], v[4], color, fOpts);
}

function addCylinder(faces, pA, pB, rA, rB, segs, color, opts = {}) {
  const dx = pB[0] - pA[0];
  const dy = pB[1] - pA[1];
  const dz = pB[2] - pA[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const uz = dz / len;
  const ref = Math.abs(uy) < 0.85 ? [0, 1, 0] : [1, 0, 0];
  let vx = uy * ref[2] - uz * ref[1];
  let vy = uz * ref[0] - ux * ref[2];
  let vz = ux * ref[1] - uy * ref[0];
  const vLen = Math.hypot(vx, vy, vz) || 1;
  vx /= vLen; vy /= vLen; vz /= vLen;
  const wx = uy * vz - uz * vy;
  const wy = uz * vx - ux * vz;
  const wz = ux * vy - uy * vx;

  const ringA = [];
  const ringB = [];
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    ringA.push([
      pA[0] + (vx * ca + wx * sa) * rA,
      pA[1] + (vy * ca + wy * sa) * rA,
      pA[2] + (vz * ca + wz * sa) * rA
    ]);
    ringB.push([
      pB[0] + (vx * ca + wx * sa) * rB,
      pB[1] + (vy * ca + wy * sa) * rB,
      pB[2] + (vz * ca + wz * sa) * rB
    ]);
  }
  const shiny = opts.shiny ?? 0.55;
  // Seamless smooth curved sides (strokeAlpha: 0 -> ZERO grid lines!)
  for (let i = 0; i < segs; i++) {
    const next = (i + 1) % segs;
    addQuad(faces, ringA[i], ringA[next], ringB[next], ringB[i], color, { strokeAlpha: 0, shiny });
  }
  if (opts.capA !== false && rA > 0.01) {
    faces.push({ type: 'poly', pts: ringA.slice().reverse(), color, stroke: '#2B2235', strokeAlpha: 0.35, shiny });
  }
  if (opts.capB !== false && rB > 0.01) {
    faces.push({ type: 'poly', pts: ringB.slice(), color, stroke: '#2B2235', strokeAlpha: 0.35, shiny });
  }
}

function addTorusRing(faces, cx, cy, cz, majorR, minorR, majorSegs, minorSegs, planeAxis, color) {
  const pts = [];
  for (let i = 0; i < majorSegs; i++) {
    const theta = (i / majorSegs) * Math.PI * 2;
    const ct = Math.cos(theta);
    const st = Math.sin(theta);
    const ring = [];
    for (let j = 0; j < minorSegs; j++) {
      const phi = (j / minorSegs) * Math.PI * 2;
      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      const r = majorR + minorR * cp;
      const x = planeAxis === 'xy' ? cx + r * ct : cx + minorR * sp;
      const y = cy + r * st;
      const z = planeAxis === 'xy' ? cz + minorR * sp : cz + r * ct;
      ring.push([x, y, z]);
    }
    pts.push(ring);
  }
  for (let i = 0; i < majorSegs; i++) {
    const ni = (i + 1) % majorSegs;
    for (let j = 0; j < minorSegs; j++) {
      const nj = (j + 1) % minorSegs;
      addQuad(faces, pts[i][j], pts[ni][j], pts[ni][nj], pts[i][nj], color, { strokeAlpha: 0, shiny: 0.58 });
    }
  }
}

/**
 * Smooth, grid-free hollow curved duckbill speculum blade with a true rounded spoon/duckbill tip!
 * Matches real anatomical shapes:
 * - Huffman / Pediatric: thin, slender bills (nearly full length) with smooth rounded curved end
 * - Pederson: flat, narrow bills with smooth rounded curved end
 * - Graves: wider, fuller curved duckbill spoon with broader rounded tip flare
 */
function addDuckbillBlade(faces, cfg) {
  const {
    isUpper,
    length,
    baseHalfW,
    tipFlareRatio,
    archDepth,
    spoonDip,
    pivotX,
    pivotY,
    angleRad,
    outerColor,
    innerColor
  } = cfg;

  const uSteps = 18; // high smoothness along bill -> zero faceting
  const vSteps = 12; // high smoothness across curved arch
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
  const thickness = 0.042;

  for (let iu = 0; iu <= uSteps; iu++) {
    const u = iu / uSteps; // 0 = rear base near yoke, 1 = rounded duckbill nose
    const xLocal = -u * length;

    // Anatomically faithful duckbill width profile:
    // 1. Slight waist taper in middle, gentle rounded spoon flare near u ~ 0.72..0.84,
    // 2. Broad, smooth semi-circular rounded end (NEVER a sharp pointy triangle!).
    let wFactor = 1.0;
    if (u < 0.18) {
      // Smoothly widens slightly at rear collar
      const t = u / 0.18;
      wFactor = 1.06 - 0.12 * t;
    } else if (u < 0.76) {
      // Gentle neck to subtle rounded duckbill spoon flare near distal third
      const t = (u - 0.18) / 0.58;
      wFactor = 0.94 + (tipFlareRatio - 0.94) * Math.pow(Math.sin(t * Math.PI * 0.65), 1.3);
    } else {
      // True broad circular/elliptical rounded end cap (smooth semicircle!)
      const t = (u - 0.76) / 0.24; // 0..1
      // Keep minimum tiny width at u=1 so end closes smoothly without pinching into a sharp point
      const semi = Math.sqrt(Math.max(0.015, 1 - Math.pow(t, 2.2)));
      wFactor = tipFlareRatio * semi;
    }

    const w = baseHalfW * wFactor;

    // Gentle spoon-curve along the bill length (curves smoothly inward/rounded at the duckbill tip!)
    const billCurve =
      dir *
      (0.11 +
        spoonDip * Math.sin(u * Math.PI * 0.82) -
        (u > 0.72 ? spoonDip * 0.72 * Math.pow((u - 0.72) / 0.28, 2) : 0));

    // Cross-sectional arch depth tapers smoothly into the rounded nose
    const tipArchFade = u > 0.76 ? Math.sqrt(Math.max(0.08, 1 - Math.pow((u - 0.76) / 0.24, 2))) : 1;
    const arch = archDepth * tipArchFade;

    const rowOut = [];
    const rowIn = [];
    for (let iv = 0; iv <= vSteps; iv++) {
      const v = (iv / vSteps) * 2 - 1; // -1..+1 across Z
      const zLocal = v * w;
      const archCurve = Math.cos(v * Math.PI * 0.5);
      const yBase = billCurve + dir * arch * archCurve;
      rowOut.push(transformLocal(xLocal, yBase + dir * thickness * 0.5, zLocal));
      rowIn.push(transformLocal(xLocal, yBase - dir * thickness * 0.5, zLocal));
    }
    gridOut.push(rowOut);
    gridIn.push(rowIn);
  }

  // Smooth, gridless outer and inner curved metal surfaces (strokeAlpha: 0 -> ZERO grid lines!)
  for (let iu = 0; iu < uSteps; iu++) {
    for (let iv = 0; iv < vSteps; iv++) {
      if (isUpper) {
        addQuad(faces, gridOut[iu][iv], gridOut[iu + 1][iv], gridOut[iu + 1][iv + 1], gridOut[iu][iv + 1], outerColor, { strokeAlpha: 0, shiny: 0.65 });
        addQuad(faces, gridIn[iu][iv + 1], gridIn[iu + 1][iv + 1], gridIn[iu + 1][iv], gridIn[iu][iv], innerColor, { strokeAlpha: 0, shiny: 0.22 });
      } else {
        addQuad(faces, gridOut[iu][iv + 1], gridOut[iu + 1][iv + 1], gridOut[iu + 1][iv], gridOut[iu][iv], outerColor, { strokeAlpha: 0, shiny: 0.65 });
        addQuad(faces, gridIn[iu][iv], gridIn[iu + 1][iv], gridIn[iu + 1][iv + 1], gridIn[iu][iv + 1], innerColor, { strokeAlpha: 0, shiny: 0.22 });
      }
    }
  }

  // Smooth rounded side rims + crisp thin outer border contour line around the bill perimeter ONLY!
  for (let iu = 0; iu < uSteps; iu++) {
    addQuad(faces, gridOut[iu][0], gridIn[iu][0], gridIn[iu + 1][0], gridOut[iu + 1][0], '#CBD5E1', { strokeAlpha: 0, shiny: 0.5 });
    addQuad(faces, gridOut[iu][vSteps], gridOut[iu + 1][vSteps], gridIn[iu + 1][vSteps], gridIn[iu][vSteps], '#CBD5E1', { strokeAlpha: 0, shiny: 0.5 });
    addContourLine(faces, gridOut[iu][0], gridOut[iu + 1][0], '#2B2235', 1.25, 0.72);
    addContourLine(faces, gridOut[iu][vSteps], gridOut[iu + 1][vSteps], '#2B2235', 1.25, 0.72);
  }
  // Rounded nose rim contour closing the tip cleanly
  for (let iv = 0; iv < vSteps; iv++) {
    addContourLine(faces, gridOut[uSteps][iv], gridOut[uSteps][iv + 1], '#2B2235', 1.25, 0.72);
  }
}

function buildToolMesh(toolId, opts = {}) {
  const faces = [];

  if (toolId === 'speculum') {
    const sizeId = opts.speculumSize || 'graves';
    const openFrac = Math.max(0, Math.min(1, Number(opts.bladeOpen ?? 0.38)));

    // True anatomical proportions matching Sydney's drawing:
    // - Huffman / Pediatric: NOT much shorter, just distinctly thinner slender bills with rounded curved tips
    // - Pederson: narrow flat-ish bills with smooth rounded curved tips
    // - Graves: thicker, wider, fuller curved duckbill spoon with broader rounded tip!
    const dims =
      sizeId === 'pederson'
        ? { length: 2.08, baseHalfW: 0.34, tipFlareRatio: 1.05, archDepth: 0.13, spoonDip: 0.08 }
        : sizeId === 'huffman'
          ? { length: 1.94, baseHalfW: 0.22, tipFlareRatio: 1.02, archDepth: 0.10, spoonDip: 0.07 }
          : { length: 2.14, baseHalfW: 0.52, tipFlareRatio: 1.24, archDepth: 0.24, spoonDip: 0.14 };

    // Center the whole speculum nicely around (0, 0, 0) so it fills the 3D widget large and centered!
    const cxOff = 0.32;
    const cyOff = 0.24;

    const steelLight = '#E2E8F0';
    const steelMid = '#BDC7D5';
    const steelInner = '#94A3B8';

    const upperAngle = -0.10 - openFrac * 0.34;
    const lowerAngle = 0.06 + openFrac * 0.09;

    addDuckbillBlade(faces, {
      isUpper: true,
      length: dims.length,
      baseHalfW: dims.baseHalfW,
      tipFlareRatio: dims.tipFlareRatio,
      archDepth: dims.archDepth,
      spoonDip: dims.spoonDip,
      pivotX: 0.44 + cxOff,
      pivotY: 0.20 + cyOff,
      angleRad: upperAngle,
      outerColor: steelLight,
      innerColor: steelInner
    });

    addDuckbillBlade(faces, {
      isUpper: false,
      length: dims.length,
      baseHalfW: dims.baseHalfW,
      tipFlareRatio: dims.tipFlareRatio,
      archDepth: dims.archDepth,
      spoonDip: dims.spoonDip,
      pivotX: 0.44 + cxOff,
      pivotY: 0.07 + cyOff,
      angleRad: lowerAngle,
      outerColor: steelMid,
      innerColor: '#8393A7'
    });

    // Rear curved U-yoke / collar frame connecting blades to handle
    const yokeHalfZ = dims.baseHalfW + 0.08;
    const px = 0.48 + cxOff;
    addCylinder(faces, [px, 0.34 + cyOff, -yokeHalfZ], [px + 0.08, -0.16 + cyOff, -yokeHalfZ], 0.075, 0.075, 10, steelMid);
    addCylinder(faces, [px, 0.34 + cyOff, yokeHalfZ], [px + 0.08, -0.16 + cyOff, yokeHalfZ], 0.075, 0.075, 10, steelMid);
    addCylinder(faces, [px + 0.08, -0.16 + cyOff, -yokeHalfZ], [px + 0.08, -0.16 + cyOff, yokeHalfZ], 0.082, 0.082, 10, steelMid);
    // Upper yoke arch over the viewing window
    addCylinder(faces, [px, 0.34 + cyOff, -yokeHalfZ], [px + 0.04, 0.56 + cyOff, -yokeHalfZ * 0.52], 0.068, 0.068, 10, steelLight);
    addCylinder(faces, [px + 0.04, 0.56 + cyOff, -yokeHalfZ * 0.52], [px + 0.04, 0.56 + cyOff, yokeHalfZ * 0.52], 0.068, 0.068, 10, steelLight);
    addCylinder(faces, [px + 0.04, 0.56 + cyOff, yokeHalfZ * 0.52], [px, 0.34 + cyOff, yokeHalfZ], 0.068, 0.068, 10, steelLight);

    // Main stationary downward grip handle
    addBox(faces, px + 0.08, -0.82 + cyOff, 0, 0.18, 1.24, 0.24, steelMid, null, { strokeAlpha: 0.38 });
    addCylinder(faces, [px + 0.08, -1.44 + cyOff, -0.09], [px + 0.08, -1.44 + cyOff, 0.09], 0.105, 0.105, 10, steelLight);

    // Front thumb lever arm (tilts smoothly as blades open)
    const leverTilt = -0.10 - openFrac * 0.22;
    const lx0 = px - 0.22;
    const ly0 = 0.08 + cyOff;
    const leverRot = ([x, y, z]) => {
      const dx = x - lx0;
      const dy = y - ly0;
      return [
        lx0 + dx * Math.cos(leverTilt) - dy * Math.sin(leverTilt),
        ly0 + dx * Math.sin(leverTilt) + dy * Math.cos(leverTilt),
        z
      ];
    };
    addBox(faces, lx0, -0.44 + cyOff, 0, 0.13, 0.96, 0.18, steelLight, leverRot, { strokeAlpha: 0.38 });

    // Hinge pivot pin across yoke
    addCylinder(faces, [px - 0.10, 0.08 + cyOff, -yokeHalfZ - 0.06], [px - 0.10, 0.08 + cyOff, yokeHalfZ + 0.06], 0.065, 0.065, 10, '#E2E8F0');

    // Rear angled adjustment screw rod + knurled thumb nut
    addCylinder(faces, [px - 0.02, -0.24 + cyOff, 0], [px + 0.84, -0.58 + cyOff, 0], 0.045, 0.045, 10, '#64748B');
    addCylinder(faces, [px + 0.42, -0.42 + cyOff, 0], [px + 0.54, -0.47 + cyOff, 0], 0.185, 0.185, 14, '#CBD5E1');
    addCylinder(faces, [px + 0.80, -0.56 + cyOff, 0], [px + 0.88, -0.60 + cyOff, 0], 0.058, 0.05, 10, '#475569');

    return faces;
  }

  if (toolId === 'tenaculum') {
    const steel = '#CBD5E1';
    const steelDark = '#94A3B8';
    addCylinder(faces, [-0.42, -1.28, -0.05], [0.0, 0.08, -0.04], 0.055, 0.048, 10, steel);
    addCylinder(faces, [0.0, 0.08, -0.04], [0.22, 1.32, -0.03], 0.048, 0.032, 10, steel);
    addCylinder(faces, [0.22, 1.32, -0.03], [0.04, 1.52, -0.02], 0.032, 0.018, 10, '#475569');

    addCylinder(faces, [0.42, -1.28, 0.05], [0.0, 0.08, 0.04], 0.055, 0.048, 10, steelDark);
    addCylinder(faces, [0.0, 0.08, 0.04], [-0.22, 1.32, 0.03], 0.048, 0.032, 10, steelDark);
    addCylinder(faces, [-0.22, 1.32, 0.03], [-0.04, 1.52, 0.02], 0.032, 0.018, 10, '#475569');

    addCylinder(faces, [0, 0.08, -0.10], [0, 0.08, 0.10], 0.09, 0.09, 12, '#E2E8F0');
    addBox(faces, 0, -1.02, 0, 0.68, 0.08, 0.07, steelDark);
    addTorusRing(faces, -0.48, -1.50, -0.04, 0.25, 0.055, 16, 8, 'xy', steel);
    addTorusRing(faces, 0.48, -1.50, 0.04, 0.25, 0.055, 16, 8, 'xy', steelDark);
    return faces;
  }

  if (toolId === 'uterine_sound') {
    // Seamless, single-piece metallic/white graduated Uterine Sound (zero break/gap, NO blue collar!)
    // Ergonomic flat thumb handle at bottom (-1.55..-0.72) seamlessly tapering into a continuous
    // gently curved graduated rod (-0.72..+1.52) with aligned cm rings and a smooth rounded olive tip.
    const steelLight = '#E2E8F0';
    const steelMid = '#CBD5E1';
    const steelDark = '#94A3B8';

    // 1. Contoured flat thumb handle (with rounded bottom end cap)
    addBox(faces, 0, -1.16, 0, 0.28, 0.78, 0.11, steelLight, null, { strokeAlpha: 0.36 });
    addCylinder(faces, [-0.10, -1.55, 0], [0.10, -1.55, 0], 0.062, 0.062, 10, steelLight);
    // Subtle grip ridges on flat handle
    [-1.34, -1.18, -1.02].forEach((gy) => {
      addBox(faces, 0, gy, 0.06, 0.18, 0.032, 0.015, steelDark, null, { strokeAlpha: 0 });
      addBox(faces, 0, gy, -0.06, 0.18, 0.032, 0.015, steelDark, null, { strokeAlpha: 0 });
    });

    // 2. Smooth tapered neck collar connecting handle (-0.78) DIRECTLY into shaft (-0.54) — zero gap!
    addCylinder(faces, [0, -0.82, 0], [0, -0.54, 0], 0.115, 0.068, 14, steelMid, { capA: false, capB: false });

    // 3. Continuous gently curved slender measuring rod sampled smoothly along a curve
    const rodPts = [];
    const rodSteps = 16;
    for (let i = 0; i <= rodSteps; i++) {
      const t = i / rodSteps; // 0 at neck (-0.56) -> 1 at rounded tip (+1.50)
      const y = -0.56 + t * 2.06;
      // Realistic gentle anterior uterine curve in the upper half of the sound
      const curveT = Math.max(0, (t - 0.32) / 0.68);
      const x = Math.pow(curveT, 2.0) * 0.36;
      const z = Math.pow(curveT, 1.8) * 0.08;
      const r = 0.068 - t * 0.016; // smoothly tapers from 0.068 to 0.052
      rodPts.push({ p: [x, y, z], r });
    }

    for (let i = 0; i < rodSteps; i++) {
      addCylinder(faces, rodPts[i].p, rodPts[i + 1].p, rodPts[i].r, rodPts[i + 1].r, 14, steelLight, {
        capA: false,
        capB: false
      });
    }

    // 4. Clean flush centimeter tick bands aligned EXACTLY along the curved rod centerline
    [5, 7, 9, 11, 13, 14].forEach((idx) => {
      const pA = rodPts[idx].p;
      const pB = rodPts[idx + 1].p;
      const midA = [
        pA[0] + (pB[0] - pA[0]) * 0.25,
        pA[1] + (pB[1] - pA[1]) * 0.25,
        pA[2] + (pB[2] - pA[2]) * 0.25
      ];
      const midB = [
        pA[0] + (pB[0] - pA[0]) * 0.55,
        pA[1] + (pB[1] - pA[1]) * 0.55,
        pA[2] + (pB[2] - pA[2]) * 0.55
      ];
      const rBand = rodPts[idx].r + 0.005;
      addCylinder(faces, midA, midB, rBand, rBand, 12, '#334155', { capA: false, capB: false });
    });

    // 5. Smooth rounded olive/bulbous atraumatic tip at the very top of the sound
    const tipBase = rodPts[rodSteps].p;
    const prevPt = rodPts[rodSteps - 1].p;
    const tdx = tipBase[0] - prevPt[0];
    const tdy = tipBase[1] - prevPt[1];
    const tdz = tipBase[2] - prevPt[2];
    const tLen = Math.hypot(tdx, tdy, tdz) || 1;
    const tux = tdx / tLen, tuy = tdy / tLen, tuz = tdz / tLen;
    const tipMid = [tipBase[0] + tux * 0.06, tipBase[1] + tuy * 0.06, tipBase[2] + tuz * 0.06];
    const tipEnd = [tipBase[0] + tux * 0.13, tipBase[1] + tuy * 0.13, tipBase[2] + tuz * 0.13];
    addCylinder(faces, tipBase, tipMid, 0.052, 0.088, 14, '#F8FAFC', { capA: false, capB: false });
    addCylinder(faces, tipMid, tipEnd, 0.088, 0.032, 14, '#FFFFFF', { capA: false, capB: true });
    return faces;
  }

  if (toolId === 'insertion_tube') {
    addCylinder(faces, [0, -0.35, 0], [0, 1.45, 0], 0.10, 0.09, 14, '#BAE6FD');
    addCylinder(faces, [0, 0.95, 0], [0, 1.48, 0], 0.055, 0.045, 10, '#FFFFFF');
    addBox(faces, 0, 0.45, 0, 0.56, 0.16, 0.26, '#0284C7');
    addBox(faces, 0, -0.95, 0, 0.44, 1.15, 0.22, '#FEF08A');
    addBox(faces, 0, -0.82, 0.13, 0.24, 0.38, 0.10, '#0284C7');
    addTorusRing(faces, 0, -1.66, 0, 0.22, 0.055, 14, 8, 'xy', '#FDE047');
    return faces;
  }

  if (toolId === 'iud_device') {
    const isCopper = opts.iudVariant === 'copper';
    addCylinder(faces, [0, 0.88, 0], [-0.55, 0.96, 0], 0.078, 0.070, 12, '#FFFFFF');
    addCylinder(faces, [-0.55, 0.96, 0], [-1.02, 0.78, 0], 0.070, 0.062, 12, '#FFFFFF');
    addCylinder(faces, [0, 0.88, 0], [0.55, 0.96, 0], 0.078, 0.070, 12, '#FFFFFF');
    addCylinder(faces, [0.55, 0.96, 0], [1.02, 0.78, 0], 0.070, 0.062, 12, '#FFFFFF');
    addCylinder(faces, [0, 0.88, 0], [0, -0.85, 0], 0.078, 0.078, 12, '#FFFFFF');
    if (isCopper) {
      for (let i = 0; i < 8; i++) {
        const y0 = 0.62 - i * 0.16;
        addCylinder(faces, [0, y0, 0], [0, y0 - 0.11, 0], 0.118, 0.118, 12, '#D97706');
      }
      addCylinder(faces, [-0.46, 0.95, 0], [-0.74, 0.91, 0], 0.098, 0.098, 10, '#D97706');
      addCylinder(faces, [0.46, 0.95, 0], [0.74, 0.91, 0], 0.098, 0.098, 10, '#D97706');
    } else {
      addCylinder(faces, [0, 0.66, 0], [0, -0.54, 0], 0.128, 0.128, 14, '#E05A93');
    }
    addTorusRing(faces, 0, -0.98, 0, 0.12, 0.04, 14, 8, 'xy', '#FFFFFF');
    addCylinder(faces, [-0.04, -1.10, 0], [-0.14, -1.72, 0.06], 0.022, 0.018, 8, '#64748B');
    addCylinder(faces, [0.04, -1.10, 0], [0.14, -1.72, -0.06], 0.022, 0.018, 8, '#64748B');
    return faces;
  }

  // medical_scissors
  const sLight = '#CBD5E1';
  const sDark = '#94A3B8';
  addCylinder(faces, [-0.36, -1.24, -0.04], [0, 0.08, -0.04], 0.055, 0.055, 10, sLight);
  addBox(faces, 0.18, 0.74, -0.04, 0.11, 1.32, 0.045, sLight, ([x, y, z]) => {
    const a = -0.22;
    const dx = x; const dy = y - 0.08;
    return [dx * Math.cos(a) - dy * Math.sin(a), 0.08 + dx * Math.sin(a) + dy * Math.cos(a), z];
  });
  addCylinder(faces, [0.36, -1.24, 0.04], [0, 0.08, 0.04], 0.055, 0.055, 10, sDark);
  addBox(faces, -0.18, 0.74, 0.04, 0.11, 1.32, 0.045, sDark, ([x, y, z]) => {
    const a = 0.22;
    const dx = x; const dy = y - 0.08;
    return [dx * Math.cos(a) - dy * Math.sin(a), 0.08 + dx * Math.sin(a) + dy * Math.cos(a), z];
  });
  addCylinder(faces, [0, 0.08, -0.09], [0, 0.08, 0.09], 0.085, 0.085, 12, '#E2E8F0');
  addTorusRing(faces, -0.44, -1.48, -0.04, 0.25, 0.055, 16, 8, 'xy', sLight);
  addTorusRing(faces, 0.44, -1.48, 0.04, 0.25, 0.055, 16, 8, 'xy', sDark);
  return faces;
}

export default function ObgynTool3DViewer({
  toolId,
  toolName,
  speculumSize = 'graves',
  onChangeSpeculumSize,
  bladeOpen = 0.38,
  onChangeBladeOpen
}) {
  const canvasRef = useRef(null);
  const quatRef = useRef(makeDefaultQuat(toolId));
  const draggingRef = useRef(false);
  const lastPtRef = useRef({ x: 0, y: 0 });
  const autoSpinRef = useRef(false);

  const [is360Active, setIs360Active] = useState(false);
  const [hasRotated, setHasRotated] = useState(false);
  const [iudVariant, setIudVariant] = useState('hormonal');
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(200, rect.width || 280);
    const cssH = Math.max(195, rect.height || 235);
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    // Clean studio radial backdrop
    const bgGrad = ctx.createRadialGradient(cssW * 0.5, cssH * 0.5, 14, cssW * 0.5, cssH * 0.5, Math.max(cssW, cssH) * 0.58);
    bgGrad.addColorStop(0, '#FFFFFF');
    bgGrad.addColorStop(1, '#FFF7FA');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Soft subtle ground shadow beneath the tool
    ctx.save();
    ctx.fillStyle = 'rgba(159, 19, 58, 0.07)';
    ctx.beginPath();
    ctx.ellipse(cssW * 0.5, cssH * 0.90, cssW * 0.30, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const meshItems = buildToolMesh(toolId, { speculumSize, bladeOpen, iudVariant });
    const q = quatRef.current;

    // Closer, larger projection so the Speculum, Sound, and every tool fill the widget boldly!
    const camDist = 5.1;
    const scale = Math.min(cssW, cssH) * (toolId === 'speculum' ? 1.46 : 1.48);
    const cx = cssW * 0.50;
    const cy = cssH * 0.52;

    const lx = -0.42, ly = 0.68, lz = 0.60;

    const projected = [];
    for (let i = 0; i < meshItems.length; i++) {
      const item = meshItems[i];
      const rPts = item.pts.map((p) => rotatePointByQuat(p, q));
      let avgZ = 0;
      for (let k = 0; k < rPts.length; k++) avgZ += rPts[k][2];
      avgZ /= rPts.length;

      const screenPts = rPts.map(([px, py, pz]) => {
        const denom = Math.max(1.6, camDist - pz);
        const persp = scale / denom;
        return [cx + px * persp, cy - py * persp];
      });

      if (item.type === 'line') {
        projected.push({
          type: 'line',
          avgZ: avgZ + 0.025, // slightly in front of its edge quad
          screenPts,
          color: item.color,
          width: item.width,
          alpha: item.alpha
        });
        continue;
      }

      const a = rPts[0], b = rPts[1], c = rPts[2];
      const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
      const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen; ny /= nLen; nz /= nLen;
      if (nz < 0) {
        nx = -nx; ny = -ny; nz = -nz;
      }

      const ndotl = Math.max(0, nx * lx + ny * ly + nz * lz);
      const intensity = 0.54 + ndotl * 0.60;
      const hx = lx, hy = ly, hz = lz + 1;
      const hLen = Math.hypot(hx, hy, hz) || 1;
      const ndoth = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen);
      const spec = Math.pow(ndoth, 16) * (item.shiny ?? 0.45);

      projected.push({
        type: 'poly',
        avgZ,
        screenPts,
        fill: shadeColor(item.color, intensity, spec),
        stroke: item.stroke,
        strokeAlpha: item.strokeAlpha
      });
    }

    projected.sort((p1, p2) => p1.avgZ - p2.avgZ);

    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      if (p.type === 'line') {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.screenPts[0][0], p.screenPts[0][1]);
        ctx.lineTo(p.screenPts[1][0], p.screenPts[1][1]);
        ctx.stroke();
        ctx.restore();
        continue;
      }

      ctx.beginPath();
      ctx.moveTo(p.screenPts[0][0], p.screenPts[0][1]);
      for (let k = 1; k < p.screenPts.length; k++) {
        ctx.lineTo(p.screenPts[k][0], p.screenPts[k][1]);
      }
      ctx.closePath();
      ctx.fillStyle = p.fill;
      ctx.fill();

      if (p.strokeAlpha > 0.05) {
        ctx.save();
        ctx.globalAlpha = p.strokeAlpha;
        ctx.strokeStyle = p.stroke;
        ctx.lineWidth = 0.9;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();
      } else {
        // Self-colored 0.75px hairline eliminates sub-pixel polygon seams with ZERO visible grid!
        ctx.strokeStyle = p.fill;
        ctx.lineWidth = 0.75;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    }

    ctx.restore();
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

    // Interactive 360° Canvas Stage
    h(
      'div',
      {
        className: `relative flex-1 min-h-[195px] my-1.5 rounded-2xl overflow-hidden border transition ${
          is360Active ? 'border-[#CF366C] ring-1 ring-[#FEACEC]' : 'border-[#F3E6EE]'
        } cursor-grab active:cursor-grabbing select-none touch-none`,
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerUp,
        onPointerCancel: handlePointerUp
      },
      h('canvas', {
        ref: canvasRef,
        className: 'w-full h-full block'
      }),
      h(
        'div',
        { className: 'pointer-events-none absolute bottom-1.5 right-2 px-2 py-0.5 rounded-full bg-white/85 border border-[#F3C8DA] text-[9px] font-extrabold text-[#9F133A]' },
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
            { className: 'flex items-center justify-between gap-1' },
            [
              { id: 'pederson', label: 'Pederson' },
              { id: 'graves', label: 'Graves' },
              { id: 'huffman', label: 'Huffman' }
            ].map((sz) =>
              h(
                'button',
                {
                  key: sz.id,
                  type: 'button',
                  onClick: () => onChangeSpeculumSize && onChangeSpeculumSize(sz.id),
                  className: `flex-1 py-1 px-1.5 rounded-full text-[10px] font-extrabold border transition cursor-pointer ${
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
