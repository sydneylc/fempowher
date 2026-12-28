/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 *
 * Shared "My Vagina" avatar morphologies, skin-tone spectrum, localStorage sync,
 * and SVG renderer (kept in 1:1 parity with MyBodyInteractiveHomePage1.html).
 */

export const MY_VAGINA_STORAGE_KEY = 'fempowher_my_vagina_state_v1';

export const MY_VAGINA_TYPES = [
  // Row 1
  { id: 'v1',  style: 'asymmetric_left_wing',   outer: '#9E6B43', shade: '#7A4E2C', inner: '#F48FB1', deep: '#B81D4E' },
  { id: 'v2',  style: 'wavy_ribbons_closed',    outer: '#F7DFBA', shade: '#DFBA88', inner: '#F582A8', deep: '#C2185B' },
  { id: 'v3',  style: 'prominent_clit_diamond', outer: '#F2D2A9', shade: '#D4AB78', inner: '#F078A0', deep: '#AD1448' },
  { id: 'v4',  style: 'tucked_neat_oval',       outer: '#FAE3C6', shade: '#E0BE93', inner: '#F48FB1', deep: '#B81D4E' },
  { id: 'v5',  style: 'scalloped_uneven_right', outer: '#8C5835', shade: '#663B1E', inner: '#EC769B', deep: '#9E1140' },

  // Row 2
  { id: 'v6',  style: 'ruffled_ruffle_cover',   outer: '#7D4E2D', shade: '#593318', inner: '#F288AB', deep: '#A31242' },
  { id: 'v7',  style: 'bottom_bloom_open',      outer: '#F6DCBA', shade: '#D9B484', inner: '#F484A8', deep: '#C4164E' },
  { id: 'v8',  style: 'low_teardrop_inner',     outer: '#96613B', shade: '#6E4223', inner: '#F386AA', deep: '#AD1448' },
  { id: 'v9',  style: 'scalloped_arch_open',    outer: '#F8E2C2', shade: '#DCBA8E', inner: '#F07CA2', deep: '#960E3A' },
  { id: 'v10', style: 'butterfly_double_wings', outer: '#C68B59', shade: '#9E673A', inner: '#F27EA4', deep: '#B01549' },

  // Row 3
  { id: 'v11', style: 'top_heavy_hood_fold',    outer: '#61391F', shade: '#422310', inner: '#E06C92', deep: '#870B34' },
  { id: 'v12', style: 'asymmetric_right_hang',  outer: '#E5B88B', shade: '#C29162', inner: '#F0789E', deep: '#AB1446' },
  { id: 'v13', style: 'full_puffy_closed_slit', outer: '#B0764B', shade: '#8A5530', inner: '#EB759B', deep: '#99103D' },
  { id: 'v14', style: 'crinkled_orchid_petals', outer: '#4D2B16', shade: '#30180A', inner: '#D9668B', deep: '#7A082E' },
  { id: 'v15', style: 'exposed_pearl_split',    outer: '#F5D6B4', shade: '#D6AF85', inner: '#F486AA', deep: '#B8194D' },

  // Row 4
  { id: 'v16', style: 'wavy_s_curve_seam',      outer: '#855332', shade: '#5E361C', inner: '#EA749A', deep: '#940E3B' },
  { id: 'v17', style: 'wide_round_peach',       outer: '#D6A174', shade: '#B27B4E', inner: '#F17CA2', deep: '#AA1445' },
  { id: 'v18', style: 'long_pendulous_lips',    outer: '#6B4023', shade: '#4A2812', inner: '#E56F95', deep: '#8C0C36' },
  { id: 'v19', style: 'heart_crested_top',      outer: '#ECC69D', shade: '#C99E70', inner: '#F382A7', deep: '#B5174B' },
  { id: 'v20', style: 'triple_ripple_asymm',    outer: '#57321A', shade: '#381D0C', inner: '#DC688E', deep: '#7D092F' },

  // Row 5 (FGM Types I-IV educational options)
  { id: 'v21', style: 'fgm_type_1_clitoridectomy', outer: '#B0764B', shade: '#8A5530', inner: '#F284A8', deep: '#A81346' },
  { id: 'v22', style: 'fgm_type_2_excision',       outer: '#8C5835', shade: '#663B1E', inner: '#EA789C', deep: '#9E1140' },
  { id: 'v23', style: 'fgm_type_3_infibulation',   outer: '#6E3D19', shade: '#4D270C', inner: '#DF6B90', deep: '#820A32' },
  { id: 'v24', style: 'fgm_type_4_piercing',       outer: '#E5B88B', shade: '#C29162', inner: '#F486AA', deep: '#B8194D' }
];

