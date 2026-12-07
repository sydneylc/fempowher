import React, { useEffect, useRef, useState } from 'https://esm.sh/react@18.3.1';
import { renderSubpageBackButton } from './PregnancyHomePage.js?v=391';

const h = React.createElement;

const CULTURAL_TERMS_KEY = [
  {
    term: 'Amchi',
    meaning:
      'A traditional practitioner of Tibetan medicine in Ladakh and across the Himalayas. Most Ladakhi amchi are lay healers trained in classical texts, herbal remedies, pulse diagnosis, diet, and spiritual care.'
  },
  {
    term: 'Sowa Rigpa',
    meaning:
      'Traditional Tibetan medicine, literally translated as "the science of healing." Officially recognized by the Government of India in 2010 as a traditional medical system.'
  },
  {
    term: 'Gyüshi',
    meaning:
      'The foundational classical textbook of Tibetan medicine, including sections on conception, pregnancy stages (symbolized as fish, tortoise, and pig), physiology, and herbal pharmacology.'
  },
  {
    term: 'Pha-spun',
    meaning:
      'A traditional Ladakhi village group made up of several households that share the same protector deity and support one another during major life events such as childbirth and funerals.'
  },
  {
    term: 'Drib (Grib)',
    meaning:
      'A Himalayan spiritual concept of temporary ritual pollution linked to childbirth blood, the placenta, and bodily fluids. Families follow protective rest and water precautions so local spirits are not disturbed.'
  },
  {
    term: 'Bsangs',
    meaning:
      'A Buddhist smoke-purification and blessing ritual performed by monks to cleanse the home and restore spiritual balance after childbirth.'
  },
  {
    term: 'Thur sel rlung',
    meaning:
      'The "downward-clearing wind" in Tibetan medical theory, seated in the pelvic area and believed to guide menstruation and push the baby downward during labor.'
  },
  {
    term: 'Agar so-nga',
    meaning:
      'A classical Tibetan herbal formula made from 35 medicinal ingredients (centered on agarwood) given by amchi to relieve blocked or imbalanced wind during prolonged labor.'
  },
  {
    term: 'Sngags mar',
    meaning:
      'Clarified yak butter blessed with healing mantras and sculpted into the shape of a tiny fish, given to a mother to swallow whole during severe labor complications.'
  },
  {
    term: 'Klu',
    meaning:
      'Traditional subterranean and water spirits in Ladakhi cosmology (related to nagas) believed to inhabit springs, streams, and soil, and to be especially sensitive to childbirth blood.'
  }
];

function renderGyushiStagesBadge() {
  return h(
    'div',
    {
      className:
        'float-right ml-4 mb-2 w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[3px] border-[#FEACEC] bg-[#FFF3E0] shadow-xl overflow-hidden shrink-0 flex items-center justify-center'
    },
    h(
      'svg',
      { viewBox: '0 0 140 140', className: 'w-full h-full', xmlns: 'http://www.w3.org/2000/svg' },
      h('rect', { width: '140', height: '140', fill: '#FFF3E0' }),
      h('circle', {
        cx: '70',
        cy: '70',
        r: '52',
        fill: 'none',
        stroke: '#0891B2',
        strokeWidth: '2',
        strokeDasharray: '5 4'
      }),
      // Top: Fish
      h(
        'g',
        { transform: 'translate(70, 38)' },
        h('ellipse', { cx: '-2', cy: '0', rx: '16', ry: '9', fill: '#0891B2' }),
        h('polygon', { points: '12,0 24,-9 24,9', fill: '#0891B2' }),
        h('circle', { cx: '-10', cy: '-2', r: '2', fill: '#FFFFFF' })
      ),
      // Bottom-left: Tortoise
      h(
        'g',
        { transform: 'translate(46, 86)' },
        h('path', { d: 'M-16,6 A16,14 0 0,1 16,6 Z', fill: '#10B981' }),
        h('rect', { x: '-18', y: '6', width: '36', height: '4', rx: '2', fill: '#047857' }),
        h('circle', { cx: '19', cy: '4', r: '4.5', fill: '#10B981' })
      ),
      // Bottom-right: Pig
      h(
        'g',
        { transform: 'translate(96, 86)' },
        h('ellipse', { cx: '0', cy: '2', rx: '14', ry: '10', fill: '#EC4899' }),
        h('ellipse', { cx: '14', cy: '2', rx: '4.5', ry: '3.5', fill: '#F472B6' }),
        h('circle', { cx: '7', cy: '-2', r: '1.8', fill: '#2B1721' })
      ),
      h(
        'text',
        {
          x: '70',
          y: '124',
          textAnchor: 'middle',
          fontSize: '10',
          fontWeight: 'bold',
          fill: '#9F133A'
        },
        'Gyüshi Stages'
      )
    )
  );
}

