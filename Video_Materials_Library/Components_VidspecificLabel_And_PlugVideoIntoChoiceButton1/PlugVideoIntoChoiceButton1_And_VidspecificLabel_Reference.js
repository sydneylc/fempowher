/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// ============================================================================
// REUSABLE ANATOMY MAP VIDEO PLUG-IN SYSTEM:
// 1. PlugVideoIntoChoiceButton1 & registerPlugVideoIntoChoiceButton1(choiceId, videoName)
// 2. VidspecificLabel (renderVidspecificLabel)
// 3. SVG Gooey Metaball Liquid Physics Filter (#mybody-gooey-liquid-physics)
// ============================================================================

const PlugVideoIntoChoiceButton1 = {
  first_period: 'FullMenstrualCycle',
  first_period_cycle_link: 'FullMenstrualCycle',
  menstruation_age: 'FullMenstrualCycle',
  menstruation: 'FullMenstrualCycle'
};

function registerPlugVideoIntoChoiceButton1(choiceIdOrList, videoSequenceName) {
  const ids = Array.isArray(choiceIdOrList) ? choiceIdOrList : [choiceIdOrList];
  for (const id of ids) {
    if (id) PlugVideoIntoChoiceButton1[id] = videoSequenceName;
  }
  if (typeof renderAgeCarouselColumns === 'function') renderAgeCarouselColumns();
  if (typeof syncMyBodyVideoControlsUI === 'function') syncMyBodyVideoControlsUI();
}

function renderVidspecificLabel({ labelX, labelY, targetX, targetY, text, alpha = 1, align = 'start' }) {
  if (alpha <= 0.02) return '';
  const textOffsetX = align === 'end' ? -8 : 8;
  return `
    <g class="vidspecific-label pointer-events-none" opacity="${Math.max(0, Math.min(1, alpha)).toFixed(2)}">
      <line
        x1="${labelX.toFixed(1)}"
        y1="${labelY.toFixed(1)}"
        x2="${targetX.toFixed(1)}"
        y2="${targetY.toFixed(1)}"
        stroke="#2B2235"
        stroke-opacity="0.82"
        stroke-width="1.8"
        stroke-dasharray="3,3"
      />
      <circle
        cx="${targetX.toFixed(1)}"
        cy="${targetY.toFixed(1)}"
        r="3.8"
        fill="#D90429"
        stroke="#2B2235"
        stroke-width="1.3"
      />
      <text
        x="${(labelX + textOffsetX).toFixed(1)}"
        y="${(labelY + 4).toFixed(1)}"
        text-anchor="${align}"
        font-size="13"
        font-weight="800"
        fill="#D90429"
      >${text}</text>
    </g>
  `;
}
