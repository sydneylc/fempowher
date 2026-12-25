/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import {
  MakingGifButtons1,
  renderSubpageBackButton
} from './PregnancyHomePage.js?v=429';
import { FlyerSTDstyleCartoonCaller1 } from './TrichomonasHomePage1.js?v=429';
import { consumePendingEducationSubPage } from './SmartSearchBtn1.js?v=429';
import {
  renderCervixPapScreenCartoonSvg,
  renderCleanWaterHydrationCartoonSvg,
  renderPartnerPillsCartoonSvg,
  renderPregnantLadyHeadingIcon,
  renderPrepPepShieldCartoonSvg,
  renderThreeMonthRetestCalendarSvg
} from './FlyerCartoonIllustrations.js?v=429';
import MyFamilyPlanningHomePage1 from './MyFamilyPlanningHomePage1.js?v=429';
import {
  renderFavoriteStarIcon,
  loadProfileFavoritesState,
  saveProfileFavoritesState
} from './YourProfileHomePage1.js?v=429';

const h = React.createElement;

function renderSpeakerIconSvg(color = '#9F133A') {
  return h(
    'svg',
    {
      viewBox: '0 0 24 24',
      width: 13,
      height: 13,
      fill: 'none',
      stroke: color,
      strokeWidth: 2.3,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: 'shrink-0'
    },
    h('polygon', { points: '11 5 6 9 2 9 2 15 6 15 11 19 11 5', fill: color }),
    h('path', { d: 'M15.54 8.46a5 5 0 0 1 0 7.07' }),
    h('path', { d: 'M19.07 4.93a10 10 0 0 1 0 14.14' })
  );
}