export const MY_VAGINA_SKIN_STOPS = [
  { pct: 0,   outer: '#FFF3EB', shade: '#E8CBB8', label: 'Alabaster' },
  { pct: 12,  outer: '#FDE4D2', shade: '#E2BEA5', label: 'Porcelain' },
  { pct: 24,  outer: '#F9D2B5', shade: '#DAA986', label: 'Fair Peach' },
  { pct: 36,  outer: '#F3C095', shade: '#D29666', label: 'Light Warm' },
  { pct: 48,  outer: '#E6AD78', shade: '#C4844C', label: 'Golden Sand' },
  { pct: 58,  outer: '#D5965E', shade: '#B27038', label: 'Honey Tan' },
  { pct: 68,  outer: '#C17F47', shade: '#9C5C27', label: 'Warm Caramel' },
  { pct: 76,  outer: '#9E6B43', shade: '#7A4E2C', label: 'Chestnut' },
  { pct: 84,  outer: '#8C5225', shade: '#683812', label: 'Rich Amber' },
  { pct: 92,  outer: '#6E3D19', shade: '#4D270C', label: 'Deep Mahogany' },
  { pct: 100, outer: '#3D1E0D', shade: '#241005', label: 'Deep Ebony' }
];

export function shiftHexLum(hexStr, ratio) {
  const clean = String(hexStr || '#9E6B43').replace('#', '').trim();
  const full = clean.length === 3
    ? clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
    : clean.padEnd(6, '0');
  const r = parseInt(full.slice(0, 2), 16) || 158;
  const g = parseInt(full.slice(2, 4), 16) || 107;
  const b = parseInt(full.slice(4, 6), 16) || 67;
  const adj = (c) => {
    if (ratio >= 0) return Math.min(255, Math.round(c + (255 - c) * ratio));
    return Math.max(0, Math.round(c * (1 + ratio)));
  };
  const toH = (n) => n.toString(16).padStart(2, '0');
  return `#${toH(adj(r))}${toH(adj(g))}${toH(adj(b))}`;
}

