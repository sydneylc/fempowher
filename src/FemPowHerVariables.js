/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// ============================================================================
// FemPowHerVariables.js
// Master Dictionary & Single Import Hub for All Named FemPowHer Variables,
// Reusable UI Building Blocks, Page Styles, Map Inserts, and User State Hooks.
// ============================================================================

import {
  MakingGifButtons1,
  PregHomePageButtons,
  BigScreenButton1,
  SmallScreenButton1,
  renderBigScreenIconSvg,
  renderSmallScreenIconSvg,
  renderSubpageBackButton,
  renderEducationIssueCards
} from './pages/PregnancyHomePage.js?v=429';

import {
  IamPregALHomePageStyle
} from './pages/PregnancyAfterLossHomePage.js?v=429';

import {
  FlyerSTDstyleCartoonCaller1
} from './pages/TrichomonasHomePage1.js?v=429';

import {
  UseWikiStateMap1,
  loadWorldAndSubdivisionsSvgData
} from './data/naturalEarthVectorLoader.js?v=429';

import {
  SmartSearchBtn1,
  findClosestGeoPlace,
  consumePendingEducationSubPage
} from './pages/SmartSearchBtn1.js?v=429';

import {
  MyFutureHomePageButtons1
} from './pages/FamilyPlanningHomePage1.js?v=429';

import {
  renderFavoriteStarIcon,
  renderNeonPinkHeartLockIcon,
  loadProfileFavoritesState,
  saveProfileFavoritesState
} from './pages/YourProfileHomePage1.js?v=429';

import {
  renderGearHeartIcon
} from './data/cycleCalendarData.js?v=429';

import {
  resolveUserNationVariables,
  getBeingAWomanContent,
  NATION_TO_DEMONYM_MAP
} from './data/beingAWomanData.js?v=429';

