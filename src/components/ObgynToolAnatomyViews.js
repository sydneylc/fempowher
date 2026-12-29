/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 *
 * Dual synchronized anatomical illustrations for OBGYN Tools:
 * 1. ClinicianBetweenLegsView: Top-right "Clinician's View" (open thighs + user's exact
 *    customized My Vagina avatar SVG, zero hands, animated tool placement).
 * 2. SideAnatomyCrossSectionView: Bottom full-width "Side Anatomy View" (labeled sagittal
 *    pelvic cross-section matching user's skin tone, zero hands, synced tool animation).
 */

import React, { useMemo } from 'https://esm.sh/react@18.3.1';
import {
  buildVaginaInnerSvgMarkup,
  shiftHexLum
} from '../data/myVaginaSvgData.js?v=501';

const h = React.createElement;

function clamp01(v) {
  return Math.max(0, Math.min(1, Number(v) || 0));
}

function easeInOut(t) {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

const TOOL_CLINICIAN_SUBTITLES = {
  speculum: 'Speculum Placement',
  tenaculum: 'Stabilizing the Cervix',
  uterine_sound: 'Measuring Uterine Depth',
  insertion_tube: 'Placing the Folded IUD',
  iud_device: 'IUD Strings at the Cervix',
  medical_scissors: 'Trimming IUD Strings'
};

const TOOL_SIDE_SUBTITLES = {
  speculum: 'Inside Pelvic Cross-Section: Speculum Opening the Vaginal Canal',
  tenaculum: 'Inside Pelvic Cross-Section: Tenaculum Holding the Cervix',
  uterine_sound: 'Inside Pelvic Cross-Section: Uterine Sound Measuring Depth',
  insertion_tube: 'Inside Pelvic Cross-Section: Insertion Tube Entering the Uterus',
  iud_device: 'Inside Pelvic Cross-Section: IUD Positioned Inside the Uterus',
  medical_scissors: 'Inside Pelvic Cross-Section: Trimming Strings Below the Cervix'
};

/**
 * Top-Right Panel: Clinician's View (Between-the-Legs View, NO hands)
 * Automatically mirrors the user's exact chosen vagina shape & skin tone from My Settings -> My Vagina.
 */
export function ClinicianBetweenLegsView({
  toolId,
  speculumSize = 'graves',
  vaginaConfig,
  progress = 0.72,
  isPlaying = false,
  onTogglePlay,
  onChangeProgress
}) {
  const { vType, outer, shade } = vaginaConfig;

  const skinBase = outer;
  const skinLight = shiftHexLum(outer, 0.14);
  const skinShade = shade || shiftHexLum(outer, -0.18);
  const skinDeep = shiftHexLum(outer, -0.28);
  const ink = '#2B1B17';

  // Phase mapping:
  // For speculum: 0..0.48 = speculum slides into vaginal opening; 0.48..1.0 = blades open to reveal cervix
  // For other tools: speculum stays open while the specific tool advances cleanly into view
  const p = clamp01(progress);
  const isSpec = toolId === 'speculum';
  const enterT = isSpec ? easeInOut(p / 0.48) : 1;
  const openT = isSpec ? easeInOut((p - 0.45) / 0.55) : 0.92;
  const toolActT = isSpec ? 0 : easeInOut(p);

  // Width scaling by speculum size (Pederson narrow, Graves wider, Huffman extra-narrow)
  const bladeHalfW = speculumSize === 'pederson' ? 11.5 : speculumSize === 'huffman' ? 9.2 : 14.8;
  const bladeSep = 4.5 + openT * (speculumSize === 'huffman' ? 11.5 : speculumSize === 'pederson' ? 14.5 : 17.5);

  // Vulva dilation opens naturally as speculum enters & opens
  const dilationPct = Math.round(enterT * 38 + openT * 52);

  // Build user's exact customized vagina SVG markup (synced with My Settings -> My Vagina!)
  const vaginaInnerHtml = useMemo(() => {
    return buildVaginaInnerSvgMarkup(vType, {
      overrideOuter: outer,
      overrideShade: shade,
      dilation: dilationPct
    });
  }, [vType, outer, shade, dilationPct]);

  // Center of vaginal opening in viewBox (0 0 360 220)
  // Vagina group is translated to (180, 108) scaled by 1.38 -> vaginal opening (local y = +6) sits at y = 116.3
  const vx = 180;
  const vy = 116.5;

  // Speculum vertical approach: slides upward from bottom-front (y offset +58) into opening (y offset 0)
  const specApproachY = (1 - enterT) * 46;
  const specScale = 0.86 + enterT * 0.14;
  const showCervixOpacity = Math.max(0, Math.min(1, (openT - 0.12) / 0.55));

  // Build SVG string cleanly so embedded user vagina markup stays 100% crisp and unified in one SVG
  const fullSceneSvg = useMemo(() => {
    // Speculum front/clinician-perspective overlay (looking straight down the opened blades at the cervix!)
    const upperBladeY = vy - bladeSep * 0.62 + specApproachY;
    const lowerBladeY = vy + bladeSep * 0.58 + specApproachY;
    const handleTopY = lowerBladeY + 11;
    const handleBotY = handleTopY + 56;
    const screwY = lowerBladeY + 26;

    // Optional secondary tool entering through the open speculum window (when viewing other tools)
    let secondaryToolSvg = '';
    if (toolId === 'tenaculum') {
      const tipY = vy + 1 + (1 - toolActT) * 32;
      secondaryToolSvg = `
        <g opacity="${(0.35 + toolActT * 0.65).toFixed(2)}">
          <path d="M ${vx - 6} ${tipY + 42} L ${vx - 2.5} ${tipY - 2} Q ${vx} ${tipY - 5.5} ${vx + 1} ${tipY - 3}" fill="none" stroke="#475569" stroke-width="2.1" stroke-linecap="round" />
          <path d="M ${vx + 6} ${tipY + 42} L ${vx + 2.5} ${tipY - 2} Q ${vx} ${tipY - 5.5} ${vx - 1} ${tipY - 3}" fill="none" stroke="#64748B" stroke-width="2.1" stroke-linecap="round" />
          <circle cx="${vx}" cy="${tipY + 18}" r="2.2" fill="#E2E8F0" stroke="#2B2235" stroke-width="1" />
        </g>
      `;
    } else if (toolId === 'uterine_sound') {
      const tipY = vy + 2 + (1 - toolActT) * 36;
      secondaryToolSvg = `
        <g opacity="${(0.35 + toolActT * 0.65).toFixed(2)}">
          <line x1="${vx}" y1="${tipY + 48}" x2="${vx}" y2="${tipY}" stroke="#F8FAFC" stroke-width="4.2" stroke-linecap="round" />
          <line x1="${vx}" y1="${tipY + 48}" x2="${vx}" y2="${tipY}" stroke="#2B2235" stroke-width="1.3" stroke-linecap="round" />
          <line x1="${vx - 1.8}" y1="${tipY + 10}" x2="${vx + 1.8}" y2="${tipY + 10}" stroke="#475569" stroke-width="1.0" />
          <line x1="${vx - 1.8}" y1="${tipY + 18}" x2="${vx + 1.8}" y2="${tipY + 18}" stroke="#475569" stroke-width="1.0" />
          <line x1="${vx - 1.8}" y1="${tipY + 26}" x2="${vx + 1.8}" y2="${tipY + 26}" stroke="#475569" stroke-width="1.0" />
          <circle cx="${vx}" cy="${tipY}" r="2.6" fill="#FFFFFF" stroke="#2B2235" stroke-width="1.1" />
        </g>
      `;
    } else if (toolId === 'insertion_tube') {
      const tipY = vy + 2 + (1 - toolActT) * 38;
      secondaryToolSvg = `
        <g opacity="${(0.35 + toolActT * 0.65).toFixed(2)}">
          <rect x="${vx - 3.2}" y="${tipY}" width="6.4" height="48" rx="3" fill="#BAE6FD" stroke="#0369A1" stroke-width="1.2" />
          <rect x="${vx - 8}" y="${tipY + 24}" width="16" height="4.5" rx="2" fill="#0284C7" stroke="#1E3A8A" stroke-width="1" />
        </g>
      `;
    } else if (toolId === 'iud_device') {
      secondaryToolSvg = `
        <g opacity="${(0.45 + toolActT * 0.55).toFixed(2)}">
          <path d="M ${vx - 1.5} ${vy + 1} Q ${vx - 4} ${vy + 14} ${vx - 2.5} ${vy + 24}" fill="none" stroke="#334155" stroke-width="1.4" stroke-linecap="round" />
          <path d="M ${vx + 1.5} ${vy + 1} Q ${vx + 4} ${vy + 14} ${vx + 2.5} ${vy + 24}" fill="none" stroke="#334155" stroke-width="1.4" stroke-linecap="round" />
        </g>
      `;
    } else if (toolId === 'medical_scissors') {
      const snipY = vy + 13 + (1 - toolActT) * 28;
      secondaryToolSvg = `
        <g opacity="${(0.35 + toolActT * 0.65).toFixed(2)}">
          <path d="M ${vx - 1.5} ${vy + 1} Q ${vx - 3} ${vy + 14} ${vx - 2} ${vy + 26}" fill="none" stroke="#334155" stroke-width="1.3" stroke-linecap="round" />
          <path d="M ${vx + 1.5} ${vy + 1} Q ${vx + 3} ${vy + 14} ${vx + 2} ${vy + 26}" fill="none" stroke="#334155" stroke-width="1.3" stroke-linecap="round" />
          <line x1="${vx - 18}" y1="${snipY + 24}" x2="${vx + 6}" y2="${snipY - 3}" stroke="#64748B" stroke-width="2.4" stroke-linecap="round" />
          <line x1="${vx + 18}" y1="${snipY + 24}" x2="${vx - 6}" y2="${snipY - 3}" stroke="#475569" stroke-width="2.4" stroke-linecap="round" />
          <circle cx="${vx}" cy="${snipY + 7}" r="2.2" fill="#E2E8F0" stroke="#2B2235" stroke-width="1" />
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 360 220" class="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="clin-bg-paper" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFF9FC" />
            <stop offset="100%" stop-color="#FDF2F8" />
          </linearGradient>
          <linearGradient id="clin-thigh-l" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${skinShade}" />
            <stop offset="48%" stop-color="${skinLight}" />
            <stop offset="100%" stop-color="${skinBase}" />
          </linearGradient>
          <linearGradient id="clin-thigh-r" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${skinBase}" />
            <stop offset="52%" stop-color="${skinLight}" />
            <stop offset="100%" stop-color="${skinShade}" />
          </linearGradient>
          <radialGradient id="clin-cervix-grad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#FBCFE8" />
            <stop offset="65%" stop-color="#EC7CA3" />
            <stop offset="100%" stop-color="#BE185D" />
          </radialGradient>
          <linearGradient id="clin-steel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#94A3B8" />
            <stop offset="35%" stop-color="#E2E8F0" />
            <stop offset="65%" stop-color="#F8FAFC" />
            <stop offset="100%" stop-color="#94A3B8" />
          </linearGradient>
        </defs>

        <!-- Clean clinic exam backdrop & drape sheet (NO hands anywhere) -->
        <rect x="0" y="0" width="360" height="220" rx="14" fill="url(#clin-bg-paper)" />
        <path d="M 16 184 Q 180 198 344 184 L 360 220 L 0 220 Z" fill="#F8E7F0" opacity="0.7" />

        <!-- Soft pelvis & lower abdomen backdrop (matching user's active skin tone) -->
        <path
          d="M 86 18 Q 180 4 274 18 L 288 152 Q 180 182 72 152 Z"
          fill="${skinBase}"
          stroke="${ink}"
          stroke-width="1.5"
        />
        <!-- Subtle soft clinic drape fold across upper belly -->
        <path
          d="M 78 0 L 282 0 L 278 24 Q 180 38 82 24 Z"
          fill="#FFFFFF"
          stroke="#E5DCE8"
          stroke-width="1.4"
        />
        <path d="M 88 18 Q 180 30 272 18" fill="none" stroke="#F3C8DA" stroke-width="1.2" />

        <!-- Open Left Bent Thigh / Knee (lithotomy position, zero hands) -->
        <path
          d="M 10 38 C 28 18, 66 22, 92 48 C 118 74, 134 114, 132 152 C 130 174, 108 184, 80 182 C 42 178, 12 146, 8 98 C 5 72, 2 50, 10 38 Z"
          fill="url(#clin-thigh-l)"
          stroke="${ink}"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <!-- Subtle inner thigh crease shadow (left) -->
        <path d="M 118 76 C 128 106, 130 138, 122 162" fill="none" stroke="${skinDeep}" stroke-width="1.6" stroke-linecap="round" opacity="0.5" />
        <!-- Soft knee curve highlight (left) -->
        <path d="M 24 54 C 44 40, 70 46, 86 68" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.25" />

        <!-- Open Right Bent Thigh / Knee (lithotomy position, zero hands) -->
        <path
          d="M 350 38 C 332 18, 294 22, 268 48 C 242 74, 226 114, 228 152 C 230 174, 252 184, 280 182 C 318 178, 348 146, 352 98 C 355 72, 358 50, 350 38 Z"
          fill="url(#clin-thigh-r)"
          stroke="${ink}"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <!-- Subtle inner thigh crease shadow (right) -->
        <path d="M 242 76 C 232 106, 230 138, 238 162" fill="none" stroke="${skinDeep}" stroke-width="1.6" stroke-linecap="round" opacity="0.5" />
        <!-- Soft knee curve highlight (right) -->
        <path d="M 336 54 C 316 40, 290 46, 274 68" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.25" />

        <!-- Subtle perineum contour below vulva -->
        <path d="M 134 152 Q 180 174 226 152" fill="none" stroke="${skinDeep}" stroke-width="1.2" opacity="0.45" />

        <!-- USER'S EXACT CUSTOMIZED VAGINA FROM AVATAR SETTINGS (My Vagina) -->
        <g transform="translate(${vx}, 108) scale(1.38)">
          ${vaginaInnerHtml}
        </g>

        <!-- SPECULUM INSERTION & OPEN VIEW (Clinician's Line of Sight, NO hands) -->
        <g transform="translate(${vx}, ${vy}) scale(${specScale.toFixed(3)}) translate(${-vx}, ${-vy})">
          <!-- Dark interior canal tunnel visible between opened blades -->
          <ellipse
            cx="${vx}"
            cy="${(upperBladeY + lowerBladeY) * 0.5}"
            rx="${(bladeHalfW * 0.88).toFixed(1)}"
            ry="${Math.max(4, bladeSep * 0.54).toFixed(1)}"
            fill="#5C0E2B"
            opacity="${(0.35 + openT * 0.65).toFixed(2)}"
          />

          <!-- Cervix clearly revealed inside the opened blades! -->
          <g opacity="${showCervixOpacity.toFixed(2)}">
            <ellipse
              cx="${vx}"
              cy="${((upperBladeY + lowerBladeY) * 0.5).toFixed(1)}"
              rx="${(bladeHalfW * 0.58).toFixed(1)}"
              ry="${Math.max(3.5, bladeSep * 0.34).toFixed(1)}"
              fill="url(#clin-cervix-grad)"
              stroke="#7A1238"
              stroke-width="1.05"
            />
            <!-- Cervical os (small central dimple) -->
            <ellipse
              cx="${vx}"
              cy="${((upperBladeY + lowerBladeY) * 0.5 + 0.5).toFixed(1)}"
              rx="2.6"
              ry="1.2"
              fill="#6B0F2E"
            />
          </g>

          <!-- Upper curved duckbill blade lip -->
          <path
            d="M ${(vx - bladeHalfW).toFixed(1)} ${(upperBladeY + 4).toFixed(1)}
               Q ${vx} ${(upperBladeY - 7).toFixed(1)} ${(vx + bladeHalfW).toFixed(1)} ${(upperBladeY + 4).toFixed(1)}
               L ${(vx + bladeHalfW * 0.92).toFixed(1)} ${(upperBladeY + 9).toFixed(1)}
               Q ${vx} ${(upperBladeY - 1).toFixed(1)} ${(vx - bladeHalfW * 0.92).toFixed(1)} ${(upperBladeY + 9).toFixed(1)} Z"
            fill="url(#clin-steel)"
            stroke="#2B2235"
            stroke-width="1.35"
            stroke-linejoin="round"
          />

          <!-- Lower curved duckbill blade lip -->
          <path
            d="M ${(vx - bladeHalfW).toFixed(1)} ${(lowerBladeY - 3).toFixed(1)}
               Q ${vx} ${(lowerBladeY + 7).toFixed(1)} ${(vx + bladeHalfW).toFixed(1)} ${(lowerBladeY - 3).toFixed(1)}
               L ${(vx + bladeHalfW * 0.94).toFixed(1)} ${(lowerBladeY + 4).toFixed(1)}
               Q ${vx} ${(lowerBladeY + 13).toFixed(1)} ${(vx - bladeHalfW * 0.94).toFixed(1)} ${(lowerBladeY + 4).toFixed(1)} Z"
            fill="url(#clin-steel)"
            stroke="#2B2235"
            stroke-width="1.35"
            stroke-linejoin="round"
          />

          <!-- Side hinge struts framing the open viewing window -->
          <line x1="${(vx - bladeHalfW).toFixed(1)}" y1="${(upperBladeY + 4).toFixed(1)}" x2="${(vx - bladeHalfW * 0.9).toFixed(1)}" y2="${(lowerBladeY + 4).toFixed(1)}" stroke="#475569" stroke-width="2.1" stroke-linecap="round" />
          <line x1="${(vx + bladeHalfW).toFixed(1)}" y1="${(upperBladeY + 4).toFixed(1)}" x2="${(vx + bladeHalfW * 0.9).toFixed(1)}" y2="${(lowerBladeY + 4).toFixed(1)}" stroke="#475569" stroke-width="2.1" stroke-linecap="round" />

          <!-- Downward metal grip handle extending cleanly below (no hand!) -->
          <path
            d="M ${vx - 5.5} ${handleTopY.toFixed(1)} L ${vx + 5.5} ${handleTopY.toFixed(1)} L ${vx + 4.4} ${handleBotY.toFixed(1)} Q ${vx} ${(handleBotY + 5).toFixed(1)} ${vx - 4.4} ${handleBotY.toFixed(1)} Z"
            fill="url(#clin-steel)"
            stroke="#2B2235"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
          <!-- Front thumbscrew adjuster knob -->
          <rect x="${vx - 7.5}" y="${screwY.toFixed(1)}" width="15" height="5.5" rx="2.4" fill="#CBD5E1" stroke="#2B2235" stroke-width="1.2" />
          <circle cx="${vx}" cy="${(screwY + 2.7).toFixed(1)}" r="2" fill="#FFFFFF" stroke="#2B2235" stroke-width="1" />
        </g>

        <!-- Secondary tool overlay when another tool (Tenaculum, Sound, Tube, IUD, Scissors) is selected -->
        ${secondaryToolSvg}

        <!-- Clean Callout Labels -->
        ${
          showCervixOpacity > 0.35
            ? `
          <g opacity="${showCervixOpacity.toFixed(2)}">
            <line x1="${vx + bladeHalfW * 0.4}" y1="${((upperBladeY + lowerBladeY) * 0.5).toFixed(1)}" x2="278" y2="96" stroke="#9F133A" stroke-width="1.2" stroke-dasharray="2.5,2" />
            <circle cx="${vx + bladeHalfW * 0.4}" cy="${((upperBladeY + lowerBladeY) * 0.5).toFixed(1)}" r="2.2" fill="#9F133A" />
            <rect x="278" y="84" width="72" height="22" rx="11" fill="#FFFFFF" stroke="#D81159" stroke-width="1.3" />
            <text x="314" y="98.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9F133A" font-family="system-ui, sans-serif">Cervix View</text>
          </g>
        `
            : ''
        }

        <!-- Speculum label callout -->
        <g>
          <line x1="${vx + 6}" y1="${(handleTopY + 34).toFixed(1)}" x2="268" y2="195" stroke="#2B2235" stroke-width="1.15" stroke-dasharray="2.5,2" />
          <rect x="268" y="183" width="80" height="22" rx="11" fill="#FFFFFF" stroke="#2B2235" stroke-width="1.2" />
          <text x="308" y="197.5" text-anchor="middle" font-size="10" font-weight="800" fill="#2B2235" font-family="system-ui, sans-serif">Speculum</text>
        </g>
      </svg>
    `;
  }, [
    vaginaInnerHtml,
    skinBase,
    skinLight,
    skinShade,
    skinDeep,
    bladeHalfW,
    bladeSep,
    specApproachY,
    specScale,
    openT,
    showCervixOpacity,
    toolId,
    toolActT
  ]);

  return h(
    'div',
    {
      id: 'ObgynToolClinicianViewCard1',
      className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-3.5 shadow-sm flex flex-col justify-between h-full min-h-[275px]'
    },
    // Header Row: Short, clear title + Play/Pause button
    h(
      'div',
      { className: 'flex items-start justify-between gap-2' },
      h(
        'div',
        { className: 'min-w-0' },
        h(
          'h3',
          { className: 'text-base sm:text-lg font-black text-[#2B2235] leading-tight' },
          "Clinician's View"
        ),
        h(
          'p',
          { className: 'text-[10px] font-bold text-[#6E5D78] mt-0.5' },
          `${TOOL_CLINICIAN_SUBTITLES[toolId] || 'Placement View'} (matches your My Vagina avatar)`
        )
      ),
      h(
        'button',
        {
          type: 'button',
          onClick: onTogglePlay,
          className: `px-2.5 py-1.5 rounded-full border-2 text-[10.5px] font-black flex items-center gap-1 transition cursor-pointer shrink-0 ${
            isPlaying
              ? 'border-[#D81159] bg-[#9F133A] text-white'
              : 'border-[#CF366C] bg-[#FFF0F6] text-[#9F133A] hover:bg-[#FCE7F3]'
          }`
        },
        h('span', null, isPlaying ? '⏸' : '▶'),
        h('span', null, isPlaying ? 'Pause' : 'Play')
      )
    ),

    // Main Between-the-Legs Illustration
    h('div', {
      className: 'flex-1 min-h-[175px] my-1.5 rounded-2xl overflow-hidden border border-[#F3E6EE] bg-[#FFF9FC] flex items-center justify-center',
      dangerouslySetInnerHTML: { __html: fullSceneSvg }
    }),

    // Bottom Synced Step Scrubber
    h(
      'div',
      { className: 'flex items-center gap-2 pt-1 border-t border-[#F3E6EE]' },
      h(
        'span',
        { className: 'text-[9.5px] font-extrabold text-[#6E5D78] whitespace-nowrap' },
        toolId === 'speculum' ? 'Insert & Open' : 'Step Motion'
      ),
      h('input', {
        type: 'range',
        min: 0,
        max: 100,
        value: Math.round(p * 100),
        onChange: (e) => onChangeProgress && onChangeProgress(Number(e.target.value) / 100),
        className: 'w-full accent-[#D81159] cursor-pointer h-1.5'
      })
    )
  );
}

/**
 * Bottom Half Full-Width Panel: Side Anatomy View (Sagittal Pelvic Cross-Section, NO hands)
 * Inspired by the sagittal orientation of Sydney's anatomical reference, cleanly drawn in original
 * FemPowHer medical-illustration style with full organ labels & synced tool motion!
 */
export function SideAnatomyCrossSectionView({
  toolId,
  speculumSize = 'graves',
  vaginaConfig,
  progress = 0.72,
  isPlaying = false,
  onTogglePlay,
  onChangeProgress
}) {
  const { outer, shade } = vaginaConfig;
  const skinBase = outer;
  const skinLight = shiftHexLum(outer, 0.16);
  const skinShade = shade || shiftHexLum(outer, -0.18);
  const tissuePink = '#E99B9B';
  const tissueDeep = '#D97B86';
  const ink = '#2B2235';

  const p = clamp01(progress);
  const isSpec = toolId === 'speculum';
  const enterT = isSpec ? easeInOut(p / 0.48) : 1;
  const openT = isSpec ? easeInOut((p - 0.45) / 0.55) : 0.88;
  const toolActT = isSpec ? 0 : easeInOut(p);

  // Speculum geometry in sagittal view: Huffman is thinner (not stubby), Pederson narrow, Graves fuller duckbill
  const bladeLen = speculumSize === 'huffman' ? 102 : speculumSize === 'pederson' ? 110 : 114;
  const bladeThick = speculumSize === 'graves' ? 11.5 : speculumSize === 'pederson' ? 7.5 : 5.6;
  const slideOffsetX = (1 - enterT) * 92;
  const slideOffsetY = (1 - enterT) * 24;
  const openDeg = openT * (speculumSize === 'huffman' ? 11 : speculumSize === 'pederson' ? 14 : 17.5);
  const canalSpread = openT * 10;

  // Pivot point of the speculum hinge sits just outside the vaginal opening
  const pivotX = 418 + slideOffsetX;
  const pivotY = 181 + slideOffsetY;

  // Secondary tool graphics inside the sagittal anatomy view
  const renderSecondaryToolSide = () => {
    if (toolId === 'tenaculum') {
      const adv = (1 - toolActT) * 85;
      return h(
        'g',
        { transform: `translate(${adv.toFixed(1)}, ${(adv * 0.2).toFixed(1)})` },
        h('line', { x1: 314, y1: 162, x2: 472, y2: 190, stroke: '#475569', strokeWidth: 3.2, strokeLinecap: 'round' }),
        h('line', { x1: 314, y1: 168, x2: 472, y2: 198, stroke: '#64748B', strokeWidth: 3.0, strokeLinecap: 'round' }),
        h('path', { d: 'M 316 162 Q 308 159 306 164', fill: 'none', stroke: '#2B2235', strokeWidth: 2.2, strokeLinecap: 'round' }),
        h('circle', { cx: 484, cy: 192, r: 9, fill: 'none', stroke: '#475569', strokeWidth: 2.4 }),
        h('circle', { cx: 482, cy: 206, r: 9, fill: 'none', stroke: '#475569', strokeWidth: 2.4 })
      );
    }
    if (toolId === 'uterine_sound') {
      const adv = (1 - toolActT) * 115;
      return h(
        'g',
        { transform: `translate(${adv.toFixed(1)}, ${(adv * 0.26).toFixed(1)})` },
        h('path', {
          d: 'M 232 132 Q 268 148 312 167 L 468 202',
          fill: 'none',
          stroke: '#F8FAFC',
          strokeWidth: 4.8,
          strokeLinecap: 'round'
        }),
        h('path', {
          d: 'M 232 132 Q 268 148 312 167 L 468 202',
          fill: 'none',
          stroke: '#2B2235',
          strokeWidth: 1.4,
          strokeLinecap: 'round'
        }),
        h('circle', { cx: 232, cy: 132, r: 3.2, fill: '#FFFFFF', stroke: '#2B2235', strokeWidth: 1.2 })
      );
    }
    if (toolId === 'insertion_tube') {
      const adv = (1 - toolActT) * 115;
      return h(
        'g',
        { transform: `translate(${adv.toFixed(1)}, ${(adv * 0.26).toFixed(1)})` },
        h('path', {
          d: 'M 238 134 Q 272 149 312 167 L 462 200',
          fill: 'none',
          stroke: '#BAE6FD',
          strokeWidth: 7,
          strokeLinecap: 'round'
        }),
        h('path', {
          d: 'M 238 134 Q 272 149 312 167 L 462 200',
          fill: 'none',
          stroke: '#0369A1',
          strokeWidth: 1.5,
          strokeLinecap: 'round'
        }),
        h('rect', { x: 328, y: 161, width: 9, height: 17, rx: 2.5, transform: 'rotate(13 332 169)', fill: '#0284C7', stroke: '#1E3A8A', strokeWidth: 1.1 }),
        h('rect', { x: 454, y: 192, width: 42, height: 16, rx: 5, transform: 'rotate(13 475 200)', fill: '#FEF08A', stroke: '#2B2235', strokeWidth: 1.4 })
      );
    }
    if (toolId === 'iud_device') {
      return h(
        'g',
        { opacity: 0.45 + toolActT * 0.55 },
        // T-shaped IUD seated cleanly inside the uterine cavity
        h('path', {
          d: 'M 225 128 Q 238 117 248 126 M 225 128 Q 222 144 235 147',
          fill: 'none',
          stroke: '#FFFFFF',
          strokeWidth: 3.4,
          strokeLinecap: 'round'
        }),
        h('line', { x1: 235, y1: 132, x2: 282, y2: 155, stroke: '#E05A93', strokeWidth: 4.5, strokeLinecap: 'round' }),
        h('line', { x1: 235, y1: 132, x2: 282, y2: 155, stroke: '#2B2235', strokeWidth: 1.1, strokeLinecap: 'round' }),
        // Soft trailing strings passing through cervix into upper vaginal canal
        h('path', { d: 'M 284 156 Q 316 169 348 175', fill: 'none', stroke: '#334155', strokeWidth: 1.5, strokeLinecap: 'round' }),
        h('path', { d: 'M 284 156 Q 314 173 344 181', fill: 'none', stroke: '#475569', strokeWidth: 1.4, strokeLinecap: 'round' })
      );
    }
    if (toolId === 'medical_scissors') {
      const adv = (1 - toolActT) * 75;
      return h(
        'g',
        null,
        // IUD + strings being trimmed ~3 cm below cervix
        h('line', { x1: 235, y1: 132, x2: 282, y2: 155, stroke: '#E05A93', strokeWidth: 4.2, strokeLinecap: 'round' }),
        h('path', { d: 'M 284 156 Q 318 169 354 177', fill: 'none', stroke: '#334155', strokeWidth: 1.4, strokeLinecap: 'round' }),
        h(
          'g',
          { transform: `translate(${adv.toFixed(1)}, ${(adv * 0.2).toFixed(1)})` },
          h('line', { x1: 344, y1: 170, x2: 472, y2: 196, stroke: '#64748B', strokeWidth: 3.2, strokeLinecap: 'round' }),
          h('line', { x1: 344, y1: 184, x2: 472, y2: 188, stroke: '#475569', strokeWidth: 3.2, strokeLinecap: 'round' }),
          h('circle', { cx: 408, cy: 184, r: 3.2, fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: 1.2 }),
          h('circle', { cx: 484, cy: 186, r: 9, fill: 'none', stroke: '#475569', strokeWidth: 2.3 }),
          h('circle', { cx: 482, cy: 201, r: 9, fill: 'none', stroke: '#475569', strokeWidth: 2.3 })
        )
      );
    }
    return null;
  };

  return h(
    'div',
    {
      id: 'ObgynToolSideAnatomyCard1',
      className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-3.5 sm:p-4 shadow-sm w-full'
    },
    h(
      'div',
      { className: 'flex flex-wrap items-center justify-between gap-2 mb-2' },
      h(
        'div',
        null,
        h(
          'h3',
          { className: 'text-base sm:text-lg font-black text-[#2B2235] leading-tight' },
          'Side Anatomy View'
        ),
        h(
          'p',
          { className: 'text-[10.5px] font-bold text-[#6E5D78]' },
          TOOL_SIDE_SUBTITLES[toolId] || 'Inside Pelvic Cross-Section'
        )
      ),
      h(
        'div',
        { className: 'flex items-center gap-2 shrink-0' },
        h(
          'span',
          { className: 'px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FFF0F6] text-[#9F133A] border border-[#FEACEC]' },
          speculumSize === 'pederson'
            ? 'Pederson (Flat & Narrow)'
            : speculumSize === 'huffman'
              ? 'Huffman / Pediatric'
              : 'Graves (Curved Duckbill)'
        ),
        h(
          'button',
          {
            type: 'button',
            id: 'SideAnatomyPlayToggleBtn1',
            onClick: onTogglePlay,
            className: `px-2.5 py-1.5 rounded-full border-2 text-[10.5px] font-black flex items-center gap-1 transition cursor-pointer shrink-0 ${
              isPlaying
                ? 'border-[#D81159] bg-[#9F133A] text-white'
                : 'border-[#CF366C] bg-[#FFF0F6] text-[#9F133A] hover:bg-[#FCE7F3]'
            }`
          },
          h('span', null, isPlaying ? '⏸' : '▶'),
          h('span', null, isPlaying ? 'Pause' : 'Play')
        )
      )
    ),

    // Sagittal Pelvis SVG (responsive full-width, crisp labels, NO hands)
    h(
      'div',
      { className: 'w-full rounded-2xl border border-[#F3E6EE] bg-[#FFFBFD] overflow-hidden' },
      h(
        'svg',
        {
          viewBox: '0 0 700 305',
          className: 'w-full h-auto max-h-[295px] block select-none',
          xmlns: 'http://www.w3.org/2000/svg'
        },
        h(
          'defs',
          null,
          h(
            'linearGradient',
            { id: 'side-skin-grad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
            h('stop', { offset: '0%', stopColor: skinLight }),
            h('stop', { offset: '55%', stopColor: skinBase }),
            h('stop', { offset: '100%', stopColor: skinShade })
          ),
          h(
            'linearGradient',
            { id: 'side-bladder-grad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
            h('stop', { offset: '0%', stopColor: '#E0F2FE' }),
            h('stop', { offset: '100%', stopColor: '#93C5FD' })
          ),
          h(
            'linearGradient',
            { id: 'side-uterus-grad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
            h('stop', { offset: '0%', stopColor: '#D85A7F' }),
            h('stop', { offset: '100%', stopColor: '#9F133A' })
          ),
          h(
            'linearGradient',
            { id: 'side-steel-grad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
            h('stop', { offset: '0%', stopColor: '#F8FAFC' }),
            h('stop', { offset: '50%', stopColor: '#CBD5E1' }),
            h('stop', { offset: '100%', stopColor: '#94A3B8' })
          )
        ),

        // 1. Raised Bent Thigh Silhouette in Background (matching user's skin tone, facing right like reference)
        h('path', {
          d: 'M 285 68 L 444 10 C 470 2, 496 14, 514 42 L 544 92 C 550 105, 540 122, 520 134 L 402 208 Z',
          fill: 'url(#side-skin-grad)',
          stroke: ink,
          strokeWidth: 1.5,
          opacity: 0.85
        }),

        // 2. Outer Torso / Pelvis Body Contour (matching user's skin tone)
        h('path', {
          d: 'M 88 52 C 165 46, 260 56, 336 74 C 378 86, 404 114, 404 150 C 404 166, 396 178, 386 184 C 398 196, 402 214, 386 232 C 362 260, 290 288, 186 292 L 88 292 Z',
          fill: 'url(#side-skin-grad)',
          stroke: ink,
          strokeWidth: 1.6,
          strokeLinejoin: 'round'
        }),

        // 3. Soft Inner Pelvic Tissue Cutaway Layer
        h('path', {
          d: 'M 90 66 C 172 62, 256 72, 326 88 C 362 98, 384 122, 384 150 C 384 164, 376 174, 366 180 C 376 194, 378 212, 362 228 C 338 252, 272 274, 180 278 L 90 278 Z',
          fill: '#FCE3E8',
          stroke: tissueDeep,
          strokeWidth: 1.2
        }),
        // Upper abdominal muscle band
        h('path', {
          d: 'M 90 66 C 172 62, 256 72, 326 88 C 350 95, 366 106, 375 122 L 352 132 C 320 104, 240 90, 90 92 Z',
          fill: tissuePink,
          opacity: 0.65
        }),

        // 4. Posterior Sacrum / Lower Spine Vertebrae (orientation reference on bottom-left)
        h(
          'g',
          null,
          h('path', {
            d: 'M 92 204 C 134 210, 174 226, 206 254 C 224 270, 248 276, 278 272 L 266 286 C 232 290, 202 280, 182 262 C 152 238, 120 226, 92 222 Z',
            fill: '#FEF3C7',
            stroke: '#B45309',
            strokeWidth: 1.2
          }),
          [116, 146, 174, 200, 226].map((vxPos, idx) =>
            h('line', {
              key: idx,
              x1: vxPos,
              y1: 208 + idx * 13,
              x2: vxPos - 8,
              y2: 224 + idx * 12,
              stroke: '#D97706',
              strokeWidth: 1.1,
              opacity: 0.75
            })
          )
        ),

        // 5. Rectum & Lower Bowel (behind vaginal canal, warm terracotta brown)
        h('path', {
          d: 'M 92 172 C 148 176, 198 192, 238 214 C 266 230, 304 232, 344 214 C 356 208, 366 212, 372 222 C 358 242, 326 256, 286 254 C 242 252, 204 234, 168 214 C 142 200, 114 194, 92 192 Z',
          fill: '#9A4436',
          stroke: '#5C221A',
          strokeWidth: 1.4
        }),
        // Subtle inner haustra folds on bowel
        h('path', {
          d: 'M 148 186 Q 162 198 156 208 M 196 202 Q 208 216 200 226 M 248 222 Q 258 236 252 248 M 302 226 Q 310 238 306 250',
          fill: 'none',
          stroke: '#7C2D22',
          strokeWidth: 1.2,
          opacity: 0.75
        }),

        // 6. Pubic Bone (oval cross-section anteriorly in front of bladder)
        h('ellipse', {
          cx: 356,
          cy: 120,
          rx: 13,
          ry: 22,
          transform: 'rotate(-26 356 120)',
          fill: '#FEF3C7',
          stroke: '#B45309',
          strokeWidth: 1.3
        }),

        // 7. Urinary Bladder & Urethra (sky blue anteriorly, just like reference)
        h('path', {
          d: 'M 284 114 C 282 90, 314 82, 336 96 C 352 108, 354 134, 342 146 C 352 152, 370 156, 384 158 L 382 164 C 364 162, 344 156, 330 148 C 304 148, 286 136, 284 114 Z',
          fill: 'url(#side-bladder-grad)',
          stroke: '#0369A1',
          strokeWidth: 1.4,
          strokeLinejoin: 'round'
        }),

        // 8. Vaginal Canal (dynamically opens wider as the speculum blades open!)
        h('path', {
          d: `M 294 154
              C 326 ${158 - canalSpread * 0.55}, 356 ${164 - canalSpread * 0.4}, 386 ${168 - canalSpread * 0.25}
              L 382 ${194 + canalSpread * 0.45}
              C 350 ${192 + canalSpread * 0.55}, 320 ${186 + canalSpread * 0.5}, 288 182 Z`,
          fill: '#7F1237',
          stroke: '#4C0519',
          strokeWidth: 1.4
        }),

        // 9. Uterus & Cervix (pear-shaped organ curving over bladder, cervix protruding into top of vaginal canal)
        h('path', {
          d: 'M 206 126 C 204 104, 232 96, 260 110 C 284 122, 298 142, 314 154 C 322 160, 320 176, 308 180 C 296 184, 284 176, 272 170 C 244 164, 208 152, 206 126 Z',
          fill: 'url(#side-uterus-grad)',
          stroke: '#6B0F2E',
          strokeWidth: 1.6,
          strokeLinejoin: 'round'
        }),
        // Inner uterine cavity + cervical canal
        h('path', {
          d: 'M 222 124 C 228 114, 248 118, 266 130 C 280 140, 294 154, 312 166 C 304 170, 286 164, 268 156 C 244 148, 220 138, 222 124 Z',
          fill: '#FBCFE8',
          stroke: '#9F133A',
          strokeWidth: 1.1
        }),

        // 10. SPECULUM IN SIDE PROFILE (NO HANDS! Smoothly enters & opens synced with Clinician's View)
        // Aligned with the natural upward-left vaginal canal axis (~ +7 deg in SVG coords),
        // upper blade rotates CLOCKWISE (+deg) so its left tip swings UPWARD,
        // lower blade rotates COUNTER-CLOCKWISE (-deg) so its left tip swings DOWNWARD (never crossing!).
        h(
          'g',
          {
            id: 'SideSpeculumGroup',
            transform: `rotate(7 ${pivotX.toFixed(1)} ${pivotY.toFixed(1)})`
          },
          // Upper blade (pivots UPWARD cleanly around upper hinge)
          h(
            'g',
            { transform: `rotate(${(openDeg * 0.78).toFixed(2)} ${pivotX.toFixed(1)} ${(pivotY - 4).toFixed(1)})` },
            h('path', {
              d: `M ${(pivotX - bladeLen).toFixed(1)} ${(pivotY - 10 - bladeThick * 0.45).toFixed(1)}
                  C ${(pivotX - bladeLen - 9).toFixed(1)} ${(pivotY - 9 - bladeThick * 0.25).toFixed(1)}, ${(pivotX - bladeLen - 8).toFixed(1)} ${(pivotY - 2).toFixed(1)}, ${(pivotX - bladeLen + 6).toFixed(1)} ${(pivotY - 2).toFixed(1)}
                  L ${(pivotX - 2).toFixed(1)} ${(pivotY - 2).toFixed(1)}
                  L ${(pivotX + 8).toFixed(1)} ${(pivotY - 9).toFixed(1)}
                  L ${(pivotX - 4).toFixed(1)} ${(pivotY - 10 - bladeThick * 0.42).toFixed(1)} Z`,
              fill: 'url(#side-steel-grad)',
              stroke: ink,
              strokeWidth: 1.6,
              strokeLinejoin: 'round'
            }),
            // Upper rear thumb lever extending down-right from upper blade hinge
            h('path', {
              d: `M ${(pivotX + 2).toFixed(1)} ${(pivotY - 7).toFixed(1)} L ${(pivotX + 22).toFixed(1)} ${(pivotY + 14).toFixed(1)} L ${(pivotX + 14).toFixed(1)} ${(pivotY + 20).toFixed(1)} L ${(pivotX - 4).toFixed(1)} ${(pivotY - 1).toFixed(1)} Z`,
              fill: '#CBD5E1',
              stroke: ink,
              strokeWidth: 1.4,
              strokeLinejoin: 'round'
            })
          ),

          // Lower blade (pivots DOWNWARD cleanly around lower hinge)
          h(
            'g',
            { transform: `rotate(${(-openDeg * 0.42).toFixed(2)} ${pivotX.toFixed(1)} ${(pivotY + 4).toFixed(1)})` },
            h('path', {
              d: `M ${(pivotX - bladeLen).toFixed(1)} ${(pivotY + 3).toFixed(1)}
                  L ${(pivotX + 2).toFixed(1)} ${(pivotY + 4).toFixed(1)}
                  L ${(pivotX + 2).toFixed(1)} ${(pivotY + 7 + bladeThick * 0.55).toFixed(1)}
                  L ${(pivotX - bladeLen + 6).toFixed(1)} ${(pivotY + 6 + bladeThick * 0.55).toFixed(1)}
                  C ${(pivotX - bladeLen - 8).toFixed(1)} ${(pivotY + 6 + bladeThick * 0.35).toFixed(1)}, ${(pivotX - bladeLen - 9).toFixed(1)} ${(pivotY + 3).toFixed(1)}, ${(pivotX - bladeLen).toFixed(1)} ${(pivotY + 3).toFixed(1)} Z`,
              fill: 'url(#side-steel-grad)',
              stroke: ink,
              strokeWidth: 1.6,
              strokeLinejoin: 'round'
            }),
            // Stationary downward handle of lower blade (clean, NO hand!)
            h('path', {
              d: `M ${(pivotX - 4).toFixed(1)} ${(pivotY + 7).toFixed(1)}
                  L ${(pivotX + 8).toFixed(1)} ${(pivotY + 7).toFixed(1)}
                  L ${(pivotX + 22).toFixed(1)} ${(pivotY + 74).toFixed(1)}
                  C ${(pivotX + 24).toFixed(1)} ${(pivotY + 82).toFixed(1)}, ${(pivotX + 12).toFixed(1)} ${(pivotY + 84).toFixed(1)}, ${(pivotX + 9).toFixed(1)} ${(pivotY + 76).toFixed(1)} Z`,
              fill: 'url(#side-steel-grad)',
              stroke: ink,
              strokeWidth: 1.6,
              strokeLinejoin: 'round'
            })
          ),

          // Hinge pin + threaded adjustment screw rod & knurled nut
          h('circle', { cx: pivotX, cy: pivotY + 1, r: 4, fill: '#E2E8F0', stroke: ink, strokeWidth: 1.4 }),
          h('line', {
            x1: pivotX + 8,
            y1: pivotY + 21,
            x2: pivotX + 44,
            y2: pivotY + 1,
            stroke: '#475569',
            strokeWidth: 2.2,
            strokeLinecap: 'round'
          }),
          h('ellipse', {
            cx: pivotX + 30,
            cy: pivotY + 9,
            rx: 4.5,
            ry: 8.5,
            transform: `rotate(-30 ${(pivotX + 30).toFixed(1)} ${(pivotY + 9).toFixed(1)})`,
            fill: '#CBD5E1',
            stroke: ink,
            strokeWidth: 1.4
          })
        ),

        // 11. Secondary Tool Overlay (when Tenaculum, Sound, Tube, IUD, or Scissors is selected)
        renderSecondaryToolSide(),

        // 12. Clean, Crisp Anatomical Labels with Leader Lines (Zero Overlap!)
        // Bladder
        h('g', null,
          h('line', { x1: 306, y1: 100, x2: 185, y2: 46, stroke: '#0369A1', strokeWidth: 1.25 }),
          h('circle', { cx: 306, cy: 100, r: 2.5, fill: '#0369A1' }),
          h('rect', { x: 112, y: 34, width: 73, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#0369A1', strokeWidth: 1.2 }),
          h('text', { x: 148.5, y: 48.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#0369A1', fontFamily: 'system-ui, sans-serif' }, 'Bladder')
        ),

        // Uterus
        h('g', null,
          h('line', { x1: 230, y1: 122, x2: 110, y2: 118, stroke: '#9F133A', strokeWidth: 1.25 }),
          h('circle', { cx: 230, cy: 122, r: 2.5, fill: '#9F133A' }),
          h('rect', { x: 26, y: 107, width: 84, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#9F133A', strokeWidth: 1.2 }),
          h('text', { x: 68, y: 121.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Uterus')
        ),

        // Rectum
        h('g', null,
          h('line', { x1: 192, y1: 214, x2: 110, y2: 242, stroke: '#7C2D22', strokeWidth: 1.25 }),
          h('circle', { cx: 192, cy: 214, r: 2.5, fill: '#7C2D22' }),
          h('rect', { x: 26, y: 231, width: 84, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#7C2D22', strokeWidth: 1.2 }),
          h('text', { x: 68, y: 245.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#7C2D22', fontFamily: 'system-ui, sans-serif' }, 'Rectum')
        ),

        // Pubic Bone
        h('g', null,
          h('line', { x1: 356, y1: 114, x2: 538, y2: 68, stroke: '#B45309', strokeWidth: 1.2 }),
          h('circle', { cx: 356, cy: 114, r: 2.4, fill: '#B45309' }),
          h('rect', { x: 538, y: 57, width: 92, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#B45309', strokeWidth: 1.2 }),
          h('text', { x: 584, y: 71.5, textAnchor: 'middle', fontSize: 10.5, fontWeight: 800, fill: '#92400E', fontFamily: 'system-ui, sans-serif' }, 'Pubic Bone')
        ),

        // Cervix
        h('g', null,
          h('line', { x1: 306, y1: 162, x2: 538, y2: 114, stroke: '#D81159', strokeWidth: 1.25 }),
          h('circle', { cx: 306, cy: 162, r: 2.6, fill: '#D81159' }),
          h('rect', { x: 538, y: 103, width: 84, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#D81159', strokeWidth: 1.25 }),
          h('text', { x: 580, y: 117.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Cervix')
        ),

        // Vaginal Canal
        h('g', null,
          h('line', { x1: 344, y1: 186, x2: 538, y2: 244, stroke: '#7F1237', strokeWidth: 1.25 }),
          h('circle', { cx: 344, cy: 186, r: 2.5, fill: '#7F1237' }),
          h('rect', { x: 538, y: 233, width: 108, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#7F1237', strokeWidth: 1.2 }),
          h('text', { x: 592, y: 247.5, textAnchor: 'middle', fontSize: 10.5, fontWeight: 800, fill: '#7F1237', fontFamily: 'system-ui, sans-serif' }, 'Vaginal Canal')
        ),

        // Speculum callout
        h('g', null,
          h('line', { x1: pivotX + 18, y1: pivotY + 42, x2: 538, y2: 280, stroke: ink, strokeWidth: 1.2, strokeDasharray: '3,2' }),
          h('rect', { x: 538, y: 268, width: 96, height: 22, rx: 11, fill: '#FFFFFF', stroke: ink, strokeWidth: 1.2 }),
          h('text', { x: 586, y: 282.5, textAnchor: 'middle', fontSize: 10.5, fontWeight: 800, fill: ink, fontFamily: 'system-ui, sans-serif' }, 'Speculum')
        )
      )
    ),

    // Bottom Synced Insert & Open Dial (matches Clinician's View!)
    h(
      'div',
      { className: 'flex items-center gap-2.5 pt-2.5 mt-2 border-t border-[#F3E6EE]' },
      h(
        'span',
        { className: 'text-[10px] font-extrabold text-[#6E5D78] whitespace-nowrap' },
        toolId === 'speculum' ? 'Insert & Open' : 'Step Motion'
      ),
      h('input', {
        type: 'range',
        id: 'SideAnatomyInsertSlider1',
        min: 0,
        max: 100,
        value: Math.round(p * 100),
        onChange: (e) => onChangeProgress && onChangeProgress(Number(e.target.value) / 100),
        className: 'w-full accent-[#D81159] cursor-pointer h-1.5'
      })
    )
  );
}
