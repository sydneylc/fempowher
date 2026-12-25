/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import { isRtlLanguage } from '../data/translations.js?v=429';
import {
  renderGearHeartIcon,
  isAnonymousCycleUser
} from '../data/cycleCalendarData.js?v=429';

const h = React.createElement;

// Option 1 Custom Cartoon Neon-Pink Padlock with Heart Keyhole (No emojis!)
export function renderNeonPinkHeartLockIcon(size = 22) {
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 100 100',
      fill: 'none',
      xmlns: 'http://www.w3.org/2000/svg',
      'aria-hidden': 'true',
      className: 'shrink-0 inline-block',
      style: {
        filter: 'drop-shadow(0 0 4px rgba(255, 30, 142, 0.55))'
      }
    },
    // Outer U-shackle arch in pastel pink with bold black cartoon outline
    h('path', {
      d: 'M31 44 V29 C31 17.5 40 10 50 10 C60 10 69 17.5 69 29 V44 H59 V29 C59 23 55 19.5 50 19.5 C45 19.5 41 23 41 29 V44 Z',
      fill: '#FFD1EC',
      stroke: '#000000',
      strokeWidth: '5.5',
      strokeLinejoin: 'round'
    }),
    // Chubby cartoon neon-pink padlock body
    h('rect', {
      x: '18',
      y: '39',
      width: '64',
      height: '51',
      rx: '16',
      fill: '#FF1E8E',
      stroke: '#000000',
      strokeWidth: '5.5'
    }),
    // Inner bright neon pink highlight body
    h('rect', {
      x: '22.5',
      y: '43.5',
      width: '55',
      height: '42',
      rx: '12',
      fill: '#FF3FA4'
    }),
    // Cartoon glossy white shine pill + dot on top-left
    h('rect', {
      x: '27',
      y: '47.5',
      width: '15',
      height: '5',
      rx: '2.5',
      fill: '#FFFFFF'
    }),
    h('circle', {
      cx: '46.5',
      cy: '50',
      r: '2.5',
      fill: '#FFFFFF'
    }),
    // Keyhole slot below heart
    h('rect', {
      x: '47',
      y: '66',
      width: '6',
      height: '13',
      rx: '3',
      fill: '#111111'
    }),
    // Center Heart Keyhole with white rim + black heart center (exact Option 1 design!)
    h('path', {
      d: 'M50 70.5 C50 70.5 39.5 63.5 39.5 57.2 C39.5 53.6 42.3 51.2 45.5 51.2 C47.5 51.2 49.1 52.3 50 53.8 C50.9 52.3 52.5 51.2 54.5 51.2 C57.7 51.2 60.5 53.6 60.5 57.2 C60.5 63.5 50 70.5 50 70.5 Z',
      fill: '#111111',
      stroke: '#FFFFFF',
      strokeWidth: '2.4',
      strokeLinejoin: 'round'
    })
  );
}

// Clickable Star SVG that turns bright yellow (#FACC15) when favorited
export function renderFavoriteStarIcon(isFavorited, onClickStar) {
  return h(
    'span',
    {
      role: 'button',
      tabIndex: 0,
      onClick: (e) => {
        e.stopPropagation();
        onClickStar();
      },
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          onClickStar();
        }
      },
      title: isFavorited ? 'Unfavorite' : 'Favorite (Move to top)',
      className:
        'inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-black/5 transition-transform active:scale-90 cursor-pointer shrink-0'
    },
    h(
      'svg',
      {
        width: 24,
        height: 24,
        viewBox: '0 0 24 24',
        fill: isFavorited ? '#FACC15' : '#FFFFFF',
        stroke: isFavorited ? '#B45309' : '#6B7280',
        strokeWidth: '2',
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      },
      h('polygon', {
        points:
          '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'
      })
    )
  );
}

