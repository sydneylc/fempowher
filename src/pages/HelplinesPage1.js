/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import { ALL_NATIONS_ON_EARTH } from './DatabasePage1.js?v=439';
import { HELPLINE_TOPICS, HELPLINES_BY_NATION } from '../data/helplinesDirectoryData.js?v=439';
import { getRegionalEmergencyNumberForClinic as defaultGetRegionalEmergency } from '../data/emergencyHotlinesByArea.js?v=437';

const h = React.createElement;

// Exact same 16-step bleeding ombré progression as DatabasePage1
const OMBRE_16_STOPS = [
  '#FEACEC',
  '#F89CE1',
  '#F28CD6',
  '#EC7CCB',
  '#E56CC0',
  '#DE5CB4',
  '#D74AA6',
  '#CF366C',
  '#C42D61',
  '#B92456',
  '#AE1B4B',
  '#A51541',
  '#9F133A',
  '#8F1034',
  '#7F0C2D',
  '#6E0926'
];

export default function HelplinesPage1({
  titleText,
  getRegionalEmergencyNumberForClinic
}) {
  const [openSection, setOpenSection] = useState({});

  const toggleSection = (key) => {
    setOpenSection((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resolveEmerg = getRegionalEmergencyNumberForClinic || defaultGetRegionalEmergency;

  const getTopicsForNation = (nation) => {
    const nationObj = HELPLINES_BY_NATION[nation];
    if (!nationObj) return HELPLINE_TOPICS;
    const keys = Object.keys(nationObj);
    return keys.length > 0 ? keys : HELPLINE_TOPICS;
  };

  const getFoundationsForNationTopic = (nation, topic) => {
    return HELPLINES_BY_NATION[nation]?.[topic] || [];
  };

  const renderFoundationCard = (foundation, nation) => {
    const hasPhone = Boolean(foundation.phone && String(foundation.phone).trim());
    const hasEmail = Boolean(foundation.email && String(foundation.email).trim());
    const regEmergNum = resolveEmerg({ regionDistrict: foundation.region || nation, address: { en: nation } });
    const firstEmergDial = String(regEmergNum).split('/')[0].trim();

    let displayHost = foundation.url || '';
    try {
      const parsed = new URL(foundation.url);
      displayHost = parsed.hostname.replace(/^www\./, '') + (parsed.pathname && parsed.pathname !== '/' ? parsed.pathname : '');
      if (displayHost.length > 48) {
        displayHost = displayHost.slice(0, 45) + '...';
      }
    } catch (e) {}

    return h(
      'div',
      {
        key: foundation.id,
        className: 'w-full bg-white rounded-2xl p-4 sm:p-5 border-2 shadow-sm transition',
        style: { borderColor: '#FEACEC' }
      },
      // Centered Foundation Title
      h(
        'h4',
        {
          className: 'text-base sm:text-lg font-extrabold text-center leading-snug',
          style: { color: '#9F133A' }
        },
        foundation.name
      ),
      // Short description line directly underneath title
      foundation.description &&
        h(
          'p',
          {
            className: 'mt-1.5 text-xs sm:text-sm font-semibold text-center leading-relaxed px-2',
            style: { color: '#6E0926' }
          },
          foundation.description
        ),
      // Left: Contact Info | Right: Foundation Website Link
      h(
        'div',
        {
          className: 'grid grid-cols-2 gap-4 items-start mt-3 pt-3 border-t',
          style: { borderColor: '#FEACEC' }
        },
        // Left Side: Contact
        h(
          'div',
          { className: 'text-left space-y-1 pr-2' },
          h(
            'div',
            {
              className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
              style: { color: '#9F133A' }
            },
            'Contact'
          ),
          hasPhone
            ? h(
                'div',
                { className: 'text-xs sm:text-sm font-bold break-words', style: { color: '#CF366C' } },
                h(
                  'a',
                  {
                    href: `tel:${String(foundation.phone).split('/')[0].trim()}`,
                    className: 'underline hover:opacity-80',
                    style: { color: '#CF366C' }
                  },
                  foundation.phone
                )
              )
            : h(
                'div',
                { className: 'space-y-0.5' },
                h(
                  'div',
                  { className: 'text-xs sm:text-sm font-bold', style: { color: '#7A1634' } },
                  'No Phone Number Listed'
                ),
                h(
                  'div',
                  { className: 'text-xs sm:text-sm font-bold', style: { color: '#CF366C' } },
                  "Region's Emergency Number: ",
                  h(
                    'a',
                    {
                      href: `tel:${firstEmergDial}`,
                      className: 'underline font-extrabold hover:opacity-80',
                      style: { color: '#E30B52' }
                    },
                    regEmergNum
                  )
                )
              ),
          hasEmail &&
            h(
              'div',
              { className: 'text-xs sm:text-sm font-bold break-all', style: { color: '#CF366C' } },
              h(
                'a',
                {
                  href: `mailto:${foundation.email}`,
                  className: 'underline hover:opacity-80',
                  style: { color: '#CF366C' }
                },
                foundation.email
              )
            )
        ),
        // Right Side: Foundation Website Link (instead of Address)
        h(
          'div',
          { className: 'text-right space-y-1 pl-2' },
          h(
            'div',
            {
              className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
              style: { color: '#9F133A' }
            },
            'Website'
          ),
          foundation.url
            ? h(
                'div',
                { className: 'text-xs sm:text-sm font-bold break-all', style: { color: '#CF366C' } },
                h(
                  'a',
                  {
                    href: foundation.url,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'underline hover:opacity-80',
                    style: { color: '#CF366C' }
                  },
                  displayHost || foundation.url
                )
              )
            : h(
                'div',
                { className: 'text-xs sm:text-sm font-semibold', style: { color: '#7A1634' } },
                'No Link Listed'
              )
        )
      )
    );
  };

  return h(
    'div',
    {
      id: 'HelplinesPage1',
      className: 'flex-1 w-full bg-white flex flex-col items-center justify-start pt-10 pb-24 px-6 sm:px-14 overflow-y-auto select-none'
    },
    h(
      'h1',
      {
        className: 'text-2xl sm:text-4xl font-bold text-center tracking-tight mb-16',
        style: { color: '#6E0926' }
      },
      titleText || 'Global Helplines Directory'
    ),

    // Vertical Notion-style list of all nations on Earth with exact same 16-nation bleeding ombré cycle
    h(
      'div',
      {
        className: 'w-full max-w-4xl flex flex-col items-start',
        style: { rowGap: '96px' }
      },
      ALL_NATIONS_ON_EARTH.map((nation, idx) => {
        const stepIdx = idx % 16;
        const nextStepIdx = Math.min(15, stepIdx + 1);
        const startColor = OMBRE_16_STOPS[stepIdx];
        const endColor = OMBRE_16_STOPS[nextStepIdx];

        const revStepIdx = 15 - stepIdx;
        const revNextStepIdx = Math.max(0, revStepIdx - 1);
        const revStartColor = OMBRE_16_STOPS[revStepIdx];
        const revEndColor = OMBRE_16_STOPS[revNextStepIdx];

        const subHeadingStyle = {
          color: revStartColor,
          backgroundImage: `linear-gradient(180deg, ${revStartColor} 0%, ${revEndColor} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textDecoration: 'underline',
          textDecorationColor: revStartColor,
          textDecorationThickness: '2.5px',
          textUnderlineOffset: '5px',
          cursor: 'pointer'
        };

        const topics = getTopicsForNation(nation);

        return h(
          'div',
          {
            key: nation,
            className: 'w-full flex flex-col items-start space-y-5'
          },
          h(
            'h2',
            {
              className: 'text-2xl sm:text-3xl font-extrabold tracking-wide leading-tight',
              style: {
                color: startColor,
                backgroundImage: `linear-gradient(180deg, ${startColor} 0%, ${endColor} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }
            },
            nation
          ),
          h(
            'div',
            {
              className: 'w-full flex flex-col items-start space-y-4 pl-1 sm:pl-2'
            },
            topics.map((topic) => {
              const secKey = `${nation}-${topic}`;
              const isOpen = !!openSection[secKey];
              const foundations = getFoundationsForNationTopic(nation, topic);
              const labelText = foundations.length > 0 ? `${topic} (${foundations.length})` : topic;

              return h(
                React.Fragment,
                { key: secKey },
                h(
                  'h3',
                  {
                    onClick: () => toggleSection(secKey),
                    className: 'text-lg sm:text-xl font-bold tracking-wide underline',
                    style: subHeadingStyle
                  },
                  labelText
                ),
                isOpen &&
                  h(
                    'div',
                    { className: 'w-full space-y-3 py-2' },
                    foundations.length > 0
                      ? foundations.map((f) => renderFoundationCard(f, nation))
                      : h(
                          'div',
                          {
                            className: 'w-full bg-white rounded-2xl p-4 border-2 text-center text-xs sm:text-sm font-semibold',
                            style: { borderColor: '#FEACEC', color: '#7A1634' }
                          },
                          `No ${topic} foundations listed yet for ${nation}. Region's Emergency Number: ${resolveEmerg({
                            regionDistrict: nation,
                            address: { en: nation }
                          })}`
                        )
                  )
              );
            })
          )
        );
      })
    ),

    // Bottom Citation Section
    h(
      'div',
      {
        className: 'w-full max-w-4xl mt-28 pt-12 border-t-2 flex flex-col items-center space-y-8',
        style: { borderColor: '#CF366C' }
      },
      h(
        'h2',
        {
          className: 'text-2xl sm:text-3xl font-bold text-center tracking-tight',
          style: { color: '#6E0926' }
        },
        'Thank You to These Helpline Directories'
      ),
      h(
        'div',
        {
          className: 'w-full bg-white rounded-2xl p-5 sm:p-6 border-2 shadow-sm space-y-2',
          style: { borderColor: '#FEACEC' }
        },
        h(
          'a',
          {
            href: 'https://nomoredirectory.org/fgm/',
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'text-lg sm:text-xl font-bold underline block hover:opacity-80',
            style: { color: '#9F133A' }
          },
          'NO MORE Global Directory: FGM Resources'
        ),
        h(
          'p',
          {
            className: 'text-xs sm:text-sm leading-relaxed font-semibold',
            style: { color: '#6E0926' }
          },
          'The NO MORE Global Directory (created in partnership with the UN and World Bank) compiles verified international support organizations, counseling centers, specialized hospital units, and helplines for women and girls affected by female genital mutilation (FGM) and gender-based violence.'
        ),
        h(
          'a',
          {
            href: 'https://nomoredirectory.org/fgm/',
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'text-xs font-bold underline inline-block pt-1 hover:opacity-80',
            style: { color: '#CF366C' }
          },
          'https://nomoredirectory.org/fgm/'
        )
      )
    )
  );
}
