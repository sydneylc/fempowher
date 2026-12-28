/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 *
 * Interactive 360-degree 3D mesh viewer for OB/GYN procedure tools.
 * Zero external dependencies: high-DPI shaded polygon renderer with full
 * mouse + touch drag rotation across all angles.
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
  const k = Math.max(0.32, Math.min(1.22, intensity));
  const rr = Math.min(255, Math.round(r * k + spec * 72));
  const gg = Math.min(255, Math.round(g * k + spec * 72));
  const bb = Math.min(255, Math.round(b * k + spec * 78));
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
    const qy = quatFromAxisAngle(0, 1, 0, -0.58);
    const qx = quatFromAxisAngle(1, 0, 0, 0.22);
    return quatNormalize(quatMultiply(qx, qy));
  }
  const qy = quatFromAxisAngle(0, 1, 0, -0.42);
  const qx = quatFromAxisAngle(1, 0, 0, 0.18);
  return quatNormalize(quatMultiply(qx, qy));
}

// Geometry builder helpers
function addQuad(faces, p0, p1, p2, p3, color, stroke = '#2B2235', strokeAlpha = 0.55, shiny = 0.35) {
  faces.push({ pts: [p0, p1, p2, p3], color, stroke, strokeAlpha, shiny });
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
  const stroke = opts.stroke || '#2B2235';
  const strokeAlpha = opts.strokeAlpha ?? 0.52;
  const shiny = opts.shiny ?? 0.4;
  addQuad(faces, v[4], v[5], v[6], v[7], color, stroke, strokeAlpha, shiny); // front
  addQuad(faces, v[1], v[0], v[3], v[2], color, stroke, strokeAlpha, shiny); // back
  addQuad(faces, v[0], v[4], v[7], v[3], color, stroke, strokeAlpha, shiny); // left
  addQuad(faces, v[5], v[1], v[2], v[6], color, stroke, strokeAlpha, shiny); // right
  addQuad(faces, v[3], v[7], v[6], v[2], color, stroke, strokeAlpha, shiny); // top
  addQuad(faces, v[0], v[1], v[5], v[4], color, stroke, strokeAlpha, shiny); // bottom
}

function addCylinder(faces, pA, pB, rA, rB, segs, color, opts = {}) {
  const dx = pB[0] - pA[0];
  const dy = pB[1] - pA[1];
  const dz = pB[2] - pA[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const uz = dz / len;
  // Orthogonal basis (vx,vy,vz) and (wx,wy,wz)
  let ref = Math.abs(uy) < 0.85 ? [0, 1, 0] : [1, 0, 0];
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
  const stroke = opts.stroke || '#2B2235';
  const strokeAlpha = opts.strokeAlpha ?? 0.35;
  const shiny = opts.shiny ?? 0.5;
  for (let i = 0; i < segs; i++) {
    const next = (i + 1) % segs;
    addQuad(faces, ringA[i], ringA[next], ringB[next], ringB[i], color, stroke, strokeAlpha, shiny);
  }
  // End caps
  if (opts.capA !== false && rA > 0.01) {
    faces.push({ pts: ringA.slice().reverse(), color, stroke, strokeAlpha: 0.45, shiny });
  }
  if (opts.capB !== false && rB > 0.01) {
    faces.push({ pts: ringB.slice(), color, stroke, strokeAlpha: 0.45, shiny });
  }
}

function addTorusRing(faces, cx, cy, cz, majorR, minorR, majorSegs, minorSegs, planeAxis, color, opts = {}) {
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
      let x = 0, y = 0, z = 0;
      if (planeAxis === 'xy') {
        x = cx + r * ct;
        y = cy + r * st;
        z = cz + minorR * sp;
      } else {
        x = cx + minorR * sp;
        y = cy + r * st;
        z = cz + r * ct;
      }
      ring.push([x, y, z]);
    }
    pts.push(ring);
  }
  const stroke = opts.stroke || '#2B2235';
  const strokeAlpha = opts.strokeAlpha ?? 0.3;
  for (let i = 0; i < majorSegs; i++) {
    const ni = (i + 1) % majorSegs;
    for (let j = 0; j < minorSegs; j++) {
      const nj = (j + 1) % minorSegs;
      addQuad(faces, pts[i][j], pts[ni][j], pts[ni][nj], pts[i][nj], color, stroke, strokeAlpha, 0.55);
    }
  }
}