// ============================================================================
// Helper: Load & save user's Favorites star order
// ============================================================================
export function loadProfileFavoritesState(usernameKey) {
  const defaultState = {
    favTimestamps: {}, // itemId -> timestamp when favorited (so favorited items rise to top)
    docFavTimestamps: {} // docCategoryId -> timestamp when favorited
  };
  if (isAnonymousCycleUser(usernameKey)) {
    return defaultState;
  }
  try {
    const cleanUser = String(usernameKey).trim().toLowerCase();
    const raw = localStorage.getItem(`fempowher_profile_favs_v1_${cleanUser}`);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      favTimestamps: (parsed && parsed.favTimestamps) || {},
      docFavTimestamps: (parsed && parsed.docFavTimestamps) || {}
    };
  } catch (_) {
    return defaultState;
  }
}

export function saveProfileFavoritesState(usernameKey, stateObj) {
  if (isAnonymousCycleUser(usernameKey)) return;
  try {
    const cleanUser = String(usernameKey).trim().toLowerCase();
    localStorage.setItem(`fempowher_profile_favs_v1_${cleanUser}`, JSON.stringify(stateObj));
  } catch (_) {}
}

export default function YourProfileHomePage1({
  UserNameChoiceInsert1 = 'User',
  UserLanguageChoice1 = null,
  lang = 'en',
  t = {},
  writtenLanguage = 'English',
  handleGlobalLanguageChange = () => {},
  ageGroup = '20-25',
  setAgeGroup = () => {},
  AGE_GROUPS = [],
  userNationVariable1 = 'Your Country',
  onBackToMap = () => {},
  onOpenCycleCalendarFromProfile = () => {},
  onOpenFamilyPlanningFromProfile = () => {}
}) {
  const tr = (key, fallback) => {
    if (UserLanguageChoice1 && typeof UserLanguageChoice1.translate === 'function') {
      return UserLanguageChoice1.translate(key, t[key] || fallback);
    }
    return t[key] || fallback;
  };
  const isRtl = isRtlLanguage(lang, writtenLanguage);

  // Sub-page inside Your Profile:
  // - 'main' (Default 2 bubbles view: Profile/Settings + Favorites)
  // - 'GeneralSettingsHomePage1' (Opened by the big Gear-Heart Settings button in the top bubble)
  // NOTE: Health Documents (password gate, vault space & profile bubble) is parked for a future
  // release in `src/later/HealthDocumentsSectionLater.js` (and branch `later/health-documents`).
  const [profileSubPage, setProfileSubPage] = useState('main');

  // Favorites star state (persisted for logged-in user, session-only for anonymous)
  const [favState, setFavState] = useState(() =>
    loadProfileFavoritesState(UserNameChoiceInsert1)
  );

  const toggleMainFavoriteStar = (itemId) => {
    setFavState((prev) => {
      const nextFavs = { ...(prev.favTimestamps || {}) };
      if (nextFavs[itemId]) {
        delete nextFavs[itemId];
      } else {
        nextFavs[itemId] = Date.now();
      }
      const nextState = { ...prev, favTimestamps: nextFavs };
      saveProfileFavoritesState(UserNameChoiceInsert1, nextState);
      return nextState;
    });
  };

  // ==========================================================================
  // 1. SUB-PAGE: GeneralSettingsHomePage1 (Opened from the big Settings button)
  // ==========================================================================
  if (profileSubPage === 'GeneralSettingsHomePage1') {
    return h(
      'div',
      {
        id: 'GeneralSettingsHomePage1',
        dir: isRtl ? 'rtl' : 'ltr',
        className: 'max-w-xl w-full mx-auto p-4 sm:p-6 space-y-5 select-none'
      },
      h(
        'div',
        {
          className: 'bg-white rounded-3xl p-6 border-[2.5px] border-black shadow-md space-y-5'
        },
        // Header with Back button to Your Profile
        h(
          'div',
          { className: 'flex items-center justify-between gap-3 flex-wrap border-b-2 border-black pb-4' },
          h(
            'div',
            { className: 'flex items-center gap-3' },
            renderGearHeartIcon(h, 40, '#000000', '#CF366C'),
            h(
              'div',
              null,
              h(
                'div',
                { className: 'text-xs font-extrabold uppercase tracking-wider text-black/70' },
                `${UserNameChoiceInsert1} • FemPowHer`
              ),
              h(
                'h2',
                { className: 'text-xl sm:text-2xl font-black text-[#9F133A]' },
                tr('generalSettingsPageTitle', 'General Settings')
              )
            )
          ),
          h(
            'button',
            {
              type: 'button',
              onClick: () => setProfileSubPage('main'),
              className:
                'px-3.5 py-1.5 rounded-xl border-2 border-black bg-[#FFF0FA] hover:bg-[#FCE4F4] text-xs sm:text-sm font-black text-[#9F133A] cursor-pointer'
            },
            `${isRtl ? '→' : '←'} ${tr('backToProfileBtn', 'Back to Your Profile')}`
          )
        ),

        // Setting 1: Written Language
        h(
          'div',
          { className: 'p-4 rounded-2xl border-2 border-black bg-[#FFF9FC] space-y-2' },
          h(
            'label',
            { className: 'block text-xs sm:text-sm font-black uppercase text-[#9F133A]' },
            t.languageLabel || tr('writtenLanguageSettingLabel', 'Written Language')
          ),
          h('input', {
            type: 'text',
            list: 'main-world-languages-datalist',
            value: writtenLanguage,
            onChange: (e) => handleGlobalLanguageChange(e.target.value),
            placeholder: t.selectLanguagePlaceholder || 'Select or type language...',
            className:
              'w-full px-4 py-3 rounded-xl border-2 border-black outline-none text-sm sm:text-base font-extrabold bg-white text-[#9F133A]'
          })
        ),

        // Setting 2: Age Group
        AGE_GROUPS &&
          AGE_GROUPS.length > 0 &&
          h(
            'div',
            { className: 'p-4 rounded-2xl border-2 border-black bg-[#FFF9FC] space-y-2' },
            h(
              'label',
              { className: 'block text-xs sm:text-sm font-black uppercase text-[#9F133A]' },
              tr('ageGroupSettingLabel', 'Age Group')
            ),
            h(
              'div',
              { className: 'flex flex-wrap gap-2' },
              AGE_GROUPS.map((ag) => {
                const active = ageGroup === ag.id;
                return h(
                  'button',
                  {
                    key: ag.id,
                    type: 'button',
                    onClick: () => setAgeGroup(ag.id),
                    className:
                      'px-3.5 py-1.5 rounded-xl border-2 border-black text-xs sm:text-sm font-black cursor-pointer transition-transform active:scale-95',
                    style: {
                      backgroundColor: active ? '#9F133A' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#000000'
                    }
                  },
                  ag.label
                );
              })
            )
          ),

        // Setting 3: Current Profile Summary
        h(
          'div',
          { className: 'p-4 rounded-2xl border-2 border-black bg-white space-y-1.5' },
          h(
            'div',
            { className: 'text-xs sm:text-sm font-black text-[#9F133A]' },
            tr('activeAccountSummaryHeader', 'Active Profile & Location')
          ),
          h(
            'p',
            { className: 'text-xs sm:text-sm font-bold text-black/85' },
            `${tr('usernameLabel', 'Username')}: ${UserNameChoiceInsert1}`
          ),
          h(
            'p',
            { className: 'text-xs sm:text-sm font-bold text-black/85' },
            `${tr('countryRegionLabel', 'Current Country / Region')}: ${userNationVariable1}`
          )
        )
      )
    );
  }

  // ==========================================================================
  // DEFAULT PROFILE VIEW: 2 Main Bubbles
  // 1. Existing Bubble (without 100% local-first privacy text) + Big Gear-Heart "Settings" button
  // 2. "{UserNameChoiceInsert1} Favorites" Bubble (with Yellow-Star Rise-to-Top buttons + 2 extra section titles)
  // (Health Documents Bubble is parked in src/later/HealthDocumentsSectionLater.js for a future release)
  // ==========================================================================
  const rawFavoriteButtons = [
    {
      id: 'my-cycle-calendar',
      label: tr('favBtnMyCycleCalendar', 'My Cycle Calendar'),
      // Styled in warm golden-orange matching the top button in the user's hand-drawn sketch!
      borderHex: '#F59E0B',
      bgHex: '#FFFBEB',
      textHex: '#D97706',
      onClickButton: () => {
        if (typeof onOpenCycleCalendarFromProfile === 'function') {
          onOpenCycleCalendarFromProfile();
        }
      }
    },
    {
      id: 'my-fertility-wheel',
      label: tr('favBtnMyFertilityWheel', 'My Fertility Wheel'),
      // Styled in berry-pink matching the second button in the user's hand-drawn sketch!
      // Does NOT navigate anywhere yet as requested ("the my fertility shouldnt go anywhere yet as i havent fixed it")
      borderHex: '#CF366C',
      bgHex: '#FFF5FA',
      textHex: '#9F133A',
      onClickButton: () => {}
    },
    {
      id: 'my-family-planning',
      label: tr('favBtnMyFamilyPlanning', 'My Future'),
      // Styled in deep berry-crimson matching the third button in the user's hand-drawn sketch!
      borderHex: '#9F133A',
      bgHex: '#FFF0F6',
      textHex: '#880E32',
      onClickButton: () => {
        if (typeof onOpenFamilyPlanningFromProfile === 'function') {
          onOpenFamilyPlanningFromProfile();
        }
      }
    }
  ];

  // Sort vertically so any button whose star is clicked turns yellow and rises to the top!
  const sortedFavoriteButtons = [...rawFavoriteButtons].sort((a, b) => {
    const tA = (favState.favTimestamps && favState.favTimestamps[a.id]) || 0;
    const tB = (favState.favTimestamps && favState.favTimestamps[b.id]) || 0;
    if (tA && !tB) return -1;
    if (!tA && tB) return 1;
    if (tA && tB) return tA - tB;
    return 0;
  });

  return h(
    'div',
    {
      id: 'YourProfileHomePage1',
      dir: isRtl ? 'rtl' : 'ltr',
      className: 'max-w-xl w-full mx-auto p-4 sm:p-6 space-y-5 pb-12 select-none'
    },

    // ========================================================================
    // BUBBLE 1: Existing Top Profile Bubble (100% Local-First Privacy removed +
    //           Big Gear-Heart "Settings" button opening GeneralSettingsHomePage1)
    // ========================================================================
    h(
      'div',
      {
        id: 'YourProfileTopBubble1',
        className: 'bg-white rounded-[32px] p-6 border-[2.5px] shadow-sm space-y-5',
        style: { borderColor: '#CF366C' }
      },
      h(
        'div',
        { className: 'flex items-center justify-between flex-wrap gap-2' },
        h(
          'h2',
          { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } },
          t.profileTitle || 'Your Profile'
        ),
        h(
          'button',
          {
            type: 'button',
            onClick: onBackToMap,
            className:
              'inline-flex items-center gap-1.5 text-sm font-bold cursor-pointer bg-transparent border-0 p-0 hover:opacity-80',
            style: { color: '#9F133A' }
          },
          h('span', { 'aria-hidden': 'true' }, isRtl ? '→' : '←'),
          h('bdi', null, t.backBtn || 'Back')
        )
      ),

      // Written Language quick selector
      h(
        'div',
        null,
        h(
          'label',
          { className: 'block text-xs font-bold uppercase mb-2', style: { color: '#9F133A' } },
          t.languageLabel || 'Written Language'
        ),
        h('input', {
          type: 'text',
          list: 'main-world-languages-datalist',
          value: writtenLanguage,
          onChange: (e) => handleGlobalLanguageChange(e.target.value),
          placeholder: t.selectLanguagePlaceholder || 'Select or type language...',
          className:
            'w-full px-5 py-3.5 rounded-2xl border-2 outline-none text-base font-bold shadow-sm',
          style: { backgroundColor: '#FFFFFF', color: '#9F133A', borderColor: '#FEACEC' }
        })
      ),

      // Big Gear-Heart "Settings" Button (opens GeneralSettingsHomePage1)
      h(
        'button',
        {
          id: 'ProfileBigGeneralSettingsButton1',
          type: 'button',
          onClick: () => setProfileSubPage('GeneralSettingsHomePage1'),
          className:
            'w-full py-3.5 px-6 rounded-full border-[2.5px] border-black bg-white hover:bg-[#FFF5FA] shadow-md flex items-center justify-center gap-3 cursor-pointer transition-transform active:scale-98'
        },
        renderGearHeartIcon(h, 34, '#000000', '#CF366C'),
        h(
          'span',
          { className: 'text-lg sm:text-xl font-black text-black tracking-tight' },
          tr('generalSettingsBigBtnLabel', 'Settings')
        )
      )
    ),

    // ========================================================================
    // BUBBLE 2: "{UserNameChoiceInsert1} Favorites" Bubble
    // Matches the user's hand-drawn sketch:
    // - My Cycle Calendar (golden-orange pill, opens InteractiveCalendarHomePage1)
    // - My Fertility Wheel (berry-pink pill, does not navigate anywhere yet)
    // - My Family Planning (deep crimson-pink pill)
    // - Clicking the star on any button fills it yellow (#FACC15) and moves
    //   that button vertically to the top of the list!
    // - Followed by the 2 section titles:
    //   1. "{UserNameChoiceInsert1} Favorite Info"
    //   2. "{UserNameChoiceInsert1} Favorite Places"
    // ========================================================================
    h(
      'div',
      {
        id: 'UserFavoritesBubble1',
        className: 'bg-white rounded-[32px] p-6 border-[2.5px] shadow-sm space-y-4',
        style: { borderColor: '#CF366C' }
      },
      h(
        'h3',
        {
          className: 'text-xl sm:text-2xl font-black text-center',
          style: { color: '#9F133A' }
        },
        `${UserNameChoiceInsert1} ${tr('favoritesTitleSuffix', 'Favorites')}`
      ),

      // Vertical list of favoritable pill buttons
      h(
        'div',
        { className: 'flex flex-col items-center gap-3 pt-1' },
        sortedFavoriteButtons.map((btn) => {
          const isFav = Boolean(favState.favTimestamps && favState.favTimestamps[btn.id]);
          return h(
            'div',
            {
              key: btn.id,
              onClick: btn.onClickButton,
              className:
                'w-full max-w-md px-5 py-3.5 rounded-full border-[2.5px] flex items-center gap-3 shadow-sm cursor-pointer transition-transform active:scale-[0.99]',
              style: {
                borderColor: btn.borderHex,
                backgroundColor: btn.bgHex
              }
            },
            renderFavoriteStarIcon(isFav, () => toggleMainFavoriteStar(btn.id)),
            h(
              'span',
              {
                className: 'text-base sm:text-lg font-black leading-tight',
                style: { color: btn.textHex }
              },
              btn.label
            )
          );
        })
      ),

      // Second and Third Titles inside the Favorites bubble (just these two titles for now, as requested!)
      h(
        'div',
        { className: 'pt-4 border-t-2 border-[#FCE4F4] space-y-3 text-center' },
        h(
          'h4',
          {
            className: 'text-lg sm:text-xl font-black',
            style: { color: '#9F133A' }
          },
          `${UserNameChoiceInsert1} ${tr('favoriteInfoTitleSuffix', 'Favorite Info')}`
        ),
        h(
          'h4',
          {
            className: 'text-lg sm:text-xl font-black pt-1',
            style: { color: '#9F133A' }
          },
          `${UserNameChoiceInsert1} ${tr('favoritePlacesTitleSuffix', 'Favorite Places')}`
        )
      )
    )
  );
}