function renderBlanketWomanBadge() {
  return h(
    'div',
    {
      className:
        'float-left mr-4 mb-2 w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[3px] border-[#FEACEC] bg-[#FFEAF3] shadow-xl overflow-hidden shrink-0 flex items-center justify-center'
    },
    h(
      'svg',
      { viewBox: '0 0 140 140', className: 'w-full h-full', xmlns: 'http://www.w3.org/2000/svg' },
      h('rect', { width: '140', height: '140', fill: '#FFEAF3' }),
      h('circle', { cx: '70', cy: '64', r: '46', fill: '#FFD3E6', opacity: '0.6' }),
      h('path', {
        d: 'M108,28 L111,34 L117,37 L111,40 L108,46 L105,40 L99,37 L105,34 Z',
        fill: '#F59E0B'
      }),
      h('path', {
        d: 'M70,22 C46,22 34,42 30,68 L18,118 C42,128 98,128 122,118 L110,68 C106,42 94,22 70,22 Z',
        fill: '#C81E52'
      }),
      h('path', {
        d: 'M70,28 C52,28 43,45 41,65 C39,83 45,104 60,120 L70,122 L80,120 C95,104 101,83 99,65 C97,45 88,28 70,28 Z',
        fill: '#FDE8EF'
      }),
      h('path', {
        d: 'M48,74 C56,88 70,104 94,116 L116,114 L104,70 C90,72 68,78 48,74 Z',
        fill: '#A61442'
      }),
      h('path', {
        d: 'M44,72 C58,92 78,108 100,118',
        fill: 'none',
        stroke: '#FDE8EF',
        strokeWidth: '5.5',
        strokeLinecap: 'round'
      }),
      h('ellipse', { cx: '70', cy: '56', rx: '18', ry: '19', fill: '#C98A63' }),
      h('path', { d: 'M52,52 C52,36 88,36 88,52 C82,45 58,45 52,52 Z', fill: '#2A1D1A' }),
      h('path', {
        d: 'M59,56 Q63,59 67,56',
        fill: 'none',
        stroke: '#2A1D1A',
        strokeWidth: '2',
        strokeLinecap: 'round'
      }),
      h('path', {
        d: 'M73,56 Q77,59 81,56',
        fill: 'none',
        stroke: '#2A1D1A',
        strokeWidth: '2',
        strokeLinecap: 'round'
      }),
      h('circle', { cx: '57', cy: '62', r: '3', fill: '#E87A90', opacity: '0.65' }),
      h('circle', { cx: '83', cy: '62', r: '3', fill: '#E87A90', opacity: '0.65' }),
      h('path', {
        d: 'M66,66 Q70,69 74,66',
        fill: 'none',
        stroke: '#5A2A27',
        strokeWidth: '1.8',
        strokeLinecap: 'round'
      }),
      h('ellipse', { cx: '72', cy: '84', rx: '8', ry: '6', fill: '#C98A63' }),
      h('path', {
        d: 'M70,104 C70,104 61,98 61,93 C61,90 64,88 67,90 C68.5,91 70,93 70,93 C70,93 71.5,91 73,90 C76,88 79,90 79,93 C79,98 70,104 70,104 Z',
        fill: '#FEACEC'
      })
    )
  );
}

