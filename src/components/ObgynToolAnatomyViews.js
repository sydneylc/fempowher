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
  tenaculum: 'Holding the Cervix & Straightening the Uterus',
  uterine_sound: 'Measuring Uterine Depth',
  insertion_tube: 'Placing the Folded IUD',
  iud_device: 'IUD Positioned Inside the Uterus',
  medical_scissors: 'Trimming IUD Strings'
};

const TOOL_SIDE_SUBTITLES = {
  speculum: 'Inside Pelvic Cross-Section: Speculum Opening the Vaginal Canal',
  tenaculum: 'Inside Pelvic Cross-Section: Tenaculum Holding the Cervix',
  uterine_sound: 'Inside Pelvic Cross-Section: Uterine Sound Measuring Depth',
  insertion_tube: 'Inside Pelvic Cross-Section: IUD Insertion Tube Entering the Uterus',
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
  iudVariant = 'hormonal',
  vaginaConfig,
  progress = 0.72,
  isPlaying = false,
  onTogglePlay,
  onChangeProgress
}) {
  // Dedicated animated front-facing "Uterus + Tenaculum Straightening" view (zoomed closer to lower uterus & cervix)
  if (toolId === 'tenaculum') {
    const pTen = clamp01(progress);
    // 3-stage synced stop-motion:
    // Stage 1 (0.00..0.38): Tenaculum approaches the cervix with tips open while uterus sits at a natural tilted angle
    // Stage 2 (0.38..0.56): Single-tooth tips close cleanly onto the outer lip of the cervix
    // Stage 3 (0.56..1.00): Steady downward traction pulls the cervix slightly down, straightening the uterus & opening a straight cervical path!
    const approachT = easeInOut(pTen / 0.38);
    const clampT = easeInOut((pTen - 0.38) / 0.18);
    const pullT = easeInOut((pTen - 0.56) / 0.44);

    // Uterus angle rotates smoothly from naturally tilted (-22 deg) -> straight vertical (0 deg)
    const utAngleDeg = -22 * (1 - pullT);
    const utShiftY = pullT * 10;
    const utShiftX = -10 * (1 - pullT);

    // Cervical canal widens slightly and straightens into a clear vertical channel as traction aligns it
    const canalOpenExtra = pullT * 4.2;

    // Tenaculum vertical position: glides up from bottom (+44 -> 0), then pulls down with cervix (+10)
    const tenY = (1 - approachT) * 44 + utShiftY;
    // Tip jaw spread: slightly open during approach (11.5px half-width), closes onto cervix lip (5.8px)
    const jawSpread = 11.5 - clampT * 5.7;
    const tipInward = 3.2 + clampT * 2.8;

    // Pivot point near lower cervix lip in viewBox (0 0 360 225)
    const cxCervix = 180;
    const cyCervix = 136;

    const stageLabel =
      pTen < 0.38
        ? '1. Natural angled uterus'
        : pTen < 0.58
          ? '2. Holding outer cervix'
          : '3. Straightened open path';

    return h(
      'div',
      {
        id: 'ObgynToolClinicianViewCard1',
        className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-3.5 shadow-sm flex flex-col justify-between h-full min-h-[275px]'
      },
      // Header Row: Title + Play/Pause button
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
            'Holding the Cervix & Straightening the Uterus'
          )
        ),
        h(
          'div',
          { className: 'flex items-center gap-1.5 shrink-0' },
          h(
            'span',
            { className: 'hidden sm:inline-block px-2 py-0.5 rounded-full text-[9.5px] font-extrabold bg-[#FFF0F6] text-[#9F133A] border border-[#FEACEC]' },
            stageLabel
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
        )
      ),

      // Main Zoomed-Closer Full Uterus + Tenaculum Straightening Animation SVG
      h(
        'div',
        { className: 'flex-1 min-h-[185px] my-1.5 rounded-2xl overflow-hidden border border-[#F3E6EE] bg-[#FFF9FC] flex items-center justify-center' },
        h(
          'svg',
          {
            viewBox: '0 0 360 225',
            className: 'w-full h-full select-none',
            xmlns: 'http://www.w3.org/2000/svg'
          },
          h(
            'defs',
            null,
            h(
              'linearGradient',
              { id: 'ten-ut-outer', x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
              h('stop', { offset: '0%', stopColor: '#DF6489' }),
              h('stop', { offset: '100%', stopColor: '#9F133A' })
            ),
            h(
              'linearGradient',
              { id: 'ten-ut-cavity', x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
              h('stop', { offset: '0%', stopColor: '#FDF2F8' }),
              h('stop', { offset: '100%', stopColor: '#FBCFE8' })
            )
          ),
          h('rect', { x: 0, y: 0, width: 360, height: 225, fill: '#FFF9FC' }),

          // Upper Vaginal Canal (zoomed closer around lower uterus & cervix)
          h('path', {
            d: 'M 142 132 C 136 154, 138 190, 140 225 L 220 225 C 222 190, 224 154, 218 132 Z',
            fill: '#7F1237',
            stroke: '#C4456E',
            strokeWidth: 3.0,
            strokeLinejoin: 'round'
          }),

          // Animated Full Uterus + Fallopian Tubes rotating smoothly from tilted (-22 deg) to straight vertical (0 deg)
          h(
            'g',
            {
              id: 'TenaculumAnimatedUterusGroup',
              transform: `translate(${utShiftX.toFixed(1)}, ${utShiftY.toFixed(1)}) rotate(${utAngleDeg.toFixed(2)} ${cxCervix} ${cyCervix})`
            },
            // Soft fallopian tubes & ovaries framing the full uterus nicely
            h('path', {
              d: 'M 134 48 C 110 38, 88 44, 78 58',
              fill: 'none',
              stroke: '#D85A7F',
              strokeWidth: 6.5,
              strokeLinecap: 'round'
            }),
            h('path', {
              d: 'M 134 48 C 110 38, 88 44, 78 58',
              fill: 'none',
              stroke: '#881337',
              strokeWidth: 1.2,
              strokeLinecap: 'round'
            }),
            h('ellipse', { cx: 88, cy: 73, rx: 11.5, ry: 7.5, transform: 'rotate(-14 88 73)', fill: '#F9A8D4', stroke: '#9F133A', strokeWidth: 1.2 }),

            h('path', {
              d: 'M 226 48 C 250 38, 272 44, 282 58',
              fill: 'none',
              stroke: '#D85A7F',
              strokeWidth: 6.5,
              strokeLinecap: 'round'
            }),
            h('path', {
              d: 'M 226 48 C 250 38, 272 44, 282 58',
              fill: 'none',
              stroke: '#881337',
              strokeWidth: 1.2,
              strokeLinecap: 'round'
            }),
            h('ellipse', { cx: 272, cy: 73, rx: 11.5, ry: 7.5, transform: 'rotate(14 272 73)', fill: '#F9A8D4', stroke: '#9F133A', strokeWidth: 1.2 }),

            // Muscular outer uterus body tapering down into a prominent rounded cervix lip
            h('path', {
              d: 'M 180 14 C 218 14, 240 36, 235 68 C 231 94, 211 115, 206 135 C 203 149, 194 155, 180 155 C 166 155, 157 149, 154 135 C 149 115, 129 94, 125 68 C 120 36, 142 14, 180 14 Z',
              fill: 'url(#ten-ut-outer)',
              stroke: '#6B0F2E',
              strokeWidth: 1.85,
              strokeLinejoin: 'round'
            }),

            // Inner uterine cavity & cervical opening (smoothly widens & aligns into an open straight channel as traction is applied!)
            h('path', {
              d: `M 180 32
                  C 203 32, 216 46, 210 66
                  C 204 86, ${(190 + canalOpenExtra * 0.5).toFixed(1)} 106, ${(186.5 + canalOpenExtra).toFixed(1)} 128
                  L ${(185.5 + canalOpenExtra).toFixed(1)} 153
                  C 182 155, 178 155, ${(174.5 - canalOpenExtra).toFixed(1)} 153
                  L ${(173.5 - canalOpenExtra).toFixed(1)} 128
                  C ${(170 - canalOpenExtra * 0.5).toFixed(1)} 106, 156 86, 150 66
                  C 144 46, 157 32, 180 32 Z`,
              fill: 'url(#ten-ut-cavity)',
              stroke: '#9F133A',
              strokeWidth: 1.25,
              strokeLinejoin: 'round'
            }),

            // Highlighted cervical os rim so the grasp & opening read super clearly
            h('ellipse', {
              cx: 180,
              cy: 152,
              rx: (5.2 + canalOpenExtra).toFixed(1),
              ry: 2.6,
              fill: '#F472B6',
              stroke: '#881337',
              strokeWidth: 1.0,
              opacity: 0.85
            })
          ),

          // Straightened open pathway guide arrow (fades in smoothly as uterus aligns straight!)
          pullT > 0.15 &&
            h(
              'g',
              { opacity: Math.min(0.92, (pullT - 0.15) / 0.65) },
              h('line', {
                x1: 180,
                y1: 196,
                x2: 180,
                y2: 72,
                stroke: '#D81159',
                strokeWidth: 1.8,
                strokeDasharray: '4,3',
                strokeLinecap: 'round'
              }),
              h('path', {
                d: 'M 174 80 L 180 68 L 186 80',
                fill: 'none',
                stroke: '#D81159',
                strokeWidth: 2.0,
                strokeLinecap: 'round',
                strokeLinejoin: 'round'
              })
            ),

          // Sleek Schroeder Single-Tooth Tenaculum grasping the outer lip of the cervix & applying steady downward traction
          h(
            'g',
            {
              id: 'TenaculumFrontToolGroup',
              transform: `translate(0, ${tenY.toFixed(1)})`
            },
            // Left slender prong with crisp tight ~90-degree rounded inward bend & pointed single-tooth tip
            h('path', {
              d: `M 177.8 188 L ${(180 - jawSpread).toFixed(1)} 148 Q ${(180 - jawSpread - 0.8).toFixed(1)} 142.2 ${(180 - jawSpread + 3.2).toFixed(1)} 143.0 L ${(180 - jawSpread + 3.2 + tipInward).toFixed(1)} 144.6`,
              fill: 'none',
              stroke: '#2B2235',
              strokeWidth: 2.2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round'
            }),
            h('path', {
              d: `M 177.8 188 L ${(180 - jawSpread).toFixed(1)} 148 Q ${(180 - jawSpread - 0.8).toFixed(1)} 142.2 ${(180 - jawSpread + 3.2).toFixed(1)} 143.0 L ${(180 - jawSpread + 3.2 + tipInward).toFixed(1)} 144.6`,
              fill: 'none',
              stroke: '#E2E8F0',
              strokeWidth: 0.9,
              strokeLinecap: 'round',
              strokeLinejoin: 'round'
            }),

            // Right slender prong with opposing crisp tight ~90-degree rounded inward bend & pointed single-tooth tip
            h('path', {
              d: `M 182.2 188 L ${(180 + jawSpread).toFixed(1)} 148 Q ${(180 + jawSpread + 0.8).toFixed(1)} 142.2 ${(180 + jawSpread - 3.2).toFixed(1)} 143.0 L ${(180 + jawSpread - 3.2 - tipInward).toFixed(1)} 144.6`,
              fill: 'none',
              stroke: '#475569',
              strokeWidth: 2.2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round'
            }),
            h('path', {
              d: `M 182.2 188 L ${(180 + jawSpread).toFixed(1)} 148 Q ${(180 + jawSpread + 0.8).toFixed(1)} 142.2 ${(180 + jawSpread - 3.2).toFixed(1)} 143.0 L ${(180 + jawSpread - 3.2 - tipInward).toFixed(1)} 144.6`,
              fill: 'none',
              stroke: '#F1F5F9',
              strokeWidth: 0.9,
              strokeLinecap: 'round',
              strokeLinejoin: 'round'
            }),

            // Flush flat rectangular box-lock joint (zero circular pivot!)
            h('rect', {
              x: 176.2,
              y: 186,
              width: 7.6,
              height: 12.5,
              rx: 1.4,
              fill: '#E2E8F0',
              stroke: '#2B2235',
              strokeWidth: 1.25
            }),

            // Slender tapering lower shanks extending out the bottom edge of the frame
            h('line', { x1: 177.8, y1: 198.5, x2: 171.5, y2: 230, stroke: '#475569', strokeWidth: 2.3, strokeLinecap: 'round' }),
            h('line', { x1: 182.2, y1: 198.5, x2: 188.5, y2: 230, stroke: '#64748B', strokeWidth: 2.3, strokeLinecap: 'round' }),

            // Subtle downward traction direction arrow next to the tenaculum during Stage 3
            pullT > 0.12 &&
              h(
                'g',
                { opacity: Math.min(0.88, pullT * 1.15) },
                h('line', { x1: 204, y1: 174, x2: 204, y2: 194, stroke: '#9F133A', strokeWidth: 1.8, strokeLinecap: 'round' }),
                h('path', { d: 'M 200 189 L 204 196 L 208 189', fill: 'none', stroke: '#9F133A', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' })
              )
          ),

          // Crisp Zero-Overlap Callout Labels
          // Uterus
          h('g', null,
            h('line', { x1: (146 + utShiftX * 0.6).toFixed(1), y1: (44 + utShiftY * 0.6).toFixed(1), x2: 74, y2: 26, stroke: '#9F133A', strokeWidth: 1.15 }),
            h('circle', { cx: (146 + utShiftX * 0.6).toFixed(1), cy: (44 + utShiftY * 0.6).toFixed(1), r: 2.2, fill: '#9F133A' }),
            h('rect', { x: 16, y: 15, width: 58, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#9F133A', strokeWidth: 1.1 }),
            h('text', { x: 45, y: 28, textAnchor: 'middle', fontSize: 9.5, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Uterus')
          ),

          // Straightened Path (right top callout when aligned, or Natural Tilt before straightening)
          h('g', null,
            h('line', { x1: 184, y1: 96, x2: 256, y2: 32, stroke: '#D81159', strokeWidth: 1.15 }),
            h('circle', { cx: 184, cy: 96, r: 2.2, fill: '#D81159' }),
            h('rect', { x: 252, y: 20, width: 96, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#D81159', strokeWidth: 1.1 }),
            h(
              'text',
              { x: 300, y: 33, textAnchor: 'middle', fontSize: 8.8, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' },
              pullT > 0.45 ? 'Open Straight Path' : 'Cervical Pathway'
            )
          ),

          // Cervix
          h('g', null,
            h('line', { x1: 196, y1: (142 + utShiftY).toFixed(1), x2: 274, y2: 126, stroke: '#D81159', strokeWidth: 1.15 }),
            h('circle', { cx: 196, cy: (142 + utShiftY).toFixed(1), r: 2.2, fill: '#D81159' }),
            h('rect', { x: 274, y: 116, width: 64, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#D81159', strokeWidth: 1.1 }),
            h('text', { x: 306, y: 129, textAnchor: 'middle', fontSize: 9.5, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Cervix')
          ),

          // Tenaculum
          h('g', null,
            h('line', { x1: 187, y1: Math.min(206, 174 + tenY).toFixed(1), x2: 262, y2: 184, stroke: '#2B2235', strokeWidth: 1.15 }),
            h('circle', { cx: 187, cy: Math.min(206, 174 + tenY).toFixed(1), r: 2.1, fill: '#2B2235' }),
            h('rect', { x: 262, y: 174, width: 78, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#2B2235', strokeWidth: 1.1 }),
            h('text', { x: 301, y: 187, textAnchor: 'middle', fontSize: 9.2, fontWeight: 800, fill: '#2B2235', fontFamily: 'system-ui, sans-serif' }, 'Tenaculum')
          ),

          // Vaginal Canal
          h('g', null,
            h('line', { x1: 144, y1: 188, x2: 104, y2: 190, stroke: '#7F1237', strokeWidth: 1.1 }),
            h('circle', { cx: 144, cy: 188, r: 2.1, fill: '#7F1237' }),
            h('rect', { x: 14, y: 180, width: 90, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#7F1237', strokeWidth: 1.1 }),
            h('text', { x: 59, y: 193, textAnchor: 'middle', fontSize: 9.2, fontWeight: 800, fill: '#7F1237', fontFamily: 'system-ui, sans-serif' }, 'Vaginal Canal')
          )
        )
      ),

      // Bottom Synced Step Motion Scrubber
      h(
        'div',
        { className: 'flex items-center gap-2 pt-1 border-t border-[#F3E6EE]' },
        h(
          'span',
          { className: 'text-[9.5px] font-extrabold text-[#6E5D78] whitespace-nowrap' },
          'Grasp & Straighten'
        ),
        h('input', {
          type: 'range',
          id: 'TenaculumClinicianSlider1',
          min: 0,
          max: 100,
          value: Math.round(pTen * 100),
          onChange: (e) => onChangeProgress && onChangeProgress(Number(e.target.value) / 100),
          className: 'w-full accent-[#D81159] cursor-pointer h-1.5'
        })
      )
    );
  }

  // Dedicated front-facing "IUD in the Uterus" view when viewing the IUD Device (no speculum, no legs)
  if (toolId === 'iud_device') {
    const isCopper = iudVariant === 'copper';
    const variantLabel = isCopper ? 'Copper IUD' : 'Hormonal IUD';
    const stringStroke = isCopper ? '#5C88B8' : '#7A6860';
    const copperCoilLines = [];
    if (isCopper) {
      for (let i = 0; i < 15; i++) {
        const y = 84 + i * 2.55;
        copperCoilLines.push(
          h('line', {
            key: `coil-${i}`,
            x1: 175.6,
            y1: y,
            x2: 184.4,
            y2: y + 0.8,
            stroke: i % 2 === 0 ? '#D97B42' : '#A85223',
            strokeWidth: 1.55,
            strokeLinecap: 'round'
          })
        );
      }
    }

    return h(
      'div',
      {
        id: 'ObgynToolClinicianViewCard1',
        className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-3.5 shadow-sm flex flex-col justify-between h-full min-h-[275px]'
      },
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
            'Front Anatomy View: IUD Resting Inside the Uterus'
          )
        ),
        h(
          'span',
          { className: 'px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FFF0F6] text-[#9F133A] border border-[#FEACEC] shrink-0' },
          variantLabel
        )
      ),
      h(
        'div',
        { className: 'flex-1 min-h-[205px] mt-2 rounded-2xl overflow-hidden border border-[#F3E6EE] bg-[#FFF9FC] flex items-center justify-center' },
        h(
          'svg',
          {
            viewBox: '0 0 360 220',
            className: 'w-full h-full select-none',
            xmlns: 'http://www.w3.org/2000/svg'
          },
          h(
            'defs',
            null,
            h(
              'linearGradient',
              { id: 'iud-ut-outer', x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
              h('stop', { offset: '0%', stopColor: '#DF6489' }),
              h('stop', { offset: '100%', stopColor: '#9F133A' })
            ),
            h(
              'linearGradient',
              { id: 'iud-ut-cavity', x1: '0%', y1: '0%', x2: '0%', y2: '100%' },
              h('stop', { offset: '0%', stopColor: '#FDF2F8' }),
              h('stop', { offset: '100%', stopColor: '#FBCFE8' })
            ),
            h(
              'linearGradient',
              { id: 'iud-hormone-sleeve', x1: '0%', y1: '0%', x2: '100%', y2: '0%' },
              h('stop', { offset: '0%', stopColor: '#EDE6D8' }),
              h('stop', { offset: '45%', stopColor: '#FFFDF8' }),
              h('stop', { offset: '100%', stopColor: '#E5DCCB' })
            )
          ),
          h('rect', { x: 0, y: 0, width: 360, height: 220, fill: '#FFF9FC' }),

          // Fallopian tubes & soft ovaries (left & right)
          h('path', {
            d: 'M 136 62 C 110 52, 86 58, 76 74 C 72 80, 78 86, 84 82 C 92 70, 110 66, 132 74',
            fill: 'none',
            stroke: '#D85A7F',
            strokeWidth: 7.5,
            strokeLinecap: 'round'
          }),
          h('path', {
            d: 'M 136 62 C 110 52, 86 58, 76 74',
            fill: 'none',
            stroke: '#881337',
            strokeWidth: 1.3,
            strokeLinecap: 'round'
          }),
          h('ellipse', { cx: 88, cy: 92, rx: 13, ry: 8.5, transform: 'rotate(-16 88 92)', fill: '#F9A8D4', stroke: '#9F133A', strokeWidth: 1.3 }),

          h('path', {
            d: 'M 224 62 C 250 52, 274 58, 284 74 C 288 80, 282 86, 276 82 C 268 70, 250 66, 228 74',
            fill: 'none',
            stroke: '#D85A7F',
            strokeWidth: 7.5,
            strokeLinecap: 'round'
          }),
          h('path', {
            d: 'M 224 62 C 250 52, 274 58, 284 74',
            fill: 'none',
            stroke: '#881337',
            strokeWidth: 1.3,
            strokeLinecap: 'round'
          }),
          h('ellipse', { cx: 272, cy: 92, rx: 13, ry: 8.5, transform: 'rotate(16 272 92)', fill: '#F9A8D4', stroke: '#9F133A', strokeWidth: 1.3 }),

          // Upper vaginal canal below the cervix
          h('path', {
            d: 'M 154 152 C 148 164, 150 192, 152 214 L 208 214 C 210 192, 212 164, 206 152 Z',
            fill: '#7F1237',
            stroke: '#C4456E',
            strokeWidth: 2.8,
            strokeLinejoin: 'round'
          }),

          // Pear-shaped muscular uterus outer wall
          h('path', {
            d: 'M 180 30 C 214 30, 236 52, 232 82 C 228 106, 208 128, 202 150 C 199 162, 192 168, 180 168 C 168 168, 161 162, 158 150 C 152 128, 132 106, 128 82 C 124 52, 146 30, 180 30 Z',
            fill: 'url(#iud-ut-outer)',
            stroke: '#6B0F2E',
            strokeWidth: 1.8,
            strokeLinejoin: 'round'
          }),

          // Soft triangular inner uterine cavity & cervical canal
          h('path', {
            d: 'M 180 48 C 202 48, 215 62, 210 80 C 205 98, 192 118, 187 138 L 186 164 C 182 166, 178 166, 174 164 L 173 138 C 168 118, 155 98, 150 80 C 145 62, 158 48, 180 48 Z',
            fill: 'url(#iud-ut-cavity)',
            stroke: '#9F133A',
            strokeWidth: 1.2,
            strokeLinejoin: 'round'
          }),

          // Cute Smooth Rounded IUD Nestled Comfortably Inside the Uterine Cavity
          h(
            'g',
            { id: 'FrontUterusCuteIudGroup' },
            // Soft gently arched pearl-white T-arms with cute rounded teardrop bulb tips
            h('path', {
              d: 'M 180 79 C 179.5 64, 166 61, 150 70 M 180 79 C 180.5 64, 194 61, 210 70',
              fill: 'none',
              stroke: '#52465C',
              strokeWidth: 5.2,
              strokeLinecap: 'round'
            }),
            h('path', {
              d: 'M 180 79 C 179.5 64, 166 61, 150 70 M 180 79 C 180.5 64, 194 61, 210 70',
              fill: 'none',
              stroke: '#FFFDF8',
              strokeWidth: 3.4,
              strokeLinecap: 'round'
            }),
            // Cute rounded teardrop arm tips
            h('ellipse', { cx: 149.2, cy: 70.6, rx: 3.6, ry: 2.3, transform: 'rotate(-26 149.2 70.6)', fill: '#FFFDF8', stroke: '#52465C', strokeWidth: 1.1 }),
            h('ellipse', { cx: 210.8, cy: 70.6, rx: 3.6, ry: 2.3, transform: 'rotate(26 210.8 70.6)', fill: '#FFFDF8', stroke: '#52465C', strokeWidth: 1.1 }),

            // Central vertical pearl stem
            h('line', { x1: 180, y1: 76, x2: 180, y2: 132, stroke: '#52465C', strokeWidth: 5.0, strokeLinecap: 'round' }),
            h('line', { x1: 180, y1: 76, x2: 180, y2: 132, stroke: '#FFFDF8', strokeWidth: 3.2, strokeLinecap: 'round' }),

            // Hormone sleeve (smooth pearl-cream) OR neat fine glossy copper wire coil
            isCopper
              ? h(
                  'g',
                  null,
                  h('rect', { x: 175.4, y: 82.5, width: 9.2, height: 39.5, rx: 3.2, fill: '#C96F3B', stroke: '#7C3515', strokeWidth: 1.0 }),
                  ...copperCoilLines
                )
              : h('rect', {
                  x: 175.4,
                  y: 82,
                  width: 9.2,
                  height: 40.5,
                  rx: 4.5,
                  fill: 'url(#iud-hormone-sleeve)',
                  stroke: '#6E5D78',
                  strokeWidth: 1.15
                }),

            // Cute rounded bottom eyelet loop
            h('circle', { cx: 180, cy: 135, r: 3.5, fill: '#FFFDF8', stroke: '#52465C', strokeWidth: 1.2 }),
            h('circle', { cx: 180, cy: 135, r: 1.3, fill: '#FBCFE8' }),

            // Delicate soft retrieval strings emerging ~2 cm below the cervix into the upper vaginal canal
            h('path', { d: 'M 178.8 138.5 C 177.5 154, 179.5 170, 176.5 186', fill: 'none', stroke: stringStroke, strokeWidth: 1.35, strokeLinecap: 'round' }),
            h('path', { d: 'M 181.2 138.5 C 182.5 154, 180.5 170, 184.5 184', fill: 'none', stroke: stringStroke, strokeWidth: 1.35, strokeLinecap: 'round' })
          ),

          // Clean Labeled Callouts (Zero overlap!)
          // Uterus
          h('g', null,
            h('line', { x1: 136, y1: 50, x2: 76, y2: 32, stroke: '#9F133A', strokeWidth: 1.15 }),
            h('circle', { cx: 136, cy: 50, r: 2.2, fill: '#9F133A' }),
            h('rect', { x: 18, y: 21, width: 58, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#9F133A', strokeWidth: 1.1 }),
            h('text', { x: 47, y: 34, textAnchor: 'middle', fontSize: 9.5, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Uterus')
          ),
          // Fallopian Tube
          h('g', null,
            h('line', { x1: 84, y1: 72, x2: 64, y2: 124, stroke: '#BE185D', strokeWidth: 1.1 }),
            h('circle', { cx: 84, cy: 72, r: 2.1, fill: '#BE185D' }),
            h('rect', { x: 12, y: 120, width: 92, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#BE185D', strokeWidth: 1.1 }),
            h('text', { x: 58, y: 133, textAnchor: 'middle', fontSize: 9.2, fontWeight: 800, fill: '#BE185D', fontFamily: 'system-ui, sans-serif' }, 'Fallopian Tube')
          ),
          // IUD
          h('g', null,
            h('line', { x1: 185, y1: 96, x2: 266, y2: 34, stroke: isCopper ? '#B45309' : '#7A1634', strokeWidth: 1.15 }),
            h('circle', { cx: 185, cy: 96, r: 2.2, fill: isCopper ? '#B45309' : '#7A1634' }),
            h('rect', { x: 264, y: 22, width: 84, height: 20, rx: 10, fill: '#FFFFFF', stroke: isCopper ? '#B45309' : '#7A1634', strokeWidth: 1.1 }),
            h('text', { x: 306, y: 35, textAnchor: 'middle', fontSize: 9.2, fontWeight: 800, fill: isCopper ? '#92400E' : '#7A1634', fontFamily: 'system-ui, sans-serif' }, variantLabel)
          ),
          // Cervix
          h('g', null,
            h('line', { x1: 196, y1: 152, x2: 274, y2: 142, stroke: '#D81159', strokeWidth: 1.15 }),
            h('circle', { cx: 196, cy: 152, r: 2.2, fill: '#D81159' }),
            h('rect', { x: 274, y: 132, width: 64, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#D81159', strokeWidth: 1.1 }),
            h('text', { x: 306, y: 145, textAnchor: 'middle', fontSize: 9.5, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Cervix')
          ),
          // Retrieval Strings
          h('g', null,
            h('line', { x1: 183, y1: 178, x2: 254, y2: 186, stroke: '#475569', strokeWidth: 1.1 }),
            h('circle', { cx: 183, cy: 178, r: 2.1, fill: '#475569' }),
            h('rect', { x: 252, y: 176, width: 96, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#475569', strokeWidth: 1.1 }),
            h('text', { x: 300, y: 189, textAnchor: 'middle', fontSize: 9.0, fontWeight: 800, fill: '#334155', fontFamily: 'system-ui, sans-serif' }, 'Retrieval Strings')
          ),
          // Vaginal Canal
          h('g', null,
            h('line', { x1: 154, y1: 192, x2: 104, y2: 194, stroke: '#7F1237', strokeWidth: 1.1 }),
            h('circle', { cx: 154, cy: 192, r: 2.1, fill: '#7F1237' }),
            h('rect', { x: 14, y: 184, width: 90, height: 20, rx: 10, fill: '#FFFFFF', stroke: '#7F1237', strokeWidth: 1.1 }),
            h('text', { x: 59, y: 197, textAnchor: 'middle', fontSize: 9.2, fontWeight: 800, fill: '#7F1237', fontFamily: 'system-ui, sans-serif' }, 'Vaginal Canal')
          )
        )
      )
    );
  }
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

  // Width scaling by speculum size (Pederson & Long Pederson narrow, Graves wider, Huffman extra-narrow)
  const isPedersonLike = speculumSize === 'pederson' || speculumSize === 'long_pederson';
  const bladeHalfW = isPedersonLike ? 11.5 : speculumSize === 'huffman' ? 9.2 : 14.8;
  const bladeSep = 4.5 + openT * (speculumSize === 'huffman' ? 11.5 : isPedersonLike ? 14.5 : 17.5);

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
          <!-- Slender Schroeder upper prongs with crisp tight 90-degree rounded inward bends & opposing tapered single-tooth points -->
          <path d="M ${vx - 1.5} ${tipY + 15} L ${vx - 4.8} ${tipY - 1.8} Q ${vx - 5.2} ${tipY - 4.0} ${vx - 3.0} ${tipY - 3.6} L ${vx - 0.7} ${tipY - 2.6}" fill="none" stroke="#2B2235" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M ${vx + 1.5} ${tipY + 15} L ${vx + 4.8} ${tipY - 1.8} Q ${vx + 5.2} ${tipY - 4.0} ${vx + 3.0} ${tipY - 3.6} L ${vx + 0.7} ${tipY - 2.6}" fill="none" stroke="#475569" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Flush flat rectangular box-lock joint (zero circle!) -->
          <rect x="${vx - 2.3}" y="${tipY + 14.5}" width="4.6" height="6.8" rx="0.8" fill="#E2E8F0" stroke="#2B2235" stroke-width="1.05" />
          <!-- Slender flaring lower shanks + serrated ratchet -->
          <line x1="${vx - 1.4}" y1="${tipY + 21}" x2="${vx - 6.5}" y2="${tipY + 42}" stroke="#475569" stroke-width="1.75" stroke-linecap="round" />
          <line x1="${vx + 1.4}" y1="${tipY + 21}" x2="${vx + 6.5}" y2="${tipY + 42}" stroke="#64748B" stroke-width="1.75" stroke-linecap="round" />
          <rect x="${vx - 5.5}" y="${tipY + 38.5}" width="11" height="2.2" rx="0.6" fill="#CBD5E1" stroke="#2B2235" stroke-width="0.8" />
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
          <!-- Long curved OB/GYN string scissors: short curved blunt blades at cervix + long slender shanks below -->
          <path d="M ${vx - 5.5} ${snipY - 4} Q ${vx - 1.5} ${snipY + 1} ${vx} ${snipY + 6} L ${vx + 6.5} ${snipY + 34}" fill="none" stroke="#64748B" stroke-width="1.9" stroke-linecap="round" />
          <path d="M ${vx + 5.5} ${snipY - 4} Q ${vx + 1.5} ${snipY + 1} ${vx} ${snipY + 6} L ${vx - 6.5} ${snipY + 34}" fill="none" stroke="#475569" stroke-width="1.9" stroke-linecap="round" />
          <circle cx="${vx}" cy="${snipY + 6}" r="1.7" fill="#E2E8F0" stroke="#2B2235" stroke-width="0.9" />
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
          <linearGradient id="clin-pelvis-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${skinLight}" />
            <stop offset="55%" stop-color="${skinBase}" />
            <stop offset="100%" stop-color="${skinShade}" />
          </linearGradient>
          <linearGradient id="clin-thigh-l" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${skinLight}" />
            <stop offset="48%" stop-color="${skinBase}" />
            <stop offset="100%" stop-color="${skinShade}" />
          </linearGradient>
          <linearGradient id="clin-thigh-r" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${skinLight}" />
            <stop offset="48%" stop-color="${skinBase}" />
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
          <clipPath id="clin-viewport-clip">
            <rect x="0" y="0" width="360" height="220" rx="14" />
          </clipPath>
        </defs>

        <!-- Clean clinic exam backdrop & drape sheet (NO hands anywhere) -->
        <rect x="0" y="0" width="360" height="220" rx="14" fill="url(#clin-bg-paper)" />
        <g clip-path="url(#clin-viewport-clip)">
        <path d="M 16 184 Q 180 198 344 184 L 360 220 L 0 220 Z" fill="#F8E7F0" opacity="0.7" />

        <!-- Unified, naturally full, proportional Pelvis + Open Thighs extending off left & right edges (NO lumpy detached ovals, NO hands) -->
        <path
          d="M 102 18
             L 258 18
             C 262 32, 272 38, 294 34
             C 324 28, 354 22, 382 20
             L 382 148
             C 346 150, 304 150, 266 150
             C 246 150, 234 154, 222 162
             Q 180 178 138 162
             C 126 154, 114 150, 94 150
             C 56 150, 14 150, -22 148
             L -22 20
             C 6 22, 36 28, 66 34
             C 88 38, 98 32, 102 18 Z"
          fill="url(#clin-pelvis-grad)"
          stroke="${ink}"
          stroke-width="1.65"
          stroke-linejoin="round"
        />

        <!-- Soft natural thigh shading along left & right extended legs -->
        <path
          d="M -22 20 C 6 22, 36 28, 66 34 C 88 38, 104 48, 114 76 C 122 104, 124 136, 116 152 C 106 150, 98 150, 94 150 C 56 150, 14 150, -22 148 Z"
          fill="url(#clin-thigh-l)"
          opacity="0.55"
        />
        <path
          d="M 382 20 C 354 22, 324 28, 294 34 C 272 38, 256 48, 246 76 C 238 104, 236 136, 244 152 C 254 150, 262 150, 266 150 C 304 150, 346 150, 382 148 Z"
          fill="url(#clin-thigh-r)"
          opacity="0.55"
        />

        <!-- Subtle soft groin / inner-thigh crease lines (natural transition, NOT hard oval cutouts!) -->
        <path d="M 104 48 C 118 76, 124 112, 122 152" fill="none" stroke="${skinDeep}" stroke-width="1.5" stroke-linecap="round" opacity="0.52" />
        <path d="M 256 48 C 242 76, 236 112, 238 152" fill="none" stroke="${skinDeep}" stroke-width="1.5" stroke-linecap="round" opacity="0.52" />

        <!-- Gentle top-of-thigh highlights following the angled thighs off-frame -->
        <path d="M -14 40 C 22 42, 56 46, 82 54" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.22" />
        <path d="M 374 40 C 338 42, 304 46, 278 54" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.22" />

        <!-- Subtle soft clinic drape fold across upper waist/belly -->
        <path
          d="M 94 0 L 266 0 L 262 24 Q 180 36 98 24 Z"
          fill="#FFFFFF"
          stroke="#E5DCE8"
          stroke-width="1.4"
        />
        <path d="M 102 18 Q 180 28 258 18" fill="none" stroke="#F3C8DA" stroke-width="1.2" />

        <!-- Subtle perineum contour below vulva -->
        <path d="M 136 154 Q 180 170 224 154" fill="none" stroke="${skinDeep}" stroke-width="1.15" opacity="0.4" />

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
  iudVariant = 'hormonal',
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
  const isIud = toolId === 'iud_device';
  const isCopper = iudVariant === 'copper';
  // When viewing the IUD in place, NO speculum is present: vaginal canal & surrounding organs stay naturally relaxed!
  const enterT = isIud ? 0 : isSpec ? easeInOut(p / 0.48) : 1;
  const openT = isIud ? 0 : isSpec ? easeInOut((p - 0.45) / 0.55) : 0.88;
  const toolActT = isIud ? 1 : isSpec ? 0 : easeInOut(p);

  // Speculum geometry in sagittal view: Huffman thinner, Pederson narrow, Long Pederson longer & narrow, Graves wider curved
  const isPedersonLike = speculumSize === 'pederson' || speculumSize === 'long_pederson';
  const bladeLen =
    speculumSize === 'huffman'
      ? 92
      : speculumSize === 'pederson'
        ? 98
        : speculumSize === 'long_pederson'
          ? 109
          : 102;
  const bladeThick = speculumSize === 'graves' ? 9.5 : isPedersonLike ? 7.0 : 5.4;
  const slideOffsetX = (1 - enterT) * 90;
  const slideOffsetY = (1 - enterT) * 20;

  // Pivot point of the speculum hinge sits just outside the vaginal opening
  const pivotX = 414 + slideOffsetX;
  const pivotY = 186 + slideOffsetY;

  // Exact real-world speculum opening mechanics in sagittal cross-section:
  // When closed (openT = 0), both blades sit flush together for insertion.
  // As openT increases (0..1), the rear base of the upper blade ELEVATES vertically upward along
  // the open side yoke AND the lower blade lowers slightly, opening the clinician's viewing
  // entrance WIDE (so the viewer can clearly see through to the cervix), while the blades also
  // open apart smoothly along the vaginal canal!
  const baseDeg = 6;
  const upperBaseLift = openT * (speculumSize === 'huffman' ? 11.5 : isPedersonLike ? 14.5 : 17.5);
  const lowerBaseDrop = openT * (speculumSize === 'huffman' ? 6.5 : isPedersonLike ? 8.5 : 10.5);
  const upperOpenDeg = openT * (speculumSize === 'huffman' ? 4.2 : isPedersonLike ? 5.2 : 6.4);
  const lowerOpenDeg = -openT * (speculumSize === 'huffman' ? 3.8 : isPedersonLike ? 4.6 : 5.8);

  const upperPivotY = pivotY - 2.5 - upperBaseLift;
  const lowerPivotY = pivotY + 2.5 + lowerBaseDrop;

  // Compute exact outer-edge envelope of BOTH speculum blades in world SVG coordinates
  // (accounting for baseDeg around (pivotX, pivotY) AND each blade's lifted/dropped local pivot!)
  const rotAround = (px, py, cx, cy, deg) => {
    const r = (deg * Math.PI) / 180;
    const c = Math.cos(r);
    const s = Math.sin(r);
    const dx = px - cx;
    const dy = py - cy;
    return { x: cx + dx * c - dy * s, y: cy + dx * s + dy * c };
  };
  const evalUpperPt = (dx, dy) => {
    const p1 = rotAround(pivotX + dx, upperPivotY + dy, pivotX, upperPivotY, upperOpenDeg);
    return rotAround(p1.x, p1.y, pivotX, pivotY, baseDeg);
  };
  const evalLowerPt = (dx, dy) => {
    const p1 = rotAround(pivotX + dx, lowerPivotY + dy, pivotX, lowerPivotY, lowerOpenDeg);
    return rotAround(p1.x, p1.y, pivotX, pivotY, baseDeg);
  };

  const upOuterYLocal = -(5.5 + bladeThick * 0.45);
  const loOuterYLocal = 5.5 + bladeThick * 0.55;

  const upTip = evalUpperPt(-bladeLen, upOuterYLocal);
  const upMid = evalUpperPt(-bladeLen * 0.52, upOuterYLocal);
  const upEntry = evalUpperPt(-24, upOuterYLocal);

  const loTip = evalLowerPt(-bladeLen, loOuterYLocal);
  const loMid = evalLowerPt(-bladeLen * 0.52, loOuterYLocal);
  const loEntry = evalLowerPt(-24, loOuterYLocal);

  // Smoothly blend canal walls from relaxed closed state to wide-open state wrapping cleanly outside BOTH blades
  // (at the vaginal opening entrance AND all the way along the canal to the cervix!)
  const stretchInfluence = clamp01((enterT - 0.15) / 0.65);
  const lerp = (a, b, t) => a + (b - a) * t;

  const canalTopLeftY = lerp(156, Math.min(154, upTip.y - 6.5), stretchInfluence);
  const canalTopMidY = lerp(161, Math.min(158, upMid.y - 6.5), stretchInfluence);
  const canalTopRightY = lerp(169, Math.min(166, upEntry.y - 5.5), stretchInfluence);

  const canalBotRightY = lerp(193, Math.max(196, loEntry.y + 5.5), stretchInfluence);
  const canalBotMidY = lerp(190, Math.max(194, loMid.y + 6.5), stretchInfluence);
  const canalBotLeftY = lerp(183, Math.max(186, loTip.y + 6.5), stretchInfluence);

  // Adjacent soft pelvic organs yield cleanly as the elastic vaginal walls expand
  const bladderShiftY = -openT * 13.5;
  const rectumShiftY = openT * 12.0;

  // Secondary tool graphics inside the sagittal anatomy view
  const renderSecondaryToolSide = () => {
    if (toolId === 'tenaculum') {
      const adv = (1 - toolActT) * 85;
      return h(
        'g',
        { transform: `translate(${adv.toFixed(1)}, ${(adv * 0.2).toFixed(1)})` },
        // Upper slender Schroeder prongs with crisp tight ~90-degree rounded inward bends & opposing tapered single-tooth points
        h('path', {
          d: 'M 382 174 L 315 156 Q 310.5 155 310.8 159.2 L 312.2 162.8',
          fill: 'none',
          stroke: '#2B2235',
          strokeWidth: 2.1,
          strokeLinecap: 'round',
          strokeLinejoin: 'round'
        }),
        h('path', {
          d: 'M 382 178 L 313 170 Q 308.8 169.5 310.2 165.8 L 312.0 163.8',
          fill: 'none',
          stroke: '#475569',
          strokeWidth: 2.1,
          strokeLinecap: 'round',
          strokeLinejoin: 'round'
        }),
        // Sleek flush flat rectangular box-lock joint (zero circle!)
        h('rect', {
          x: 378,
          y: 171.5,
          width: 18,
          height: 8.5,
          rx: 1.4,
          transform: 'rotate(11 387 175.7)',
          fill: '#E2E8F0',
          stroke: '#2B2235',
          strokeWidth: 1.4
        }),
        // Long slender tapering lower shanks flaring to ratchet + outward finger rings
        h('line', { x1: 394, y1: 175, x2: 472, y2: 185, stroke: '#475569', strokeWidth: 2.5, strokeLinecap: 'round' }),
        h('line', { x1: 394, y1: 179, x2: 470, y2: 201, stroke: '#64748B', strokeWidth: 2.5, strokeLinecap: 'round' }),
        // Serrated ratchet catch between shanks
        h('rect', {
          x: 461,
          y: 187.5,
          width: 5,
          height: 11.5,
          rx: 1,
          transform: 'rotate(10 463.5 193)',
          fill: '#CBD5E1',
          stroke: '#2B2235',
          strokeWidth: 1.1
        }),
        // Outward surgical finger rings
        h('ellipse', { cx: 484, cy: 183, rx: 9.5, ry: 7.5, transform: 'rotate(10 484 183)', fill: 'none', stroke: '#2B2235', strokeWidth: 2.3 }),
        h('ellipse', { cx: 481, cy: 205, rx: 9.5, ry: 7.5, transform: 'rotate(10 481 205)', fill: 'none', stroke: '#2B2235', strokeWidth: 2.3 })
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
      const stringStroke = isCopper ? '#5C88B8' : '#7A6860';
      const copperSideLines = [];
      if (isCopper) {
        for (let i = 0; i < 11; i++) {
          const f = i / 10;
          const cx = 247 + f * 29;
          const cy = 138 + f * 15.2;
          copperSideLines.push(
            h('line', {
              key: `sc-${i}`,
              x1: (cx - 1.5).toFixed(1),
              y1: (cy + 3.0).toFixed(1),
              x2: (cx + 1.5).toFixed(1),
              y2: (cy - 3.0).toFixed(1),
              stroke: i % 2 === 0 ? '#D97B42' : '#9A441D',
              strokeWidth: 1.5,
              strokeLinecap: 'round'
            })
          );
        }
      }
      return h(
        'g',
        { id: 'SideAnatomyCuteIudGroup' },
        // Cute smooth rounded arched pearl-white T-arms nestled softly inside the uterine fundus
        h('path', {
          d: 'M 244 136 C 234 131, 228 124, 236 119 M 244 136 C 235 138, 226 141, 233 148',
          fill: 'none',
          stroke: '#52465C',
          strokeWidth: 4.4,
          strokeLinecap: 'round'
        }),
        h('path', {
          d: 'M 244 136 C 234 131, 228 124, 236 119 M 244 136 C 235 138, 226 141, 233 148',
          fill: 'none',
          stroke: '#FFFDF8',
          strokeWidth: 2.8,
          strokeLinecap: 'round'
        }),
        // Soft rounded teardrop arm tips
        h('circle', { cx: 236.5, cy: 119, r: 2.3, fill: '#FFFDF8', stroke: '#52465C', strokeWidth: 0.9 }),
        h('circle', { cx: 233.2, cy: 148.2, r: 2.3, fill: '#FFFDF8', stroke: '#52465C', strokeWidth: 0.9 }),

        // Smooth pearl stem + rounded hormone sleeve OR fine warm copper coil
        h('line', { x1: 243, y1: 136, x2: 284, y2: 158, stroke: '#52465C', strokeWidth: 4.4, strokeLinecap: 'round' }),
        h('line', { x1: 243, y1: 136, x2: 284, y2: 158, stroke: '#FFFDF8', strokeWidth: 2.8, strokeLinecap: 'round' }),
        isCopper
          ? h(
              'g',
              null,
              h('line', { x1: 247, y1: 138, x2: 276, y2: 153.2, stroke: '#C96F3B', strokeWidth: 6.4, strokeLinecap: 'round' }),
              ...copperSideLines
            )
          : h(
              'g',
              null,
              h('line', { x1: 247, y1: 138, x2: 276, y2: 153.2, stroke: '#6E5D78', strokeWidth: 7.4, strokeLinecap: 'round' }),
              h('line', { x1: 247, y1: 138, x2: 276, y2: 153.2, stroke: '#F6F0E4', strokeWidth: 5.4, strokeLinecap: 'round' })
            ),

        // Cute tiny rounded eyelet at cervix entrance
        h('circle', { cx: 286, cy: 159, r: 2.7, fill: '#FFFDF8', stroke: '#52465C', strokeWidth: 1.0 }),
        // Delicate soft retrieval strings curving gently ~2 cm into the resting upper vaginal canal
        h('path', { d: 'M 288.5 160.2 Q 312 170 336 174', fill: 'none', stroke: stringStroke, strokeWidth: 1.35, strokeLinecap: 'round' }),
        h('path', { d: 'M 288.5 160.2 Q 310 174 333 179', fill: 'none', stroke: stringStroke, strokeWidth: 1.3, strokeLinecap: 'round' })
      );
    }
    if (toolId === 'medical_scissors') {
      const adv = (1 - toolActT) * 75;
      return h(
        'g',
        null,
        // Cute rounded IUD in place + strings being trimmed ~3 cm below cervix
        h('path', {
          d: 'M 244 136 C 234 131, 228 124, 236 119 M 244 136 C 235 138, 226 141, 233 148',
          fill: 'none',
          stroke: '#FFFDF8',
          strokeWidth: 2.8,
          strokeLinecap: 'round'
        }),
        h('line', { x1: 245, y1: 137, x2: 280, y2: 156, stroke: '#F6F0E4', strokeWidth: 5.2, strokeLinecap: 'round' }),
        h('line', { x1: 245, y1: 137, x2: 280, y2: 156, stroke: '#6E5D78', strokeWidth: 1.1, strokeLinecap: 'round' }),
        h('path', { d: 'M 284 158 Q 318 170 356 178', fill: 'none', stroke: '#5C88B8', strokeWidth: 1.35, strokeLinecap: 'round' }),
        h(
          'g',
          { transform: `translate(${adv.toFixed(1)}, ${(adv * 0.2).toFixed(1)})` },
          // Long Curved OB/GYN String Scissors: short gently curved blunt blades at ~30% + long ultra-slender shanks (70%) + outward oval rings
          h('path', { d: 'M 332 169 Q 354 176 376 179 L 486 184', fill: 'none', stroke: '#64748B', strokeWidth: 2.2, strokeLinecap: 'round' }),
          h('path', { d: 'M 331 177 Q 354 181 376 179 L 484 198', fill: 'none', stroke: '#475569', strokeWidth: 2.2, strokeLinecap: 'round' }),
          h('circle', { cx: 376, cy: 179, r: 2.2, fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: 1.0 }),
          h('ellipse', { cx: 495, cy: 180, rx: 8.5, ry: 6.5, transform: 'rotate(6 495 180)', fill: 'none', stroke: '#475569', strokeWidth: 2.0 }),
          h('ellipse', { cx: 492, cy: 202, rx: 8.5, ry: 6.5, transform: 'rotate(8 492 202)', fill: 'none', stroke: '#475569', strokeWidth: 2.0 })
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
          isIud
            ? isCopper
              ? 'Copper IUD'
              : 'Hormonal IUD'
            : speculumSize === 'pederson'
              ? 'Pederson (Flat & Narrow)'
              : speculumSize === 'long_pederson'
                ? 'Long Pederson (Narrow & Long)'
                : speculumSize === 'huffman'
                  ? 'Huffman / Pediatric'
                  : 'Graves (Wider & Curved)'
        ),
        !isIud &&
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

        // 1. Natural Raised Bent Thigh Silhouette continuing cleanly off the top edge of the frame
        h(
          'g',
          { opacity: 0.88 },
          h('path', {
            d: 'M 284 68 L 418 -18 L 570 -18 L 400 206 Z',
            fill: 'url(#side-skin-grad)',
            stroke: 'none'
          }),
          // Continuous anterior & posterior thigh contour outlines extending off the top edge
          h('path', {
            d: 'M 286 66 L 418 -18',
            fill: 'none',
            stroke: ink,
            strokeWidth: 1.5,
            strokeLinecap: 'round'
          }),
          h('path', {
            d: 'M 400 204 L 570 -18',
            fill: 'none',
            stroke: ink,
            strokeWidth: 1.5,
            strokeLinecap: 'round'
          })
        ),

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

        // 5. Rectum & Lower Bowel (behind vaginal canal, gently yields downward as posterior vaginal wall expands)
        h(
          'g',
          { transform: `translate(0, ${rectumShiftY.toFixed(1)})` },
          h('path', {
            d: 'M 92 184 C 148 188, 198 204, 240 222 C 272 234, 310 236, 350 224 C 362 220, 372 224, 376 232 C 360 250, 326 262, 286 260 C 242 258, 204 242, 168 224 C 142 210, 114 204, 92 202 Z',
            fill: '#9A4436',
            stroke: '#5C221A',
            strokeWidth: 1.4
          }),
          // Subtle inner haustra folds on bowel
          h('path', {
            d: 'M 148 198 Q 162 208 156 218 M 196 212 Q 208 226 200 236 M 248 230 Q 258 242 252 254 M 304 234 Q 312 246 308 256',
            fill: 'none',
            stroke: '#7C2D22',
            strokeWidth: 1.2,
            opacity: 0.75
          })
        ),

        // 6. Pubic Bone (oval cross-section anteriorly in front of bladder, well above anterior vaginal wall)
        h('ellipse', {
          cx: 358,
          cy: (106 + bladderShiftY * 0.4).toFixed(1),
          rx: 12,
          ry: 20,
          transform: `rotate(-28 358 ${(106 + bladderShiftY * 0.4).toFixed(1)})`,
          fill: '#FEF3C7',
          stroke: '#B45309',
          strokeWidth: 1.3
        }),

        // 7. Urinary Bladder & Urethra (cleanly anterior above vaginal canal; gently shifts upward as anterior wall opens)
        h(
          'g',
          { transform: `translate(0, ${bladderShiftY.toFixed(1)})` },
          h('path', {
            d: 'M 284 96 C 282 72, 314 66, 336 80 C 350 92, 352 114, 340 124 C 352 130, 370 136, 384 140 L 382 146 C 364 142, 344 136, 328 128 C 304 128, 286 116, 284 96 Z',
            fill: 'url(#side-bladder-grad)',
            stroke: '#0369A1',
            strokeWidth: 1.4,
            strokeLinejoin: 'round'
          })
        ),

        // 8. Vaginal Canal (elastic muscular passage stretching WIDE OPEN around BOTH speculum blades!)
        // Outer elastic vaginal wall tissue + deep maroon lumen guaranteeing speculum stays 100% inside the canal
        h('path', {
          d: `M 294 ${canalTopLeftY.toFixed(1)}
              Q 344 ${canalTopMidY.toFixed(1)} 388 ${canalTopRightY.toFixed(1)}
              L 385 ${canalBotRightY.toFixed(1)}
              Q 342 ${canalBotMidY.toFixed(1)} 290 ${canalBotLeftY.toFixed(1)}
              C 282 ${((canalTopLeftY + canalBotLeftY) * 0.5).toFixed(1)}, 284 ${canalTopLeftY.toFixed(1)}, 294 ${canalTopLeftY.toFixed(1)} Z`,
          fill: '#7F1237',
          stroke: '#C4456E',
          strokeWidth: 3.4,
          strokeLinejoin: 'round'
        }),
        h('path', {
          d: `M 294 ${canalTopLeftY.toFixed(1)}
              Q 344 ${canalTopMidY.toFixed(1)} 388 ${canalTopRightY.toFixed(1)}
              L 385 ${canalBotRightY.toFixed(1)}
              Q 342 ${canalBotMidY.toFixed(1)} 290 ${canalBotLeftY.toFixed(1)} Z`,
          fill: 'none',
          stroke: '#4C0519',
          strokeWidth: 1.2,
          strokeLinejoin: 'round'
        }),

        // 9. Uterus & Cervix (pear-shaped organ curving over bladder, cervix framed inside the opened vaginal canal)
        h('path', {
          d: 'M 206 132 C 204 110, 232 102, 260 116 C 284 128, 298 148, 314 160 C 322 166, 320 182, 308 186 C 296 190, 284 182, 272 176 C 244 170, 208 158, 206 132 Z',
          fill: 'url(#side-uterus-grad)',
          stroke: '#6B0F2E',
          strokeWidth: 1.6,
          strokeLinejoin: 'round'
        }),
        // Inner uterine cavity + cervical canal
        h('path', {
          d: 'M 222 130 C 228 120, 248 124, 266 136 C 280 146, 294 160, 312 172 C 304 176, 286 170, 268 162 C 244 154, 220 144, 222 130 Z',
          fill: '#FBCFE8',
          stroke: '#9F133A',
          strokeWidth: 1.1
        }),

        // 10. SPECULUM IN SIDE PROFILE (NO HANDS! Hidden cleanly when viewing the IUD resting in the uterus!)
        !isIud &&
          h(
            'g',
          {
            id: 'SideSpeculumGroup',
            transform: `rotate(${baseDeg} ${pivotX.toFixed(1)} ${pivotY.toFixed(1)})`
          },
          // Open vertical side-yoke track rail on the outer side connecting lower handle up to lifted upper blade
          // (thin slotted side track so the wide open viewing tunnel between upper & lower blades is clearly visible!)
          h('rect', {
            x: (pivotX - 3.5).toFixed(1),
            y: (upperPivotY - 7).toFixed(1),
            width: 7,
            height: (lowerPivotY - upperPivotY + 15).toFixed(1),
            rx: 2.5,
            fill: '#CBD5E1',
            stroke: ink,
            strokeWidth: 1.35,
            opacity: 0.72
          }),
          h('line', {
            x1: pivotX.toFixed(1),
            y1: (upperPivotY - 2).toFixed(1),
            x2: pivotX.toFixed(1),
            y2: (lowerPivotY + 3).toFixed(1),
            stroke: '#475569',
            strokeWidth: 1.6,
            strokeLinecap: 'round',
            opacity: 0.7
          }),

          // Upper blade (lifts UP along the side yoke + tilts open inside the anterior vaginal wall)
          h(
            'g',
            { transform: `rotate(${upperOpenDeg.toFixed(2)} ${pivotX.toFixed(1)} ${upperPivotY.toFixed(1)})` },
            h('path', {
              d: `M ${(pivotX - bladeLen).toFixed(1)} ${(upperPivotY - 5 - bladeThick * 0.45).toFixed(1)}
                  C ${(pivotX - bladeLen - 8).toFixed(1)} ${(upperPivotY - 4 - bladeThick * 0.25).toFixed(1)}, ${(pivotX - bladeLen - 7).toFixed(1)} ${(upperPivotY + 1).toFixed(1)}, ${(pivotX - bladeLen + 6).toFixed(1)} ${(upperPivotY + 1).toFixed(1)}
                  L ${(pivotX + 2).toFixed(1)} ${(upperPivotY + 1).toFixed(1)}
                  L ${(pivotX + 8).toFixed(1)} ${(upperPivotY - 5).toFixed(1)}
                  L ${(pivotX - 4).toFixed(1)} ${(upperPivotY - 5 - bladeThick * 0.42).toFixed(1)} Z`,
              fill: 'url(#side-steel-grad)',
              stroke: ink,
              strokeWidth: 1.6,
              strokeLinejoin: 'round'
            }),
            // Compact upper rear thumb flange curving cleanly above/behind the open viewing window
            h('path', {
              d: `M ${(pivotX + 3).toFixed(1)} ${(upperPivotY - 5).toFixed(1)} L ${(pivotX + 19).toFixed(1)} ${(upperPivotY - 12).toFixed(1)} L ${(pivotX + 22).toFixed(1)} ${(upperPivotY - 5).toFixed(1)} L ${(pivotX + 6).toFixed(1)} ${(upperPivotY + 1).toFixed(1)} Z`,
              fill: '#CBD5E1',
              stroke: ink,
              strokeWidth: 1.35,
              strokeLinejoin: 'round'
            })
          ),

          // Lower blade (lowers cleanly along posterior vaginal wall with stationary handle below)
          h(
            'g',
            { transform: `rotate(${lowerOpenDeg.toFixed(2)} ${pivotX.toFixed(1)} ${lowerPivotY.toFixed(1)})` },
            h('path', {
              d: `M ${(pivotX - bladeLen).toFixed(1)} ${(lowerPivotY - 1).toFixed(1)}
                  L ${(pivotX + 3).toFixed(1)} ${(lowerPivotY - 1).toFixed(1)}
                  L ${(pivotX + 3).toFixed(1)} ${(lowerPivotY + 4 + bladeThick * 0.55).toFixed(1)}
                  L ${(pivotX - bladeLen + 6).toFixed(1)} ${(lowerPivotY + 3 + bladeThick * 0.55).toFixed(1)}
                  C ${(pivotX - bladeLen - 7).toFixed(1)} ${(lowerPivotY + 3 + bladeThick * 0.35).toFixed(1)}, ${(pivotX - bladeLen - 8).toFixed(1)} ${(lowerPivotY - 1).toFixed(1)}, ${(pivotX - bladeLen).toFixed(1)} ${(lowerPivotY - 1).toFixed(1)} Z`,
              fill: 'url(#side-steel-grad)',
              stroke: ink,
              strokeWidth: 1.6,
              strokeLinejoin: 'round'
            }),
            // Stationary downward handle of lower blade (clean, NO hand!)
            h('path', {
              d: `M ${(pivotX - 4).toFixed(1)} ${(lowerPivotY + 4).toFixed(1)}
                  L ${(pivotX + 8).toFixed(1)} ${(lowerPivotY + 4).toFixed(1)}
                  L ${(pivotX + 20).toFixed(1)} ${(lowerPivotY + 64).toFixed(1)}
                  C ${(pivotX + 22).toFixed(1)} ${(lowerPivotY + 72).toFixed(1)}, ${(pivotX + 10).toFixed(1)} ${(lowerPivotY + 74).toFixed(1)}, ${(pivotX + 7).toFixed(1)} ${(lowerPivotY + 66).toFixed(1)} Z`,
              fill: 'url(#side-steel-grad)',
              stroke: ink,
              strokeWidth: 1.6,
              strokeLinejoin: 'round'
            })
          ),

          // Small exterior locking screw on the upper yoke collar + lower angled adjustment screw below the open portal
          h('circle', { cx: pivotX, cy: upperPivotY - 2, r: 3.1, fill: '#E2E8F0', stroke: ink, strokeWidth: 1.25 }),
          h('line', {
            x1: pivotX + 8,
            y1: lowerPivotY + 20,
            x2: pivotX + 44,
            y2: lowerPivotY + 4,
            stroke: '#475569',
            strokeWidth: 2.2,
            strokeLinecap: 'round'
          }),
          h('ellipse', {
            cx: pivotX + 30,
            cy: lowerPivotY + 10,
            rx: 4.5,
            ry: 8.2,
            transform: `rotate(-26 ${(pivotX + 30).toFixed(1)} ${(lowerPivotY + 10).toFixed(1)})`,
            fill: '#CBD5E1',
            stroke: ink,
            strokeWidth: 1.4
          })
        ),

        // 11. Secondary Tool Overlay (when Tenaculum, Sound, Tube, IUD, or Scissors is selected)
        renderSecondaryToolSide(),

        // 12. Clean, Crisp Anatomical Labels with Leader Lines (tracking live shifted positions!)
        // Bladder
        h('g', null,
          h('line', { x1: 306, y1: (88 + bladderShiftY).toFixed(1), x2: 185, y2: 46, stroke: '#0369A1', strokeWidth: 1.25 }),
          h('circle', { cx: 306, cy: (88 + bladderShiftY).toFixed(1), r: 2.5, fill: '#0369A1' }),
          h('rect', { x: 112, y: 34, width: 73, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#0369A1', strokeWidth: 1.2 }),
          h('text', { x: 148.5, y: 48.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#0369A1', fontFamily: 'system-ui, sans-serif' }, 'Bladder')
        ),

        // Uterus
        h('g', null,
          h('line', { x1: 230, y1: 128, x2: 110, y2: 118, stroke: '#9F133A', strokeWidth: 1.25 }),
          h('circle', { cx: 230, cy: 128, r: 2.5, fill: '#9F133A' }),
          h('rect', { x: 26, y: 107, width: 84, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#9F133A', strokeWidth: 1.2 }),
          h('text', { x: 68, y: 121.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Uterus')
        ),

        // Rectum
        h('g', null,
          h('line', { x1: 192, y1: (224 + rectumShiftY).toFixed(1), x2: 110, y2: 242, stroke: '#7C2D22', strokeWidth: 1.25 }),
          h('circle', { cx: 192, cy: (224 + rectumShiftY).toFixed(1), r: 2.5, fill: '#7C2D22' }),
          h('rect', { x: 26, y: 231, width: 84, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#7C2D22', strokeWidth: 1.2 }),
          h('text', { x: 68, y: 245.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#7C2D22', fontFamily: 'system-ui, sans-serif' }, 'Rectum')
        ),

        // Pubic Bone
        h('g', null,
          h('line', { x1: 358, y1: (102 + bladderShiftY * 0.4).toFixed(1), x2: 538, y2: 68, stroke: '#B45309', strokeWidth: 1.2 }),
          h('circle', { cx: 358, cy: (102 + bladderShiftY * 0.4).toFixed(1), r: 2.4, fill: '#B45309' }),
          h('rect', { x: 538, y: 57, width: 92, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#B45309', strokeWidth: 1.2 }),
          h('text', { x: 584, y: 71.5, textAnchor: 'middle', fontSize: 10.5, fontWeight: 800, fill: '#92400E', fontFamily: 'system-ui, sans-serif' }, 'Pubic Bone')
        ),

        // Cervix
        h('g', null,
          h('line', { x1: 308, y1: 168, x2: 538, y2: 114, stroke: '#D81159', strokeWidth: 1.25 }),
          h('circle', { cx: 308, cy: 168, r: 2.6, fill: '#D81159' }),
          h('rect', { x: 538, y: 103, width: 84, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#D81159', strokeWidth: 1.25 }),
          h('text', { x: 580, y: 117.5, textAnchor: 'middle', fontSize: 11, fontWeight: 800, fill: '#9F133A', fontFamily: 'system-ui, sans-serif' }, 'Cervix')
        ),

        // Vaginal Canal
        h('g', null,
          h('line', { x1: 344, y1: (canalBotMidY - 4).toFixed(1), x2: 538, y2: 244, stroke: '#7F1237', strokeWidth: 1.25 }),
          h('circle', { cx: 344, cy: (canalBotMidY - 4).toFixed(1), r: 2.5, fill: '#7F1237' }),
          h('rect', { x: 538, y: 233, width: 108, height: 22, rx: 11, fill: '#FFFFFF', stroke: '#7F1237', strokeWidth: 1.2 }),
          h('text', { x: 592, y: 247.5, textAnchor: 'middle', fontSize: 10.5, fontWeight: 800, fill: '#7F1237', fontFamily: 'system-ui, sans-serif' }, 'Vaginal Canal')
        ),

        // Speculum callout (or IUD callout when viewing the IUD in place without a speculum!)
        isIud
          ? h('g', null,
              h('line', { x1: 266, y1: 148, x2: 538, y2: 168, stroke: isCopper ? '#B45309' : '#7A1634', strokeWidth: 1.25 }),
              h('circle', { cx: 266, cy: 148, r: 2.5, fill: isCopper ? '#B45309' : '#7A1634' }),
              h('rect', { x: 538, y: 157, width: 102, height: 22, rx: 11, fill: '#FFFFFF', stroke: isCopper ? '#B45309' : '#7A1634', strokeWidth: 1.2 }),
              h('text', { x: 589, y: 171.5, textAnchor: 'middle', fontSize: 10.5, fontWeight: 800, fill: isCopper ? '#92400E' : '#7A1634', fontFamily: 'system-ui, sans-serif' }, isCopper ? 'Copper IUD' : 'Hormonal IUD')
            )
          : h('g', null,
              h('line', { x1: pivotX + 18, y1: pivotY + 42, x2: 538, y2: 280, stroke: ink, strokeWidth: 1.2, strokeDasharray: '3,2' }),
              h('rect', { x: 538, y: 268, width: 96, height: 22, rx: 11, fill: '#FFFFFF', stroke: ink, strokeWidth: 1.2 }),
              h('text', { x: 586, y: 282.5, textAnchor: 'middle', fontSize: 10.5, fontWeight: 800, fill: ink, fontFamily: 'system-ui, sans-serif' }, 'Speculum')
            )
      )
    ),

    // Bottom Synced Insert & Open Dial (hidden when viewing static IUD in place without a speculum)
    !isIud &&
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
