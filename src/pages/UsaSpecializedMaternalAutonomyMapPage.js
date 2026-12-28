/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React from 'https://esm.sh/react@18.3.1';
import { renderSubpageBackButton } from './PregnancyHomePage.js?v=429';
import {
  USA_MAP_VIEWBOX,
  USA_MAP_SEPARATOR_PATH,
  USA_STATES_SVG_DATA
} from '../data/usaStatesMapSvgData.js?v=487';

const h = React.createElement;

export default function UsaSpecializedMaternalAutonomyMapPage({ onBack, lang = 'en', t = {}, tr = null }) {
  const translate = typeof tr === 'function' ? tr : (txt) => txt;

  return h(
    'div',
    {
      id: 'UsaSpecializedMaternalAutonomyMapPage1',
      className: 'min-h-full w-full flex-1 bg-white flex flex-col overflow-x-hidden px-3 sm:px-6 pt-3 pb-6'
    },
    // Top Header Bar: Back button + Page Title
    h(
      'div',
      { className: 'w-full max-w-7xl mx-auto relative flex flex-col sm:flex-row items-center justify-center min-h-[48px] pb-3 border-b-2 border-[#FEACEC] shrink-0' },
      h(
        'div',
        { className: 'w-full sm:w-auto sm:absolute sm:left-0 sm:top-0 z-20' },
        renderSubpageBackButton(onBack, t, lang)
      ),
      h(
        'h1',
        {
          className: 'text-xl sm:text-3xl font-black text-center tracking-tight px-2 sm:px-28 mt-1 sm:mt-0',
          style: { color: '#9F133A' }
        },
        translate('USA Specialized Maternal Autonomy Map')
      )
    ),

    // Full-Page Clean USA SVG Map (no state labels yet, filling the entire page!)
    h(
      'div',
      {
        className: 'w-full flex-1 flex items-center justify-center py-2 sm:py-4'
      },
      h(
        'svg',
        {
          id: 'UsaSpecializedMaternalAutonomySvg1',
          viewBox: USA_MAP_VIEWBOX,
          className: 'w-full h-auto max-w-[1280px] max-h-[calc(100vh-195px)] select-none',
          preserveAspectRatio: 'xMidYMid meet',
          xmlns: 'http://www.w3.org/2000/svg'
        },
        // Alaska & Hawaii inset separator lines
        USA_MAP_SEPARATOR_PATH &&
          h('path', {
            d: USA_MAP_SEPARATOR_PATH,
            fill: 'none',
            stroke: '#CBD5E1',
            strokeWidth: '1.4',
            className: 'pointer-events-none'
          }),

        // Clean blank 50 States + DC paths (no labels yet)
        h(
          'g',
          { id: 'usa-maternal-autonomy-states-layer' },
          USA_STATES_SVG_DATA.map((st) => {
            const pathEl = h('path', {
              key: `ma-${st.id}`,
              id: `usa-ma-state-${st.id}`,
              d: st.d,
              fill: '#F8FAFC',
              stroke: '#64748B',
              strokeWidth: '1.15',
              strokeLinejoin: 'round'
            });
            if (st.circleCx && st.circleCy) {
              return h(
                'g',
                { key: `ma-grp-${st.id}` },
                pathEl,
                h('circle', {
                  cx: st.circleCx,
                  cy: st.circleCy,
                  r: st.circleR || 5.2,
                  fill: '#F8FAFC',
                  stroke: '#64748B',
                  strokeWidth: '1.2'
                })
              );
            }
            return pathEl;
          })
        )
      )
    )
  );
}
