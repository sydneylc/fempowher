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

const HEALTH_OFFERINGS_COMPARISON_ROWS = [
  {
    service: 'Pregnancy tests',
    cpc: { label: 'Offered at all centers', bg: '#E6F4D7', text: '#2D5A27' },
    pp: { label: 'Almost all', bg: '#E6F4D7', text: '#2D5A27' }
  },
  {
    service: 'Ultrasounds',
    cpc: { label: 'Most*', bg: '#FEF0C7', text: '#8A5A00' },
    pp: { label: 'Almost all', bg: '#E6F4D7', text: '#2D5A27' }
  },
  {
    service: 'STI testing',
    cpc: { label: 'Some', bg: '#FCE2B8', text: '#8A4B08' },
    pp: { label: 'Almost all', bg: '#E6F4D7', text: '#2D5A27' }
  },
  {
    service: 'STI treatment',
    cpc: { label: 'Few', bg: '#FBD5D5', text: '#A61B1B' },
    pp: { label: 'Almost all', bg: '#E6F4D7', text: '#2D5A27' }
  },
  {
    service: 'Contraception',
    cpc: { label: 'Very few', bg: '#FBD5D5', text: '#A61B1B' },
    pp: { label: 'Almost all', bg: '#E6F4D7', text: '#2D5A27' }
  },
  {
    service: 'Checkups and cancer screenings',
    cpc: { label: 'Very few', bg: '#FBD5D5', text: '#A61B1B' },
    pp: { label: 'Almost all', bg: '#E6F4D7', text: '#2D5A27' }
  },
  {
    service: 'Maternal autonomy care',
    cpc: { label: 'None', bg: '#ECEFF3', text: '#52606D' },
    pp: { label: 'Most', bg: '#FEF0C7', text: '#8A5A00' }
  }
];

export default function UsaSpecializedMaternalAutonomyMapPage({ onBack, lang = 'en', t = {}, tr = null }) {
  const translate = typeof tr === 'function' ? tr : (txt) => txt;

  return h(
    'div',
    {
      id: 'UsaSpecializedMaternalAutonomyMapPage1',
      className: 'min-h-full w-full flex-1 bg-white flex flex-col overflow-x-hidden px-3 sm:px-6 pt-3 pb-10'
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

    // Full-Page Clean USA SVG Map (no state labels yet, filling the main viewport!)
    h(
      'div',
      {
        className: 'w-full flex items-center justify-center py-3 sm:py-5'
      },
      h(
        'svg',
        {
          id: 'UsaSpecializedMaternalAutonomySvg1',
          viewBox: USA_MAP_VIEWBOX,
          className: 'w-full h-auto max-w-[1280px] max-h-[calc(100vh-205px)] select-none',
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
    ),

    // Below-Map Comparison Table: How Women's Health Offerings Compare
    h(
      'section',
      {
        id: 'UsaOfferingsComparisonSection1',
        className: 'w-full max-w-4xl mx-auto mt-4 sm:mt-6 rounded-3xl border-2 border-[#F3C8DA] bg-[#FFFBFD] shadow-sm p-4 sm:p-6'
      },
      h(
        'h2',
        {
          className: 'text-lg sm:text-2xl font-black tracking-tight',
          style: { color: '#2B2235' }
        },
        translate("How women's health offerings compare")
      ),
      h(
        'p',
        {
          className: 'mt-1 text-xs sm:text-sm font-bold leading-relaxed',
          style: { color: '#6E5D78' }
        },
        translate('Crisis pregnancy centers provide fewer clinical medical services than Planned Parenthood health centers.')
      ),

      // Color-Coded Comparison Grid
      h(
        'div',
        { className: 'mt-4 overflow-x-auto rounded-2xl border border-[#E5DCE8] bg-white' },
        h(
          'table',
          { className: 'w-full border-collapse text-left min-w-[440px]' },
          h(
            'thead',
            null,
            h(
              'tr',
              { className: 'border-b-2 border-[#CBD5E1]' },
              h(
                'th',
                { className: 'py-2.5 px-3 sm:px-4 text-xs sm:text-sm font-bold text-[#64748B] w-[38%]' },
                translate('Services')
              ),
              h(
                'th',
                { className: 'py-2.5 px-3 sm:px-4 text-xs sm:text-sm font-black text-[#2B2235] text-center w-[31%]' },
                translate('Crisis pregnancy centers')
              ),
              h(
                'th',
                { className: 'py-2.5 px-3 sm:px-4 text-xs sm:text-sm font-black text-[#2B2235] text-center w-[31%]' },
                translate('Planned Parenthood')
              )
            )
          ),
          h(
            'tbody',
            null,
            HEALTH_OFFERINGS_COMPARISON_ROWS.map((row) =>
              h(
                'tr',
                {
                  key: row.service,
                  className: 'border-b border-[#F1E8EE] last:border-b-0'
                },
                h(
                  'td',
                  { className: 'py-3 px-3 sm:px-4 text-xs sm:text-sm font-extrabold text-[#2B2235] bg-white' },
                  translate(row.service)
                ),
                h(
                  'td',
                  {
                    className: 'py-3 px-3 sm:px-4 text-xs sm:text-sm font-black text-center',
                    style: { backgroundColor: row.cpc.bg, color: row.cpc.text }
                  },
                  translate(row.cpc.label)
                ),
                h(
                  'td',
                  {
                    className: 'py-3 px-3 sm:px-4 text-xs sm:text-sm font-black text-center',
                    style: { backgroundColor: row.pp.bg, color: row.pp.text }
                  },
                  translate(row.pp.label)
                )
              )
            )
          )
        )
      ),

      // Footnote & Citations
      h(
        'div',
        { className: 'mt-3.5 text-[11px] sm:text-xs font-semibold leading-relaxed text-[#52465C] space-y-1' },
        h(
          'p',
          null,
          translate(
            'Notes: *Crisis pregnancy centers generally offer only limited obstetric ultrasounds, performed to confirm pregnancy or a fetal heartbeat rather than to diagnose anomalies, ectopic pregnancy, or other medical complications. Not all services provided are listed.'
          )
        ),
        h(
          'p',
          null,
          `${translate('Sources')}: Planned Parenthood location websites, `,
          h(
            'a',
            {
              href: 'https://crisispregnancycentermap.com/',
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'underline font-bold text-[#9F133A] hover:opacity-80'
            },
            'Crisis Pregnancy Center Map (University of Georgia)'
          ),
          ', ',
          h(
            'a',
            {
              href: 'https://lozierinstitute.org/',
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'underline font-bold text-[#9F133A] hover:opacity-80'
            },
            'Charlotte Lozier Institute'
          ),
          ', & ',
          h(
            'a',
            {
              href: 'https://www.nytimes.com/2025/12/22/us/politics/planned-parenthood-christian-clinic.html',
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'underline font-bold text-[#9F133A] hover:opacity-80'
            },
            'The New York Times (December 22, 2025)'
          ),
          '.'
        )
      )
    )
  );
}
