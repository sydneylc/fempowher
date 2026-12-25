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

const BACKGROUND_LADAKH_PHOTOS = [
  {
    id: 'ladakh-1981',
    src: './assets/tibet-ladakh/ladakh-bg-1981.jpg?v=429',
    alt: 'Two Ladakhi women in traditional embroidered shawls and hats (1981)',
    pos: 'center 22%'
  },
  {
    id: 'leh-family-2011',
    src: './assets/tibet-ladakh/ladakh-bg-leh-2011.jpg?v=429',
    alt: 'Ladakhi grandmother, mother, and child inside a traditional wooden home in Leh (2011)',
    pos: 'center 26%'
  },
  {
    id: 'ladakh-elder',
    src: './assets/tibet-ladakh/ladakh-bg-valley.jpg?v=429',
    alt: 'Ladakhi elder woman wearing turquoise beads and holding a prayer wheel',
    pos: 'center 24%'
  }
];

export default function LadakhTraditionalBirthPage1({
  onBack,
  lang = 'en',
  mapLang = 'en',
  t = {}
}) {
  const pageRef = useRef(null);
  const birthRef = useRef(null);
  const difficultRef = useRef(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [translatedMap, setTranslatedMap] = useState({});

  const activeLang = mapLang || lang || 'en';
  const isRtl = isRtlLanguage(activeLang);

  // Smooth staggered photo cross-fade + gentle parallax drift on scroll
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

      const birthRect = birthRef.current ? birthRef.current.getBoundingClientRect() : null;
      const diffRect = difficultRef.current ? difficultRef.current.getBoundingClientRect() : null;

      if (diffRect && diffRect.top < viewH * 0.58) {
        setActivePhotoIdx(2);
      } else if (birthRect && birthRect.top < viewH * 0.62) {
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
    const cacheKey = `fempowher_ladakh_traditional_i18n_v3_${code}`;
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
      'This research was conducted in 1998-2003',
      '(practices and healthcare access may have changed since then).',
      'What is Amchi?',
      'Traditional anatomy drawings and herbal manuscripts of the region.',
      'Amchi Involvement in Pregnancy',
      'Birth',
      'Difficult Birth',
      'Examining Hospital Care and Amchi',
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

  const editorialFont = {
    fontFamily: '"Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif'
  };

  // Crisp bright white ink over deep dark-red FemPowHer editorial photography
  const whiteOverPhotoStyle = {
    ...editorialFont,
    color: '#FFFFFF',
    textShadow: '0 1px 2px rgba(28, 4, 12, 0.82), 0 2px 16px rgba(28, 4, 12, 0.62)'
  };

  const leadInHeadingStyle = {
    ...editorialFont,
    color: '#FFE4F0',
    textShadow: '0 1px 3px rgba(24, 3, 10, 0.88), 0 3px 18px rgba(24, 3, 10, 0.65)',
    letterSpacing: '-0.015em',
    lineHeight: '1.08'
  };

  return h(
    'div',
    {
      ref: pageRef,
      id: 'LadakhTraditionalBirthPage1',
      className: 'relative w-full min-h-full shrink-0 select-text overflow-x-clip',
      style: { backgroundColor: '#4A0A1E' }
    },
    // =========================================================================
    // ACT 1: STAGGERED STICKY PHOTOGRAPHY STAGE IN FEMPOWHER DARK RED THEME
    // Deep crimson left margin (#4A0A1E) + Huge right-bleed hard-corner photo!
    // =========================================================================
    h(
      'section',
      { className: 'relative w-full', style: { backgroundColor: '#4A0A1E' } },
      // Sticky Staggered Photograph Backdrop
      h(
        'div',
        {
          className: 'sticky top-0 left-0 w-full h-0 overflow-visible pointer-events-none z-0'
        },
        h(
          'div',
          {
            className: 'relative w-full h-[100vh] min-h-[720px] overflow-hidden',
            style: { backgroundColor: '#4A0A1E' }
          },
          // Dark Red Left Margin with SCROLL ↓ spine indicator
          h(
            'div',
            {
              className:
                'absolute left-0 top-0 bottom-0 w-[13%] sm:w-[15%] lg:w-[16%] flex flex-col items-center justify-end pb-14 z-10',
              style: { backgroundColor: '#4A0A1E' }
            },
            h(
              'span',
              {
                className: 'text-[10px] font-bold tracking-widest uppercase',
                style: { color: '#FFD6EA' }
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
              style: { backgroundColor: '#2A0510' }
            },
            BACKGROUND_LADAKH_PHOTOS.map((photo, idx) =>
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
            // Deep Dark-Red Crimson Editorial Wash so Ladakh photos shine through cleanly
            h('div', {
              className: 'absolute inset-0',
              style: {
                background:
                  'linear-gradient(180deg, rgba(64, 10, 28, 0.56) 0%, rgba(54, 10, 26, 0.48) 48%, rgba(44, 6, 20, 0.70) 100%)'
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
        // Standard FemPowHer Back Button (matching PregnancyHomePage.js renderSubpageBackButton)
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
              style: { backgroundColor: '#9F133A', color: '#FFFFFF', border: '2px solid #FEACEC' }
            },
            h('span', { 'aria-hidden': 'true' }, isRtl ? '→' : '←'),
            h('bdi', null, cleanBackLabel(t.backBtn, activeLang))
          )
        ),

        // Monumental Magazine Header Directly Over the Dark Red Margin & Staggered Photo
        h(
          'header',
          { className: 'pt-1 pb-4 max-w-[900px] space-y-3' },
          h(
            'h1',
            {
              className: 'text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.03]',
              style: leadInHeadingStyle
            },
            tr('Traditional Birth & Amchi Care in Ladakh')
          ),
          h(
            'p',
            {
              className: 'text-sm sm:text-base font-bold leading-snug max-w-2xl',
              style: {
                ...editorialFont,
                color: '#FFD6EA',
                textShadow: '0 1px 4px rgba(24, 3, 10, 0.90), 0 2px 14px rgba(24, 3, 10, 0.72)'
              }
            },
            tr(
              'Adapted for general readers from ethnographic fieldwork by Laurent Pordié and Pascale Hancart Petitet (Duke University Press, 2022).'
            )
          ),
          h(
            'p',
            {
              className: 'leading-snug max-w-2xl',
              style: {
                ...editorialFont,
                textShadow: '0 1px 4px rgba(24, 3, 10, 0.95), 0 2px 14px rgba(24, 3, 10, 0.80)'
              }
            },
            h(
              'span',
              {
                className: 'text-sm sm:text-base font-extrabold',
                style: { color: '#FFFFFF' }
              },
              tr('This research was conducted in 1998-2003')
            ),
            ' ',
            h(
              'span',
              {
                className: 'text-[11px] sm:text-xs font-semibold italic',
                style: { color: '#FFE4F0' }
              },
              tr('(practices and healthcare access may have changed since then).')
            )
          )
        ),

        // =====================================================================
        // SECTION 1: WHAT IS AMCHI? + NATURAL-PROPORTION 2-OVER-1 ANATOMY GALLERY
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[920px] space-y-5' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('What is Amchi?')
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
          ),

          // Natural-Shape Hard-Corner Gallery: 2 Vertical Portrait Anatomy Charts on Top + Wide Horizontal Herbal Manuscript Below
          h(
            'figure',
            { id: 'LadakhAnatomyDrawingsStrip1', className: 'pt-4 space-y-3 max-w-[780px]' },
            // Top Row: Both Vertical Portrait Anatomy Drawings Uncropped & Matched in Height
            h(
              'div',
              { className: 'flex flex-col sm:flex-row gap-3 items-stretch' },
              h(
                'div',
                { style: { flex: 0.74985 }, className: 'min-w-0' },
                h('img', {
                  src: './assets/tibet-ladakh/anatomy-mentsekhang.jpg?v=429',
                  alt: 'Classical Tibetan anatomical channel chart from Mentsekhang',
                  className: 'w-full h-auto block shadow-xl border border-[#FEACEC]/35'
                })
              ),
              h(
                'div',
                { style: { flex: 0.78528 }, className: 'min-w-0' },
                h('img', {
                  src: './assets/tibet-ladakh/anatomy-poster.jpg?v=429',
                  alt: 'Ancient Tibetan medicine anatomical poster',
                  className: 'w-full h-auto block shadow-xl border border-[#FEACEC]/35'
                })
              )
            ),
            // Bottom Row: Wide Horizontal ("Hamburger Way") Notes on Medicines from Roots & Nature
            h('img', {
              src: './assets/tibet-ladakh/amchi-materia-medica.jpg?v=429',
              alt: 'Traditional Tibetan materia medica herbal healing manuscript showing medicinal roots and plants',
              className: 'w-full h-auto block shadow-xl border border-[#FEACEC]/35'
            }),
            h(
              'figcaption',
              {
                className: 'text-xs sm:text-sm italic font-bold tracking-wide',
                style: {
                  ...editorialFont,
                  color: '#FFE4F0',
                  textShadow: '0 1px 6px rgba(24, 3, 10, 0.90)'
                }
              },
              tr('Traditional anatomy drawings and herbal manuscripts of the region.')
            )
          )
        ),

        // =====================================================================
        // SECTION 2: AMCHI INVOLVEMENT IN PREGNANCY
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[920px] space-y-4 pt-6' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Amchi Involvement in Pregnancy')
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

        // =====================================================================
        // SECTION 3: BIRTH (Clean Cropped Hard-Corner Vertical 3-Photo Column, Zero White Border!)
        // =====================================================================
        h(
          'article',
          { ref: birthRef, className: 'max-w-[960px] space-y-4 pt-8' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Birth')
          ),
          h(
            'div',
            { className: 'flex flex-col md:flex-row items-start gap-6' },
            h(
              'div',
              {
                className: 'flex-1 min-w-0 text-base sm:text-lg lg:text-[20px] font-bold leading-[1.68] space-y-4',
                style: whiteOverPhotoStyle
              },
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
            // Vertical Column of 3 Archival Motherhood Photos: Cleanly Cropped, Hard Corners, Zero Bubble, Zero Label!
            h(
              'div',
              {
                id: 'LadakhFamilyPhotoColumn1',
                className: 'w-full md:w-[178px] shrink-0 flex flex-row md:flex-col gap-2.5'
              },
              [
                {
                  src: './assets/tibet-ladakh/family-1-infant.jpg?v=429',
                  alt: 'Mother nursing infant'
                },
                {
                  src: './assets/tibet-ladakh/family-2-children.jpg?v=429',
                  alt: 'Mother holding two young children'
                },
                {
                  src: './assets/tibet-ladakh/family-3-churning.jpg?v=429',
                  alt: 'Mother churning butter surrounded by children'
                }
              ].map((imgObj, idx) =>
                h('img', {
                  key: idx,
                  src: imgObj.src,
                  alt: imgObj.alt,
                  className: 'flex-1 md:flex-none w-full h-32 sm:h-36 md:h-[154px] object-cover object-top block shadow-xl'
                })
              )
            )
          )
        ),

        // =====================================================================
        // SECTION 4: DIFFICULT BIRTH
        // =====================================================================
        h(
          'article',
          { ref: difficultRef, className: 'max-w-[920px] space-y-4 pt-8' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Difficult Birth')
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

        // =====================================================================
        // SECTION 5: EXAMINING HOSPITAL CARE AND AMCHI
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[920px] space-y-4 pt-8 pb-6' },
          h(
            'h2',
            { className: 'text-2xl sm:text-4xl font-extrabold', style: leadInHeadingStyle },
            tr('Examining Hospital Care and Amchi')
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
        )
      )
    ),

    // =========================================================================
    // CLOSING EDITORIAL SECTION (FemPowHer Dark Red & Soft Rose-Ivory Band)
    // Hard architectural lines, ZERO bubbles: Cultural Terms Key + Full Citation!
    // =========================================================================
    h(
      'section',
      {
        className: 'relative z-20 w-full border-t-2 border-[#9F133A] px-6 sm:px-12 lg:px-16 py-12 space-y-10',
        style: { backgroundColor: '#FFF5F8', color: '#2B111A' }
      },
      // Cultural & Medical Terms Key (Zero Bubbles, Clean Editorial Grid)
      h(
        'div',
        { id: 'LadakhCulturalTermsKey1', className: 'max-w-5xl space-y-5' },
        h(
          'div',
          { className: 'border-b-2 border-[#9F133A] pb-2' },
          h(
            'h2',
            {
              className: 'text-xl sm:text-2xl font-black tracking-tight',
              style: { ...editorialFont, color: '#9F133A' }
            },
            tr('Key of Cultural & Medical Terms')
          )
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5' },
          CULTURAL_TERMS_KEY.map((item) =>
            h(
              'div',
              {
                key: item.term,
                className: 'border-t border-[#E6B8C7] pt-2.5 space-y-1'
              },
              h(
                'div',
                {
                  className: 'text-sm sm:text-base font-black',
                  style: { ...editorialFont, color: '#9F133A' }
                },
                item.term
              ),
              h(
                'p',
                {
                  className: 'text-xs sm:text-sm leading-relaxed font-medium',
                  style: { ...editorialFont, color: '#3A1824' }
                },
                tr(item.meaning)
              )
            )
          )
        )
      ),

      // Full Citation & Wikimedia Commons Credits (Zero Bubbles, Clean Editorial Hairline Block)
      h(
        'div',
        {
          id: 'IndiaStoryCitationBox1',
          className: 'max-w-5xl border-t-2 border-[#9F133A]/50 pt-6 space-y-2'
        },
        h(
          'div',
          { className: 'text-xs font-black uppercase tracking-[0.18em] text-[#9F133A]' },
          tr('Full Citation')
        ),
        h(
          'p',
          {
            className: 'text-xs sm:text-sm font-semibold leading-relaxed',
            style: { ...editorialFont, color: '#2B111A' }
          },
          'Pordié, Laurent, and Pascale Hancart Petitet. "The Amchi at the Margins: Notes on Childbirth Practices in Ladakh." In ',
          h('em', null, 'Healing at the Periphery: Ethnographies of Tibetan Medicine in India'),
          ', edited by Laurent Pordié and Stephan Kloos. Durham, NC: Duke University Press, 2022.'
        ),
        h(
          'div',
          { className: 'text-xs font-bold', style: { color: '#3A1824' } },
          'Open-access manuscript via HAL Open Science: ',
          h(
            'a',
            {
              href: 'https://hal.science/hal-03970045v1',
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'underline text-[#9F133A] hover:opacity-80 break-all'
            },
            'https://hal.science/hal-03970045v1'
          )
        ),
        h(
          'div',
          { className: 'pt-2 text-[11px] leading-relaxed', style: { color: '#6E3B4B' } },
          h('strong', null, 'Photography & Archival Plates (Wikimedia Commons): '),
          'Ladakh1981-317.jpg (CC BY 3.0), Leh_2011_IMG_9982_(6889660749).jpg (CC BY 2.0), Ladakh_(96257923).jpg (CC BY 2.0), Tibetan Medical Anatomy Chart (Tibet06Mentsekhang005.jpg, CC BY 2.0), Ancient Tibetan Medicine Poster (CC BY-SA 3.0), Wellcome Collection Tibetan Materia Medica (L0038345, CC BY 4.0), and Bundesarchiv archival photographs (135-KB-12-088, 135-S-06-14-20, 135-S-04-16-34, CC BY-SA 3.0 DE).'
        )
      )
    )
  );
}
