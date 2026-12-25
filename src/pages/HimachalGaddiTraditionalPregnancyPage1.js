/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useEffect, useRef, useState } from 'https://esm.sh/react@18.3.1';
import { isRtlLanguage, cleanBackLabel } from '../data/translations.js?v=429';

const h = React.createElement;

const CULTURAL_HERBAL_TERMS_KEY = [
  {
    term: 'Gaddi',
    meaning:
      'A prominent Himalayan pastoral community of Himachal Pradesh (accounting for 45.4% of the state’s Scheduled Tribe population as of the 2011 Census), traditionally known for seasonal transhumance with sheep flocks between high mountain pastures and lower valleys.'
  },
  {
    term: 'Taseer',
    meaning:
      'The traditional South Asian and Ayurvedic classification of foods, herbs, and physical conditions as inherently "hot" or "cold" in their effect on the body, independent of physical cooking temperature.'
  },
  {
    term: 'Lugdi / Maand',
    meaning:
      'Salted starchy water drained from cooked rice, traditionally offered to pregnant women in Gaddi households as a cooling, easy-to-digest liquid for first-trimester morning sickness.'
  },
  {
    term: 'Churan & Kooja ki Mishri',
    meaning:
      'A homemade digestive powder (churan) combining cooling crystal rock sugar (kooja ki mishri) with fennel seeds (saunf) and a tiny pinch of carom seeds (ajwain) to soothe nausea and stimulate appetite.'
  },
  {
    term: 'Kadha',
    meaning:
      'A traditional boiled herbal decoction steeped from roots, seeds, or spices such as licorice root (mullathi), green cardamom (chotti elachi), or cloves to ease indigestion or warm the body.'
  },
  {
    term: 'Harad (Terminalia chebula)',
    meaning:
      'A classical Ayurvedic dried fruit sucked in small quarter-pieces in surveyed Gaddi households to support digestion, liver function, and relief from third-trimester constipation.'
  },
  {
    term: 'Saag & Dudhli',
    meaning:
      'Cooked leafy greens (palak / spinach) prepared with a few leaves of dudhli (Euphorbia hirta), eaten as a fiber-rich traditional dish to relieve constipation during pregnancy.'
  },
  {
    term: 'Ajwain',
    meaning:
      'Carom seeds widely used in Indian kitchens for digestion. While sometimes taken in tiny amounts with fennel, Ayurvedic literature cautions against heavy consumption of ajwain or boiled ajwain water during pregnancy due to miscarriage risk.'
  },
  {
    term: 'Akashbel (Cuscuta reflexa / Cassytha filiformis)',
    meaning:
      'A wild climbing vine boiled into a decoction or applied topically at night in Gaddi households for swollen limbs, noted in Ayurvedic texts for skin-softening (emollient and demulcent) qualities.'
  },
  {
    term: 'Alsi Oil, Banah & Gandhla',
    meaning:
      'Warm linseed oil (alsi) heated with local Himalayan herbs banah (Vitex negundo) and gandhla (Murraya koenigii / curry leaf) and massaged onto swollen legs and feet at night.'
  },
  {
    term: 'Sonth & Deshi Ghee',
    meaning:
      'Dried ginger (sonth) roasted in generous clarified butter (deshi ghee), eaten in small bowls to build strength and bring warming comfort for pregnancy backache.'
  },
  {
    term: 'Methi Doodh & Chora',
    meaning:
      'Warm milk steeped with fenugreek seeds (methi doodh) and boiled chora (Angelica glauca) herb tea, both considered warming household remedies for lower back pain in the second half of pregnancy.'
  }
];

const BACKGROUND_GADDI_PHOTOS = [
  {
    id: 'mcleod-ganj-mother-child',
    src: './assets/himachal-gaddi/gaddi-bg-1-mcleod-ganj.jpg?v=429',
    alt: 'Woman and young child outside McLeod Ganj in Himachal Pradesh, India',
    pos: 'center 22%'
  },
  {
    id: 'dharamsala-gaddi-people',
    src: './assets/himachal-gaddi/gaddi-bg-2-dharamsala.jpg?v=429',
    alt: 'Gaddi people in Dharamsala, Himachal Pradesh carrying woven baskets of mountain greens',
    pos: 'center 34%'
  }
];