function renderForJustMeCartoonSvg() {
  return h(
    'svg',
    { viewBox: '0 0 100 100', className: 'w-24 h-24 select-none pointer-events-none' },
    h('circle', { cx: 26, cy: 42, r: 13, fill: '#231815' }),
    h('circle', { cx: 74, cy: 42, r: 13, fill: '#231815' }),
    h('circle', { cx: 50, cy: 36, r: 22, fill: '#231815' }),
    h('path', { d: 'M22 92 C22 71, 78 71, 78 92 Z', fill: '#DB2777' }),
    h('rect', { x: 44, y: 56, width: 12, height: 12, rx: 4, fill: '#8D5524' }),
    h('circle', { cx: 50, cy: 44, r: 18, fill: '#8D5524' }),
    h('circle', { cx: 43, cy: 43, r: 6, fill: 'none', stroke: '#F59E0B', strokeWidth: 2.5 }),
    h('circle', { cx: 57, cy: 43, r: 6, fill: 'none', stroke: '#F59E0B', strokeWidth: 2.5 }),
    h('line', { x1: 49, y1: 43, x2: 51, y2: 43, stroke: '#F59E0B', strokeWidth: 2.5 }),
    h('path', { d: 'M40 43 Q43 40 46 43', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('path', { d: 'M54 43 Q57 40 60 43', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('circle', { cx: 37, cy: 48, r: 2.8, fill: '#F472B6', opacity: 0.65 }),
    h('circle', { cx: 63, cy: 48, r: 2.8, fill: '#F472B6', opacity: 0.65 }),
    h('path', { d: 'M44 51 Q50 56 56 51', fill: 'none', stroke: '#FFFFFF', strokeWidth: 2.5, strokeLinecap: 'round' }),
    h('rect', { x: 64, y: 64, width: 20, height: 24, rx: 4, fill: '#FEF3C7', stroke: '#B45309', strokeWidth: 2.2 }),
    h('polygon', {
      points: '74,69 75.8,73 80,73.5 76.8,76.4 77.7,80.5 74,78.3 70.3,80.5 71.2,76.4 68,73.5 72.2,73',
      fill: '#F59E0B'
    })
  );
}

function renderForMeAndMyFamilyCartoonSvg() {
  return h(
    'svg',
    { viewBox: '0 0 100 100', className: 'w-24 h-24 select-none pointer-events-none' },
    h('circle', { cx: 50, cy: 36, r: 20, fill: '#9F133A' }),
    h('path', { d: 'M24 88 C24 64, 76 64, 76 88 Z', fill: '#4D7C5D' }),
    h('circle', { cx: 50, cy: 38, r: 14, fill: '#C68642' }),
    h('path', { d: 'M43 36 Q45 33 47 36', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('path', { d: 'M53 36 Q55 33 57 36', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('circle', { cx: 41, cy: 40, r: 2.3, fill: '#F43F5E', opacity: 0.55 }),
    h('circle', { cx: 59, cy: 40, r: 2.3, fill: '#F43F5E', opacity: 0.55 }),
    h('path', { d: 'M46 43 Q50 47 54 43', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('path', { d: 'M14 94 C14 77, 44 77, 44 94 Z', fill: '#FACC15' }),
    h('circle', { cx: 29, cy: 66, r: 11, fill: '#231815' }),
    h('circle', { cx: 29, cy: 68, r: 9.5, fill: '#8D5524' }),
    h('circle', { cx: 26, cy: 67, r: 1.3, fill: '#231815' }),
    h('circle', { cx: 32, cy: 67, r: 1.3, fill: '#231815' }),
    h('path', { d: 'M26 71 Q29 74 32 71', fill: 'none', stroke: '#231815', strokeWidth: 1.6, strokeLinecap: 'round' }),
    h('path', { d: 'M56 94 C56 77, 86 77, 86 94 Z', fill: '#38BDF8' }),
    h('circle', { cx: 71, cy: 66, r: 11, fill: '#231815' }),
    h('circle', { cx: 71, cy: 68, r: 9.5, fill: '#C68642' }),
    h('circle', { cx: 68, cy: 67, r: 1.3, fill: '#231815' }),
    h('circle', { cx: 74, cy: 67, r: 1.3, fill: '#231815' }),
    h('path', { d: 'M68 71 Q71 74 74 71', fill: 'none', stroke: '#231815', strokeWidth: 1.6, strokeLinecap: 'round' })
  );
}

function renderForMyElderYearsCartoonSvg() {
  return h(
    'svg',
    { viewBox: '0 0 100 100', className: 'w-24 h-24 select-none pointer-events-none' },
    h('circle', { cx: 50, cy: 19, r: 11, fill: '#D1D5DB', stroke: '#9CA3AF', strokeWidth: 1.5 }),
    h('circle', { cx: 50, cy: 40, r: 22, fill: '#E5E7EB', stroke: '#9CA3AF', strokeWidth: 1.5 }),
    h('path', { d: 'M22 92 C22 70, 78 70, 78 92 Z', fill: '#0F766E' }),
    h('circle', { cx: 42, cy: 71, r: 2.2, fill: '#FFFBEB' }),
    h('circle', { cx: 47, cy: 73, r: 2.2, fill: '#FFFBEB' }),
    h('circle', { cx: 53, cy: 73, r: 2.2, fill: '#FFFBEB' }),
    h('circle', { cx: 58, cy: 71, r: 2.2, fill: '#FFFBEB' }),
    h('circle', { cx: 50, cy: 46, r: 17, fill: '#A16638' }),
    h('path', { d: 'M33 40 Q42 28 50 33 Q58 28 67 40', fill: 'none', stroke: '#E5E7EB', strokeWidth: 6, strokeLinecap: 'round' }),
    h('path', { d: 'M41 45 Q44 42 47 45', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('path', { d: 'M53 45 Q56 42 59 45', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('circle', { cx: 38, cy: 50, r: 2.8, fill: '#F472B6', opacity: 0.6 }),
    h('circle', { cx: 62, cy: 50, r: 2.8, fill: '#F472B6', opacity: 0.6 }),
    h('path', { d: 'M44 53 Q50 58 56 53', fill: 'none', stroke: '#FFFFFF', strokeWidth: 2.3, strokeLinecap: 'round' }),
    h('circle', { cx: 72, cy: 28, r: 10, fill: '#FFFFFF', stroke: '#0D9488', strokeWidth: 2.2 }),
    h('path', {
      d: 'M72 34 C70 32, 66 29, 66 25.5 C66 23.5, 68 22, 69.8 22.5 C71 22.8, 71.7 23.8, 72 24.6 C72.3 23.8, 73 22.8, 74.2 22.5 C76 22, 78 23.5, 78 25.5 C78 29, 74 32, 72 34 Z',
      fill: '#F43F5E'
    })
  );
}

function renderJustLookingAnonCartoonSvg() {
  return h(
    'svg',
    { viewBox: '0 0 100 100', className: 'w-24 h-24 select-none pointer-events-none' },
    h('circle', { cx: 50, cy: 43, r: 23, fill: '#10B981' }),
    h('path', { d: 'M24 92 C24 68, 76 68, 76 92 Z', fill: '#FDBA74' }),
    h('path', { d: 'M31 66 Q50 76 69 66 L64 46 L36 46 Z', fill: '#10B981' }),
    h('circle', { cx: 50, cy: 45, r: 15.5, fill: '#C68642' }),
    h('circle', { cx: 44, cy: 44, r: 1.8, fill: '#231815' }),
    h('circle', { cx: 56, cy: 44, r: 1.8, fill: '#231815' }),
    h('circle', { cx: 40, cy: 48, r: 2.6, fill: '#F43F5E', opacity: 0.55 }),
    h('circle', { cx: 60, cy: 48, r: 2.6, fill: '#F43F5E', opacity: 0.55 }),
    h('path', { d: 'M46 51 Q50 54 54 51', fill: 'none', stroke: '#231815', strokeWidth: 2, strokeLinecap: 'round' }),
    h('circle', { cx: 70, cy: 26, r: 10.5, fill: '#FFFFFF', stroke: '#059669', strokeWidth: 2.2 }),
    h('path', {
      d: 'M70 33 L70 24 M70 27 C65 27, 65 21, 70 21 C70 24, 70 27, 70 27 M70 25 C75 25, 75 20, 70 20',
      fill: 'none',
      stroke: '#059669',
      strokeWidth: 2,
      strokeLinecap: 'round'
    })
  );
}

let lastSelectedFuturePath = null;

export function MyFutureHomePageButtons1({
  onBack,
  onSelectFuturePath = () => {},
  speakText = () => {},
  tr = (k, fb) => fb,
  t = {},
  lang = 'en',
  UserNameChoiceInsert1 = 'User'
}) {
  const [favState, setFavState] = useState(() =>
    loadProfileFavoritesState(UserNameChoiceInsert1)
  );

  const toggleFuturePathFavoriteStar = (pathId) => {
    const favKey = `my-future-${pathId}`;
    setFavState((prev) => {
      const nextFavs = { ...(prev.favTimestamps || {}) };
      if (nextFavs[favKey]) {
        delete nextFavs[favKey];
      } else {
        nextFavs[favKey] = Date.now();
        // Also ensure 'my-family-planning' ("My Future" in Your Profile Favorites) is starred if a path is starred
        if (!nextFavs['my-family-planning']) {
          nextFavs['my-family-planning'] = Date.now();
        }
      }
      const nextState = { ...prev, favTimestamps: nextFavs };
      saveProfileFavoritesState(UserNameChoiceInsert1, nextState);
      return nextState;
    });
  };

  const fourButtons = [
    {
      id: 'for-just-me',
      title: tr('myFutureBtnForJustMe', 'For Just Me'),
      boxBg: '#FFF8CC',
      boxBorder: '#D99B26',
      circleBg: '#FFFDF0',
      circleBorder: '#EAB308',
      titleColor: '#5C1328',
      listenBorder: '#D99B26',
      listenColor: '#9F133A',
      hasFavoriteStar: true,
      renderCartoon: renderForJustMeCartoonSvg
    },
    {
      id: 'for-me-and-my-family',
      title: tr('myFutureBtnForMeAndMyFamily', 'For Me & My Family'),
      boxBg: '#FFD8DF',
      boxBorder: '#E11D48',
      circleBg: '#FFF5F7',
      circleBorder: '#E11D48',
      titleColor: '#5C1328',
      listenBorder: '#E11D48',
      listenColor: '#9F133A',
      hasFavoriteStar: true,
      renderCartoon: renderForMeAndMyFamilyCartoonSvg
    },
    {
      id: 'for-my-elder-years',
      title: tr('myFutureBtnForMyElderYears', 'For My Elder Years'),
      boxBg: '#CCFBF1',
      boxBorder: '#0D9488',
      circleBg: '#F0FDFA',
      circleBorder: '#0D9488',
      titleColor: '#134E4A',
      listenBorder: '#0D9488',
      listenColor: '#0F766E',
      hasFavoriteStar: true,
      renderCartoon: renderForMyElderYearsCartoonSvg
    },
    {
      id: 'just-looking-anon',
      title: tr('myFutureBtnJustLookingAnon', 'Just Looking (Anon)'),
      boxBg: '#ECFCCB',
      boxBorder: '#65A30D',
      circleBg: '#F7FEE7',
      circleBorder: '#65A30D',
      titleColor: '#365314',
      listenBorder: '#65A30D',
      listenColor: '#3F6212',
      hasFavoriteStar: false,
      renderCartoon: renderJustLookingAnonCartoonSvg
    }
  ];

  const elements = [];
  fourButtons.forEach((btn, idx) => {
    const isFav = Boolean(
      favState.favTimestamps && favState.favTimestamps[`my-future-${btn.id}`]
    );
    elements.push(
      h(
        'div',
        {
          key: btn.id,
          id: `MyFutureSquare_${btn.id}`,
          role: 'button',
          tabIndex: 0,
          onClick: () => onSelectFuturePath(btn.id),
          onKeyDown: (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectFuturePath(btn.id);
            }
          },
          className:
            'relative w-56 h-60 rounded-[26px] p-4 flex flex-col items-center justify-between shadow-sm cursor-pointer transition-transform duration-150 hover:-translate-y-1 active:scale-95 shrink-0',
          style: {
            backgroundColor: btn.boxBg,
            border: `3px solid ${btn.boxBorder}`
          }
        },
        btn.hasFavoriteStar &&
          h(
            'div',
            {
              className: 'absolute top-2.5 right-2.5 z-10',
              onClick: (e) => e.stopPropagation()
            },
            renderFavoriteStarIcon(isFav, () => toggleFuturePathFavoriteStar(btn.id))
          ),
        h(
          'div',
          {
            className: 'w-28 h-28 rounded-full flex items-center justify-center relative overflow-hidden shrink-0',
            style: {
              backgroundColor: btn.circleBg,
              border: `3px solid ${btn.circleBorder}`
            }
          },
          btn.renderCartoon()
        ),
        h(
          'span',
          {
            className: 'text-base font-black text-center leading-tight px-1',
            style: { color: btn.titleColor }
          },
          btn.title
        ),
        h(
          'button',
          {
            type: 'button',
            onClick: (e) => {
              e.stopPropagation();
              speakText(btn.title, `my-future-listen-${btn.id}`);
            },
            className:
              'px-3.5 py-0.5 rounded-full bg-white/95 text-[11px] font-extrabold inline-flex items-center gap-1.5 shadow-xs hover:bg-white cursor-pointer',
            style: {
              border: `1.5px solid ${btn.listenBorder}`,
              color: btn.listenColor
            }
          },
          renderSpeakerIconSvg(btn.listenColor),
          h('span', null, tr('listenBtnShort', 'Listen'))
        )
      )
    );

    // Straight connecting line between buttons (NO round bubble/dot!)
    if (idx < fourButtons.length - 1) {
      elements.push(
        h(
          'div',
          {
            key: `connector-desktop-${idx}`,
            className: 'hidden lg:flex items-center justify-center w-8 shrink-0',
            'aria-hidden': 'true'
          },
          h('div', {
            className: 'w-full h-[3px] rounded-full',
            style: { backgroundColor: '#9F133A' }
          })
        ),
        h(
          'div',
          {
            key: `connector-mobile-${idx}`,
            className: 'flex lg:hidden items-center justify-center h-6 shrink-0',
            'aria-hidden': 'true'
          },
          h('div', {
            className: 'h-full w-[3px] rounded-full',
            style: { backgroundColor: '#9F133A' }
          })
        )
      );
    }
  });

  return h(
    'div',
    {
      id: 'MyFutureHomePageButtons1',
      'data-piece-name': 'MyFutureHomePageButtons1',
      className: 'min-h-full flex-1 w-full shrink-0 bg-white flex flex-col overflow-x-hidden px-4 sm:px-6 pt-3 pb-6'
    },
    // Top Header Bar (No outer enclosing bubble!)
    h(
      'div',
      { className: 'max-w-5xl w-full mx-auto shrink-0' },
      renderSubpageBackButton(onBack, t, lang),
      h(
        'h1',
        {
          className: 'text-2xl sm:text-3xl font-black text-center mt-0.5',
          style: { color: '#9F133A' }
        },
        tr('eduBtnFamilyPlanning', 'My Future')
      )
    ),
    // Centered Main Area: Vertically & Horizontally Centered in Horizontal View, Naturally Centered in Vertical View
    h(
      'div',
      {
        className: 'flex-1 w-full max-w-6xl mx-auto flex items-center justify-center py-6 lg:py-0 lg:min-h-[62vh]'
      },
      h(
        'div',
        {
          className: 'flex flex-col lg:flex-row items-center justify-center gap-0'
        },
        elements
      )
    )
  );
}

export default function FamilyPlanningHomePage1({
  onBack,
  onNavigateEducationPage = null,
  UserNameChoiceInsert1 = 'User',
  UserLanguageChoice1 = null,
  lang = 'en',
  t = {},
  speakingId = null,
  speakText = () => {},
  onShowNearestClinic = () => {}
}) {
  const initialSubPage = consumePendingEducationSubPage();
  const [activeSubPage, setActiveSubPage] = useState(() => initialSubPage);
  const [selectedFuturePath, setSelectedFuturePathState] = useState(() =>
    initialSubPage ? 'for-me-and-my-family' : lastSelectedFuturePath
  );
  const setSelectedFuturePath = (nextPath) => {
    lastSelectedFuturePath = nextPath;
    setSelectedFuturePathState(nextPath);
  };

  const tr = (key, fallback) => {
    if (UserLanguageChoice1 && typeof UserLanguageChoice1.translate === 'function') {
      return UserLanguageChoice1.translate(key, t[key] || fallback);
    }
    return t[key] || fallback;
  };

  // 6 Full-Width MakingGifButtons1 First-Person Family Planning Buttons with animated GIFs & distinct solid shades!
  const familyPlanningButtons = [
    {
      id: 'fp-my-family-planning',
      label: tr('fpBtnMyFamilyPlanning', 'My Family Planning'),
      gifSrc: './assets/fp-my-family-planning.gif?v=429',
      imgClassName:
        'h-[118%] sm:h-[126%] w-auto max-w-none object-contain select-none pointer-events-none',
      imgStyle: {
        marginLeft: '-48px',
        marginRight: '-48px'
      },
      backgroundStyle: {
        backgroundColor: '#F8A6C2',
        border: 'none'
      },
      textStyle: {
        color: '#880E36',
        textShadow: '0 1px 10px rgba(255, 245, 250, 0.95)'
      }
    },
    {
      id: 'fp-contraception-for-me',
      label: tr('fpBtnContraceptionForMe', 'My Birth Control & Contraception Options'),
      targetPage: 'ForMeHomePage',
      gifSrc: './assets/fp-contraception-for-me.gif?v=429',
      imgClassName:
        'h-[110%] sm:h-[116%] w-auto max-w-none object-contain select-none pointer-events-none',
      imgStyle: {
        marginLeft: '-48px',
        marginRight: '-48px',
        transform: 'translateY(11%)'
      },
      backgroundStyle: {
        backgroundColor: '#EC769E',
        border: 'none'
      },
      textStyle: {
        color: '#6E0926',
        textShadow: '0 1px 10px rgba(255, 240, 246, 0.95)'
      }
    },
    {
      id: 'fp-emergency-contraception',
      label: tr('fpBtnEmergencyContraception', 'Emergency Contraceptions & Options'),
      gifSrc: './assets/fp-emergency-contraception.gif?v=429',
      imgClassName:
        'h-[118%] sm:h-[126%] w-auto max-w-none object-contain select-none pointer-events-none',
      imgStyle: {
        marginLeft: '-48px',
        marginRight: '-48px'
      },
      backgroundStyle: {
        backgroundColor: '#DC4C7E',
        border: 'none'
      },
      textStyle: {
        color: '#FFFFFF',
        textShadow: '0 2px 10px rgba(96, 8, 44, 0.72)'
      }
    },
    {
      id: 'fp-healthy-pregnancy-spacing',
      label: tr('fpBtnPregnancySpacing', 'Healthy Spacing Between Pregnancies'),
      gifSrc: './assets/fp-healthy-pregnancy-spacing.gif?v=429',
      imgClassName:
        'h-[112%] sm:h-[118%] w-auto max-w-none object-contain select-none pointer-events-none',
      imgStyle: {
        marginLeft: '-48px',
        marginRight: '-48px',
        transform: 'translateY(8%)'
      },
      backgroundStyle: {
        backgroundColor: '#C22458',
        border: 'none'
      },
      textStyle: {
        color: '#FFFFFF',
        textShadow: '0 2px 10px rgba(84, 6, 36, 0.75)'
      }
    },
    {
      id: 'fp-preconception',
      label: tr('eduBtnPreConception', 'Pre-Conception (Planning for a Baby)'),
      targetPage: 'PreConceptionHomePage',
      gifSrc: './assets/fp-preconception.gif?v=429',
      imgClassName:
        'h-[118%] sm:h-[126%] w-auto max-w-none object-contain select-none pointer-events-none',
      imgStyle: {
        marginLeft: '-48px',
        marginRight: '-48px'
      },
      backgroundStyle: {
        backgroundColor: '#9E143A',
        border: 'none'
      },
      textStyle: {
        color: '#FFFFFF',
        textShadow: '0 2px 10px rgba(56, 4, 22, 0.78)'
      }
    },
    {
      id: 'fp-for-loved-one',
      label: tr('eduBtnForLovedOne', 'For a Loved One (Supporting a Partner, Sister, or Friend)'),
      targetPage: 'ForALovedOneHomePage',
      gifSrc: './assets/fp-for-loved-one-card.gif?v=429',
      fallbackGifSrc: './assets/fp-for-loved-one.gif?v=429',
      imgClassName:
        'h-[112%] sm:h-[118%] w-auto max-w-none object-contain select-none pointer-events-none',
      imgStyle: {
        marginLeft: '-48px',
        marginRight: '-48px',
        transform: 'translateY(8%)'
      },
      backgroundStyle: {
        backgroundColor: '#6E0926',
        border: 'none'
      },
      textStyle: {
        color: '#FFFFFF',
        textShadow: '0 2px 10px rgba(28, 2, 10, 0.82)'
      }
    }
  ];

  const subPageConfigs = {
    'fp-contraception-for-me': {
      pageId: 'ForMeHomePage',
      title: tr('fpBtnContraceptionForMe', 'My Birth Control & Contraception Options'),
      gifSrc: './assets/fp-contraception-for-me.gif?v=429',
      bgGradient: 'linear-gradient(180deg, #7C3AED 0%, #5B21B6 100%)',
      bgColor: '#6D28D9',
      titleTintColor: '#EDE9FE',
      sections: [
        {
          id: 'larc-iud-implant',
          heading: 'Long-Acting Reversible Contraception (IUD & Arm Implant — Over 99% Effective)',
          stickerLabel: 'PAP & HPV SCREENING',
          graphicRenderer: (sticker) => renderCervixPapScreenCartoonSvg(sticker),
          body:
            'Hormonal and Copper IUDs (Intrauterine Devices placed gently in the uterus at a clinic) and the contraceptive arm implant (a tiny flexible rod under the skin of the upper arm) are over 99% effective for 3 to 10 years, require no daily reminders, and your natural fertility returns immediately as soon as you ask a provider to remove them.'
        },
        {
          id: 'pills-patch-ring-injection',
          heading: 'Birth Control Pills, Vaginal Ring, Patch & 3-Month Injection',
          stickerLabel: 'TREAT BOTH PARTNERS',
          graphicRenderer: (sticker) => renderPartnerPillsCartoonSvg(sticker),
          body:
            'Birth control pills (taken once a day), the contraceptive vaginal ring (placed for 3 weeks), the weekly skin patch, and the 3-month contraceptive injection (Depo-Provera) use safe hormones to prevent ovulation so no egg is released. They can also make periods lighter, more regular, and less painful.'
        },
        {
          id: 'condoms-dual-protection',
          heading: 'External & Internal Condoms: The Only Birth Control That Also Stops STDs',
          stickerLabel: 'PrEP & PEP PREVENTION',
          graphicRenderer: (sticker) => renderPrepPepShieldCartoonSvg(sticker),
          body:
            'While IUDs, implants, pills, and injections are wonderful at preventing pregnancy, only external (male) condoms and internal (female) condoms protect you from both pregnancy and Sexually Transmitted Diseases (STDs) like HIV, Chlamydia, and Gonorrhea.'
        }
      ]
    },
    'fp-emergency-contraception': {
      pageId: 'EmergencyContraceptionHomePage1',
      title: tr('fpBtnEmergencyContraception', 'Emergency Contraceptions & Options'),
      gifSrc: './assets/fp-emergency-contraception.gif?v=429',
      bgGradient: 'linear-gradient(180deg, #E11D48 0%, #BE123C 100%)',
      bgColor: '#D41742',
      titleTintColor: '#FFC9D6',
      sections: [
        {
          id: 'what-is-ec',
          heading: 'What Is Emergency Contraception and How Does It Work?',
          stickerLabel: 'TREAT BOTH PARTNERS',
          graphicRenderer: (sticker) => renderPartnerPillsCartoonSvg(sticker),
          body:
            'Emergency contraception prevents pregnancy after unprotected sex, a broken or slipped condom, missed birth control pills, or sexual assault. Emergency contraceptive pills (levonorgestrel or ulipristal acetate) work by temporarily delaying ovulation so an egg is not released to meet sperm. They are not abortion pills and will not harm an existing established pregnancy.'
        },
        {
          id: 'timing-window',
          heading: 'The 72-Hour to 5-Day Window (The Sooner You Take It, the Better)',
          body:
            'Over-the-counter levonorgestrel morning-after pills work best when taken within 72 hours (3 days) of unprotected sex, and prescription ulipristal acetate pills work for up to 120 hours (5 days). The most effective emergency contraception of all (over 99% effective) is having a Copper IUD or hormonal IUD inserted at a clinic within 5 days of unprotected sex, which also gives you years of ongoing birth control.'
        }
      ]
    },
    'fp-healthy-pregnancy-spacing': {
      pageId: 'HealthyPregnancySpacingHomePage1',
      title: tr('fpBtnPregnancySpacing', 'Healthy Spacing Between Pregnancies'),
      gifSrc: './assets/fp-healthy-pregnancy-spacing.gif?v=429',
      bgGradient: 'linear-gradient(180deg, #0D9488 0%, #0F766E 100%)',
      bgColor: '#0E857B',
      titleTintColor: '#CCFBF1',
      sections: [
        {
          id: 'why-spacing-matters',
          heading: 'Why Giving Your Body 18 to 24 Months Between Birth and the Next Pregnancy Matters',
          headingIcon: renderPregnantLadyHeadingIcon('#CCFBF1'),
          stickerLabel: 'RE-TEST IN 3 MONTHS',
          stickerInnerTop: '18-24',
          stickerInnerBottom: 'MONTHS',
          graphicRenderer: (sticker, topTxt, botTxt) =>
            renderThreeMonthRetestCalendarSvg(sticker, topTxt, botTxt),
          body:
            'The World Health Organization and obstetricians recommend waiting at least 18 to 24 months after giving birth before getting pregnant again (and at least 6 months after a Cesarean section for the uterine scar to strengthen). Healthy spacing gives your body time to rebuild iron, folate, and calcium stores, lowers the risk of preterm birth and low birth weight, and protects maternal survival.'
        }
      ]
    },
    'fp-for-loved-one': {
      pageId: 'ForALovedOneHomePage',
      title: tr('eduBtnForLovedOne', 'For a Loved One (Supporting a Partner, Sister, or Friend)'),
      gifSrc: './assets/fp-for-loved-one.gif?v=429',
      bgGradient: 'linear-gradient(180deg, #7C3AED 0%, #5B21B6 100%)',
      bgColor: '#6D28D9',
      titleTintColor: '#EDE9FE',
      sections: [
        {
          id: 'supporting-pregnant-loved-one',
          heading: 'Supporting a Pregnant Partner, Daughter, Sister, or Friend (Knowing the Warning Signs)',
          headingIcon: renderPregnantLadyHeadingIcon('#EDE9FE'),
          stickerLabel: 'TREAT BOTH PARTNERS',
          graphicRenderer: (sticker) => renderPartnerPillsCartoonSvg(sticker),
          body:
            'When someone you love is pregnant, planning a pregnancy, or recovering after childbirth, your gentle support can save her life. Accompany her to prenatal checkups, help her rest and eat iron-rich foods, and know the urgent maternal red flags: never wait more than 12 hours in active labor before reaching a hospital, and seek emergency care immediately if she experiences vaginal bleeding, severe headache, blurred vision, high fever, or sudden swelling of the face and hands.'
        },
        {
          id: 'supporting-daughters-and-elders',
          heading: 'Caring Across Generations: Daughters (8–20) & Mothers or Grandmothers (50+)',
          stickerLabel: 'PAP & HPV SCREENING',
          graphicRenderer: (sticker) => renderCervixPapScreenCartoonSvg(sticker),
          body:
            'For younger daughters and sisters (ages 8–20), reassure her before her first period so she knows menstruation is healthy and normal, and seek care if she has debilitating cramps or heavy bleeding causing dizziness and anemia. For mothers, aunties, and grandmothers (50+ after menopause), remember that even a single drop of vaginal bleeding or spotting after menopause is an urgent medical sign that needs an OB/GYN checkup right away.'
        },
        {
          id: 'listening-without-judgment',
          heading: 'How to Listen Without Judgment and Help Her Reach a Safe Haven or Clinic',
          stickerLabel: 'DRINK CLEAN WATER',
          graphicRenderer: (sticker) => renderCleanWaterHydrationCartoonSvg(sticker),
          body:
            'Many women and girls hide reproductive pain, unplanned pregnancy concerns, or domestic coercion out of modesty, stigma, or fear of burdening the family. Ask your loved one gently how she is feeling, press "Listen Aloud" in FemPowHer so she can hear any health guide in her own spoken language, and offer to walk or ride with her to a confidential OB/GYN clinic or 24/7 Women’s Safe Haven on the FemPowHer map.'
        }
      ]
    }
  };

  if (activeSubPage === 'fp-my-family-planning') {
    return h(MyFamilyPlanningHomePage1, {
      onBack: () => setActiveSubPage(null),
      UserLanguageChoice1,
      lang,
      t,
      speakingId,
      speakText,
      onShowNearestClinic
    });
  }

  if (activeSubPage && subPageConfigs[activeSubPage]) {
    const cfg = subPageConfigs[activeSubPage];
    return FlyerSTDstyleCartoonCaller1({
      pageId: cfg.pageId,
      title: cfg.title,
      gifSrc: cfg.gifSrc || null,
      bgGradient: cfg.bgGradient,
      bgColor: cfg.bgColor,
      titleTintColor: cfg.titleTintColor,
      sections: cfg.sections,
      onBack: () => setActiveSubPage(null),
      onShowNearestClinic,
      speakingId,
      speakText,
      UserLanguageChoice1,
      lang,
      t
    });
  }

  if (!selectedFuturePath) {
    return h(MyFutureHomePageButtons1, {
      onBack: () => {
        lastSelectedFuturePath = null;
        if (typeof onBack === 'function') onBack();
      },
      onSelectFuturePath: (pathId) => setSelectedFuturePath(pathId),
      speakText,
      tr,
      t,
      lang,
      UserNameChoiceInsert1
    });
  }

  if (selectedFuturePath !== 'for-me-and-my-family') {
    const selectedTitleMap = {
      'for-just-me': tr('myFutureBtnForJustMe', 'For Just Me'),
      'for-my-elder-years': tr('myFutureBtnForMyElderYears', 'For My Elder Years'),
      'just-looking-anon': tr('myFutureBtnJustLookingAnon', 'Just Looking (Anon)')
    };
    return h(
      'div',
      {
        id: `MyFuturePath_${selectedFuturePath}`,
        className: 'min-h-full w-full shrink-0 bg-white flex flex-col p-4 sm:p-6'
      },
      h(
        'div',
        { className: 'max-w-3xl w-full mx-auto' },
        renderSubpageBackButton(() => setSelectedFuturePath(null), t, lang),
        h(
          'h1',
          {
            className: 'text-2xl sm:text-3xl font-extrabold text-center mt-4',
            style: { color: '#9F133A' }
          },
          selectedTitleMap[selectedFuturePath] || tr('eduBtnFamilyPlanning', 'My Future')
        )
      )
    );
  }

  return h(
    'div',
    {
      id: 'FamilyPlanningHomePage1',
      className: 'min-h-full w-full shrink-0 bg-white flex flex-col overflow-x-hidden'
    },
    h(
      'div',
      { className: 'w-full px-4 sm:px-6 pt-3 pb-2 shrink-0 bg-white' },
      h(
        'div',
        { className: 'max-w-5xl w-full mx-auto' },
        renderSubpageBackButton(() => setSelectedFuturePath(null), t, lang),
        h(
          'h1',
          {
            className: 'text-2xl sm:text-3xl font-extrabold text-center mt-0.5',
            style: { color: '#9F133A' }
          },
          tr('myFutureBtnForMeAndMyFamily', 'For Me & My Family')
        )
      )
    ),
    h(MakingGifButtons1, {
      sections: familyPlanningButtons,
      onSelectSection: (sec) => {
        if (sec.targetPage && onNavigateEducationPage) {
          onNavigateEducationPage(sec.targetPage);
        } else if (sec.id) {
          setActiveSubPage(sec.id);
        }
      }
    })
  );
}