// ============================================================================
// MASTER CATALOG OF NAMED FEMPOWHER VARIABLES (For Reference & Prompting)
// ============================================================================
export const FEMPOWHER_VARIABLES_CATALOG = {
  // 1. Reusable Button & Full-Screen UI Building Blocks
  MakingGifButtons1: {
    name: 'MakingGifButtons1',
    source: 'src/pages/PregnancyHomePage.js',
    description:
      'Full-width, zero-outline, large-GIF banner button stack (used across Pregnancy, My Future, Maternal Autonomy, Loss, Diseases & Injuries, etc.).'
  },
  BigScreenButton1: {
    name: 'BigScreenButton1',
    source: 'src/pages/PregnancyHomePage.js & MyBodyInteractiveHomePage1.html',
    description:
      'Top-right corner full-screen toggle button with the symmetrical magenta 4-corner brackets and 4 outward diagonal arrows icon. Expands view to 100% full window (hiding titles and bottom nav) and swaps into SmallScreenButton1.'
  },
  SmallScreenButton1: {
    name: 'SmallScreenButton1',
    source: 'src/pages/PregnancyHomePage.js & MyBodyInteractiveHomePage1.html',
    description:
      'Top-right corner return-to-original-size button with the symmetrical magenta 4-corner brackets and 4 inward diagonal arrows pointing toward the center (shown after BigScreenButton1 is clicked).'
  },
  MyFutureHomePageButtons1: {
    name: 'MyFutureHomePageButtons1',
    source: 'src/pages/FamilyPlanningHomePage1.js',
    description:
      '4 connected horizontal/vertical square cards with round cartoon medallions, straight crimson line connectors, Listen pills, and corner favoriting stars (For Just Me, For Me & My Family, For My Elder Years, Just Looking (Anon)).'
  },
  SmartSearchBtn1: {
    name: 'SmartSearchBtn1',
    source: 'src/pages/SmartSearchBtn1.js',
    description:
      'Tiered keyword & symptom smart search bar inside the My Body & Health header.'
  },

  // 2. Reusable Page Templates & Book/Flyer Layouts
  IamPregALHomePageStyle: {
    name: 'IamPregALHomePageStyle',
    source: 'src/pages/PregnancyAfterLossHomePage.js',
    description:
      'Long-form book-wrap educational page layout with top-right Topics Key, in-page keyword search bar, floated round cartoons, left timeline bulbs, and bottom sub-guide cards.'
  },
  FlyerSTDstyleCartoonCaller1: {
    name: 'FlyerSTDstyleCartoonCaller1',
    source: 'src/pages/TrichomonasHomePage1.js',
    description:
      'Illustrated colorful health flyer template with custom sticker cartoons, Listen Aloud buttons, and nearest clinic link.'
  },
  HowItLooksStyle1: {
    name: 'HowItLooksStyle1',
    source: 'MyBodyInteractiveHomePage1.html (HOW_IT_LOOKS_CONDITIONS_CATALOG & renderHowItMayLookWidget)',
    description:
      'Reusable multi-page "How it may look." skin & surface symptom widget style featuring top connected ombre stepper dots (with outer ring on chosen page), active filter pill + colored "on my vagina." / "on my lips." subtitle, custom lesion/rash sticker overlay on the user’s selected My Vagina shape & outer skin tone, dotted callout leader line with matching colored indicator dot, collapsible explanation dropdown ("Grouped Blisters ▸"), always-visible bold bright red sub-line ("May be red, itchy, tender..."), and bottom ombre navigation tabs with white rim on chosen page.'
  },

  // 3. Reusable Vector Map Geometry Insert
  UseWikiStateMap1: {
    name: 'UseWikiStateMap1',
    source: 'src/data/naturalEarthVectorLoader.js',
    description:
      'Pure Wikipedia-style SVG vector map geometry insert (Robinson projection world countries + first-level states/provinces for US, Canada, Australia) without any Maternal Autonomy Map styling.'
  },

  // 4. Dynamic User Personalization Variables
  userNationVariable1: {
    name: 'userNationVariable1',
    source: 'src/App.js & src/data/beingAWomanData.js',
    description:
      'The user’s active country name (e.g., "United States", "Bangladesh", "Somalia") used in "Being A Woman In ${userNationVariable1}".'
  },
  userPeopleVariable2: {
    name: 'userPeopleVariable2',
    source: 'src/data/beingAWomanData.js',
    description:
      'The demonym/plural people name for the user’s active country.'
  },
  UserLanguageChoice1: {
    name: 'UserLanguageChoice1',
    source: 'src/App.js & src/data/translations.js',
    description:
      'The user’s selected written/spoken language object and live translation helper.'
  },
  UserNameChoiceInsert1: {
    name: 'UserNameChoiceInsert1',
    source: 'src/App.js',
    description:
      'The user’s active profile display name or anonymous handle (used in "${UserNameChoiceInsert1} Favorites", "${UserNameChoiceInsert1}\'s Health Documents", and Cycle Calendar).'
  },

  // 5. My Body Interactive Anatomy Workspace Pieces (MyBodyInteractiveHomePage1.html)
  MyBodyHomePageList1: {
    name: 'MyBodyHomePageList1',
    source: 'src/pages/MyBodyHomePage.js & MyBodyInteractiveHomePage1.html',
    pieces: [
      'MyBodySettingsButton1',
      'BigScreenButton1',
      'InteractiveTopSettings1',
      'InteractiveAgeCarousel1',
      'InteractiveAgeDial1',
      'InteractiveActiveBodyFilters1',
      'InteractiveAgeButtonsCarousel1',
      'OrganButtons1',
      'ConceptionComponents1',
      'PregnancyComponents1',
      'MyBodyImage1',
      'MyBodyOrganDescriptionBottom1',
      'MyBodySettings1'
    ]
  },

  // 6. Interactive Menstrual Cycle Calendar & Fertility Pieces
  InteractiveCalendarPieces: {
    name: 'InteractiveCalendarHomePage1 & CalendarSettingsHomePage1',
    source: 'src/pages/InteractiveCalendarHomePage1.js & src/pages/CalendarSettingsHomePage1.js',
    pieces: [
      'CalendarKeyAndFilters1',
      'FirstDayOfPeriod1',
      'PeriodDaysDuration1',
      'FollicularPhaseDuration1',
      'OvulatoryPhaseDuration1',
      'LutealPhaseDuration1',
      'FertileWindowDays1',
      'ExactOvulationDays1',
      'PostOvulationFertileDays1',
      'ClearCalendarButton1'
    ]
  }
};

export {
  MakingGifButtons1,
  PregHomePageButtons,
  BigScreenButton1,
  SmallScreenButton1,
  renderBigScreenIconSvg,
  renderSmallScreenIconSvg,
  renderSubpageBackButton,
  renderEducationIssueCards,
  IamPregALHomePageStyle,
  FlyerSTDstyleCartoonCaller1,
  UseWikiStateMap1,
  loadWorldAndSubdivisionsSvgData,
  SmartSearchBtn1,
  findClosestGeoPlace,
  consumePendingEducationSubPage,
  MyFutureHomePageButtons1,
  renderFavoriteStarIcon,
  renderNeonPinkHeartLockIcon,
  loadProfileFavoritesState,
  saveProfileFavoritesState,
  renderGearHeartIcon,
  resolveUserNationVariables,
  getBeingAWomanContent,
  NATION_TO_DEMONYM_MAP
};

if (typeof window !== 'undefined') {
  window.FemPowHerVariables = {
    FEMPOWHER_VARIABLES_CATALOG,
    MakingGifButtons1,
    BigScreenButton1,
    IamPregALHomePageStyle,
    FlyerSTDstyleCartoonCaller1,
    UseWikiStateMap1,
    SmartSearchBtn1,
    MyFutureHomePageButtons1
  };
}

export default FEMPOWHER_VARIABLES_CATALOG;