function renderButterFishBadge() {
  return h(
    'div',
    {
      className:
        'float-right ml-4 mb-2 w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[3px] border-[#FEACEC] bg-[#E6F7FA] shadow-xl overflow-hidden shrink-0 flex items-center justify-center'
    },
    h(
      'svg',
      { viewBox: '0 0 140 140', className: 'w-full h-full', xmlns: 'http://www.w3.org/2000/svg' },
      h('rect', { width: '140', height: '140', fill: '#E6F7FA' }),
      h('path', {
        d: 'M10,96 Q35,84 60,96 T110,96 T140,96 L140,140 L10,140 Z',
        fill: '#0891B2',
        opacity: '0.22'
      }),
      h('path', {
        d: 'M0,108 Q30,98 60,108 T120,108 T140,108 L140,140 L0,140 Z',
        fill: '#0891B2',
        opacity: '0.35'
      }),
      h(
        'g',
        { transform: 'translate(68, 66) rotate(-8)' },
        h('path', {
          d: 'M-34,0 C-22,-22 14,-22 26,0 C14,22 -22,22 -34,0 Z',
          fill: '#F59E0B',
          stroke: '#B45309',
          strokeWidth: '2.5'
        }),
        h('polygon', {
          points: '24,0 44,-16 38,0 44,16',
          fill: '#FBBF24',
          stroke: '#B45309',
          strokeWidth: '2.2'
        }),
        h('circle', { cx: '-18', cy: '-4', r: '3.5', fill: '#78350F' }),
        h('path', {
          d: 'M-4,-8 Q4,0 -4,8',
          fill: 'none',
          stroke: '#FFFBEB',
          strokeWidth: '2.5',
          strokeLinecap: 'round'
        })
      ),
      h('circle', { cx: '38', cy: '34', r: '3', fill: '#D97706' }),
      h('circle', { cx: '96', cy: '32', r: '2.5', fill: '#0891B2' })
    )
  );
}

function renderFemaleAmchiBadge() {
  return h(
    'div',
    {
      className:
        'float-left mr-4 mb-2 w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[3px] border-[#FEACEC] bg-[#FFF0F6] shadow-xl overflow-hidden shrink-0 flex items-center justify-center'
    },
    h(
      'svg',
      { viewBox: '0 0 140 140', className: 'w-full h-full', xmlns: 'http://www.w3.org/2000/svg' },
      h('rect', { width: '140', height: '140', fill: '#FFF0F6' }),
      h('path', { d: 'M36,138 L46,84 C54,76 86,76 94,84 L104,138 Z', fill: '#9F133A' }),
      h('path', { d: 'M48,84 L70,118 L92,84', fill: 'none', stroke: '#F59E0B', strokeWidth: '4' }),
      h('circle', { cx: '70', cy: '54', r: '22', fill: '#C98A63' }),
      h('path', { d: 'M48,50 C48,30 92,30 92,50 C84,41 56,41 48,50 Z', fill: '#1F1A1A' }),
      h('ellipse', { cx: '70', cy: '34', rx: '11', ry: '4.5', fill: '#0891B2', stroke: '#F59E0B', strokeWidth: '1.5' }),
      h('circle', { cx: '62', cy: '54', r: '2.3', fill: '#1F1A1A' }),
      h('circle', { cx: '78', cy: '54', r: '2.3', fill: '#1F1A1A' }),
      h('path', {
        d: 'M63,63 Q70,69 77,63',
        fill: 'none',
        stroke: '#5A2A27',
        strokeWidth: '2',
        strokeLinecap: 'round'
      }),
      h('path', {
        d: 'M56,84 C56,104 84,104 84,84',
        fill: 'none',
        stroke: '#1E293B',
        strokeWidth: '3'
      }),
      h('circle', { cx: '70', cy: '103', r: '5', fill: '#E2E8F0', stroke: '#1E293B', strokeWidth: '2' }),
      h('path', { d: 'M106,92 C116,84 122,94 112,104 C104,102 102,96 106,92 Z', fill: '#10B981' })
    )
  );
}