// Clean bespoke flat-cartoon botanical SVG illustrations for the 8 traditional herbs & ingredients
function renderHerbCartoonSvg(id) {
  const svgProps = {
    viewBox: '0 0 120 88',
    className: 'w-full h-[78px] block',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': 'true'
  };

  if (id === 'kooja-mishri') {
    return h(
      'svg',
      svgProps,
      h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
      h('ellipse', { cx: '60', cy: '72', rx: '27', ry: '6', fill: '#E8C5A0' }),
      // Faceted crystalline rock sugar mound
      h('polygon', {
        points: '60,14 82,26 86,52 72,68 48,68 34,52 38,26',
        fill: '#FFFFFF',
        stroke: '#C99668',
        strokeWidth: '2.2',
        strokeLinejoin: 'round'
      }),
      h('polygon', { points: '60,14 82,26 64,42 46,32', fill: '#F4F8FB' }),
      h('polygon', { points: '64,42 82,26 86,52 72,68', fill: '#E7EFF6' }),
      h('polygon', { points: '38,26 46,32 64,42 48,68 34,52', fill: '#EEF4FA' }),
      h('line', { x1: '60', y1: '14', x2: '64', y2: '42', stroke: '#CBD5E1', strokeWidth: '1.4' }),
      h('line', { x1: '64', y1: '42', x2: '48', y2: '68', stroke: '#CBD5E1', strokeWidth: '1.4' }),
      h('line', { x1: '64', y1: '42', x2: '86', y2: '52', stroke: '#CBD5E1', strokeWidth: '1.4' }),
      // Little sparkles
      h('path', { d: 'M94,20 L96,25 L101,27 L96,29 L94,34 L92,29 L87,27 L92,25 Z', fill: '#EA580C' }),
      h('circle', { cx: '26', cy: '28', r: '2.2', fill: '#F59E0B' })
    );
  }

  if (id === 'sanai') {
    return h(
      'svg',
      svgProps,
      h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
      h('ellipse', { cx: '60', cy: '72', rx: '40', ry: '7', fill: '#E8C5A0' }),
      // Mound of dried brownish-olive oval senna leaflets
      [
        [34, 58, -28, '#6B533B'],
        [48, 52, 18, '#7E6445'],
        [66, 54, -15, '#5C4630'],
        [82, 58, 32, '#735B3F'],
        [44, 62, 12, '#543F2A'],
        [62, 62, -22, '#7A6142'],
        [76, 64, 15, '#624C34'],
        [54, 42, -12, '#8A704E'],
        [68, 43, 24, '#6E573C'],
        [42, 46, -34, '#6A533A'],
        [78, 47, 10, '#826847'],
        [58, 34, 6, '#7C6445']
      ].map(([cx, cy, rot, fill], i) =>
        h(
          'g',
          { key: i, transform: `translate(${cx},${cy}) rotate(${rot})` },
          h('path', {
            d: 'M-13,0 Q0,-6 13,0 Q0,6 -13,0 Z',
            fill,
            stroke: '#3F2D1D',
            strokeWidth: '1.4'
          }),
          h('line', { x1: '-10', y1: '0', x2: '10', y2: '0', stroke: '#A38B68', strokeWidth: '0.9' })
        )
      )
    );
  }

  if (id === 'dudhli') {
    return h(
      'svg',
      svgProps,
      h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
      // Three slender upright herb stems with dense clusters of small green leaves at top
      h('path', { d: 'M42,78 Q44,50 45,22', fill: 'none', stroke: '#65A30D', strokeWidth: '2.6', strokeLinecap: 'round' }),
      h('path', { d: 'M62,78 Q61,48 60,18', fill: 'none', stroke: '#4D7C0F', strokeWidth: '2.8', strokeLinecap: 'round' }),
      h('path', { d: 'M78,78 Q76,54 74,28', fill: 'none', stroke: '#65A30D', strokeWidth: '2.4', strokeLinecap: 'round' }),
      // Lower paired leaflets
      [
        [37, 62, -20], [50, 56, 20], [54, 52, -25], [67, 48, 25], [69, 60, -20], [83, 56, 22]
      ].map(([cx, cy, rot], i) =>
        h('ellipse', {
          key: 'l' + i,
          cx,
          cy,
          rx: '7',
          ry: '3.8',
          transform: `rotate(${rot} ${cx} ${cy})`,
          fill: '#4D7C0F',
          stroke: '#1A2E05',
          strokeWidth: '1.2'
        })
      ),
      // Dense leafy top clusters
      [
        [45, 22, 8], [38, 28, 7], [51, 28, 7],
        [60, 18, 9], [52, 24, 8], [68, 24, 8], [60, 30, 8],
        [74, 29, 7.5], [82, 33, 6.5], [67, 34, 6.5]
      ].map(([cx, cy, r], i) =>
        h('circle', {
          key: 't' + i,
          cx,
          cy,
          r,
          fill: i % 2 === 0 ? '#15803D' : '#22C55E',
          stroke: '#14532D',
          strokeWidth: '1.4'
        })
      )
    );
  }

  if (id === 'gandhla') {
    return h(
      'svg',
      svgProps,
      h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
      // Two graceful curry-leaf sprigs side by side
      [44, 78].map((baseX, sIdx) =>
        h(
          'g',
          { key: sIdx, transform: `translate(${baseX}, 0) rotate(${sIdx === 0 ? -7 : 7} 0 44)` },
          h('path', { d: 'M0,78 Q2,46 0,14', fill: 'none', stroke: '#365314', strokeWidth: '2.2', strokeLinecap: 'round' }),
          h('path', { d: 'M0,10 Q5,16 0,24 Q-5,16 0,10 Z', fill: '#15803D', stroke: '#14532D', strokeWidth: '1.3' }),
          [24, 36, 48, 60].map((y, idx) =>
            h(
              'g',
              { key: idx },
              h('path', {
                d: `M-1,${y} Q-12,${y - 6} -17,${y - 2} Q-11,${y + 5} -1,${y + 2} Z`,
                fill: idx % 2 === 0 ? '#16A34A' : '#15803D',
                stroke: '#14532D',
                strokeWidth: '1.2'
              }),
              h('path', {
                d: `M1,${y} Q12,${y - 6} 17,${y - 2} Q11,${y + 5} 1,${y + 2} Z`,
                fill: idx % 2 === 0 ? '#15803D' : '#16A34A',
                stroke: '#14532D',
                strokeWidth: '1.2'
              })
            )
          )
        )
      )
    );
  }

  if (id === 'banah') {
    return h(
      'svg',
      svgProps,
      h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
      // Woody branch of Vitex negundo with palmate serrated leaves
      h('path', { d: 'M62,80 Q58,52 52,18', fill: 'none', stroke: '#6B4423', strokeWidth: '3', strokeLinecap: 'round' }),
      h('path', { d: 'M56,52 L34,36', fill: 'none', stroke: '#6B4423', strokeWidth: '2.2', strokeLinecap: 'round' }),
      h('path', { d: 'M55,44 L80,32', fill: 'none', stroke: '#6B4423', strokeWidth: '2.2', strokeLinecap: 'round' }),
      // Pointed palmate leaf blades
      [
        [52, 16, 0], [42, 24, -40], [62, 24, 38],
        [31, 35, -55], [27, 46, -80], [40, 44, -22],
        [83, 30, 50], [88, 42, 78], [75, 42, 22],
        [48, 62, -35], [70, 60, 35]
      ].map(([x, y, rot], i) =>
        h(
          'g',
          { key: i, transform: `translate(${x},${y}) rotate(${rot})` },
          h('path', {
            d: 'M0,-14 L5,-5 L3,-2 L6,4 L0,10 L-6,4 L-3,-2 L-5,-5 Z',
            fill: i % 2 === 0 ? '#166534' : '#15803D',
            stroke: '#052E16',
            strokeWidth: '1.2',
            strokeLinejoin: 'round'
          }),
          h('line', { x1: '0', y1: '-10', x2: '0', y2: '8', stroke: '#86EFAC', strokeWidth: '0.8' })
        )
      )
    );
  }

  if (id === 'sonth') {
    return h(
      'svg',
      svgProps,
      h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
      h('ellipse', { cx: '60', cy: '73', rx: '38', ry: '6', fill: '#E8C5A0' }),
      // Knobby dried ginger rhizomes
      h('path', {
        d: 'M24,52 C20,40 32,32 42,36 C46,24 62,22 66,34 C76,26 94,30 92,44 C98,54 88,68 74,64 C66,72 48,70 42,62 C30,66 22,60 24,52 Z',
        fill: '#D9A773',
        stroke: '#7C4A1E',
        strokeWidth: '2.2',
        strokeLinejoin: 'round'
      }),
      // Lighter dried skin highlights & ginger growth rings
      h('path', { d: 'M34,46 Q42,40 50,48', fill: 'none', stroke: '#9A6331', strokeWidth: '1.6', strokeLinecap: 'round' }),
      h('path', { d: 'M56,40 Q66,38 72,48', fill: 'none', stroke: '#9A6331', strokeWidth: '1.6', strokeLinecap: 'round' }),
      h('path', { d: 'M46,58 Q58,54 68,60', fill: 'none', stroke: '#9A6331', strokeWidth: '1.5', strokeLinecap: 'round' }),
      h('circle', { cx: '34', cy: '40', r: '4', fill: '#F0CFA6' }),
      h('circle', { cx: '82', cy: '42', r: '4.5', fill: '#F0CFA6' }),
      h('circle', { cx: '56', cy: '31', r: '3.5', fill: '#F0CFA6' })
    );
  }

  if (id === 'chora') {
    return h(
      'svg',
      svgProps,
      h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
      h('ellipse', { cx: '60', cy: '73', rx: '34', ry: '6', fill: '#E8C5A0' }),
      // Bundle of earthy fibrous dried mountain roots (Angelica glauca)
      [
        ['M32,62 L84,26', '#78502D', 5],
        ['M38,24 L78,66', '#633F20', 5.5],
        ['M28,44 L90,48', '#8B623B', 4.8],
        ['M46,68 L74,20', '#5C3A1D', 5],
        ['M36,54 L86,36', '#9B7048', 4.2],
        ['M50,22 L66,68', '#7C5330', 4.6]
      ].map(([d, stroke, sw], i) =>
        h('path', { key: i, d, stroke, strokeWidth: sw, strokeLinecap: 'round', fill: 'none' })
      ),
      // Fine root hairs
      [
        'M32,62 L24,66', 'M84,26 L92,22', 'M78,66 L86,70', 'M38,24 L30,18', 'M90,48 L98,46'
      ].map((d, i) =>
        h('path', { key: 'h' + i, d, stroke: '#4A2E16', strokeWidth: '1.4', strokeLinecap: 'round', fill: 'none' })
      )
    );
  }

  // akashbel: swirling golden-olive climbing vine tendrils
  return h(
    'svg',
    svgProps,
    h('rect', { width: '120', height: '88', fill: '#FFF3E4' }),
    h('path', {
      d: 'M24,62 C18,32 52,14 78,24 C102,34 96,68 68,70 C40,72 28,46 50,34 C72,22 92,48 76,62',
      fill: 'none',
      stroke: '#65A30D',
      strokeWidth: '2.6',
      strokeLinecap: 'round'
    }),
    h('path', {
      d: 'M32,26 C56,12 96,22 92,50 C88,74 44,78 30,56 C18,38 42,20 66,30 C86,38 82,62 56,58',
      fill: 'none',
      stroke: '#A16207',
      strokeWidth: '2.2',
      strokeLinecap: 'round'
    }),
    h('path', {
      d: 'M42,72 C36,44 62,24 84,38 C100,48 80,74 52,66',
      fill: 'none',
      stroke: '#84CC16',
      strokeWidth: '1.8',
      strokeLinecap: 'round'
    }),
    h('circle', { cx: '46', cy: '36', r: '2.3', fill: '#CA8A04' }),
    h('circle', { cx: '78', cy: '44', r: '2.3', fill: '#CA8A04' }),
    h('circle', { cx: '62', cy: '64', r: '2.3', fill: '#CA8A04' })
  );
}