/**
 * Builds a hollow, curved duckbill speculum blade mesh with outer + inner surfaces
 * so rotating 360 degrees lets the user look straight inside the blades as well as around the exterior.
 */
function addDuckbillBlade(faces, cfg) {
  const {
    isUpper,
    length,
    halfWidth,
    archDepth,
    pivotX,
    pivotY,
    angleRad,
    outerColor,
    innerColor
  } = cfg;

  const uSteps = 9; // along length from rear (0) to rounded duckbill tip (1)
  const vSteps = 7; // across arch from -1 to +1
  const dir = isUpper ? 1 : -1; // upper blade domes +Y, lower blade domes -Y

  const cosA = Math.cos(angleRad);
  const sinA = Math.sin(angleRad);

  const transformLocal = (lx, ly, lz) => {
    const rx = lx * cosA - ly * sinA;
    const ry = lx * sinA + ly * cosA;
    return [pivotX + rx, pivotY + ry, lz];
  };

  const gridOut = [];
  const gridIn = [];
  const thickness = 0.045;

  for (let iu = 0; iu <= uSteps; iu++) {
    const u = iu / uSteps; // 0 = rear base near hinge, 1 = rounded front tip
    const xLocal = -u * length; // blades extend toward -X (matching 3/4 drawing orientation)
    // Gentle duckbill taper & rounded tip width profile
    const tipRound = u > 0.72 ? Math.sqrt(Math.max(0.04, 1 - Math.pow((u - 0.72) / 0.28, 2))) : 1;
    const midFlare = 1 + 0.12 * Math.sin(u * Math.PI);
    const w = halfWidth * midFlare * tipRound;
    // Slight smooth vertical duckbill spoon curvature along length
    const spoonY = dir * (0.11 + 0.08 * Math.sin(u * Math.PI * 0.85)) * (u > 0.86 ? 0.72 : 1);
    const arch = archDepth * (0.45 + 0.55 * tipRound);

    const rowOut = [];
    const rowIn = [];
    for (let iv = 0; iv <= vSteps; iv++) {
      const v = (iv / vSteps) * 2 - 1; // -1..+1 across Z
      const zLocal = v * w;
      const archCurve = Math.cos(v * Math.PI * 0.5);
      const yBase = spoonY + dir * arch * archCurve;
      rowOut.push(transformLocal(xLocal, yBase + dir * thickness * 0.5, zLocal));
      rowIn.push(transformLocal(xLocal, yBase - dir * thickness * 0.5, zLocal));
    }
    gridOut.push(rowOut);
    gridIn.push(rowIn);
  }

  for (let iu = 0; iu < uSteps; iu++) {
    for (let iv = 0; iv < vSteps; iv++) {
      const isEdge = iu === 0 || iu === uSteps - 1 || iv === 0 || iv === vSteps - 1;
      const alpha = isEdge ? 0.42 : 0.16;
      if (isUpper) {
        addQuad(faces, gridOut[iu][iv], gridOut[iu + 1][iv], gridOut[iu + 1][iv + 1], gridOut[iu][iv + 1], outerColor, '#2B2235', alpha, 0.55);
        addQuad(faces, gridIn[iu][iv + 1], gridIn[iu + 1][iv + 1], gridIn[iu + 1][iv], gridIn[iu][iv], innerColor, '#2B2235', 0.14, 0.2);
      } else {
        addQuad(faces, gridOut[iu][iv + 1], gridOut[iu + 1][iv + 1], gridOut[iu + 1][iv], gridOut[iu][iv], outerColor, '#2B2235', alpha, 0.55);
        addQuad(faces, gridIn[iu][iv], gridIn[iu + 1][iv], gridIn[iu + 1][iv + 1], gridIn[iu][iv + 1], innerColor, '#2B2235', 0.14, 0.2);
      }
    }
  }
  // Side rims closing thickness between outer & inner surfaces
  for (let iu = 0; iu < uSteps; iu++) {
    addQuad(faces, gridOut[iu][0], gridIn[iu][0], gridIn[iu + 1][0], gridOut[iu + 1][0], '#CBD5E1', '#2B2235', 0.5, 0.4);
    addQuad(faces, gridOut[iu][vSteps], gridOut[iu + 1][vSteps], gridIn[iu + 1][vSteps], gridIn[iu][vSteps], '#CBD5E1', '#2B2235', 0.5, 0.4);
  }
}