export function loadSavedMyVaginaState() {
  const fallback = {
    selectedTypeId: 'v1',
    skinPct: 76,
    customOuterHex: null,
    customShadeHex: null
  };
  try {
    const raw = localStorage.getItem(MY_VAGINA_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    const validType = MY_VAGINA_TYPES.some((v) => v.id === parsed.selectedTypeId) ? parsed.selectedTypeId : 'v1';
    return {
      selectedTypeId: validType,
      skinPct: Number.isFinite(Number(parsed.skinPct)) ? Number(parsed.skinPct) : 76,
      customOuterHex: typeof parsed.customOuterHex === 'string' && parsed.customOuterHex.startsWith('#') ? parsed.customOuterHex : null,
      customShadeHex: typeof parsed.customShadeHex === 'string' && parsed.customShadeHex.startsWith('#') ? parsed.customShadeHex : null
    };
  } catch {
    return fallback;
  }
}

export function getResolvedMyVaginaConfig(savedState) {
  const st = savedState || loadSavedMyVaginaState();
  const vType = MY_VAGINA_TYPES.find((v) => v.id === st.selectedTypeId) || MY_VAGINA_TYPES[0];
  const outer = st.customOuterHex || vType.outer;
  const shade = st.customShadeHex || vType.shade;
  return {
    state: st,
    vType,
    outer,
    shade,
    inner: vType.inner,
    deep: vType.deep
  };
}

let _sharedVaginaSvgCounter = 0;

/**
 * Returns the inner SVG <g> markup (without outer <svg>) centered at (0, 0) within ~[-36..36, -40..40]
 * so it can be embedded directly inside larger illustrations (such as the Clinician's View between open thighs).
 */
export function buildVaginaInnerSvgMarkup(vType, opts = {}) {
  const rawOut = opts.overrideOuter || vType.outer;
  const shd = opts.overrideShade || vType.shade;
  const rawInn = vType.inner;
  const rawDep = vType.deep;
  const ink = '#2B1B17';
  const st = vType.style;
  const uid = `obgyn_vag_${vType.id || 'v1'}_${++_sharedVaginaSvgCounter}`;

  const outCrease = shiftHexLum(rawOut, -0.14);
  const outCrown = shiftHexLum(rawOut, 0.13);
  const innCrease = shiftHexLum(rawInn, -0.14);
  const innCenterCrease = shiftHexLum(rawInn, -0.17);
  const innCrown = shiftHexLum(rawInn, 0.17);
  const depCore = shiftHexLum(rawDep, -0.45);

  const defsSvg = `
    <defs>
      <linearGradient id="${uid}-outer-slug" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${outCrease}" />
        <stop offset="14%" stop-color="${outCrown}" />
        <stop offset="31%" stop-color="${outCrease}" />
        <stop offset="50%" stop-color="${rawOut}" />
        <stop offset="69%" stop-color="${outCrease}" />
        <stop offset="86%" stop-color="${outCrown}" />
        <stop offset="100%" stop-color="${outCrease}" />
      </linearGradient>
      <linearGradient id="${uid}-inner-slug" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${innCrease}" />
        <stop offset="24%" stop-color="${innCrown}" />
        <stop offset="45%" stop-color="${rawInn}" />
        <stop offset="50%" stop-color="${innCenterCrease}" />
        <stop offset="55%" stop-color="${rawInn}" />
        <stop offset="76%" stop-color="${innCrown}" />
        <stop offset="100%" stop-color="${innCrease}" />
      </linearGradient>
      <radialGradient id="${uid}-clit-ball" cx="35%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="45%" stop-color="#FFE5EC" />
        <stop offset="82%" stop-color="#E598B2" />
        <stop offset="100%" stop-color="#9E3B5C" />
      </radialGradient>
      <radialGradient id="${uid}-hole-depth" cx="48%" cy="45%" r="65%">
        <stop offset="0%" stop-color="${depCore}" />
        <stop offset="62%" stop-color="${rawDep}" />
        <stop offset="100%" stop-color="${depCore}" />
      </radialGradient>
    </defs>
  `;

  const out = `url(#${uid}-outer-slug)`;
  const inn = `url(#${uid}-inner-slug)`;
  const dep = `url(#${uid}-hole-depth)`;
  const ballFill = `url(#${uid}-clit-ball)`;

  let art = '';
  if (st === 'asymmetric_left_wing') {
    art = `
      <path d="M 0 -32 C 25 -28, 28 24, 0 33 C -28 24, -25 -28, 0 -32 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -3 -27 C -19 -16, -20 16, -3 28" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 3 -27 C 19 -16, 20 16, 3 28" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -27 C -8 -24, -18 -10, -14 -2 C -9 4, -15 14, 0 27 C 10 18, 8 4, 16 -4 C 19 -10, 6 -16, 0 -27 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round" />
      <path d="M 0 -19 C -6 -10, 4 -2, -2 10 C -4 16, 0 21, 0 24" fill="none" stroke="${ink}" stroke-width="1.0" stroke-linecap="round" />
      <ellipse cx="1" cy="11" rx="3.2" ry="7.5" fill="${dep}" stroke="${ink}" stroke-width="0.9" />
      <circle cx="0" cy="-21" r="2.6" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'wavy_ribbons_closed') {
    art = `
      <path d="M -4 -26 C 18 -27, 27 -4, 22 16 C 18 27, 8 32, 0 33 C -8 32, -18 27, -22 16 C -27 -4, -18 -27, -4 -26 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -8 -24 C -19 -10, -20 12, -9 28" fill="none" stroke="${shd}" stroke-width="1.2" stroke-linecap="round" />
      <path d="M 8 -24 C 19 -10, 20 12, 9 28" fill="none" stroke="${shd}" stroke-width="1.2" stroke-linecap="round" />
      <path d="M -2 -25 C -12 -15, -7 -2, -13 9 C -16 17, -6 25, 0 31 C 6 25, 16 17, 13 9 C 7 -2, 12 -15, 2 -25 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 0 -24 C -5 -14, 4 -4, -3 7 C -7 14, 3 22, 0 30" fill="none" stroke="${dep}" stroke-width="2.1" stroke-linecap="round" />
      <path d="M 0 -24 C -5 -14, 4 -4, -3 7 C -7 14, 3 22, 0 30" fill="none" stroke="${ink}" stroke-width="0.95" stroke-linecap="round" />
    `;
  } else if (st === 'prominent_clit_diamond') {
    art = `
      <path d="M 0 -35 C 7 -24, 27 -12, 26 3 C 25 17, 10 28, 0 33 C -10 28, -25 17, -26 3 C -27 -12, -7 -24, 0 -35 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" stroke-linejoin="round" />
      <path d="M -3 -24 C -17 -12, -18 12, -4 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 3 -24 C 17 -12, 18 12, 4 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -22 C -11 -14, -14 8, 0 26 C 14 8, 11 -14, 0 -22 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 0 -12 C -7 -4, -6 10, 0 18 C 6 10, 7 -4, 0 -12 Z" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <ellipse cx="0" cy="-19" rx="3.2" ry="4.5" fill="#FFE5EC" stroke="${ink}" stroke-width="0.95" />
    `;
  } else if (st === 'tucked_neat_oval') {
    art = `
      <path d="M 0 -31 C 21 -22, 22 18, 0 32 C -22 18, -21 -22, 0 -31 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -3 -24 C -14 -12, -14 12, -3 25" fill="none" stroke="${shd}" stroke-width="1.1" stroke-linecap="round" />
      <path d="M 3 -24 C 14 -12, 14 12, 3 25" fill="none" stroke="${shd}" stroke-width="1.1" stroke-linecap="round" />
      <path d="M 0 -23 C -11 -12, -11 14, 0 26 C 11 14, 11 -12, 0 -23 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="3" rx="3.4" ry="11" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
      <circle cx="0" cy="-17" r="2.4" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'scalloped_uneven_right') {
    art = `
      <path d="M -2 -31 C 10 -33, 28 -18, 25 -5 C 22 6, 15 10, 17 20 C 18 27, 6 33, -2 32 C -14 30, -23 20, -21 7 C -19 -4, -24 -14, -17 -23 C -12 -29, -7 -30, -2 -31 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" stroke-linejoin="round" />
      <path d="M -2 -25 C 14 -22, 18 -8, 12 3 C 8 10, 11 19, 0 26 C -11 20, -14 8, -11 -4 C -9 -14, -13 -21, -2 -25 Z" fill="${shd}" stroke="${ink}" stroke-width="1.0" />
      <path d="M -1 -19 C -12 -16, -6 -3, -10 7 C -12 14, -4 19, 0 22 C 6 16, 5 4, 11 -4 C 14 -10, 5 -17, -1 -19 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="1" rx="3.8" ry="10.5" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <circle cx="-1" cy="-15" r="2.5" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'ruffled_ruffle_cover') {
    art = `
      <path d="M 0 -32 C 23 -26, 26 20, 0 32 C -26 20, -23 -26, 0 -32 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -2 -27 C -17 -18, -19 14, -2 27" fill="none" stroke="${shd}" stroke-width="1.2" stroke-linecap="round" />
      <path d="M 2 -27 C 17 -18, 19 14, 2 27" fill="none" stroke="${shd}" stroke-width="1.2" stroke-linecap="round" />
      <path d="M 0 -22 C -9 -19, -13 -11, -8 -5 C -15 1, -13 11, -6 15 C -10 21, -3 26, 0 26 C 3 26, 10 21, 6 15 C 13 11, 15 1, 8 -5 C 13 -11, 9 -19, 0 -22 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round" />
      <path d="M 0 -17 C -4 -10, 4 -3, -3 5 C -6 11, 3 16, 0 23" fill="none" stroke="${dep}" stroke-width="2.1" stroke-linecap="round" />
      <path d="M 0 -17 C -4 -10, 4 -3, -3 5 C -6 11, 3 16, 0 23" fill="none" stroke="${ink}" stroke-width="0.95" stroke-linecap="round" />
    `;
  } else if (st === 'bottom_bloom_open') {
    art = `
      <path d="M 0 -30 C 12 -26, 25 -2, 23 17 C 21 28, 10 32, 0 32 C -10 32, -21 28, -23 17 C -25 -2, -12 -26, 0 -30 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -2 -25 C -14 -6, -17 14, -8 27" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 2 -25 C 14 -6, 17 14, 8 27" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -17 C -7 -8, -11 10, -8 23 C -4 29, 4 29, 8 23 C 11 10, 7 -8, 0 -17 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 0 -4 C -6 2, -7 14, 0 18 C 7 14, 6 2, 0 -4 Z" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <ellipse cx="0" cy="-11" rx="3.2" ry="4.5" fill="#FFE5EC" stroke="${ink}" stroke-width="0.9" />
      <ellipse cx="0" cy="23" rx="7.5" ry="4.5" fill="${inn}" stroke="${ink}" stroke-width="0.95" />
    `;
  } else if (st === 'low_teardrop_inner') {
    art = `
      <path d="M 0 -33 C 19 -28, 25 -10, 22 4 C 20 14, 25 22, 14 31 C 7 35, -7 35, -14 31 C -25 22, -20 14, -22 4 C -25 -10, -19 -28, 0 -33 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M 0 -31 L 0 -10" stroke="${ink}" stroke-width="1.1" stroke-linecap="round" />
      <path d="M -3 -28 C -15 -14, -16 12, -5 29" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 3 -28 C 15 -14, 16 12, 5 29" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -11 C -11 -2, -12 18, 0 31 C 12 18, 11 -2, 0 -11 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="12" rx="3.6" ry="9.5" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <circle cx="0" cy="-12" r="2.4" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'scalloped_arch_open') {
    art = `
      <path d="M 0 -36 C 5 -34, 6 -27, 13 -23 C 21 -18, 22 -10, 25 -2 C 28 6, 22 14, 24 21 C 22 29, 10 34, 0 34 C -10 34, -22 29, -24 21 C -22 14, -28 6, -25 -2 C -22 -10, -21 -18, -13 -23 C -6 -27, -5 -34, 0 -36 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" stroke-linejoin="round" />
      <path d="M 0 -29 C -15 -16, -18 14, -5 29" fill="none" stroke="${shd}" stroke-width="1.2" stroke-linecap="round" />
      <path d="M 0 -29 C 15 -16, 18 14, 5 29" fill="none" stroke="${shd}" stroke-width="1.2" stroke-linecap="round" />
      <path d="M 0 -17 C -12 -6, -14 16, 0 28 C 14 16, 12 -6, 0 -17 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M -7 16 C -8 1, 8 1, 7 16 C 6 24, -6 24, -7 16 Z" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
      <path d="M -4 18 C -4 8, 4 8, 4 18" fill="none" stroke="${ink}" stroke-width="0.9" stroke-linecap="round" />
    `;
  } else if (st === 'butterfly_double_wings') {
    art = `
      <path d="M 0 -31 C 20 -26, 21 22, 0 31 C -21 22, -20 -26, 0 -31 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M 0 -21 C -16 -22, -30 -8, -24 6 C -19 17, -10 22, 0 25 C 10 22, 19 17, 24 6 C 30 -8, 16 -22, 0 -21 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round" />
      <path d="M 0 -17 C -10 -12, -14 4, 0 20 C 14 4, 10 -12, 0 -17 Z" fill="#F8A5C2" stroke="${ink}" stroke-width="0.9" />
      <ellipse cx="0" cy="3" rx="3.4" ry="9" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <circle cx="0" cy="-19" r="2.8" fill="#FFE5EC" stroke="${ink}" stroke-width="0.9" />
    `;
  } else if (st === 'top_heavy_hood_fold') {
    art = `
      <path d="M 0 -33 C 26 -26, 22 20, 0 32 C -22 20, -26 -26, 0 -33 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -4 -26 C -18 -14, -15 12, -3 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 4 -26 C 18 -14, 15 12, 3 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -26 C -17 -22, -18 -2, -7 12 C -3 18, -2 23, 0 26 C 2 23, 3 18, 7 12 C 18 -2, 17 -22, 0 -26 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M -7 -16 Q 0 -25 7 -16" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round" />
      <ellipse cx="0" cy="-14" rx="4.2" ry="4.8" fill="#FFE5EC" stroke="${ink}" stroke-width="1.0" />
      <ellipse cx="0" cy="4" rx="3.0" ry="8.5" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
    `;
  } else if (st === 'asymmetric_right_hang') {
    art = `
      <path d="M 0 -31 C 23 -25, 24 20, 0 30 C -24 20, -23 -25, 0 -31 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -3 -25 C -16 -12, -16 12, -3 24" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 3 -25 C 16 -12, 16 12, 3 24" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -22 C -8 -14, -8 8, 0 18 C 3 26, 4 36, 11 35 C 18 34, 15 16, 18 4 C 20 -8, 10 -18, 0 -22 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round" />
      <ellipse cx="-1" cy="2" rx="3.2" ry="8.5" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <circle cx="0" cy="-18" r="2.6" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'full_puffy_closed_slit') {
    art = `
      <path d="M 0 -32 C 28 -28, 29 26, 0 32 C -29 26, -28 -28, 0 -32 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -2 -29 C -21 -20, -22 18, -2 29" fill="none" stroke="${shd}" stroke-width="1.3" stroke-linecap="round" />
      <path d="M 2 -29 C 21 -20, 22 18, 2 29" fill="none" stroke="${shd}" stroke-width="1.3" stroke-linecap="round" />
      <path d="M 0 -26 C -6 -16, -5 16, 0 27 C 5 16, 6 -16, 0 -26 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 0 -23 C -3 -12, 3 0, -2 12 C -4 18, 1 23, 0 26" fill="none" stroke="${dep}" stroke-width="1.7" stroke-linecap="round" />
      <circle cx="0" cy="-21" r="2.2" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'crinkled_orchid_petals') {
    art = `
      <path d="M 0 -31 C 24 -25, 25 22, 0 32 C -25 22, -24 -25, 0 -31 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M 0 -23 C -14 -20, -22 -8, -15 2 C -21 10, -14 22, 0 26 C 4 16, 2 -10, 0 -23 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 0 -23 C 14 -18, 21 -5, 13 5 C 19 14, 11 24, -2 26 C -5 14, 5 2, -3 -8 C -6 -15, 0 -20, 0 -23 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="7" rx="3.2" ry="7.5" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <circle cx="0" cy="-19" r="2.7" fill="#FFE5EC" stroke="${ink}" stroke-width="0.9" />
    `;
  } else if (st === 'exposed_pearl_split') {
    art = `
      <path d="M 0 -33 C 23 -26, 25 22, 0 32 C -25 22, -23 -26, 0 -33 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -4 -26 C -17 -14, -17 14, -4 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 4 -26 C 17 -14, 17 14, 4 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M -3 -12 C -14 -4, -14 18, -1 26 C 1 18, -1 -2, -3 -12 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 3 -12 C 14 -4, 14 18, 1 26 C -1 18, 1 -2, 3 -12 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="9" rx="4.5" ry="10.5" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
      <path d="M -8 -15 C -8 -27, 8 -27, 8 -15" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="-15" rx="4.6" ry="5.5" fill="#FFE5EC" stroke="${ink}" stroke-width="1.05" />
    `;
  } else if (st === 'wavy_s_curve_seam') {
    art = `
      <path d="M 2 -32 C 25 -28, 19 -4, 25 12 C 28 24, 12 33, -2 32 C -22 30, -18 8, -24 -8 C -28 -22, -12 -32, 2 -32 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M 1 -24 C -13 -18, -7 -2, -14 11 C -17 19, -6 25, 0 26 C 12 24, 7 8, 14 -5 C 18 -14, 9 -22, 1 -24 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 1 -20 C -7 -10, 6 2, -3 14 C -6 19, 0 23, 0 25" fill="none" stroke="${dep}" stroke-width="2.1" stroke-linecap="round" />
      <path d="M 1 -20 C -7 -10, 6 2, -3 14 C -6 19, 0 23, 0 25" fill="none" stroke="${ink}" stroke-width="0.95" stroke-linecap="round" />
      <circle cx="1" cy="-19" r="2.5" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'wide_round_peach') {
    art = `
      <path d="M 0 -29 C 29 -27, 30 25, 0 30 C -30 25, -29 -27, 0 -29 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -3 -24 C -21 -16, -21 16, -3 25" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 3 -24 C 21 -16, 21 16, 3 25" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -21 C -16 -16, -17 16, 0 23 C 17 16, 16 -16, 0 -21 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M 0 -15 C -10 -10, -10 12, 0 18 C 10 12, 10 -10, 0 -15 Z" fill="#F9A8C2" stroke="${ink}" stroke-width="0.9" />
      <ellipse cx="0" cy="4" rx="4.8" ry="8.5" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
      <circle cx="0" cy="-16" r="2.7" fill="#FFE5EC" stroke="${ink}" stroke-width="0.9" />
    `;
  } else if (st === 'long_pendulous_lips') {
    art = `
      <path d="M 0 -32 C 22 -26, 23 16, 0 26 C -23 16, -22 -26, 0 -32 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -3 -26 C -15 -14, -15 10, -3 20" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 3 -26 C 15 -14, 15 10, 3 20" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -22 C -12 -12, -16 18, -9 33 C -6 37, -1 35, 0 25 C 1 35, 6 37, 9 33 C 16 18, 12 -12, 0 -22 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round" />
      <ellipse cx="0" cy="4" rx="3.3" ry="9.5" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <circle cx="0" cy="-18" r="2.5" fill="#FFE5EC" stroke="${ink}" stroke-width="0.85" />
    `;
  } else if (st === 'heart_crested_top') {
    art = `
      <path d="M 0 -25 C 10 -35, 27 -22, 24 4 C 22 20, 10 31, 0 33 C -10 31, -22 20, -24 4 C -27 -22, -10 -35, 0 -25 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" stroke-linejoin="round" />
      <path d="M -4 -24 C -17 -14, -17 12, -3 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 4 -24 C 17 -14, 17 12, 3 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -18 C -14 -12, -8 4, -13 15 C -15 21, -5 27, 0 27 C 8 25, 14 10, 9 -4 C 7 -11, 5 -16, 0 -18 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="7" rx="3.8" ry="9" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
      <ellipse cx="0" cy="-18" rx="3.8" ry="4.6" fill="#FFE5EC" stroke="${ink}" stroke-width="1.0" />
    `;
  } else if (st === 'fgm_type_1_clitoridectomy') {
    const scarCol = shiftHexLum(rawInn, 0.35);
    const scarLine = shiftHexLum(rawDep, 0.10);
    art = `
      <path d="M 0 -31 C 22 -24, 23 20, 0 32 C -23 20, -22 -24, 0 -31 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -3 -25 C -15 -13, -15 13, -3 25" fill="none" stroke="${shd}" stroke-width="1.1" stroke-linecap="round" />
      <path d="M 3 -25 C 15 -13, 15 13, 3 25" fill="none" stroke="${shd}" stroke-width="1.1" stroke-linecap="round" />
      <path d="M 0 -23 C -11 -12, -11 14, 0 26 C 11 14, 11 -12, 0 -23 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <ellipse cx="0" cy="5" rx="3.5" ry="10.5" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
      <ellipse cx="0" cy="-17.5" rx="3.6" ry="4.4" fill="${scarCol}" stroke="${scarLine}" stroke-width="0.85" stroke-dasharray="1.6,1.1" />
      <line x1="0" y1="-21" x2="0" y2="-14" stroke="${scarLine}" stroke-width="0.95" stroke-linecap="round" />
      <line x1="-2.3" y1="-19.2" x2="2.3" y2="-19.2" stroke="${scarLine}" stroke-width="0.8" stroke-linecap="round" />
      <line x1="-2.5" y1="-17.5" x2="2.5" y2="-17.5" stroke="${scarLine}" stroke-width="0.8" stroke-linecap="round" />
      <line x1="-2.2" y1="-15.8" x2="2.2" y2="-15.8" stroke="${scarLine}" stroke-width="0.8" stroke-linecap="round" />
    `;
  } else if (st === 'fgm_type_2_excision') {
    const scarCol = shiftHexLum(rawInn, 0.34);
    const scarLine = shiftHexLum(rawDep, 0.12);
    art = `
      <path d="M 0 -31 C 22 -24, 23 20, 0 32 C -23 20, -22 -24, 0 -31 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -3 -25 C -15 -13, -15 13, -3 25" fill="none" stroke="${shd}" stroke-width="1.1" stroke-linecap="round" />
      <path d="M 3 -25 C 15 -13, 15 13, 3 25" fill="none" stroke="${shd}" stroke-width="1.1" stroke-linecap="round" />
      <path d="M 0 -22 C -8 -14, -8 15, 0 25 C 8 15, 8 -14, 0 -22 Z" fill="${scarCol}" stroke="${scarLine}" stroke-width="0.95" stroke-dasharray="2,1.2" />
      <line x1="0" y1="-21" x2="0" y2="-13.5" stroke="${scarLine}" stroke-width="0.95" stroke-linecap="round" />
      <line x1="-2.2" y1="-19" x2="2.2" y2="-19" stroke="${scarLine}" stroke-width="0.8" stroke-linecap="round" />
      <line x1="-2.2" y1="-16.5" x2="2.2" y2="-16.5" stroke="${scarLine}" stroke-width="0.8" stroke-linecap="round" />
      <path d="M -3.5 -11 C -7 -2, -7 11, -3.5 20" fill="none" stroke="${scarLine}" stroke-width="0.95" stroke-linecap="round" />
      <path d="M 3.5 -11 C 7 -2, 7 11, 3.5 20" fill="none" stroke="${scarLine}" stroke-width="0.95" stroke-linecap="round" />
      <ellipse cx="0" cy="6" rx="3.4" ry="10.2" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
    `;
  } else if (st === 'fgm_type_3_infibulation') {
    const scarCol = shiftHexLum(rawInn, 0.28);
    const scarSeam = shiftHexLum(rawDep, 0.05);
    art = `
      <path d="M 0 -32 C 23 -26, 24 22, 0 32 C -24 22, -23 -26, 0 -32 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -4 -26 C -16 -14, -16 14, -4 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 4 -26 C 16 -14, 16 14, 4 26" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -24 C -9 -16, -9 16, 0 27 C 9 16, 9 -16, 0 -24 Z" fill="${scarCol}" stroke="${ink}" stroke-width="0.95" />
      <line x1="0" y1="-21" x2="0" y2="14" stroke="${scarSeam}" stroke-width="1.25" stroke-linecap="round" />
      <line x1="-3.6" y1="-17" x2="3.6" y2="-17" stroke="${ink}" stroke-width="0.9" stroke-linecap="round" />
      <line x1="-4.0" y1="-11" x2="4.0" y2="-11" stroke="${ink}" stroke-width="0.9" stroke-linecap="round" />
      <line x1="-4.2" y1="-5"  x2="4.2" y2="-5"  stroke="${ink}" stroke-width="0.9" stroke-linecap="round" />
      <line x1="-4.2" y1="1"   x2="4.2" y2="1"   stroke="${ink}" stroke-width="0.9" stroke-linecap="round" />
      <line x1="-4.0" y1="7"   x2="4.0" y2="7"   stroke="${ink}" stroke-width="0.9" stroke-linecap="round" />
      <line x1="-3.5" y1="12.5" x2="3.5" y2="12.5" stroke="${ink}" stroke-width="0.9" stroke-linecap="round" />
      <ellipse cx="0" cy="20" rx="2.1" ry="3.4" fill="${dep}" stroke="${ink}" stroke-width="0.95" />
    `;
  } else if (st === 'fgm_type_4_piercing') {
    art = `
      <path d="M 0 -32 C 23 -25, 24 21, 0 32 C -24 21, -23 -25, 0 -32 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" />
      <path d="M -4 -25 C -16 -13, -16 13, -4 25" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 4 -25 C 16 -13, 16 13, 4 25" fill="none" stroke="${shd}" stroke-width="1.15" stroke-linecap="round" />
      <path d="M 0 -23 C -12 -13, -12 15, 0 26 C 12 15, 12 -13, 0 -23 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" />
      <path d="M -6 -16 C -6 -24, 6 -24, 6 -16" fill="${inn}" stroke="${ink}" stroke-width="1.0" />
      <circle cx="0" cy="-15.5" r="2.8" fill="#FFE5EC" stroke="${ink}" stroke-width="0.9" />
      <ellipse cx="0" cy="6" rx="3.8" ry="10.2" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
      <line x1="0" y1="-25.5" x2="0" y2="-19.5" stroke="#94A3B8" stroke-width="1.35" stroke-linecap="round" />
      <circle cx="0" cy="-26.2" r="2.2" fill="#E2E8F0" stroke="#1E293B" stroke-width="0.85" />
      <circle cx="-0.6" cy="-26.8" r="0.65" fill="#FFFFFF" />
      <circle cx="0" cy="-12.2" r="2.3" fill="#E2E8F0" stroke="#1E293B" stroke-width="0.85" />
      <circle cx="-0.6" cy="-12.8" r="0.7" fill="#FFFFFF" />
    `;
  } else {
    art = `
      <path d="M 0 -33 C 16 -31, 27 -20, 22 -8 C 28 2, 25 14, 19 22 C 15 30, 6 34, 0 33 C -10 33, -22 25, -24 12 C -26 0, -20 -10, -23 -20 C -20 -29, -9 -33, 0 -33 Z" fill="${out}" stroke="${ink}" stroke-width="1.15" stroke-linejoin="round" />
      <path d="M 0 -25 C -14 -20, -10 -8, -16 2 C -19 11, -10 22, 0 27 C 11 23, 18 14, 13 4 C 19 -5, 13 -19, 0 -25 Z" fill="${inn}" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round" />
      <path d="M -5 12 C -6 -2, 6 -2, 5 12 C 4 21, -4 21, -5 12 Z" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
      <circle cx="0" cy="-19" r="2.7" fill="#FFE5EC" stroke="${ink}" stroke-width="0.9" />
    `;
  }

  const artWith3DBall = art.replace(
    /fill="#FFE5EC"/g,
    `fill="${ballFill}" style="filter: drop-shadow(0 0.55px 0.45px rgba(43, 27, 23, 0.35));"`
  );

  const dilationPct = Math.max(0, Math.min(100, Number(opts.dilation || 0) || 0));
  const dRatio = dilationPct / 100;
  let dilationHoleOverlay = '';
  let slugStretchTransform = '';
  if (dRatio > 0.01) {
    const stretchX = (1 + dRatio * 0.22).toFixed(3);
    const stretchY = (1 + dRatio * 0.05).toFixed(3);
    slugStretchTransform = `transform="scale(${stretchX}, ${stretchY})"`;
    const dilRx = (3.4 + dRatio * 9.8).toFixed(2);
    const dilRy = (8.0 + dRatio * 8.2).toFixed(2);
    dilationHoleOverlay = `
      <ellipse cx="0" cy="6" rx="${dilRx}" ry="${dilRy}" fill="${dep}" stroke="${ink}" stroke-width="1.0" />
    `;
  }

  const slugSpecularHighlights = `
    <g pointer-events="none" opacity="0.16">
      <path d="M -17 -14 Q -20 0 -15 15" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" />
      <path d="M 16 -14 Q 19 0 14 15" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" />
      <path d="M -7 -10 Q -11 3 -6 14" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" />
      <path d="M 6 -10 Q 10 3 5 14" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" />
    </g>
  `;

  return `
    ${defsSvg}
    <g ${slugStretchTransform}>
      ${artWith3DBall}
      ${dilationHoleOverlay}
      ${slugSpecularHighlights}
    </g>
  `;
}
