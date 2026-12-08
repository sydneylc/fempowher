import React, { useEffect, useRef, useState } from 'https://esm.sh/react@18.3.1';
import { isRtlLanguage, cleanBackLabel } from '../data/translations.js?v=394';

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
      'Salted starchy water drained from cooked rice, traditionally offered to pregnant Gaddi women as a cooling, easy-to-digest liquid to calm first-trimester morning sickness.'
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
      'A classical Ayurvedic dried fruit sucked in small quarter-pieces by pregnant women in Gaddi villages to support digestion, liver function, and relief from third-trimester constipation.'
  },
  {
    term: 'Saag & Dudhli',
    meaning:
      'Cooked leafy greens (palak / spinach) prepared with a few leaves of dudhli (Euphorbia hirta), eaten as a fiber-rich traditional meal to relieve constipation during pregnancy.'
  },
  {
    term: 'Ajwain',
    meaning:
      'Carom seeds widely used in Indian kitchens for digestion. While sometimes taken in tiny amounts with fennel, Ayurvedic literature cautions against heavy consumption of ajwain or boiled ajwain water during pregnancy due to miscarriage risk.'
  },
  {
    term: 'Akashbel (Cuscuta reflexa / Cassytha filiformis)',
    meaning:
      'A wild climbing vine boiled into a decoction or applied topically at night in Gaddi households to soothe swollen limbs, noted in Ayurvedic texts for skin-softening (emollient and demulcent) qualities.'
  },
  {
    term: 'Alsi Oil, Banah & Gandhla',
    meaning:
      'Warm linseed oil (alsi) heated with local Himalayan herbs banah (Vitex negundo) and gandhla (Murraya koenigii / curry leaf) and massaged onto swollen legs and feet at night.'
  },
  {
    term: 'Sonth & Deshi Ghee',
    meaning:
      'Dried ginger (sonth) roasted in generous clarified butter (deshi ghee), eaten in small bowls to build physical strength and bring warming comfort for pregnancy backache.'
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
    src: './assets/himachal-gaddi/gaddi-bg-1-mcleod-ganj.jpg?v=394',
    alt: 'Woman and young child outside McLeod Ganj in Himachal Pradesh, India',
    pos: 'center 22%'
  },
  {
    id: 'dharamsala-gaddi-people',
    src: './assets/himachal-gaddi/gaddi-bg-2-dharamsala.jpg?v=394',
    alt: 'Gaddi people in Dharamsala, Himachal Pradesh carrying woven baskets of mountain greens',
    pos: 'center 34%'
  }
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
    const cacheKey = `fempowher_gaddi_himachal_i18n_v1_${code}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setTranslatedMap(JSON.parse(cached) || {});
        return;
      }
    } catch (e) {}

    const phrases = [
      'Traditional Pregnancy Diet & Herbal Care Among the Gaddi People',
      'Adapted for general readers from field research by Bindia Dutt and Snehlata Maheshwari (International Journal of Social Sciences Review, October 2023).',
      'This study interviewed 100 Gaddi women aged 40 and above in Kangra District, Himachal Pradesh (published October 2023)',
      '(traditional practices, diet, and healthcare access vary by household and may change over time).',
      'Who Are the Gaddi People?',
      'Hot and Cold Balance (Taseer) in Pregnancy',
      'Morning Sickness and Cooling Foods',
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

  // Exact LadakhOGAnthropologyStyle1 luminous white ink over deep crimson wash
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
      id: 'HimachalGaddiTraditionalPregnancyPage1',
      className: 'relative w-full min-h-full shrink-0 select-text overflow-x-clip',
      style: { backgroundColor: '#4A0A1E' }
    },
    // =========================================================================
    // ACT 1: LadakhOGAnthropologyStyle1 STAGGERED STICKY PHOTOGRAPHY STAGE
    // Deep crimson left margin (#4A0A1E) + Huge right-bleed hard-corner photos!
    // =========================================================================
    h(
      'section',
      { className: 'relative w-full', style: { backgroundColor: '#4A0A1E' } },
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
            // Deep Dark-Red Crimson Editorial Wash
            h('div', {
              className: 'absolute inset-0',
              style: {
                background:
                  'linear-gradient(180deg, rgba(64, 10, 28, 0.58) 0%, rgba(54, 10, 26, 0.50) 48%, rgba(44, 6, 20, 0.72) 100%)'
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
        // Standard FemPowHer Back Button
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
                color: '#FFD6EA',
                textShadow: '0 1px 4px rgba(24, 3, 10, 0.90), 0 2px 14px rgba(24, 3, 10, 0.72)'
              }
            },
            tr(
              'Adapted for general readers from field research by Bindia Dutt and Snehlata Maheshwari (International Journal of Social Sciences Review, October 2023).'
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
              tr('This study interviewed 100 Gaddi women aged 40 and above in Kangra District, Himachal Pradesh (published October 2023)')
            ),
            ' ',
            h(
              'span',
              {
                className: 'text-[11px] sm:text-xs font-semibold italic',
                style: { color: '#FFE4F0' }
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
              ' people are one of the largest indigenous hill communities, making up roughly 45.4% of the state’s Scheduled Tribe population. Historically known as seasonal pastoralists who migrate with their sheep flocks between lush alpine meadows in summer and lower valleys in winter, Gaddi families live across steep mountain slopes rich in wild medicinal flora.'
            ),
            h(
              'p',
              null,
              'Because remote hill villages can lie hours away from clinics and because doctors commonly advise avoiding unnecessary pharmaceutical drugs during pregnancy, older Gaddi women preserve deep practical knowledge of everyday kitchen foods and forest plants used to ease the discomforts of carrying a child.'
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
                'Across Gaddi households in Kangra District, pregnancy diet revolves around the traditional concept of ',
                h('strong', null, 'taseer'),
                ', the belief that every food, herb, and bodily condition carries an inherent "hot" or "cold" energetic quality independent of its physical cooking temperature. Rather than treating symptoms with pills, mothers and elders try to restore thermal balance through what a pregnant woman eats, drinks, or avoids.'
              ),
              h(
                'p',
                null,
                'Pregnancy itself is widely understood as a naturally warming state that raises internal body heat and shifts digestion. Early nausea and loss of appetite are therefore attributed to excess internal heat and answered with cooling liquids and mild fruits. Later in pregnancy, by contrast, swollen limbs and lower back pain are linked to internal coolness or physical weakness, prompting families to switch to warming spices, clarified butter, and heated herbal oil massages.'
              ),
              h(
                'p',
                null,
                'Because knowledge is passed down across generations of mothers and grandmothers, these dietary adjustments also act as a daily form of family care, signaling that a pregnant woman’s shifting body deserves attentive nourishment at every stage of her three trimesters.'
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
                src: './assets/himachal-gaddi/gaddi-side-family.jpg?v=394',
                alt: 'Gaddi woman in traditional wool dress and blue headscarf standing on a Himachal Pradesh hillside path with children and a white mountain dog',
                className: 'w-full h-auto block shadow-2xl border border-[#FEACEC]/35'
              })
            )
          )
        ),

        // =====================================================================
        // SECTION 3: MORNING SICKNESS AND COOLING FOODS
        // =====================================================================
        h(
          'article',
          { className: 'max-w-[920px] space-y-4 pt-6' },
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
              'Gaddi women view first-trimester morning sickness (nausea, vomiting, acid reflux, and loss of appetite) as a normal part of early pregnancy caused by rising heat inside the body. To calm that heat and offer a "cool-hearted" feeling that stays down easily without triggering vomiting, families serve light, cooling liquids rather than heavy meals.'
            ),
            h(
              'p',
              null,
              'The most commonly shared remedy is salted starchy water drained from cooked rice (called ',
              h('strong', null, 'lugdi'),
              ' or ',
              h('strong', null, 'maand'),
              '), alongside lemon water with a pinch of salt and sugar, fresh onion-and-mint juice, and sweet oranges. About one in ten mothers also sip a small quarter-glass of sour, salty, and sweet tamarind juice to cut through nausea and revive appetite.'
            ),
            h(
              'p',
              null,
              'Some households also prepare a small daily spoonful of homemade ',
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
              'As the baby grows during the second and third trimesters, Gaddi women turn to local Ayurvedic herbs, kitchen grains, and boiled herbal decoctions (',
              h('strong', null, 'kadha'),
              ') for three common discomforts: constipation, limb swelling, and back pain. For constipation, mothers often suck on a tiny quarter-piece of dried ',
              h('strong', null, 'harad'),
              ' fruit, eat green leafy ',
              h('strong', null, 'saag'),
              ' (spinach cooked with a few leaves of local ',
              h('strong', null, 'dudhli'),
              '), or choose light ',
              h('strong', null, 'moong dal'),
              '. Others steep a ',
              h('em', null, 'kadha'),
              ' of licorice root (',
              h('strong', null, 'mullathi'),
              ') and green cardamom (',
              h('strong', null, 'chotti elachi'),
              '), take a few ',
              h('strong', null, 'sanai'),
              ' leaves, or sip boiled ',
              h('em', null, 'ajwain'),
              ' water.'
            ),
            h(
              'p',
              null,
              'Swelling of the feet, ankles, and legs is attributed to coldness settling inside the body, so Gaddi households combine three approaches: serving warming herbal infusions such as cardamom-and-clove ',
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
              'For lower backache in late pregnancy, nearly half of interviewed women relied on roasted dry ginger (',
              h('strong', null, 'sonth'),
              ') cooked in generous clarified butter (',
              h('strong', null, 'deshi ghee'),
              ') to restore warmth and strength. Warm milk simmered with fenugreek seeds (',
              h('strong', null, 'methi doodh'),
              ') and a small boiled tea of the mountain herb ',
              h('strong', null, 'chora'),
              ' (',
              h('em', null, 'Angelica glauca'),
              ') are likewise used to ease muscle strain and dispel chill.'
            )
          ),

          // Hard-Corner Natural-Shape Ayurvedic Herbs Photograph Directly Below the Herbal Section
          h(
            'figure',
            { id: 'GaddiAyurvedicHerbsPhoto1', className: 'pt-3 space-y-2.5 max-w-[740px]' },
            h('img', {
              src: './assets/himachal-gaddi/ayurvedic-herbs.jpg?v=394',
              alt: 'Metal bowls filled with dried Ayurvedic herbs, harad fruits, roots, seeds, and spices',
              className: 'w-full h-auto block shadow-2xl border border-[#FEACEC]/35'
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
              'When specialists in nutrition, gynecology, and Ayurveda evaluated these Gaddi household practices alongside classical Ayurvedic texts, many traditions stood out as genuinely helpful. Hydrating fluids like salted rice water, lemon water, mint juice, and oranges help prevent dehydration during morning sickness; fiber-rich ',
              h('em', null, 'saag'),
              ', ',
              h('em', null, 'moong dal'),
              ', and ',
              h('em', null, 'harad'),
              ' support smooth digestion; warm herbal oil massages soothe tired swollen legs; and warming ',
              h('em', null, 'sonth'),
              ' or ',
              h('em', null, 'methi doodh'),
              ' can bring gentle comfort for mild aches.'
            ),
            h(
              'p',
              null,
              'At the same time, both medical and Ayurvedic reviewers flagged important safety limits. Eliminating everyday staple foods like rice, potatoes, and radish during pregnancy was judged unscientific and risks depriving a growing baby of needed energy and nutrients. Even more importantly, Ayurvedic texts explicitly caution against giving ',
              h('strong', null, 'ajwain'),
              ' water or heavy doses of ',
              h('em', null, 'ajwain'),
              ' during pregnancy because excess use may stimulate uterine contractions or risk miscarriage, while wild mountain herbs like ',
              h('em', null, 'chora'),
              ' and ',
              h('em', null, 'akashbel'),
              ' still lack modern clinical dosing data.'
            ),
            h(
              'p',
              null,
              'Understanding both the wisdom and the limits of traditional dietary care helps bridge mountain communities with modern prenatal clinics: gentle kitchen foods can offer daily comfort, while sudden or severe swelling of the hands and face, unstoppable vomiting, or sharp pain should always be checked promptly by a skilled doctor or midwife.'
            )
          )
        )
      )
    ),

    // =========================================================================
    // CLOSING EDITORIAL SECTION (Exact LadakhOGAnthropologyStyle1 #FFF5F8 Band)
    // Hard architectural lines, ZERO bubbles: Cultural & Herbal Terms Key + Full Citation!
    // =========================================================================
    h(
      'section',
      {
        className: 'relative z-20 w-full border-t-2 border-[#9F133A] px-6 sm:px-12 lg:px-16 py-12 space-y-10',
        style: { backgroundColor: '#FFF5F8', color: '#2B111A' }
      },
      // Cultural & Herbal Terms Key
      h(
        'div',
        { id: 'GaddiCulturalTermsKey1', className: 'max-w-5xl space-y-5' },
        h(
          'div',
          { className: 'border-b-2 border-[#9F133A] pb-2' },
          h(
            'h2',
            {
              className: 'text-xl sm:text-2xl font-black tracking-tight',
              style: { ...editorialFont, color: '#9F133A' }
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

      // Full Citation & Wikimedia Commons Credits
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
          'Dutt, Bindia, and Snehlata Maheshwari. "Traditional Dietary Practices Followed by Gaddi Tribe of Himachal Pradesh To Manage Major Discomforts and Complications Associated with Pregnancy." ',
          h('em', null, 'International Journal of Social Sciences Review'),
          ' 4, no. 2 (October 2023): 43-54. E-ISSN: 2807-8098. Department of Extension Education and Communication Management, College of Community Science, CSKHPKV, Palampur.'
        ),
        h(
          'div',
          { className: 'pt-2 text-[11px] leading-relaxed', style: { color: '#6E3B4B' } },
          h('strong', null, 'Photography (Wikimedia Commons): '),
          'Woman and Child - Outside McLeod Ganj - Himachal Pradesh - India (Adam Jones, CC BY-SA 2.0), Gaddi people, Dharamsala, HP (John Hill, CC BY-SA 4.0), Gaddi woman in traditional dress with children and dog (John Hill, CC BY-SA 4.0), and Ayurvedic herbs 02 (Vis M, CC BY-SA 4.0).'
        )
      )
    )
  );
}