function buildToolMesh(toolId, opts = {}) {
  const faces = [];

  if (toolId === 'speculum') {
    const sizeId = opts.speculumSize || 'graves';
    const openFrac = Math.max(0, Math.min(1, Number(opts.bladeOpen ?? 0.35)));

    // Real anatomical proportions by speculum type!
    const dims =
      sizeId === 'pederson'
        ? { length: 2.05, halfWidth: 0.34, archDepth: 0.13 } // Flat & narrow
        : sizeId === 'huffman'
          ? { length: 1.55, halfWidth: 0.25, archDepth: 0.11 } // Extra-narrow & short
          : { length: 2.15, halfWidth: 0.56, archDepth: 0.26 }; // Graves: wider curved duckbill

    const steelLight = '#DCE3EC';
    const steelMid = '#BAC4D1';
    const steelInner = '#94A3B8';

    // Upper blade pivots upward around hinge (0.45, 0.28)
    const upperAngle = -0.14 - openFrac * 0.34;
    const lowerAngle = 0.08 + openFrac * 0.08;

    addDuckbillBlade(faces, {
      isUpper: true,
      length: dims.length,
      halfWidth: dims.halfWidth,
      archDepth: dims.archDepth,
      pivotX: 0.55,
      pivotY: 0.25,
      angleRad: upperAngle,
      outerColor: steelLight,
      innerColor: steelInner
    });

    addDuckbillBlade(faces, {
      isUpper: false,
      length: dims.length,
      halfWidth: dims.halfWidth,
      archDepth: dims.archDepth,
      pivotX: 0.55,
      pivotY: 0.12,
      angleRad: lowerAngle,
      outerColor: steelMid,
      innerColor: '#8292A6'
    });

    // Rear curved U-yoke / collar frame connecting blades to handle
    const yokeHalfZ = dims.halfWidth + 0.07;
    addCylinder(faces, [0.58, 0.38, -yokeHalfZ], [0.68, -0.14, -yokeHalfZ], 0.08, 0.08, 8, steelMid);
    addCylinder(faces, [0.58, 0.38, yokeHalfZ], [0.68, -0.14, yokeHalfZ], 0.08, 0.08, 8, steelMid);
    addCylinder(faces, [0.68, -0.14, -yokeHalfZ], [0.68, -0.14, yokeHalfZ], 0.085, 0.085, 8, steelMid);
    // Upper yoke arch over the viewing window (leaves viewing window open in the back!)
    addCylinder(faces, [0.58, 0.38, -yokeHalfZ], [0.62, 0.62, -yokeHalfZ * 0.55], 0.07, 0.07, 8, steelLight);
    addCylinder(faces, [0.62, 0.62, -yokeHalfZ * 0.55], [0.62, 0.62, yokeHalfZ * 0.55], 0.07, 0.07, 8, steelLight);
    addCylinder(faces, [0.62, 0.62, yokeHalfZ * 0.55], [0.58, 0.38, yokeHalfZ], 0.07, 0.07, 8, steelLight);

    // Main stationary downward grip handle
    addBox(faces, 0.68, -0.82, 0, 0.19, 1.32, 0.24, steelMid);
    addCylinder(faces, [0.68, -1.48, -0.09], [0.68, -1.48, 0.09], 0.11, 0.11, 8, steelLight);

    // Front thumb lever arm (tilts subtly as blades open!)
    const leverTilt = -0.12 - openFrac * 0.22;
    const leverRot = ([x, y, z]) => {
      const dx = x - 0.36;
      const dy = y - 0.12;
      return [
        0.36 + dx * Math.cos(leverTilt) - dy * Math.sin(leverTilt),
        0.12 + dx * Math.sin(leverTilt) + dy * Math.cos(leverTilt),
        z
      ];
    };
    addBox(faces, 0.36, -0.44, 0, 0.14, 1.02, 0.19, steelLight, leverRot);

    // Hinge pivot pins on both sides
    addCylinder(faces, [0.46, 0.12, -yokeHalfZ - 0.07], [0.46, 0.12, yokeHalfZ + 0.07], 0.07, 0.07, 8, '#E2E8F0');

    // Rear angled adjustment screw rod + knurled thumb nut
    addCylinder(faces, [0.55, -0.22, 0], [1.46, -0.58, 0], 0.045, 0.045, 8, '#64748B');
    // Thumb nut wheel
    addCylinder(faces, [1.02, -0.41, 0], [1.14, -0.46, 0], 0.19, 0.19, 12, '#CBD5E1');
    // End screw tip
    addCylinder(faces, [1.42, -0.56, 0], [1.50, -0.60, 0], 0.06, 0.05, 8, '#475569');

    return faces;
  }

  if (toolId === 'tenaculum') {
    const steel = '#CBD5E1';
    const steelDark = '#94A3B8';
    // Crossed slender shafts from finger rings (bottom) through pivot to pincer tips (top)
    addCylinder(faces, [-0.42, -1.35, -0.05], [0.0, 0.05, -0.04], 0.055, 0.048, 8, steel);
    addCylinder(faces, [0.0, 0.05, -0.04], [0.22, 1.28, -0.03], 0.048, 0.032, 8, steel);
    addCylinder(faces, [0.22, 1.28, -0.03], [0.04, 1.48, -0.02], 0.032, 0.018, 8, '#475569');

    addCylinder(faces, [0.42, -1.35, 0.05], [0.0, 0.05, 0.04], 0.055, 0.048, 8, steelDark);
    addCylinder(faces, [0.0, 0.05, 0.04], [-0.22, 1.28, 0.03], 0.048, 0.032, 8, steelDark);
    addCylinder(faces, [-0.22, 1.28, 0.03], [-0.04, 1.48, 0.02], 0.032, 0.018, 8, '#475569');

    // Pivot screw
    addCylinder(faces, [0, 0.05, -0.10], [0, 0.05, 0.10], 0.09, 0.09, 10, '#E2E8F0');
    // Ratchet lock bar near handles
    addBox(faces, 0, -1.08, 0, 0.68, 0.08, 0.07, steelDark);
    // Twin finger rings
    addTorusRing(faces, -0.48, -1.56, -0.04, 0.25, 0.055, 14, 6, 'xy', steel);
    addTorusRing(faces, 0.48, -1.56, 0.04, 0.25, 0.055, 14, 6, 'xy', steelDark);
    return faces;
  }

  if (toolId === 'uterine_sound') {
    // Slender gently curved measuring rod with cm marks + blue depth flange + grip handle
    const pts = [
      [0, -1.45, 0],
      [0, -0.60, 0],
      [0, 0.25, 0.02],
      [0.06, 0.85, 0.06],
      [0.18, 1.42, 0.12]
    ];
    // Ergonomic flat handle at bottom
    addBox(faces, 0, -1.25, 0, 0.26, 0.78, 0.14, '#FFFFFF');
    // Rod segments
    for (let i = 1; i < pts.length - 1; i++) {
      addCylinder(faces, pts[i], pts[i + 1], 0.065, 0.055, 10, '#F1F5F9');
    }
    // Etched centimeter rings along shaft
    [0.05, 0.35, 0.65, 0.95, 1.20].forEach((yMark, idx) => {
      const xOff = idx >= 3 ? (idx - 2) * 0.05 : 0;
      addCylinder(faces, [xOff, yMark, 0.04], [xOff, yMark + 0.035, 0.04], 0.072, 0.072, 8, '#334155');
    });
    // Blue cervical depth-marker flange
    addBox(faces, 0, -0.22, 0.01, 0.48, 0.16, 0.22, '#3B82F6');
    // Smooth rounded tip
    addCylinder(faces, [0.18, 1.40, 0.12], [0.20, 1.52, 0.13], 0.095, 0.055, 10, '#FFFFFF');
    return faces;
  }

  if (toolId === 'insertion_tube') {
    // Translucent sky-blue insertion sheath + movable blue flange + yellow ergonomic slider handle
    addCylinder(faces, [0, -0.35, 0], [0, 1.45, 0], 0.10, 0.09, 12, '#BAE6FD');
    // Inner visible folded IUD white tip peeking inside upper sheath
    addCylinder(faces, [0, 0.95, 0], [0, 1.48, 0], 0.055, 0.045, 8, '#FFFFFF');
    // Cervical depth flange collar
    addBox(faces, 0, 0.45, 0, 0.56, 0.16, 0.26, '#0284C7');
    // Yellow-cream contoured applicator handle
    addBox(faces, 0, -0.95, 0, 0.44, 1.15, 0.22, '#FEF08A');
    // Blue thumb slider button on front of handle
    addBox(faces, 0, -0.82, 0.13, 0.24, 0.38, 0.10, '#0284C7');
    // Thumb ring at base
    addTorusRing(faces, 0, -1.66, 0, 0.22, 0.055, 12, 6, 'xy', '#FDE047');
    return faces;
  }

  if (toolId === 'iud_device') {
    const isCopper = opts.iudVariant === 'copper';
    // T-shaped flexible upper arms (curved gently like Mirena/Paragard)
    addCylinder(faces, [0, 0.88, 0], [-0.55, 0.96, 0], 0.075, 0.068, 10, '#FFFFFF');
    addCylinder(faces, [-0.55, 0.96, 0], [-1.02, 0.78, 0], 0.068, 0.06, 10, '#FFFFFF');
    addCylinder(faces, [0, 0.88, 0], [0.55, 0.96, 0], 0.075, 0.068, 10, '#FFFFFF');
    addCylinder(faces, [0.55, 0.96, 0], [1.02, 0.78, 0], 0.068, 0.06, 10, '#FFFFFF');
    // Vertical stem
    addCylinder(faces, [0, 0.88, 0], [0, -0.85, 0], 0.075, 0.075, 10, '#FFFFFF');
    // Hormonal progestin cylinder (rose-pink) OR copper coil wrap
    if (isCopper) {
      for (let i = 0; i < 8; i++) {
        const y0 = 0.62 - i * 0.16;
        addCylinder(faces, [0, y0, 0], [0, y0 - 0.11, 0], 0.115, 0.115, 10, '#D97706');
      }
      addCylinder(faces, [-0.46, 0.95, 0], [-0.74, 0.91, 0], 0.095, 0.095, 8, '#D97706');
      addCylinder(faces, [0.46, 0.95, 0], [0.74, 0.91, 0], 0.095, 0.095, 8, '#D97706');
    } else {
      addCylinder(faces, [0, 0.66, 0], [0, -0.54, 0], 0.125, 0.125, 12, '#E05A93');
    }
    // Bottom retrieval loop
    addTorusRing(faces, 0, -0.98, 0, 0.12, 0.04, 12, 6, 'xy', '#FFFFFF');
    // Two soft strings trailing below
    addCylinder(faces, [-0.04, -1.10, 0], [-0.14, -1.72, 0.06], 0.022, 0.018, 6, '#64748B');
    addCylinder(faces, [0.04, -1.10, 0], [0.14, -1.72, -0.06], 0.022, 0.018, 6, '#64748B');
    return faces;
  }

  // medical_scissors
  const sLight = '#CBD5E1';
  const sDark = '#94A3B8';
  // Left handle -> pivot -> upper-right blade
  addCylinder(faces, [-0.36, -1.28, -0.04], [0, 0.05, -0.04], 0.055, 0.055, 8, sLight);
  addBox(faces, 0.18, 0.72, -0.04, 0.11, 1.32, 0.045, sLight, ([x, y, z]) => {
    const a = -0.22;
    const dx = x; const dy = y - 0.05;
    return [dx * Math.cos(a) - dy * Math.sin(a), 0.05 + dx * Math.sin(a) + dy * Math.cos(a), z];
  });
  // Right handle -> pivot -> upper-left blade
  addCylinder(faces, [0.36, -1.28, 0.04], [0, 0.05, 0.04], 0.055, 0.055, 8, sDark);
  addBox(faces, -0.18, 0.72, 0.04, 0.11, 1.32, 0.045, sDark, ([x, y, z]) => {
    const a = 0.22;
    const dx = x; const dy = y - 0.05;
    return [dx * Math.cos(a) - dy * Math.sin(a), 0.05 + dx * Math.sin(a) + dy * Math.cos(a), z];
  });
  addCylinder(faces, [0, 0.05, -0.09], [0, 0.05, 0.09], 0.085, 0.085, 10, '#E2E8F0');
  addTorusRing(faces, -0.44, -1.52, -0.04, 0.25, 0.055, 14, 6, 'xy', sLight);
  addTorusRing(faces, 0.44, -1.52, 0.04, 0.25, 0.055, 14, 6, 'xy', sDark);
  return faces;
}