export default function LadakhTraditionalBirthPage1({
  onBack,
  lang = 'en',
  mapLang = 'en',
  t = {}
}) {
  const pageRef = useRef(null);
  const stackRef = useRef(null);
  const [translatedMap, setTranslatedMap] = useState({});

  const activeLang = mapLang || lang || 'en';

  // Smooth slow-moving parallax scroll (~26% of text scroll speed) bound to the actual scrollable parent (<main> or window)
  useEffect(() => {
    const rootEl = pageRef.current;
    const stackEl = stackRef.current;
    if (!rootEl || !stackEl) return;

    // Locate closest scrollable ancestor (<main> in App.js)
    let scroller = rootEl.parentElement;
    while (scroller && scroller !== document.body) {
      const oy = window.getComputedStyle(scroller).overflowY;
      if (oy === 'auto' || oy === 'scroll') break;
      scroller = scroller.parentElement;
    }
    const target = scroller && scroller !== document.body ? scroller : window;

    let rafId = null;
    const applyDrift = () => {
      rafId = null;
      const st = target === window ? window.scrollY : target.scrollTop;
      const offset = Math.round(st * 0.26);
      stackEl.style.transform = `translate3d(0, ${-offset}px, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyDrift);
      }
    };

    // Reset scroll to top cleanly when opening this story page
    try {
      if (target === window) window.scrollTo(0, 0);
      else target.scrollTop = 0;
    } catch (e) {}
    applyDrift();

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
    const cacheKey = `fempowher_ladakh_traditional_i18n_v1_${code}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setTranslatedMap(JSON.parse(cached) || {});
        return;
      }
    } catch (e) {}

    const phrases = [
      'Traditional Birth & Amchi Care in Ladakh',
      'Adapted for general readers from ethnographic fieldwork by Laurent Pordié and Pascale Hancart Petitet (Duke University Press, 2022).',
      'This research was conducted in 1998-2003 (practices and healthcare access may have changed since then).',
      'What is Amchi?',
      'Amchi Involvement in Pregnancy',
      'Birth',
      'Difficult Birth',
      'Examining Hospital Care and Amchi',
      'Motherhood & Family',
      'Key of Cultural & Medical Terms',
      'Full Citation',
      ...CULTURAL_TERMS_KEY.map((c) => c.meaning)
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

  const headingStyle = {
    color: '#FEACEC',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.7)'
  };
  const proseStyle = {
    color: '#FFFFFF',
    textShadow: '0 1px 8px rgba(0, 0, 0, 0.65)'
  };

  return h(
    'div',
    {
      ref: pageRef,
      id: 'LadakhTraditionalBirthPage1',
      className: 'relative w-full min-h-full shrink-0 overflow-x-clip select-text',
      style: { backgroundColor: '#360A1A' }
    },
    // =========================================================================
    // SLOW-MOVING PARALLAX BACKGROUND LAYER (Real Wikimedia Commons Images)
    // Style 2: Deep Rich Burgundy Wash with Crisp White Words Directly on Top!
    // =========================================================================
    h(
      'div',
      {
        className: 'sticky top-0 left-0 w-full h-0 overflow-visible pointer-events-none z-0'
      },
      h(
        'div',
        {
          className: 'absolute top-0 left-0 w-full h-screen overflow-hidden'
        },
        h(
          'div',
          {
            ref: stackRef,
            id: 'ladakh-parallax-stack',
            className: 'w-full flex flex-col will-change-transform'
          },
          h('img', {
            src: './assets/tibet-ladakh/anatomy-mentsekhang.jpg?v=391',
            alt: 'Tibetan Medical Anatomy Chart',
            className: 'w-full h-[840px] object-cover object-center block'
          }),
          h('img', {
            src: './assets/tibet-ladakh/amchi-materia-medica.jpg?v=391',
            alt: 'Tibetan Materia Medica Healing Manuscript',
            className: 'w-full h-[840px] object-cover object-center block'
          }),
          h('img', {
            src: './assets/tibet-ladakh/anatomy-poster.jpg?v=391',
            alt: 'Ancient Tibetan Medicine Poster',
            className: 'w-full h-[840px] object-cover object-center block'
          })
        ),
        // Style 2 Deep Rich Wash so every real photo shines through while text stays razor-sharp
        h('div', {
          className: 'absolute inset-0',
          style: { backgroundColor: 'rgba(54, 10, 26, 0.68)' }
        })
      )
    ),

    // =========================================================================
    // FOREGROUND EDITORIAL CONTENT DIRECTLY OVER PHOTOS (No Inner Box!)
    // =========================================================================
    h(
      'div',
      {
        className: 'relative z-10 max-w-4xl mx-auto px-5 sm:px-10 pt-4 pb-16 space-y-9'
      },
      // Top Header with Back Button + Centered Title + Credit Subtitle + 1998-2003 Note
      h(
        'div',
        { className: 'space-y-3 pb-6 border-b-2 border-[#FEACEC]/70' },
        h(
          'div',
          { className: 'flex items-center justify-start' },
          h(
            'button',
            {
              type: 'button',
              onClick: onBack,
              className:
                'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition shadow-md cursor-pointer hover:opacity-95',
              style: { backgroundColor: '#9F133A', color: '#FFFFFF', border: '2px solid #FEACEC' }
            },
            h('span', { 'aria-hidden': 'true' }, '←'),
            h('span', null, String((t && t.backBtn) || 'Back').replace(/^[←→]\s*/, ''))
          )
        ),
        h(
          'div',
          { className: 'text-center space-y-2.5 pt-1' },
          h(
            'div',
            { className: 'inline-flex items-center justify-center gap-2.5 flex-wrap' },
            h('span', {
              className: 'w-4 h-4 rounded-full border-2 border-[#FEACEC] shrink-0 shadow-sm',
              style: { backgroundColor: '#0891B2' }
            }),
            h(
              'h1',
              {
                className: 'text-2xl sm:text-4xl font-extrabold tracking-tight',
                style: { color: '#FFE4F0', textShadow: '0 2px 12px rgba(0, 0, 0, 0.72)' }
              },
              tr('Traditional Birth & Amchi Care in Ladakh')
            )
          ),
          h(
            'p',
            {
              className: 'text-xs sm:text-sm font-bold max-w-2xl mx-auto leading-snug',
              style: { color: '#FFD6EA', textShadow: '0 1px 8px rgba(0, 0, 0, 0.7)' }
            },
            tr(
              'Adapted for general readers from ethnographic fieldwork by Laurent Pordié and Pascale Hancart Petitet (Duke University Press, 2022).'
            )
          ),
          h(
            'div',
            null,
            h(
              'span',
              {
                className:
                  'inline-block px-3.5 py-1 rounded-full bg-[#FFF5FA]/95 border border-[#FEACEC] text-[11px] sm:text-xs font-extrabold text-[#9F133A] shadow-sm'
              },
              tr(
                'This research was conducted in 1998-2003 (practices and healthcare access may have changed since then).'
              )
            )
          )
        )
      ),

      // =======================================================================
      // SECTION 1: WHAT IS AMCHI?
      // =======================================================================
      h(
        'section',
        { className: 'border-l-4 border-[#FEACEC] pl-4 sm:pl-6 space-y-3' },
        h(
          'div',
          { className: 'flex items-center gap-2.5' },
          h('span', { className: 'w-3.5 h-3.5 rounded-full shrink-0 bg-[#FEACEC]' }),
          h('h2', { className: 'text-xl sm:text-2xl font-extrabold', style: headingStyle }, tr('What is Amchi?'))
        ),
        h(
          'div',
          { className: 'text-sm sm:text-base leading-relaxed space-y-3 font-medium', style: proseStyle },
          h(
            'p',
            null,
            'In Ladakh, a high-altitude Himalayan region in northern India, an ',
            h('strong', null, 'amchi'),
            ' is a traditional practitioner of Tibetan medicine (known as ',
            h('strong', null, 'Sowa Rigpa'),
            ', or "the science of healing"). Most Ladakhi ',
            h('em', null, 'amchi'),
            ' are lay healers trained in classical Tibetan medical texts, herbal pharmacology, pulse diagnosis, diet, and spiritual healing rather than ordained monks.'
          ),
          h(
            'p',
            null,
            'Traditionally, ',
            h('em', null, 'amchi'),
            ' were the primary source of medical care in remote mountain villages where the nearest hospital could require three to five days of trekking across rugged passes. In Ladakh’s Buddhist villages, ',
            h('em', null, 'amchi'),
            ' medicine blends physical care with Buddhist philosophy and protection from the Medicine Buddha, alongside local Himalayan beliefs about mountain and water spirits.'
          )
        )
      ),

      // =======================================================================
      // SECTION 2: AMCHI INVOLVEMENT IN PREGNANCY
      // =======================================================================
      h(
        'section',
        { className: 'border-l-4 border-[#FEACEC] pl-4 sm:pl-6 space-y-3' },
        h(
          'div',
          { className: 'flex items-center gap-2.5' },
          h('span', { className: 'w-3.5 h-3.5 rounded-full shrink-0 bg-[#FEACEC]' }),
          h(
            'h2',
            { className: 'text-xl sm:text-2xl font-extrabold', style: headingStyle },
            tr('Amchi Involvement in Pregnancy')
          )
        ),
        h(
          'div',
          { className: 'text-sm sm:text-base leading-relaxed space-y-3 font-medium clearfix', style: proseStyle },
          renderGyushiStagesBadge(),
          h(
            'p',
            null,
            'In rural Buddhist communities of Zangskar, pregnancy was closely linked to ideas of karma and rebirth. Families often wondered whose returning consciousness might be entering the womb, and later listened to a toddler’s early words for signs of a past life. To explain how a baby develops, ',
            h('em', null, 'amchi'),
            ' drew on their main classical text, the ',
            h('strong', null, 'Gyüshi'),
            ', which describes three stages of fetal growth shaped symbolically like a ',
            h('strong', null, 'fish'),
            ', a ',
            h('strong', null, 'tortoise'),
            ', and a ',
            h('strong', null, 'pig'),
            '.'
          ),
          h(
            'p',
            null,
            'During an uncomplicated pregnancy, however, the ',
            h('em', null, 'amchi'),
            ' had a very limited role. He might check the mother’s pulse early on or advise eating warming foods and resting, yet in everyday village life pregnant women rarely received special treatment. Most worked in the fields right up until contractions began and avoided talking publicly about their pregnancy so they would not attract jealousy or disturb local spirits.'
          )
        )
      ),

      // =======================================================================
      // SECTION 3: BIRTH (Blanket Woman Symbol + Compact 3-Photo Family Column!)
      // =======================================================================
      h(
        'section',
        { className: 'border-l-4 border-[#FEACEC] pl-4 sm:pl-6 space-y-3' },
        h(
          'div',
          { className: 'flex items-center gap-2.5' },
          h('span', { className: 'w-3.5 h-3.5 rounded-full shrink-0 bg-[#FEACEC]' }),
          h('h2', { className: 'text-xl sm:text-2xl font-extrabold', style: headingStyle }, tr('Birth'))
        ),
        h(
          'div',
          { className: 'flex flex-col sm:flex-row items-start gap-5' },
          h(
            'div',
            { className: 'flex-1 min-w-0 text-sm sm:text-base leading-relaxed space-y-3 font-medium', style: proseStyle },
            renderBlanketWomanBadge(),
            h(
              'p',
              null,
              'Women in remote villages gave birth at home inside a warm room, assisted by relatives and neighbors from their own family-worship group (the ',
              h('strong', null, 'pha-spun'),
              '). Unlike many other parts of India, Ladakh had no separate caste of specialized birth attendants; families supported their own members.'
            ),
            h(
              'p',
              null,
              'The golden rule from the first labor pains onward was keeping the mother warm. Wrapped closely in blankets, women delivered in a ',
              h('strong', null, 'kneeling vertical position'),
              ' so gravity helped ease the birth. Relatives prepared hot soup, massaged her skin with warm butter, and comforted her with warm salt or heated poultices on her lower back while maintaining strict privacy and hands-off delivery.'
            ),
            h(
              'p',
              null,
              'Once the baby arrived, the newborn was wrapped in clean linen, and the father (or eldest brother) often cut the umbilical cord. Because childbirth blood and the placenta carried spiritual pollution (',
              h('strong', null, 'drib'),
              '), the placenta was wrapped in cloth and buried quietly in a chosen spot by the ',
              h('em', null, 'amchi'),
              ' so neither animals nor local deities were disturbed. Both parents then observed a period of home rest and water taboos until monks performed purification rites (',
              h('strong', null, 'bsangs'),
              ') for the household.'
            )
          ),
          // Vertical Compact 3-Photo Column Representing Motherhood & Family
          h(
            'div',
            {
              id: 'LadakhFamilyPhotoColumn1',
              className:
                'w-full sm:w-[130px] shrink-0 flex flex-row sm:flex-col gap-2 p-1.5 rounded-2xl bg-white/90 border-2 border-[#FEACEC] shadow-xl'
            },
            [
              {
                src: './assets/tibet-ladakh/family-1-infant.jpg?v=391',
                alt: 'Mother nursing infant'
              },
              {
                src: './assets/tibet-ladakh/family-2-children.jpg?v=391',
                alt: 'Mother holding two young children'
              },
              {
                src: './assets/tibet-ladakh/family-3-churning.jpg?v=391',
                alt: 'Mother churning butter surrounded by children'
              }
            ].map((imgObj, idx) =>
              h(
                'div',
                {
                  key: idx,
                  className: 'flex-1 sm:flex-none overflow-hidden rounded-xl border border-[#2B2235]/20'
                },
                h('img', {
                  src: imgObj.src,
                  alt: imgObj.alt,
                  className: 'w-full h-24 sm:h-28 object-cover object-top block'
                })
              )
            ),
            h(
              'div',
              {
                className: 'hidden sm:block text-[10px] font-extrabold text-center text-[#9F133A] leading-tight px-0.5 pb-0.5'
              },
              tr('Motherhood & Family')
            )
          )
        )
      ),

      // =======================================================================
      // SECTION 4: DIFFICULT BIRTH
      // =======================================================================
      h(
        'section',
        { className: 'border-l-4 border-[#FEACEC] pl-4 sm:pl-6 space-y-3' },
        h(
          'div',
          { className: 'flex items-center gap-2.5' },
          h('span', { className: 'w-3.5 h-3.5 rounded-full shrink-0 bg-[#FEACEC]' }),
          h('h2', { className: 'text-xl sm:text-2xl font-extrabold', style: headingStyle }, tr('Difficult Birth'))
        ),
        h(
          'div',
          { className: 'text-sm sm:text-base leading-relaxed space-y-3 font-medium clearfix', style: proseStyle },
          renderButterFishBadge(),
          h(
            'p',
            null,
            'When labor lasted longer than 12 hours without progress, families called the village ',
            h('em', null, 'amchi'),
            '. In Tibetan medical understanding, birth relies on a downward-moving energy called ',
            h('strong', null, 'thur sel rlung'),
            ' ("downward-clearing wind"). If cold, exhaustion, or imbalance blocked that wind, labor stalled.'
          ),
          h(
            'p',
            null,
            'The ',
            h('em', null, 'amchi'),
            ' stepped in progressively: first massaging the lower back, thighs, and legs with a warm spiced butter mixture, and then giving a 35-ingredient herbal formula called ',
            h('strong', null, 'agar so-nga'),
            ' to clear the blocked wind. If delivery still did not come, he shaped a small fish from clarified yak butter, recited healing mantras over it (',
            h('strong', null, 'sngags mar'),
            '), and gave it to the mother to swallow whole head-first. Yak butter brought warmth to the body, while the fish shape also served as a peace offering to subterranean water spirits (',
            h('strong', null, 'klu'),
            ') believed to react to childbirth blood.'
          )
        )
      ),

      // =======================================================================
      // SECTION 5: EXAMINING HOSPITAL CARE AND AMCHI
      // =======================================================================
      h(
        'section',
        { className: 'border-l-4 border-[#FEACEC] pl-4 sm:pl-6 space-y-3' },
        h(
          'div',
          { className: 'flex items-center gap-2.5' },
          h('span', { className: 'w-3.5 h-3.5 rounded-full shrink-0 bg-[#FEACEC]' }),
          h(
            'h2',
            { className: 'text-xl sm:text-2xl font-extrabold', style: headingStyle },
            tr('Examining Hospital Care and Amchi')
          )
        ),
        h(
          'div',
          { className: 'text-sm sm:text-base leading-relaxed space-y-3 font-medium clearfix', style: proseStyle },
          renderFemaleAmchiBadge(),
          h(
            'p',
            null,
            'In Ladakh’s capital city of Leh, most women gave birth at the free Sonam Norbu Memorial Hospital maternity ward, where doctors and nurses managed delivery with modern obstetrics. Even there, however, traditional meaning never fully disappeared: when a mother faced an emergency cesarean section, relatives sometimes quietly visited a local ',
            h('em', null, 'amchi'),
            ' for a blessed butter fish and brought it to her discreetly inside the ward, seeking spiritual reassurance alongside hospital care.'
          ),
          h(
            'p',
            null,
            'At the same time, Leh’s obstetricians and the researchers themselves highlight a vital medical truth: in remote villages without emergency surgery or blood transfusions, obstructed labor, retained placenta, and severe bleeding were often fatal. Timely hospital obstetric care saves lives during emergencies, while ',
            h('em', null, 'amchi'),
            ' themselves actively requested training from biomedical doctors to keep mothers safer.'
          ),
          h(
            'p',
            null,
            'Since 1998-2003, Ladakh’s healthcare landscape has also changed dramatically: the Government of India officially recognized ',
            h('strong', null, 'Sowa Rigpa'),
            ' in 2010, skilled nurse-midwives have reached more remote valleys, and while about 93% of Ladakhi ',
            h('em', null, 'amchi'),
            ' were men around 2001, ',
            h('strong', null, 'women now make up more than half'),
            ' of newly posted rural Sowa Rigpa practitioners across Ladakh.'
          )
        )
      ),

      // =======================================================================
      // CULTURAL & MEDICAL TERMS KEY AT THE BOTTOM
      // =======================================================================
      h(
        'section',
        {
          id: 'LadakhCulturalTermsKey1',
          className: 'rounded-2xl border-2 border-[#FEACEC] bg-[#240611]/90 p-5 sm:p-6 shadow-xl space-y-4'
        },
        h(
          'div',
          { className: 'flex items-center gap-2 border-b border-[#FEACEC]/50 pb-2.5' },
          h('span', { className: 'w-3 h-3 rounded-full bg-[#0891B2] border border-[#FEACEC]' }),
          h(
            'h2',
            { className: 'text-base sm:text-lg font-black uppercase tracking-wider text-[#FEACEC]' },
            tr('Key of Cultural & Medical Terms')
          )
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3' },
          CULTURAL_TERMS_KEY.map((item) =>
            h(
              'div',
              {
                key: item.term,
                className: 'rounded-xl bg-white/10 border border-[#FEACEC]/35 p-3 space-y-1'
              },
              h(
                'div',
                { className: 'text-xs sm:text-sm font-black text-[#FEACEC]' },
                item.term
              ),
              h(
                'p',
                { className: 'text-xs leading-relaxed text-white/95 font-medium' },
                tr(item.meaning)
              )
            )
          )
        )
      ),

      // =======================================================================
      // FULL CITATION & WIKIMEDIA COMMONS CREDITS FOOTER
      // =======================================================================
      h(
        'section',
        {
          id: 'IndiaStoryCitationBox1',
          className: 'rounded-2xl border-2 border-[#FEACEC] bg-white/95 p-4 sm:p-5 space-y-2 shadow-xl'
        },
        h(
          'div',
          { className: 'text-[11px] font-black uppercase tracking-wider text-[#9F133A]' },
          tr('Full Citation')
        ),
        h(
          'p',
          { className: 'text-xs sm:text-sm font-semibold leading-relaxed text-[#2B2235]' },
          'Pordié, Laurent, and Pascale Hancart Petitet. "The Amchi at the Margins: Notes on Childbirth Practices in Ladakh." In ',
          h('em', null, 'Healing at the Periphery: Ethnographies of Tibetan Medicine in India'),
          ', edited by Laurent Pordié and Stephan Kloos. Durham, NC: Duke University Press, 2022.'
        ),
        h(
          'div',
          { className: 'text-xs font-bold text-[#6E0926]' },
          'Open-access manuscript via HAL Open Science: ',
          h(
            'a',
            {
              href: 'https://hal.science/hal-03970045v1',
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'underline text-[#CF366C] hover:opacity-80 break-all'
            },
            'https://hal.science/hal-03970045v1'
          )
        ),
        h(
          'div',
          { className: 'pt-2 border-t border-[#F3C8DA] text-[10.5px] font-semibold text-[#6e5d78] leading-snug' },
          h('strong', null, 'Background & Archival Images (Wikimedia Commons): '),
          'Tibetan Medical Anatomy Chart (Tibet06Mentsekhang005.jpg, CC BY 2.0), Illustrations of Tibetan Materia Medica (Wellcome Collection L0038345, CC BY 4.0), Ancient Tibetan Medicine Poster (CC BY-SA 3.0), and Bundesarchiv archival photographs (135-KB-12-088, 135-S-06-14-20, 135-S-04-16-34, CC BY-SA 3.0 DE).'
        )
      )
    )
  );
}