const GADDI_HERB_CHART_ITEMS = [
  { id: 'kooja-mishri', name: 'Kooja ki Mishri', sub: 'Crystal rock sugar', use: 'Cooling (morning sickness)' },
  { id: 'sanai', name: 'Sanai Leaves', sub: 'Senna leaflets', use: 'Digestion (constipation)' },
  { id: 'dudhli', name: 'Dudhli', sub: 'Euphorbia hirta', use: 'Cooked in saag greens' },
  { id: 'gandhla', name: 'Gandhla', sub: 'Murraya koenigii', use: 'Warm oil massage (swelling)' },
  { id: 'banah', name: 'Banah', sub: 'Vitex negundo', use: 'Warm oil massage (swelling)' },
  { id: 'sonth', name: 'Sonth', sub: 'Dried ginger', use: 'Warming in ghee (backache)' },
  { id: 'chora', name: 'Chora', sub: 'Angelica glauca', use: 'Boiled warm herb tea (backache)' },
  { id: 'akashbel', name: 'Akashbel', sub: 'Cuscuta reflexa', use: 'Night decoction & soothe (swelling)' }
];

export default function HimachalGaddiTraditionalPregnancyPage1({
  onBack,
  lang = 'en',
  mapLang = 'en',
  t = {}
}) {
  const pageRef = useRef(null);
  const herbsRef = useRef(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [translatedMap, setTranslatedMap] = useState({});

  const activeLang = mapLang || lang || 'en';
  const isRtl = isRtlLanguage(activeLang);

  // Exact LadakhOGAnthropologyStyle1 smooth staggered photo cross-fade + gentle parallax drift
  useEffect(() => {
    const rootEl = pageRef.current;
    if (!rootEl) return;

    let scroller = rootEl.parentElement;
    while (scroller && scroller !== document.body) {
      const oy = window.getComputedStyle(scroller).overflowY;
      if (oy === 'auto' || oy === 'scroll') break;
      scroller = scroller.parentElement;
    }
    const target = scroller && scroller !== document.body ? scroller : window;

    try {
      if (target === window) window.scrollTo(0, 0);
      else target.scrollTop = 0;
    } catch (e) {}

    let rafId = null;
    const handleScroll = () => {
      rafId = null;
      const st = target === window ? window.scrollY : target.scrollTop;
      const viewH = target === window ? window.innerHeight : target.clientHeight;
      setParallaxOffset(Math.min(70, Math.round(st * 0.04)));

      const herbsRect = herbsRef.current ? herbsRef.current.getBoundingClientRect() : null;
      if (herbsRect && herbsRect.top < viewH * 0.62) {
        setActivePhotoIdx(1);
      } else {
        setActivePhotoIdx(0);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(handleScroll);
      }
    };

    handleScroll();
    target.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      target.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Optional dynamic translation when mapLang / app lang is non-English
  useEffect(() => {
    const code = String(activeLang || 'en').trim();
    const base = code.toLowerCase().split('-')[0];
    if (!code || base === 'en') {
      setTranslatedMap({});
      return;
    }
    const cacheKey = `fempowher_gaddi_himachal_i18n_v2_${code}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setTranslatedMap(JSON.parse(cached) || {});
        return;
      }
    } catch (e) {}

    const phrases = [
      'Traditional Pregnancy Diet & Herbal Care Among the Gaddi People',
      'Summarized for general readers from field research by Bindia Dutt and Snehlata Maheshwari (International Journal of Social Sciences Review, October 2023).',
      'This study interviewed 100 Gaddi women aged 40 and above in Kangra District, Himachal Pradesh (published October 2023)',
      '(traditional practices, diet, and healthcare access vary by household and may change over time).',
      'Who Are the Gaddi People?',
      'Hot and Cold Balance (Taseer) in Pregnancy',
      'Morning Sickness and Cooling Foods',
      'Illustrated guide to traditional herbs and household ingredients documented in the Kangra District study.',
      'Ayurvedic Herbs, Constipation, Swelling, and Backache',
      'Traditional Ayurvedic herbs, dried fruits, roots, and medicinal seeds used in Indian and Himalayan household remedies.',
      'Examining Traditional Diet Alongside Clinical & Ayurvedic Evidence',
      'Key of Cultural & Herbal Terms',
      'Full Citation',
      ...CULTURAL_HERBAL_TERMS_KEY.map((c) => c.meaning)
    ];

    let cancelled = false;
    fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
        code
      )}&dt=t&q=${encodeURIComponent(phrases.join('\n'))}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data || !Array.isArray(data[0])) return;
        const full = data[0].map((seg) => seg[0] || '').join('');
        const lines = full.split('\n');
        const mapObj = {};
        phrases.forEach((orig, idx) => {
          if (lines[idx] && lines[idx].trim()) mapObj[orig] = lines[idx].trim();
        });
        setTranslatedMap(mapObj);
        try {
          localStorage.setItem(cacheKey, JSON.stringify(mapObj));
        } catch (e) {}
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [activeLang]);

  const tr = (text) => translatedMap[text] || text;

  const editorialFont = {
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif'
  };

  // Warm Himalayan burnt-orange / saffron editorial palette over staggered photography
  const whiteOverPhotoStyle = {
    ...editorialFont,
    color: '#FFFFFF',
    textShadow: '0 1px 2px rgba(38, 12, 2, 0.84), 0 2px 16px rgba(38, 12, 2, 0.64)'
  };

  const leadInHeadingStyle = {
    ...editorialFont,
    color: '#FFF0DC',
    textShadow: '0 1px 3px rgba(36, 10, 2, 0.90), 0 3px 18px rgba(36, 10, 2, 0.66)',
    letterSpacing: '-0.015em',
    lineHeight: '1.08'
  };

  return h(
    'div',
    {
      ref: pageRef,
      id: 'HimachalGaddiTraditionalPregnancyPage1',
      className: 'relative w-full min-h-full shrink-0 select-text overflow-x-clip',
      style: { backgroundColor: '#5C2208' }
    },
    // =========================================================================
    // ACT 1: LadakhOGAnthropologyStyle1 IN WARM BURNT-ORANGE / SAFFRON PALETTE
    // Deep burnt-orange left margin (#5C2208) + Huge right-bleed hard-corner photos!
    // =========================================================================
    h(
      'section',
      { className: 'relative w-full', style: { backgroundColor: '#5C2208' } },
      h(
        'div',
        {
          className: 'sticky top-0 left-0 w-full h-0 overflow-visible pointer-events-none z-0'
        },
        h(
          'div',
          {
            className: 'relative w-full h-[100vh] min-h-[720px] overflow-hidden',
            style: { backgroundColor: '#5C2208' }
          },
          // Warm Burnt-Orange Left Margin with SCROLL ↓ spine indicator
          h(
            'div',
            {
              className:
                'absolute left-0 top-0 bottom-0 w-[13%] sm:w-[15%] lg:w-[16%] flex flex-col items-center justify-end pb-14 z-10',
              style: { backgroundColor: '#5C2208' }
            },
            h(
              'span',
              {
                className: 'text-[10px] font-bold tracking-widest uppercase',
                style: { color: '#FDE2C4' }
              },
              'SCROLL ↓'
            )
          ),
          // Huge Right-Bleed Staggered Hard-Corner Photograph Frame
          h(
            'div',
            {
              className:
                'absolute top-[16px] bottom-[24px] left-[14%] sm:left-[16%] lg:left-[17%] right-0 overflow-hidden shadow-lg',
              style: { backgroundColor: '#361304' }
            },
            BACKGROUND_GADDI_PHOTOS.map((photo, idx) =>
              h('img', {
                key: photo.id,
                src: photo.src,
                alt: photo.alt,
                className: 'absolute inset-0 w-full h-[112%] object-cover block transition-opacity duration-700',
                style: {
                  objectPosition: photo.pos,
                  opacity: activePhotoIdx === idx ? 1 : 0,
                  transform: `translate3d(0, ${-parallaxOffset}px, 0)`
                }
              })
            ),
            // Rich Burnt-Sienna / Terracotta Editorial Wash
            h('div', {
              className: 'absolute inset-0',
              style: {
                background:
                  'linear-gradient(180deg, rgba(84, 30, 8, 0.56) 0%, rgba(72, 26, 8, 0.48) 48%, rgba(58, 20, 6, 0.72) 100%)'
              }
            })
          )
        )
      ),

      // =======================================================================
      // SCROLLING DIRECT EDITORIAL CONTENT (Zero Bubbles, Zero Bullets, Zero Emoticons!)
      // =======================================================================
      h(
        'div',
        {
          className:
            'relative z-10 pl-4 sm:pl-10 lg:pl-14 pr-5 sm:pr-12 lg:pr-20 pt-5 pb-20 max-w-[1040px] space-y-14'
        },
        // Standard FemPowHer Pill Back Button in Warm Burnt-Orange Theme
        h(
          'div',
          { className: 'flex items-center justify-start' },
          h(
            'button',
            {
              type: 'button',
              onClick: onBack,
              className:
                'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer hover:opacity-95',
              style: { backgroundColor: '#B4430E', color: '#FFFFFF', border: '2px solid #FDBA74' }
            },
            h('span', { 'aria-hidden': 'true' }, isRtl ? '→' : '←'),
            h('bdi', null, cleanBackLabel(t.backBtn, activeLang))
          )
        ),

        // Monumental Magazine Header Directly Over the Burnt-Orange Margin & Staggered Photo
        h(
          'header',
          { className: 'pt-1 pb-4 max-w-[900px] space-y-3' },
          h(
            'h1',
            {
              className: 'text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.04]',
              style: leadInHeadingStyle
            },
            tr('Traditional Pregnancy Diet & Herbal Care Among the Gaddi People')
          ),
          h(
            'p',
            {
              className: 'text-sm sm:text-base font-bold leading-snug max-w-2xl',
              style: {
                ...editorialFont,
                color: '#FDE2C4',
                textShadow: '0 1px 4px rgba(36, 10, 2, 0.90), 0 2px 14px rgba(36, 10, 2, 0.72)'
              }
            },
            tr(
              'Summarized for general readers from field research by Bindia Dutt and Snehlata Maheshwari (International Journal of Social Sciences Review, October 2023).'
            )
          ),
          h(
            'p',
            {
              className: 'leading-snug max-w-2xl',
              style: {
                ...editorialFont,
                textShadow: '0 1px 4px rgba(36, 10, 2, 0.95), 0 2px 14px rgba(36, 10, 2, 0.80)'
              }
            },
            h(
              'span',
              {
                className: 'text-sm sm:text-base font-extrabold',
                style: { color: '#FFFFFF' }
              },
              tr('This study interviewed 100 Gaddi women aged 40 and above in Kangra District, Himachal Pradesh (published October 2023)')
            ),
            ' ',
            h(
              'span',
              {
                className: 'text-[11px] sm:text-xs font-semibold italic',
                style: { color: '#FFF0DC' }
              },
              tr('(traditional practices, diet, and healthcare access vary by household and may change over time).')
            )
          )
        ),

        // =====================================================================
        // SECTION 1: WHO ARE THE GADDI PEOPLE?
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[920px] space-y-5' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Who Are the Gaddi People?')
          ),
          h(
            'div',
            {
              className: 'text-base sm:text-lg lg:text-[20px] font-bold leading-[1.68] space-y-4',
              style: whiteOverPhotoStyle
            },
            h(
              'p',
              null,
              'In the Himalayan mountain state of Himachal Pradesh in northern India, the ',
              h('strong', null, 'Gaddi'),
              ' people are one of the largest indigenous hill communities, making up roughly 45.4% of the state’s Scheduled Tribe population as of the 2011 Census. Historically known as seasonal pastoralists who migrate with their sheep flocks between alpine meadows in summer and lower valleys in winter, Gaddi families live across steep mountain slopes rich in wild medicinal flora.'
            ),
            h(
              'p',
              null,
              'Because remote hill villages can lie hours away from clinics and because physicians commonly advise minimizing unnecessary pharmaceutical drugs during pregnancy, older Gaddi women preserve deep practical knowledge of everyday kitchen foods and forest plants used to ease common pregnancy discomforts.'
            )
          )
        ),

        // =====================================================================
        // SECTION 2: HOT & COLD BALANCE (TASEER) + BIG SIDE PHOTOGRAPH
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[980px] space-y-5 pt-4' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Hot and Cold Balance (Taseer) in Pregnancy')
          ),
          h(
            'div',
            { className: 'flex flex-col md:flex-row items-start gap-7' },
            h(
              'div',
              {
                className: 'flex-1 min-w-0 text-base sm:text-lg lg:text-[20px] font-bold leading-[1.68] space-y-4',
                style: whiteOverPhotoStyle
              },
              h(
                'p',
                null,
                'Across the surveyed Gaddi households in Kangra District, pregnancy diet revolves around the traditional concept of ',
                h('strong', null, 'taseer'),
                ', the belief that every food, herb, and bodily state carries an inherent "hot" or "cold" energetic quality independent of physical cooking temperature. Rather than turning first to medication, mothers and elders try to restore thermal balance through what a pregnant woman eats, drinks, or avoids.'
              ),
              h(
                'p',
                null,
                'Pregnancy itself is widely understood as a naturally warming state that raises internal body heat and shifts digestion. Early nausea and loss of appetite are therefore attributed to excess internal heat and answered with cooling liquids and mild fruits. Later in pregnancy, by contrast, swollen limbs and lower back pain are linked to internal coolness or physical weakness, prompting families to shift toward warming spices, clarified butter, and heated herbal oil massages.'
              ),
              h(
                'p',
                null,
                'Passed down across generations of mothers and grandmothers, these dietary adjustments serve as a daily household practice built around responding to each trimester’s changing physical demands.'
              )
            ),
            // BIG Hard-Corner Side Photograph of Gaddi Woman in Traditional Dress with Children & Dog
            h(
              'div',
              {
                id: 'GaddiSidePortraitPhoto1',
                className: 'w-full md:w-[310px] lg:w-[345px] shrink-0'
              },
              h('img', {
                src: './assets/himachal-gaddi/gaddi-side-family.jpg?v=429',
                alt: 'Gaddi woman in traditional wool dress and blue headscarf standing on a Himachal Pradesh hillside path with children and a white mountain dog',
                className: 'w-full h-auto block shadow-2xl border border-[#FDBA74]/45'
              })
            )
          )
        ),

        // =====================================================================
        // SECTION 3: MORNING SICKNESS AND COOLING FOODS + ILLUSTRATED 8-HERB CHART
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[920px] space-y-5 pt-6' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Morning Sickness and Cooling Foods')
          ),
          h(
            'div',
            {
              className: 'text-base sm:text-lg lg:text-[20px] font-bold leading-[1.68] space-y-4',
              style: whiteOverPhotoStyle
            },
            h(
              'p',
              null,
              'Among the women interviewed in Kangra District, first-trimester morning sickness (nausea, vomiting, acid reflux, and loss of appetite) is regarded as a routine part of early pregnancy caused by rising heat inside the body. To calm that heat and offer a "cool-hearted" feeling that stays down easily, households serve light, cooling liquids rather than heavy meals.'
            ),
            h(
              'p',
              null,
              'The most frequently cited household remedy in the survey was salted starchy water drained from cooked rice (called ',
              h('strong', null, 'lugdi'),
              ' or ',
              h('strong', null, 'maand'),
              '), alongside lemon water with salt and sugar, fresh onion-and-mint juice, and sweet oranges. A smaller share of the study participants (11% of the 100 women interviewed) also described serving a quarter-glass of sour, salty, and sweet tamarind juice to cut through nausea and revive appetite.'
            ),
            h(
              'p',
              null,
              'Some participating households also prepared a small daily spoonful of homemade ',
              h('strong', null, 'churan'),
              ' (a traditional digestive spice powder) made by crushing cooling crystal rock sugar (',
              h('strong', null, 'kooja ki mishri'),
              ') with fennel seeds (',
              h('strong', null, 'saunf'),
              ') and a very tiny pinch of carom seeds (',
              h('strong', null, 'ajwain'),
              '). While cooling rock sugar and fennel help settle the stomach, Ayurvedic guidance emphasizes keeping ',
              h('em', null, 'ajwain'),
              ' strictly minimal because larger quantities are traditionally warned against during pregnancy.'
            )
          ),

          // Compact Illustrated ("Cartoonized") 8-Herb & Ingredient Visual Chart (Hard Corners, Zero Bubbles!)
          h(
            'figure',
            { id: 'GaddiIllustratedHerbChart1', className: 'pt-4 space-y-2 max-w-[880px]' },
            h(
              'div',
              {
                className: 'grid grid-cols-2 sm:grid-cols-4 border border-[#FDBA74]/60 shadow-2xl',
                style: { backgroundColor: '#FFF7EE' }
              },
              GADDI_HERB_CHART_ITEMS.map((item) =>
                h(
                  'div',
                  {
                    key: item.id,
                    className: 'border border-[#E7B98A]/80 p-2.5 flex flex-col justify-between gap-1.5',
                    style: { backgroundColor: '#FFF7EE', color: '#2E1306' }
                  },
                  renderHerbCartoonSvg(item.id),
                  h(
                    'div',
                    { className: 'space-y-0.5 pt-1 border-t border-[#E7B98A]/70' },
                    h(
                      'div',
                      {
                        className: 'text-xs sm:text-[13px] font-black leading-tight',
                        style: { ...editorialFont, color: '#9A3412' }
                      },
                      item.name
                    ),
                    h(
                      'div',
                      {
                        className: 'text-[10.5px] italic font-semibold leading-tight',
                        style: { color: '#7C2D12' }
                      },
                      item.sub
                    ),
                    h(
                      'div',
                      {
                        className: 'text-[10px] font-medium leading-snug',
                        style: { color: '#431407' }
                      },
                      item.use
                    )
                  )
                )
              )
            ),
            h(
              'figcaption',
              {
                className: 'text-xs sm:text-sm italic font-bold tracking-wide',
                style: {
                  ...editorialFont,
                  color: '#FFF0DC',
                  textShadow: '0 1px 6px rgba(36, 10, 2, 0.92)'
                }
              },
              tr('Illustrated guide to traditional herbs and household ingredients documented in the Kangra District study.')
            )
          )
        ),

        // =====================================================================
        // SECTION 4: AYURVEDIC HERBS, CONSTIPATION, SWELLING & BACKACHE + HERBS PHOTO
        // =====================================================================
        h(
          'article',
          { ref: herbsRef, className: 'max-w-[920px] space-y-5 pt-8' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Ayurvedic Herbs, Constipation, Swelling, and Backache')
          ),
          h(
            'div',
            {
              className: 'text-base sm:text-lg lg:text-[20px] font-bold leading-[1.68] space-y-4',
              style: whiteOverPhotoStyle
            },
            h(
              'p',
              null,
              'During the second and third trimesters, surveyed women described turning to local Ayurvedic herbs, kitchen grains, and boiled herbal decoctions (',
              h('strong', null, 'kadha'),
              ') for three common discomforts: constipation, limb swelling, and back pain. For constipation, respondents reported sucking on a tiny quarter-piece of dried ',
              h('strong', null, 'harad'),
              ' fruit, eating green leafy ',
              h('strong', null, 'saag'),
              ' (spinach cooked with a few leaves of local ',
              h('strong', null, 'dudhli'),
              '), or preparing light ',
              h('strong', null, 'moong dal'),
              '. Others steeped a ',
              h('em', null, 'kadha'),
              ' of licorice root (',
              h('strong', null, 'mullathi'),
              ') and green cardamom (',
              h('strong', null, 'chotti elachi'),
              '), used a few ',
              h('strong', null, 'sanai'),
              ' leaves, or gave boiled ',
              h('em', null, 'ajwain'),
              ' water.'
            ),
            h(
              'p',
              null,
              'Swelling of the feet, ankles, and legs is attributed to coldness settling inside the body, so Gaddi households in the study combined three approaches: serving warming herbal infusions such as cardamom-and-clove ',
              h('em', null, 'kadha'),
              ' or boiled ',
              h('strong', null, 'akashbel'),
              ' (a wild climbing vine taken at night away from cool outdoor air); temporarily avoiding foods viewed as cooling or heavy (especially radish, rice, and potatoes); and massaging the swollen limbs at night with heated linseed oil (',
              h('strong', null, 'alsi'),
              ') infused with local Himalayan herbs ',
              h('strong', null, 'banah'),
              ' and ',
              h('strong', null, 'gandhla'),
              '.'
            ),
            h(
              'p',
              null,
              'For lower backache in late pregnancy, 45% of the women surveyed reported preparing roasted dry ginger (',
              h('strong', null, 'sonth'),
              ') cooked in generous clarified butter (',
              h('strong', null, 'deshi ghee'),
              ') to restore warmth and strength. Warm milk simmered with fenugreek seeds (',
              h('strong', null, 'methi doodh'),
              ') and a small boiled tea of the mountain herb ',
              h('strong', null, 'chora'),
              ' (',
              h('em', null, 'Angelica glauca'),
              ') were likewise documented as warming household remedies for muscle strain and chill.'
            )
          ),

          // Hard-Corner Natural-Shape Ayurvedic Herbs Photograph Directly Below the Herbal Section
          h(
            'figure',
            { id: 'GaddiAyurvedicHerbsPhoto1', className: 'pt-3 space-y-2.5 max-w-[740px]' },
            h('img', {
              src: './assets/himachal-gaddi/ayurvedic-herbs.jpg?v=429',
              alt: 'Metal bowls filled with dried Ayurvedic herbs, harad fruits, roots, seeds, and spices',
              className: 'w-full h-auto block shadow-2xl border border-[#FDBA74]/45'
            }),
            h(
              'figcaption',
              {
                className: 'text-xs sm:text-sm italic font-bold tracking-wide',
                style: {
                  ...editorialFont,
                  color: '#FFF0DC',
                  textShadow: '0 1px 6px rgba(36, 10, 2, 0.90)'
                }
              },
              tr('Traditional Ayurvedic herbs, dried fruits, roots, and medicinal seeds used in Indian and Himalayan household remedies.')
            )
          )
        ),

        // =====================================================================
        // SECTION 5: EXAMINING TRADITIONAL DIET ALONGSIDE CLINICAL & AYURVEDIC EVIDENCE
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[920px] space-y-4 pt-8 pb-6' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Examining Traditional Diet Alongside Clinical & Ayurvedic Evidence')
          ),
          h(
            'div',
            {
              className: 'text-base sm:text-lg lg:text-[20px] font-bold leading-[1.68] space-y-4',
              style: whiteOverPhotoStyle
            },
            h(
              'p',
              null,
              'When twelve specialists in nutrition, gynecology, and Ayurveda evaluated these documented Gaddi household practices alongside classical Ayurvedic texts, many traditions aligned closely with both nutritional science and Ayurvedic principles. Hydrating fluids such as salted rice water, lemon water, mint juice, and oranges help maintain fluids during morning sickness; fiber-rich ',
              h('em', null, 'saag'),
              ', ',
              h('em', null, 'moong dal'),
              ', and ',
              h('em', null, 'harad'),
              ' aid digestion; warm herbal oil massages soothe tired limbs; and warming ',
              h('em', null, 'sonth'),
              ' or ',
              h('em', null, 'methi doodh'),
              ' were noted as comfort-giving traditional foods.'
            ),
            h(
              'p',
              null,
              'At the same time, reviewing experts and Ayurvedic literature distinguished practices that lacked scientific backing or raised safety concerns. Restricting everyday staple foods such as rice, potatoes, and radish during pregnancy was classified as unscientific by more than half of the expert panel. Ayurvedic texts also specifically caution against giving boiled ',
              h('strong', null, 'ajwain'),
              ' water or heavy doses of ',
              h('em', null, 'ajwain'),
              ' during pregnancy because excess amounts may trigger uterine contractions or risk miscarriage, while wild mountain herbs like ',
              h('em', null, 'chora'),
              ' and ',
              h('em', null, 'akashbel'),
              ' drew uncertainty among modern clinical reviewers due to limited formal dosing evidence.'
            ),
            h(
              'p',
              null,
              'Taken together, the Kangra District findings illustrate how Gaddi maternal dietary customs grew out of mountain ecology, seasonal pastoral life, and long-standing local theories of bodily warmth and coolness, blending kitchen remedies that overlap with Ayurvedic pharmacology alongside folk food avoidances passed down across village households.'
            )
          )
        )
      )
    ),

    // =========================================================================
    // CLOSING EDITORIAL SECTION (Warm Soft Apricot-Cream #FFF7EE Band)
    // Hard architectural lines, ZERO bubbles: Cultural & Herbal Terms Key + Full Citation!
    // =========================================================================
    h(
      'section',
      {
        className: 'relative z-20 w-full border-t-2 border-[#B4430E] px-6 sm:px-12 lg:px-16 py-12 space-y-10',
        style: { backgroundColor: '#FFF7EE', color: '#2E1306' }
      },
      // Cultural & Herbal Terms Key
      h(
        'div',
        { id: 'GaddiCulturalTermsKey1', className: 'max-w-5xl space-y-5' },
        h(
          'div',
          { className: 'border-b-2 border-[#B4430E] pb-2' },
          h(
            'h2',
            {
              className: 'text-xl sm:text-2xl font-black tracking-tight',
              style: { ...editorialFont, color: '#B4430E' }
            },
            tr('Key of Cultural & Herbal Terms')
          )
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5' },
          CULTURAL_HERBAL_TERMS_KEY.map((item) =>
            h(
              'div',
              {
                key: item.term,
                className: 'border-t border-[#E7B98A] pt-2.5 space-y-1'
              },
              h(
                'div',
                {
                  className: 'text-sm sm:text-base font-black',
                  style: { ...editorialFont, color: '#B4430E' }
                },
                item.term
              ),
              h(
                'p',
                {
                  className: 'text-xs sm:text-sm leading-relaxed font-medium',
                  style: { ...editorialFont, color: '#3F1D0C' }
                },
                tr(item.meaning)
              )
            )
          )
        )
      ),

      // Full Citation & Wikimedia Commons Credits
      h(
        'div',
        {
          id: 'IndiaStoryCitationBox1',
          className: 'max-w-5xl border-t-2 border-[#B4430E]/50 pt-6 space-y-2'
        },
        h(
          'div',
          { className: 'text-xs font-black uppercase tracking-[0.18em] text-[#B4430E]' },
          tr('Full Citation')
        ),
        h(
          'p',
          {
            className: 'text-xs sm:text-sm font-semibold leading-relaxed',
            style: { ...editorialFont, color: '#2E1306' }
          },
          'Dutt, Bindia, and Snehlata Maheshwari. "Traditional Dietary Practices Followed by Gaddi Tribe of Himachal Pradesh To Manage Major Discomforts and Complications Associated with Pregnancy." ',
          h('em', null, 'International Journal of Social Sciences Review'),
          ' 4, no. 2 (October 2023): 43-54. E-ISSN: 2807-8098. Department of Extension Education and Communication Management, College of Community Science, CSKHPKV, Palampur.'
        ),
        h(
          'div',
          { className: 'pt-2 text-[11px] leading-relaxed', style: { color: '#7C3E1D' } },
          h('strong', null, 'Photography (Wikimedia Commons): '),
          'Woman and Child - Outside McLeod Ganj - Himachal Pradesh - India (Adam Jones, CC BY-SA 2.0), Gaddi people, Dharamsala, HP (John Hill, CC BY-SA 4.0), Gaddi woman in traditional dress with children and dog (John Hill, CC BY-SA 4.0), and Ayurvedic herbs 02 (Vis M, CC BY-SA 4.0).'
        )
      )
    )
  );
}