export default function ObgynTool3DViewer({
  toolId,
  toolName,
  speculumSize = 'graves',
  onChangeSpeculumSize,
  bladeOpen = 0.35,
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

  // Reset orientation nicely when switching tools
  useEffect(() => {
    quatRef.current = makeDefaultQuat(toolId);
    autoSpinRef.current = false;
    setIs360Active(false);
    setHasRotated(false);
    setRenderTick((n) => n + 1);
  }, [toolId]);

  // Continuous gentle 360 spin loop while 360 mode is spinning (stops cleanly when user grabs)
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

  // Draw the 3D mesh on high-DPI canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(200, rect.width || 280);
    const cssH = Math.max(175, rect.height || 210);
    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    // Soft studio radial backdrop shadow under the tool
    const bgGrad = ctx.createRadialGradient(cssW * 0.5, cssH * 0.52, 12, cssW * 0.5, cssH * 0.52, Math.max(cssW, cssH) * 0.55);
    bgGrad.addColorStop(0, '#FFFFFF');
    bgGrad.addColorStop(1, '#FFF7FA');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle ground contact oval shadow
    ctx.save();
    ctx.fillStyle = 'rgba(159, 19, 58, 0.07)';
    ctx.beginPath();
    ctx.ellipse(cssW * 0.5, cssH * 0.87, cssW * 0.26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const meshFaces = buildToolMesh(toolId, { speculumSize, bladeOpen, iudVariant });
    const q = quatRef.current;

    const camDist = 6.4;
    const scale = Math.min(cssW, cssH) * 0.78;
    const cx = cssW * 0.50;
    const cy = cssH * 0.54;

    // Light direction (upper-left-front)
    const lx = -0.45, ly = 0.65, lz = 0.61;

    const projected = [];
    for (let i = 0; i < meshFaces.length; i++) {
      const f = meshFaces[i];
      const rPts = f.pts.map((p) => rotatePointByQuat(p, q));
      // Average Z for painter's sort
      let avgZ = 0;
      for (let k = 0; k < rPts.length; k++) avgZ += rPts[k][2];
      avgZ /= rPts.length;

      // Face normal (for directional shading + specular)
      const a = rPts[0], b = rPts[1], c = rPts[2];
      const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2];
      const e2x = c[0] - a[0], e2y = c[1] - a[1], e2z = c[2] - a[2];
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen; ny /= nLen; nz /= nLen;
      // Double-sided lighting so inside of hollow blades is cleanly shaded
      if (nz < 0) {
        nx = -nx; ny = -ny; nz = -nz;
      }

      const ndotl = Math.max(0, nx * lx + ny * ly + nz * lz);
      const intensity = 0.52 + ndotl * 0.62;
      // Specular glint
      const hx = lx, hy = ly, hz = lz + 1;
      const hLen = Math.hypot(hx, hy, hz) || 1;
      const ndoth = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen);
      const spec = Math.pow(ndoth, 14) * (f.shiny ?? 0.35);

      const screenPts = rPts.map(([px, py, pz]) => {
        const denom = Math.max(1.8, camDist - pz);
        const persp = scale / denom;
        return [cx + px * persp, cy - py * persp];
      });

      projected.push({
        avgZ,
        screenPts,
        fill: shadeColor(f.color, intensity, spec),
        stroke: f.stroke,
        strokeAlpha: f.strokeAlpha
      });
    }

    projected.sort((p1, p2) => p1.avgZ - p2.avgZ);

    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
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
      className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-3.5 shadow-sm flex flex-col justify-between h-full min-h-[275px]'
    },
    // Top Header: Tool Name on Left + 360 Circling Arrows Button on Top-Right (matching sketch!)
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
        // Rounded square 360° circling arrows button (just like Sydney's sketch!)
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
            // Upper-right circling arrow
            h('path', { d: 'M 7 11 A 8 8 0 0 1 20.5 9.2' }),
            h('polyline', { points: '17.2,6.2 21.2,9.3 17.5,12.2' }),
            // Lower-left circling arrow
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
        className: `relative flex-1 min-h-[175px] my-1.5 rounded-2xl overflow-hidden border transition ${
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
          // Speculum size switcher synced with left-side Speculum size cards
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
          // Open / Close hinged duckbill blades slider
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
