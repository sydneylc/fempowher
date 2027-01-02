/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState, useEffect, useRef, useMemo } from 'https://esm.sh/react@18.3.1';
import {
  LANGUAGES,
  AGE_GROUPS,
  UI_TEXT,
  WORLD_LANGUAGE_SUGGESTIONS,
  mapWrittenLanguageToUiCode,
  mapWrittenLanguageToTranslateTarget,
  detectDeviceLanguage,
  resolveUserLanguageChoice1,
  isRtlLanguage,
  cleanBackLabel
} from './data/translations.js?v=533';
import { FEATURED_REGIONS, COXS_BAZAR_SUBREGIONS, CLINICS_BY_REGION, PUBLIC_HEALTH_NEWS } from './data/regionsData.js?v=524';
import {
  ALL_CONTINENT_KEYS,
  getContinentsForPoint,
  getContinentsForBounds,
  getLoadedWorldCenters,
  loadContinents
} from './data/continents/index.js?v=583';
import { createCanvasPinLayer } from './components/CanvasPinLayer.js?v=528';
import { AGE_SPECIFIC_ISSUES, getEducationTopicIssues } from './data/healthContent.js?v=429';
import { isInvalidFacilityName } from './data/liveOverpassDiscovery.js?v=474';
import { getImmediateCrisisInfoForArea, getRegionalEmergencyNumberForClinic } from './data/emergencyHotlinesByArea.js?v=472';
import {
  resolveUserNationVariables,
  getBeingAWomanContent,
  NATION_TO_DEMONYM_MAP
} from './data/beingAWomanData.js?v=429';

// Import individual Page Components from src/pages/
import FemPowHerPreloader from './pages/FemPowHerPreloader.js?v=429';
import FemPowHerPreBoardingAPage from './pages/FemPowHerPreBoardingAPage.js?v=429';
import NewUserPage from './pages/NewUserPage.js?v=429';
import SignInPage from './pages/SignInPage.js?v=429';
import AnonPage1 from './pages/AnonPage1.js?v=429';
import TOTAL_ANON_CONFIG from './pages/TotalAnon.js?v=429';
import FemPowHerPreBoardingBPage from './pages/FemPowHerPreBoardingBPage.js?v=429';
import MapLegend1 from './pages/MapLegend1.js?v=429';
import DatabasePage1 from './pages/DatabasePage1.js?v=532';
import HelplinesPage1 from './pages/HelplinesPage1.js?v=441';
import MyBodyandHealthHomePage1 from './pages/MyBodyandHealthHomePage1.js?v=429';
import { findClosestGeoPlace, resolveMultilingualAlias } from './pages/SmartSearchBtn1.js?v=435';
import MyBodyHomePage from './pages/MyBodyHomePage.js?v=582';
import FamilyPlanningHomePage1 from './pages/FamilyPlanningHomePage1.js?v=429';
import PregnancyAndBirthHomePage from './pages/PregnancyAndBirthHomePage.js?v=429';
import PregnancyHomePage from './pages/PregnancyHomePage.js?v=429';
import PreConceptionHomePage from './pages/PreConceptionHomePage.js?v=429';
import ThinkingAboutBabyHomePage from './pages/ThinkingAboutBabyHomePage.js?v=429';
import TryingToHaveBabyHomePage from './pages/TryingToHaveBabyHomePage.js?v=429';
import HardTimeGettingPregnantHomePage from './pages/HardTimeGettingPregnantHomePage.js?v=429';
import FeelingGoodPregHomePage from './pages/FeelingGoodPregHomePage.js?v=429';
import QuestionsPregHomePage from './pages/QuestionsPregHomePage.js?v=429';
import HardTimePregHomePage from './pages/HardTimePregHomePage.js?v=429';
import ChildbirthHomePage from './pages/ChildbirthHomePage.js?v=429';
import PostpartumHomePage from './pages/PostpartumHomePage.js?v=429';
import MiscarriageHomePage from './pages/MiscarriageHomePage.js?v=429';
import LossOfAChildHomePage from './pages/LossOfAChildHomePage.js?v=429';
import PregnancyAfterLossHomePage from './pages/PregnancyAfterLossHomePage.js?v=429';
import MenopauseHomePage from './pages/MenopauseHomePage.js?v=429';
import WhatIsMenopauseHomePage from './pages/WhatIsMenopauseHomePage.js?v=429';
import StartingMenopauseHomePage from './pages/StartingMenopauseHomePage.js?v=429';
import HardTimeMenopauseHomePage from './pages/HardTimeMenopauseHomePage.js?v=429';
import AfterMenopauseHomePage from './pages/AfterMenopauseHomePage.js?v=429';
import MenstrualCycleHomePage from './pages/MenstrualCycleHomePage.js?v=429';
import FirstPeriodHomePage from './pages/FirstPeriodHomePage.js?v=429';
import MyCycleSubHomePage from './pages/MyCycleSubHomePage.js?v=429';
import FertilityAndMyCycleHomePage1 from './pages/FertilityAndMyCycleHomePage1.js?v=429';
import InteractiveCalendarHomePage1 from './pages/InteractiveCalendarHomePage1.js?v=429';
import CalendarSettingsHomePage1 from './pages/CalendarSettingsHomePage1.js?v=429';
import {
  loadUserCycleCalendarState,
  setAuthenticatedCycleUserPassword,
  clearAnonymousCycleSession,
  createBlankCycleCalendarState,
  hashAccountCredential
} from './data/cycleCalendarData.js?v=429';
import PainfulPeriodsHomePage from './pages/PainfulPeriodsHomePage.js?v=429';
import PeriodStoppedHomePage from './pages/PeriodStoppedHomePage.js?v=429';
import SexualHealthHomePage from './pages/SexualHealthHomePage.js?v=429';
import STDMenuHomePage from './pages/STDMenuHomePage.js?v=429';
import WhatAreSTDsHomePage1 from './pages/WhatAreSTDsHomePage1.js?v=429';
import ThinkIHaveSTDHomePage1 from './pages/ThinkIHaveSTDHomePage1.js?v=429';
import JustDiagnosedSTDHomePage1 from './pages/JustDiagnosedSTDHomePage1.js?v=429';
import TypesOfSTDsHomePage1 from './pages/TypesOfSTDsHomePage1.js?v=429';
import STDsAndPregnancyHomePage1 from './pages/STDsAndPregnancyHomePage1.js?v=429';
import TrichomonasHomePage1 from './pages/TrichomonasHomePage1.js?v=429';
import HPVHomePage1 from './pages/HPVHomePage1.js?v=429';
import ChlamydiaHomePage1 from './pages/ChlamydiaHomePage1.js?v=429';
import GonorrheaHomePage1 from './pages/GonorrheaHomePage1.js?v=429';
import HepatitisBHomePage1 from './pages/HepatitisBHomePage1.js?v=429';
import GenitalHerpesHomePage1 from './pages/GenitalHerpesHomePage1.js?v=429';
import HIVHomePage1 from './pages/HIVHomePage1.js?v=429';
import SyphilisHomePage1 from './pages/SyphilisHomePage1.js?v=429';
import FistulasHomePage1 from './pages/FistulasHomePage1.js?v=429';
import FibroidsHomePage1 from './pages/FibroidsHomePage1.js?v=429';
import ProlapseHomePage1 from './pages/ProlapseHomePage1.js?v=429';
import PapSmearHomePage1 from './pages/PapSmearHomePage1.js?v=429';
import ObgynToolsHomePage1 from './pages/ObgynToolsHomePage1.js?v=538';
import FGMHomePage1 from './pages/FGMHomePage1.js?v=429';
import AbortionsHomePage1 from './pages/AbortionsHomePage1.js?v=429';
import StigmasInWomensHealthHomePage1 from './pages/StigmasInWomensHealthHomePage1.js?v=429';
import ForALovedOneHomePage from './pages/ForALovedOneHomePage.js?v=429';
import ForMeHomePage from './pages/ForMeHomePage.js?v=429';
import DiseasesAndInjuriesHomePage from './pages/DiseasesAndInjuriesHomePage.js?v=429';
import WorldviewHomePage from './pages/WorldviewHomePage.js?v=429';
import BeingAWomanInHomePage from './pages/BeingAWomanInHomePage.js?v=491';
import AnonBeingAWomanWorldViewPage from './pages/AnonBeingAWomanWorldViewPage.js?v=429';
import YourProfileHomePage1 from './pages/YourProfileHomePage1.js?v=429';
import QuickExitBtn1 from './pages/QuickExitBtn1.js?v=454';

const h = React.createElement;

// Built-in Accounts (Authenticated via One-Way Cryptographic Hashes — zero plaintext passwords or emails in code)
const DEFAULT_ACCOUNTS = {
  sydneyalc: {
    username: 'sydneyalc',
    passwordHash: 'fpw_h2:0f3ebfee05fff55801bfa9f7',
    emailHash: 'fpw_h2:9d948786a23a577852e3f6a7',
    lang: 'en',
    writtenLanguage: 'English',
    ageGroup: '20-25',
    nation: 'United States',
    region: 'Massachusetts',
    regionId: 'us-massachusetts',
    customRegion: null,
    isAnonymous: false,
    isFullWorldPrivilege: true
  },
  stvjc: {
    username: 'stvjc',
    passwordHash: 'fpw_h2:85919158ae2ccf989a38e2ff',
    emailHash: 'fpw_h2:ba0db820b3fa235033a1f035',
    lang: 'rhg',
    writtenLanguage: 'Rohingya (Ruáingga / 𐴌𐴗𐴥𐴝𐴙𐴚𐴒𐴙𐴝)',
    ageGroup: '20-25',
    nation: 'Bangladesh',
    region: "Cox's Bazar",
    regionId: 'coxs-bazar',
    customRegion: null,
    isAnonymous: false
  },
  obgyn: {
    username: 'obgyn',
    passwordHash: 'fpw_h2:5fcfe8bc7608176ca5db39a5',
    emailHash: 'fpw_h2:768ff92653985200744ed736',
    lang: 'en',
    writtenLanguage: 'English',
    ageGroup: '26-35',
    nation: 'United States',
    region: 'Massachusetts',
    regionId: 'us-massachusetts',
    customRegion: null,
    isAnonymous: false,
    isFullWorldPrivilege: true
  }
};

function sanitizeAccountRecord(key, record) {
  if (!record || typeof record !== 'object') return record;
  const cleanKey = String(key || record.username || '').trim().toLowerCase();
  const copy = { ...record };
  if (copy.password) {
    copy.passwordHash = copy.passwordHash || hashAccountCredential(cleanKey, copy.password);
    delete copy.password;
  }
  if (copy.email) {
    copy.emailHash = copy.emailHash || hashAccountCredential('email', String(copy.email).trim().toLowerCase());
    delete copy.email;
  }
  return copy;
}

function loadAccounts() {
  try {
    const raw = localStorage.getItem('fempowher_accounts_v1');
    const parsed = raw ? JSON.parse(raw) : {};
    const sanitizedParsed = {};
    for (const [k, v] of Object.entries(parsed || {})) {
      sanitizedParsed[k] = sanitizeAccountRecord(k, v);
    }
    const existingSydney = sanitizedParsed.sydneyalc || {};
    const upgradedSydney = {
      ...DEFAULT_ACCOUNTS.sydneyalc,
      ...existingSydney,
      username: 'sydneyalc',
      passwordHash: DEFAULT_ACCOUNTS.sydneyalc.passwordHash,
      emailHash: DEFAULT_ACCOUNTS.sydneyalc.emailHash,
      isAnonymous: false,
      nation: 'United States',
      region: 'Massachusetts',
      regionId:
        !existingSydney.regionId || existingSydney.regionId === 'total-anon-earth'
          ? 'us-massachusetts'
          : existingSydney.regionId,
      customRegion:
        !existingSydney.regionId || existingSydney.regionId === 'total-anon-earth'
          ? null
          : existingSydney.customRegion || null
    };
    const existingObgyn = sanitizedParsed.obgyn || {};
    const upgradedObgyn = {
      ...DEFAULT_ACCOUNTS.obgyn,
      ...existingObgyn,
      username: 'obgyn',
      passwordHash: DEFAULT_ACCOUNTS.obgyn.passwordHash,
      emailHash: DEFAULT_ACCOUNTS.obgyn.emailHash,
      isAnonymous: false,
      nation: 'United States',
      region: 'Massachusetts',
      regionId:
        !existingObgyn.regionId || existingObgyn.regionId === 'total-anon-earth'
          ? 'us-massachusetts'
          : existingObgyn.regionId,
      customRegion:
        !existingObgyn.regionId || existingObgyn.regionId === 'total-anon-earth'
          ? null
          : existingObgyn.customRegion || null
    };
    const merged = {
      ...DEFAULT_ACCOUNTS,
      ...sanitizedParsed,
      sydneyalc: upgradedSydney,
      obgyn: upgradedObgyn
    };
    localStorage.setItem('fempowher_accounts_v1', JSON.stringify(merged));
    return merged;
  } catch (e) {
    return { ...DEFAULT_ACCOUNTS };
  }
}

function saveAccount(acct) {
  try {
    const all = loadAccounts();
    const key = acct.username.toLowerCase();
    const prev = all[key] || {};
    all[key] = sanitizeAccountRecord(key, { ...prev, ...acct });
    localStorage.setItem('fempowher_accounts_v1', JSON.stringify(all));
  } catch (e) {}
}

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
}

export default function App() {
  const detectedLang = detectDeviceLanguage();

  const initialUrlPage = (() => {
    try {
      return new URLSearchParams(window.location.search).get('page') || '';
    } catch (e) {
      return '';
    }
  })();

  const [isLoading, setIsLoading] = useState(!initialUrlPage);
  const [currentPage, setCurrentPage] = useState(
    initialUrlPage ? 'MainApp' : 'FemPowHerPreBoardingAPage'
  );

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [ageGroup, setAgeGroup] = useState('20-25');
  const [regionId, setRegionId] = useState('total-anon-earth');
  const [customRegion, setCustomRegion] = useState(null);
  const [lang, setLang] = useState(detectedLang);
  const [writtenLanguage, setWrittenLanguage] = useState(() => {
    const found = LANGUAGES.find((l) => l.code === detectedLang);
    return found ? found.name : 'English';
  });

  const handleGlobalLanguageChange = (val) => {
    setWrittenLanguage(val);
    setLang(mapWrittenLanguageToUiCode(val));
  };

  // Navigation & Map states inside MainApp
  const [activeTab, setActiveTab] = useState(initialUrlPage ? 'issues' : 'map');
  const [educationSelection, setEducationSelection] = useState(null);
  const [educationPage, setEducationPage] = useState(initialUrlPage || null);
  const [stdMenuOriginPage, setStdMenuOriginPage] = useState('SexualHealthHomePage');
  const [calendarOriginPage, setCalendarOriginPage] = useState('MyCycleSubHomePage');
  const [lossOriginPage, setLossOriginPage] = useState('LossOfAChildHomePage');
  const [cycleCalendarState, setCycleCalendarState] = useState(() =>
    loadUserCycleCalendarState(username || 'Anonymous', password)
  );
  useEffect(() => {
    const lowerUser = String(username || '').toLowerCase();
    if (lowerUser === 'sydneyalc' || lowerUser === 'obgyn') {
      if (password) {
        setAuthenticatedCycleUserPassword(lowerUser, password);
      }
      setIsAnonymous(false);
      setRegionId((prev) => (!prev || prev === 'total-anon-earth' ? 'us-massachusetts' : prev));
    }
    setCycleCalendarState(loadUserCycleCalendarState(username || 'Anonymous', password));
  }, [username, password]);

  // Client-side source & inspection guard for non-admin public visitors
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const isAdminUnlocked = String(username || '').toLowerCase() === 'sydneyalc' && Boolean(password);
    if (isAdminUnlocked) return undefined;

    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    const handleKeyDown = (e) => {
      const k = String(e.key || '').toLowerCase();
      const isInspectShortcut =
        e.key === 'F12' ||
        ((e.metaKey || e.ctrlKey) && e.altKey && (k === 'i' || k === 'j' || k === 'c' || k === 'u')) ||
        ((e.metaKey || e.ctrlKey) && e.shiftKey && (k === 'i' || k === 'j' || k === 'c')) ||
        ((e.metaKey || e.ctrlKey) && k === 'u');
      if (isInspectShortcut) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [username, password]);
  const [beingWomanSubTab, setBeingWomanSubTab] = useState('gender-outlook');
  const [selectedRoleModel, setSelectedRoleModel] = useState(null);
  const [isMapHover, setIsMapHover] = useState(false);
  const [mapStyle, setMapStyle] = useState('district');
  const [clinicFilter, setClinicFilter] = useState('all');
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [activeRouteClinic, setActiveRouteClinic] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchingGeo, setIsSearchingGeo] = useState(false);
  const [searchFeedback, setSearchFeedback] = useState('');
  const [dynamicClinics, setDynamicClinics] = useState([]);
  const [liveDiscoveredClinics, setLiveDiscoveredClinics] = useState([]);
  const [loadedContinentCenters, setLoadedContinentCenters] = useState(() => getLoadedWorldCenters());
  const [isScanningLive, setIsScanningLive] = useState(false);

  const ensureContinentsLoaded = async (continentKeys) => {
    const res = await loadContinents(continentKeys);
    if (res && res.changed) {
      setLoadedContinentCenters([...res.centers]);
    }
    return res ? res.centers : getLoadedWorldCenters();
  };
  const [mapRuralQuery, setMapRuralQuery] = useState('');
  const [mapZoom, setMapZoom] = useState(2);
  const [mapCenterCoords, setMapCenterCoords] = useState(null);
  const [visibleHospitalsCount, setVisibleHospitalsCount] = useState(5);
  const [visibleSheltersCount, setVisibleSheltersCount] = useState(5);
  const [enrichedAddressById, setEnrichedAddressById] = useState({});
  const [enrichedPhoneById, setEnrichedPhoneById] = useState({});
  const [enrichedHoursById, setEnrichedHoursById] = useState({});

  useEffect(() => {
    setVisibleHospitalsCount(5);
    setVisibleSheltersCount(5);
  }, [regionId, customRegion]);

  const handleMapRuralJump = async (e) => {
    e.preventDefault();
    const q = mapRuralQuery.trim();
    if (!q) return;
    // NEVER hijack or autocorrect the user's typed query on Enter/Find!
    // Only normalize exact official/native-language aliases (e.g. "Estados Unidos Mexicanos" -> "Mexico", "Deutschland" -> "Germany");
    // "Did you mean?" suggestions are strictly optional and click-only.
    const exactAlias = resolveMultilingualAlias(q);
    const effectiveQuery = exactAlias || q;
    setIsScanningLive(true);
    await resolveLocationAndSetRegion({ rawQuery: effectiveQuery, chosenLang: lang });
    setIsScanningLive(false);
  };

  const mapContainerRef = useRef(null);
  const leafletMapRef = useRef(null);
  const layerGroupRef = useRef(null);
  const canvasPinLayerRef = useRef(null);
  const tileLayerRef = useRef(null);
  const tileLayerStyleRef = useRef(null);
  const lastMapViewKeyRef = useRef('');
  const mainScrollRef = useRef(null);

  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [activeTab, educationPage]);

  const [customTranslatedUi, setCustomTranslatedUi] = useState(null);

  // Live neural translation fallback for any of the 250+ world languages not in the static UI_TEXT dictionary
  useEffect(() => {
    const uiCode = mapWrittenLanguageToUiCode(writtenLanguage);
    const tlTarget = mapWrittenLanguageToTranslateTarget(writtenLanguage);
    if (uiCode !== 'en' || !tlTarget || tlTarget === 'en') {
      setCustomTranslatedUi(null);
      return;
    }
    const cacheKey = `fempowher_ai_ui_v533_${tlTarget}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setCustomTranslatedUi(JSON.parse(cached));
        return;
      }
    } catch (e) {}

    let cancelled = false;
    const keysToTranslate = [
      'appName',
      'backBtn',
      'quickExitBtn',
      'anonymousLabel',
      'totalAnonEarthLabel',
      'selectLanguagePlaceholder',
      'mapSearchPlaceholder',
      'findBtn',
      'scanningBtn',
      'hotlineLabel',
      'mapHeaderBadge',
      'mapInstruction',
      'satelliteToggle',
      'illustratedMapToggle',
      'filterAll',
      'filterObgyn',
      'filterSafeHaven',
      'filterHospital',
      'filterClinics',
      'directionsBtn',
      'callClinicBtn',
      'listenAudioBtn',
      'stopAudioBtn',
      'showingRouteTo',
      'clearRouteBtn',
      'distanceAway',
      'noPhoneNumberListed',
      'regionsEmergencyNumberLabel',
      'callEmergencyBtn',
      'websiteLabel',
      'callAheadClinicText',
      'callAheadShelterText',
      'locatedAtPrefix',
      'tapGetDirectionsText',
      'tabMap',
      'tabMapSub',
      'tabEmergency',
      'tabNews',
      'tabNewsSub',
      'tabIssues',
      'tabIssuesSub',
      'tabProfile',
      'emergencyTitle',
      'emergencySubtitle',
      'immediateCrisisNumbersTitle',
      'nationalEmergencyNumberLabel',
      'regionalEmergencyNumberLabel',
      'crisisLinePrefix',
      'hospitalsSectionTitle',
      'womensSheltersSectionTitle',
      'contactColumnLabel',
      'addressColumnLabel',
      'extendBtnLabel',
      'newsTitle',
      'newsSubtitle',
      'issuesTitle',
      'issuesSubtitle',
      'eduHeaderTitle',
      'eduSwitchAgePrompt',
      'eduBtnMyBody',
      'eduBtnFamilyPlanning',
      'eduBtnPregnancyAndBirth',
      'eduBtnPregnancy',
      'eduBtnPreConception',
      'preConBtnThinking',
      'preConBtnTrying',
      'preConBtnHardTime',
      'eduBtnChildbirth',
      'eduBtnPostpartum',
      'eduBtnMiscarriage',
      'eduBtnLossOfChild',
      'eduBtnPregnancyAfterLoss',
      'pregFeelingQuestion',
      'pregFeelQuestions',
      'pregFeelGood',
      'pregFeelHardTime',
      'pregSubTrying',
      'pregSubCurrent',
      'pregSubMiscarried',
      'pregSubPostpartum',
      'eduBtnMenopause',
      'eduBtnMenstrualCycle',
      'cycleBtnFirstPeriod',
      'cycleBtnMyCycle',
      'cycleBtnPeriodsWorst',
      'cycleBtnPeriodStopped',
      'eduBtnSexualHealth',
      'eduBtnDiseasesInjuries',
      'eduBtnSTDs',
      'eduBtnSTDsSub',
      'eduBtnFistulas',
      'eduBtnFibroids',
      'eduBtnProlapse',
      'eduBtnTrichomonas',
      'eduBtnHPV',
      'eduBtnChlamydia',
      'eduBtnGonorrhea',
      'eduBtnHepatitisB',
      'eduBtnGenitalHerpes',
      'eduBtnHIV',
      'eduBtnSyphilis',
      'stdMenuBtnWhatAre',
      'stdMenuBtnThinkIHave',
      'stdMenuBtnJustDiagnosed',
      'stdMenuBtnTypes',
      'stdMenuBtnPregnancy',
      'postpartumBtnBodyRecovery',
      'postpartumBtnCSectionVaginal',
      'postpartumBtnBreastfeeding',
      'postpartumBtnMentalHealth',
      'postpartumBtnAfterLoss',
      'lossBtnMiscarriage',
      'lossBtnStillbirth',
      'lossBtnLostInfant',
      'lossBtnLostChild',
      'lossBtnPregnantAfterLoss',
      'fpBtnContraceptionForMe',
      'fpBtnMyFamilyPlanning',
      'fpBtnEmergencyContraception',
      'fpBtnPregnancySpacing',
      'eduBtnAbortions',
      'abortionBtnOptions',
      'abortionBtnRecovery',
      'abortionBtnEmergencyCare',
      'abortionBtnEmotionsFertility',
      'childbirthBtnStages',
      'childbirthBtnVaginal',
      'childbirthBtnCSection',
      'childbirthBtnDangerSigns',
      'shBtnWhatIsSex',
      'shBtnFirstTimeSex',
      'shBtnDontWantSex',
      'shBtnPainDuringSex',
      'findNearestClinicBtn',
      'eduBtnForMe',
      'eduBtnForLovedOne',
      'eduBtnTraditionalStories',
      'eduBtnStigmasInWomensHealth',
      'stigmasYouAreNotAloneCaps',
      'cycleBtnFertilityAndMyCycle',
      'eduBtnWorldview',
      'eduBtnPregBirthPostpartumHub',
      'eduBtnSexualHealthConditionsHub',
      'eduBtnWorldviewStigmasHub',
      'eduSubPregBirthPostpartumHub',
      'eduSubSexualHealthConditionsHub',
      'eduSubWorldviewStigmasHub',
      'eduHubDescPregBirth',
      'eduHubDescPostpartum',
      'eduHubDescLoss',
      'eduHubDescSexualHealth',
      'eduHubDescDiseasesInjuries',
      'eduHubDescStigmas',
      'eduHubDescWorldview',
      'eduBtnWomensHealthNews',
      'eduBackToTable',
      'profileTitle',
      'privacyBadge',
      'languageLabel'
    ];
    // Chunk keys into small batches (<= 14 keys and <= 650 chars) so translate.googleapis.com never truncates or returns 400/414
    const pairs = keysToTranslate.map((k) => ({
      k,
      text: k === 'cycleBtnPeriodsWorst'
        ? 'My periods are really painful, heavy, or hard to deal with!'
        : (UI_TEXT.en[k] || '')
    })).filter((p) => p.text);

    const batches = [];
    let cur = [];
    let curLen = 0;
    for (const item of pairs) {
      if (cur.length >= 14 || (curLen + item.text.length > 640 && cur.length > 0)) {
        batches.push(cur);
        cur = [];
        curLen = 0;
      }
      cur.push(item);
      curLen += item.text.length + 1;
    }
    if (cur.length > 0) batches.push(cur);

    const built = { ...UI_TEXT.en };
    Promise.all(
      batches.map((batch) =>
        fetch(
          `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
            tlTarget
          )}&dt=t&q=${encodeURIComponent(batch.map((b) => b.text).join('\n'))}`
        )
          .then((r) => r.json())
          .then((data) => {
            if (cancelled || !data || !Array.isArray(data[0])) return;
            const fullTranslated = data[0].map((seg) => seg[0] || '').join('');
            const lines = fullTranslated.split('\n');
            batch.forEach((item, idx) => {
              if (lines[idx] && lines[idx].trim()) {
                built[item.k] = lines[idx].trim();
              }
            });
          })
          .catch(() => {})
      )
    ).then(() => {
      if (cancelled) return;
      setCustomTranslatedUi({ ...built });
      try {
        localStorage.setItem(cacheKey, JSON.stringify(built));
      } catch (e) {}
    });

    return () => {
      cancelled = true;
    };
  }, [writtenLanguage]);

  const baseT = UI_TEXT[lang] || UI_TEXT.en;
  const t = lang === 'en' && customTranslatedUi ? { ...baseT, ...customTranslatedUi } : baseT;
  // UserLanguageChoice1: Variable representing the user's chosen language preference
  // Any titles or text subject to UserLanguageChoice1 dynamically translate to the user's chosen language
  const UserLanguageChoice1 = resolveUserLanguageChoice1(lang, writtenLanguage, t);
  // UserNameChoiceInsert1: Variable representing the username chosen by the user (or translated 'Anonymous' when anonymous)
  const UserNameChoiceInsert1 =
    isAnonymous || username === 'Anonymous'
      ? t.anonymousLabel || 'Anonymous'
      : username || t.anonymousLabel || 'User';
  if (typeof window !== 'undefined') {
    window.UserNameChoiceInsert1 = UserNameChoiceInsert1;
  }
  const [translatedPopupDetails, setTranslatedPopupDetails] = useState(null);

  useEffect(() => {
    if (!selectedClinic) {
      setTranslatedPopupDetails(null);
      return;
    }
    const langMap = {
      prs: 'fa',
      zh: 'zh-CN',
      ku: 'ckb',
      bal: 'ur'
    };
    let tlTarget = '';
    if (lang && lang !== 'en') {
      if (lang === 'rhg') {
        setTranslatedPopupDetails(null);
        return;
      }
      tlTarget = langMap[lang] || lang;
    } else {
      const customTl = mapWrittenLanguageToTranslateTarget(writtenLanguage);
      if (customTl && customTl !== 'en') {
        tlTarget = customTl;
      }
    }
    if (!tlTarget || tlTarget === 'en') {
      setTranslatedPopupDetails(null);
      return;
    }

    const cacheKey = `fpw_clinic_tr_v1_${tlTarget}_${selectedClinic.id}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setTranslatedPopupDetails(JSON.parse(cached));
        return;
      }
    } catch (e) {}

    // Collect clinic-specific English service bullets & narrative (never facility title or street address)
    const rawSvcs = (
      selectedClinic.services?.[lang] ||
      selectedClinic.services?.en ||
      (Array.isArray(selectedClinic.services) ? selectedClinic.services : [])
    )
      .map((s) => String(s || '').trim())
      .filter((s) => s && !/^\s*(?:data\s+)?source\s*:/i.test(s));

    const itemsToTranslate = [];
    rawSvcs.forEach((srv, idx) => {
      if (/^website\s*:/i.test(srv)) return;
      if (/^call ahead to confirm/i.test(srv)) return;
      if (selectedClinic.services?.[lang]?.[idx] && lang !== 'en') return;
      itemsToTranslate.push({ kind: 'svc', idx, text: srv });
    });

    const rawDirEn = String(
      selectedClinic.directionsText?.[lang] ||
        selectedClinic.directionsText?.en ||
        selectedClinic.details?.en ||
        selectedClinic.description?.[lang] ||
        selectedClinic.description?.en ||
        selectedClinic.notes?.[lang] ||
        selectedClinic.notes?.en ||
        ''
    ).trim();
    const cleanedDir = rawDirEn.replace(/\s*Tap Get Directions.*$/i, '').trim();
    const isJustLocatedAt = /^Located (?:at|in)\s+/i.test(cleanedDir);
    if (cleanedDir && !isJustLocatedAt && !(selectedClinic.directionsText?.[lang] && lang !== 'en')) {
      itemsToTranslate.push({ kind: 'dir', idx: 0, text: cleanedDir });
    }

    if (itemsToTranslate.length === 0) {
      setTranslatedPopupDetails(null);
      return;
    }

    let cancelled = false;
    setTranslatedPopupDetails(null);
    fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
        tlTarget
      )}&dt=t&q=${encodeURIComponent(itemsToTranslate.map((i) => i.text).join('\n'))}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data || !Array.isArray(data[0])) return;
        const fullTranslated = data[0].map((seg) => seg[0] || '').join('');
        const lines = fullTranslated.split('\n');
        const built = { clinicId: selectedClinic.id, lang: tlTarget, svcs: {}, dir: '' };
        itemsToTranslate.forEach((item, pos) => {
          const tr = (lines[pos] || '').trim();
          if (!tr) return;
          if (item.kind === 'svc') built.svcs[item.idx] = tr;
          if (item.kind === 'dir') built.dir = tr;
        });
        setTranslatedPopupDetails(built);
        try {
          localStorage.setItem(cacheKey, JSON.stringify(built));
        } catch (e) {}
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [selectedClinic, lang, writtenLanguage]);

  const isRtl = isRtlLanguage(lang, writtenLanguage);

  useEffect(() => {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = lang || 'en';
    }
  }, [isRtl, lang]);

  const formatDigitsForLang = (str) => {
    const s = String(str || '');
    if (lang === 'prs' || lang === 'fa' || lang === 'ps' || lang === 'ur' || lang === 'bal' || lang === 'ku') {
      const persoArabicDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
      return s.replace(/[0-9]/g, (d) => persoArabicDigits[Number(d)]);
    }
    if (lang === 'ar') {
      const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      return s.replace(/[0-9]/g, (d) => arabicDigits[Number(d)]);
    }
    if (lang === 'hi') {
      const devanagariDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
      return s.replace(/[0-9]/g, (d) => devanagariDigits[Number(d)]);
    }
    if (lang === 'bn') {
      const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return s.replace(/[0-9]/g, (d) => banglaDigits[Number(d)]);
    }
    return s;
  };

  const currentRegion = customRegion || FEATURED_REGIONS.find((r) => r.id === regionId) || FEATURED_REGIONS[0];

  // Lazy-load ONLY the continent slice(s) needed once the user enters MainApp / TotalAnon
  // (keeps splash screen & onboarding at 0 KB of map pin downloads!)
  useEffect(() => {
    if (isLoading || (currentPage !== 'MainApp' && currentPage !== 'TotalAnon')) return;
    if (regionId === 'total-anon-earth') {
      ensureContinentsLoaded(ALL_CONTINENT_KEYS);
    } else if (currentRegion && Array.isArray(currentRegion.center)) {
      const needed = getContinentsForPoint(currentRegion.center[0], currentRegion.center[1]);
      ensureContinentsLoaded(needed);
    }
  }, [isLoading, currentPage, regionId, customRegion]);

  const baseClinics = useMemo(() => {
    const regionalList = CLINICS_BY_REGION[regionId] || [];
    const globalList = CLINICS_BY_REGION['total-anon-earth'] || [];
    const combined = [...regionalList, ...dynamicClinics, ...loadedContinentCenters, ...globalList];
    const seenIds = new Set();
    const deduped = [];
    for (const item of combined) {
      if (!item || !item.id || seenIds.has(item.id)) continue;
      seenIds.add(item.id);
      deduped.push(item);
    }
    return deduped;
  }, [regionId, dynamicClinics, loadedContinentCenters]);

  const clinics = useMemo(() => {
    const validLive = liveDiscoveredClinics.filter((lc) => {
      if (!lc || !lc.id) return false;
      const titleEn = lc.name?.en || (typeof lc.name === 'string' ? lc.name : '');
      if (isInvalidFacilityName(titleEn)) return false;
      const isDup = baseClinics.some(
        (bc) =>
          Math.abs((bc.lat || 0) - (lc.lat || 0)) < 0.0035 &&
          Math.abs((bc.lng || 0) - (lc.lng || 0)) < 0.0035
      );
      return !isDup;
    });
    return [...baseClinics, ...validLive].filter((c) => {
      const titleEn = c?.name?.en || (typeof c?.name === 'string' ? c.name : '');
      return !isInvalidFacilityName(titleEn);
    });
  }, [baseClinics, liveDiscoveredClinics]);

  // User's active coordinates for Emergency Contacts distance sorting
  const emergencyUserLoc =
    regionId === 'total-anon-earth' && mapCenterCoords
      ? mapCenterCoords
      : currentRegion.userLocation || [20.0, 15.0];

  const isSafeHavenFacility = (c) => {
    if (!c) return false;
    const rawType = String(c.type || '').trim().toLowerCase();
    return (
      rawType === 'safe-haven' ||
      rawType === 'safe haven' ||
      rawType === 'safehaven' ||
      rawType === 'safe_haven' ||
      rawType.includes('safe') ||
      rawType.includes('haven') ||
      rawType.includes('shelter') ||
      rawType.includes('refuge') ||
      rawType.includes('crisis')
    );
  };

  const allGlobalEmergencyPool = useMemo(() => {
    const curatedPool = [
      ...loadedContinentCenters,
      ...(CLINICS_BY_REGION['total-anon-earth'] || []),
      ...(CLINICS_BY_REGION['coxs-bazar'] || []),
      ...(CLINICS_BY_REGION['somalia-mogadishu'] || [])
    ];
    const seen = new Set();
    const syntheticIds = new Set(['custom-wfs-1', 'custom-obgyn-1', 'precise-anon-wfs-1', 'precise-anon-hosp-1']);
    const result = [];

    for (const c of curatedPool) {
      if (!c || !c.id || syntheticIds.has(c.id) || seen.has(c.id)) continue;
      if (typeof c.lat !== 'number' || typeof c.lng !== 'number') continue;
      seen.add(c.id);
      result.push(c);
    }

    for (const liveC of liveDiscoveredClinics) {
      if (!liveC || !liveC.id || seen.has(liveC.id)) continue;
      if (typeof liveC.lat !== 'number' || typeof liveC.lng !== 'number') continue;
      // Skip live OSM entries that lack a real phone number or duplicate a curated facility within 2.5 km
      const hasRealPhone =
        liveC.phone &&
        String(liveC.phone).trim() &&
        !/Local Emergency|112 \/ 911/i.test(String(liveC.phone));
      if (!hasRealPhone) continue;
      const isDuplicateNearCurated = result.some(
        (cur) =>
          isSafeHavenFacility(cur) === isSafeHavenFacility(liveC) &&
          parseFloat(getDistanceKm(cur.lat, cur.lng, liveC.lat, liveC.lng)) < 2.5
      );
      if (isDuplicateNearCurated) continue;
      seen.add(liveC.id);
      result.push(liveC);
    }

    return result;
  }, [loadedContinentCenters, liveDiscoveredClinics]);

  const MATERNITY_NAME_REGEX =
    /matern|obstet|obstét|ginec|gynec|gynaec|ob\/gyn|ob-gyn|obgyn|women|woman|female|mother|mère|mere|madre|mãe|mae|materno|mulher|mujer|femme|frauen|perinat|перинатал|роддом|родильн|родилен|акушер|гинекол|женск|zayeshgah|زایشگاه|زنان|بانوان|نسایی|ولادی|زیږنتون|زچگی|زنانہ|لیڈی|مستشفى الولادة|مستشفى النساء|الأم والطفل|توليد|نسائية|حوامل|ولادة|قابلة|妇幼|妇产|妇女|妇婴|产科|妇科|孕产|母婴|婦幼|婦產|婦女|婦科|mahila|zanana|prasuti|matru|garbh|stree|प्रसूति|महिला|गर्भ|स्त्री|প্রসূতি|গাইনি|মাতৃ|নারী|ধাত্রী|মহিলা|daktor meye|baal-bassa|umuliso|dhalmada|haweenka|uurka|birth|midwife|midwifery|fistula|tug'ruq|tug‘ruq|туғруқ|таваллудхона|амаржих|төрөх|эх хүүхдийн|эхэмүт|μαιευτ|γυναικ|phụ sản|kokelo ya bomme|profamilia|reproductiv|reprodutiv|salud sexual|\bile\b|aborto|parto|prenatal|postpartum|postnatal|antenatal|breast|cervical|uter|ovari|menopaus|menstru|contracept|family planning|planificación familiar|planejamento familiar|c-section|cesarean|cesárea|césarienne|kvinno|kvinne|føde|förlossning|barnmorsk|kätilö|synnytys|naisten|nőgyógy|szülész|położn|ginekol|porod|rodilišt|maternit|ginecolog|doğum|kadın|jinekoloj|gebelik|ebelik/i;

  const PREGNANT_WOMAN_SVG_PATH =
    'M36.33 2.91 L37.59 2.86 L39.43 3.31 L40.71 4.01 L41.86 5.27 L42.99 7.42 L43.87 10.27 L44.33 12.99 L44.43 15.28 L44.36 15.42 L44.24 15.37 L43.69 13.73 L43.34 12.99 L41.43 11.40 L40.44 9.21 L39.56 8.01 L38.74 7.19 L38.01 6.82 L35.20 6.12 L33.87 5.37 L33.82 4.67 L34.03 4.11 L34.76 3.42 Z M33.83 6.22 L34.12 6.44 L34.49 8.15 L35.04 9.57 L35.73 10.74 L36.17 11.29 L36.62 11.60 L37.62 11.81 L37.48 12.38 L36.88 12.87 L36.15 13.35 L35.90 13.31 L34.75 12.05 L33.87 10.52 L33.48 9.15 L33.49 7.62 Z M35.04 6.88 L37.24 7.37 L38.12 7.69 L38.63 8.06 L38.74 8.28 L38.61 8.91 L38.10 10.27 L37.37 10.96 L36.88 10.90 L36.44 10.47 L35.48 8.69 L35.04 7.38 Z M39.31 9.18 L39.49 9.17 L39.93 9.83 L40.99 12.05 L42.57 13.21 L42.99 13.88 L44.53 19.14 L44.76 20.77 L44.75 21.73 L42.52 24.11 L38.96 27.44 L36.04 29.02 L35.62 29.14 L35.16 28.94 L32.61 27.44 L31.90 26.73 L31.20 25.56 L30.88 24.47 L30.88 22.54 L31.20 21.44 L31.79 20.39 L32.77 19.40 L34.11 18.65 L35.27 18.28 L35.84 17.75 L35.98 17.39 L35.02 16.82 L34.71 16.36 L34.71 15.97 L35.29 15.02 L35.84 14.47 L37.42 13.42 L38.17 12.75 L38.41 12.00 L38.32 11.26 L39.02 10.08 Z M40.66 15.49 L40.33 15.67 L40.28 16.16 L41.46 19.91 L41.64 21.04 L37.42 26.46 L35.84 26.52 L34.11 26.87 L33.82 27.23 L34.20 27.60 L35.62 27.29 L37.75 27.22 L40.55 23.77 L42.34 21.30 L42.45 20.90 L41.79 18.38 L41.02 15.97 Z';

  const renderMaroonPregnantIcon = (heightPx = 15, extraStyle = {}) => {
    const widthPx = Math.round(heightPx * 0.56 * 10) / 10;
    return h(
      'svg',
      {
        viewBox: '30.5 2.5 14.8 27.0',
        width: widthPx,
        height: heightPx,
        style: {
          display: 'inline-block',
          flexShrink: 0,
          overflow: 'visible',
          ...extraStyle
        },
        'aria-hidden': 'true'
      },
      h('path', {
        d: PREGNANT_WOMAN_SVG_PATH,
        fill: '#9F133A',
        fillRule: 'evenodd'
      })
    );
  };

  const getCleanClinicTitleAndPhone = (c) => {
    if (!c) return { cleanTitle: '', cleanPhone: '', cleanHotline: '' };
    // Always preserve each facility's canonical local/native title regardless of UI language selection
    let rawTitle = String(
      c.name?.en || c.names?.en || (typeof c.name === 'string' ? c.name : '') || (c.name && typeof c.name === 'object' ? Object.values(c.name)[0] : '') || ''
    ).trim();
    let extractedPhone = '';
    const match = rawTitle.match(
      /(?:[-–—•|,/(\s]*(?:tél\.?|tel\.?|téléphone|teléfono|telefono|phone|ph\.?|cel\.?|whatsapp)?\s*[:.]?\s*)((?:\+|00)?\d[\d\s\-().]{6,}\d)\)?\s*$/i
    );
    if (match && match[1]) {
      const digits = match[1].replace(/\D/g, '');
      if (digits.length >= 7) {
        extractedPhone = match[1].trim();
        const prefix = rawTitle.slice(0, match.index).replace(/[-–—•|,/\s(&]+$/, '').trim();
        if (prefix.length >= 3) {
          rawTitle = prefix;
        }
      }
    }
    rawTitle = rawTitle
      .replace(/\(([^()]*[—–][^()]*)\)/g, (_, inner) => `(${inner.replace(/\s*[—–]\s*/g, ', ')})`)
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/,\s*,+/g, ',')
      .trim();
    const cleanPhone = String(enrichedPhoneById[c.id] || c.phone || extractedPhone || '').trim();
    const rawHotline = String(c.emergencyHotline || '').trim();
    const cleanHotline = rawHotline && rawHotline !== cleanPhone ? rawHotline : '';
    return { cleanTitle: rawTitle, cleanPhone, cleanHotline };
  };

  const splitEmergencyAndWomenHelpline = (rawHotline, fallbackRegionalEmerg) => {
    const raw = String(rawHotline || '').trim();
    const fallback = String(fallbackRegionalEmerg || '').trim();
    if (!raw) {
      return { emergencyVal: fallback, womenVal: '' };
    }
    // Split on bullet (•) or pipe (|) first, then on slash (/) outside parentheses
    const tokens = [];
    const primaryParts = raw.split(/\s*[•|]\s*/).map((s) => s.trim()).filter(Boolean);
    for (const part of primaryParts) {
      // Split on ' / ' only when outside parentheses
      let depth = 0;
      let buf = '';
      for (let i = 0; i < part.length; i++) {
        const ch = part[i];
        if (ch === '(') depth++;
        else if (ch === ')') depth = Math.max(0, depth - 1);
        if (depth === 0 && part.slice(i, i + 3) === ' / ') {
          if (buf.trim()) tokens.push(buf.trim());
          buf = '';
          i += 2;
        } else {
          buf += ch;
        }
      }
      if (buf.trim()) tokens.push(buf.trim());
    }

    const womenRegex = /(women|woman|femme|frauen|violencia|g[eé]nero|domestic|abuse|\bgbv\b|\bdsva\b|safe|tlc-mama|kvinnofrid|krisesenter|ligue\s*180|dv\s*helpline|аннa|anna|ncav|\b181\b|\b1091\b|\b3919\b|\b116\s*016\b|\b016\b|\b15900\b|\b12338\b|1800\s*737\s*732|1-800-799|88788)/i;
    const emergParts = [];
    const womenParts = [];

    for (let tok of tokens) {
      if (womenRegex.test(tok)) {
        // Strip redundant "(Women Helpline)" or "(Women's Helpline)" suffix so "Women Help Line: 181" stays sleek
        const cleaned = tok.replace(/\s*\(\s*women(?:'s|’s)?\s+help\s*line\s*\)\s*$/i, '').trim();
        womenParts.push(cleaned || tok);
      } else {
        // Strip redundant "(Emergency)" suffix so "Emergency Hotline: 108 / 112" stays sleek
        const cleaned = tok.replace(/\s*\(\s*emergency\s*\)\s*$/i, '').trim();
        emergParts.push(cleaned || tok);
      }
    }

    // Re-check trailing "(Emergency)" or "(Women Helpline)" that may have been attached to the second number of a pair like "108 / 112 (Emergency)"
    const emergencyVal = emergParts.join(' / ').trim() || (womenParts.length ? fallback : raw);
    const womenVal = womenParts.join(' / ').trim();
    return { emergencyVal, womenVal };
  };

  const getHospitalMainTitleAndPertinentCenters = (c) => {
    const { cleanTitle, cleanPhone, cleanHotline } = getCleanClinicTitleAndPhone(c);
    const explicitCenters =
      c?.pertinentCenters?.[lang] ||
      c?.pertinentCenters?.en ||
      (Array.isArray(c?.pertinentCenters) ? c.pertinentCenters : null);
    if (Array.isArray(explicitCenters) && explicitCenters.length > 0) {
      return {
        mainTitle: cleanTitle,
        pertinentCenters: explicitCenters,
        cleanPhone,
        cleanHotline
      };
    }
    // If title contains " — " separating the main hospital from its unit/center, split them cleanly
    if (cleanTitle.includes(' — ')) {
      const parts = cleanTitle.split(' — ').map((p) => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        return {
          mainTitle: parts[0],
          pertinentCenters: [parts.slice(1).join(' • ')],
          cleanPhone,
          cleanHotline
        };
      }
    }
    return {
      mainTitle: cleanTitle,
      pertinentCenters: [],
      cleanPhone,
      cleanHotline
    };
  };

  const hasWomensHealthInTitle = (c) => {
    if (!c) return false;
    const allNames = c.name && typeof c.name === 'object' ? Object.values(c.name).join(' ') : String(c.name || '');
    if (isSafeHavenFacility(c)) {
      return /matern|obstet|obstét|ginec|gynec|gynaec|ob\/gyn|ob-gyn|obgyn|midwife|midwifery|perinat|daktor meye|umuliso/i.test(
        allNames
      );
    }
    return MATERNITY_NAME_REGEX.test(allNames);
  };

  const isClinicFacility = (c) => {
    if (!c || isSafeHavenFacility(c)) return false;
    return String(c.type || '').trim().toLowerCase() === 'clinic';
  };

  const isWomensHealthFacility = (c) => {
    if (!c || isSafeHavenFacility(c)) return false;
    const rawType = String(c.type || '').trim().toLowerCase();
    if (rawType === 'obgyn' || Boolean(c.offersObgyn) || hasWomensHealthInTitle(c)) return true;
    const pcList = c.pertinentCenters?.en || (Array.isArray(c.pertinentCenters) ? c.pertinentCenters : []);
    if (Array.isArray(pcList) && pcList.some((p) => MATERNITY_NAME_REGEX.test(String(p || '')))) return true;
    const svcs = c.services?.en || (Array.isArray(c.services) ? c.services : []);
    if (
      Array.isArray(svcs) &&
      svcs.some(
        (s) =>
          !/call ahead|not yet verified|not individually verified|does not|not an ob|unverified|confirm/i.test(String(s || '')) &&
          MATERNITY_NAME_REGEX.test(String(s || ''))
      )
    ) {
      return true;
    }
    return false;
  };

  const emergLat = emergencyUserLoc[0];
  const emergLng = emergencyUserLoc[1];

  const { rawSortedHospitals, rawSortedShelters } = useMemo(() => {
    const hosps = [];
    const shelt = [];
    for (let i = 0; i < allGlobalEmergencyPool.length; i++) {
      const c = allGlobalEmergencyPool[i];
      const dNum = parseFloat(getDistanceKm(emergLat, emergLng, c.lat, c.lng));
      const item = { ...c, distanceKmNum: dNum };
      if (isSafeHavenFacility(c)) shelt.push(item);
      else hosps.push(item);
    }
    hosps.sort((a, b) => a.distanceKmNum - b.distanceKmNum);
    shelt.sort((a, b) => a.distanceKmNum - b.distanceKmNum);
    return { rawSortedHospitals: hosps, rawSortedShelters: shelt };
  }, [allGlobalEmergencyPool, emergLat, emergLng]);

  // User Nation Variables:
  //   userNationVariable1: The Nation/Region noun itself (e.g. "Somalia", "Nigeria", "Colombia", "Sudan")
  //   userNationVariable2: The Demonym / Adjectival form of that Nation (e.g. "Somali", "Nigerian", "Colombian", "Sudanese")
  const {
    userNationVariable1,
    userNationVariable2,
    countryCenter: roleModelCountryCenter,
    countryZoom: roleModelCountryZoom
  } = resolveUserNationVariables(
    currentRegion,
    rawSortedHospitals.slice(0, 10),
    rawSortedShelters.slice(0, 10)
  );

  // Filter out foreign-country facilities across borders/seas when a specific nation is active
  const filterByActiveNationOrLocalRadius = (sortedList) => {
    if (!userNationVariable1 || userNationVariable1 === 'Planet Earth') {
      return sortedList.slice(0, 25);
    }
    const nationLower = userNationVariable1.toLowerCase();
    const isSameNation = (c) => {
      const hay = `${c.regionDistrict || ''} ${c.address?.en || ''} ${c.name?.en || ''}`.toLowerCase();
      if (nationLower === 'sudan') {
        return hay.includes('sudan') && !hay.includes('south sudan');
      }
      return hay.includes(nationLower) || c.distanceKmNum <= 250;
    };
    const sameNationItems = sortedList.filter(isSameNation);
    return (sameNationItems.length > 0 ? sameNationItems : sortedList.filter((c) => c.distanceKmNum <= 500)).slice(0, 25);
  };

  const closestHospitals = filterByActiveNationOrLocalRadius(rawSortedHospitals);
  const closestShelters = filterByActiveNationOrLocalRadius(rawSortedShelters);

  const beingAWomanContent = getBeingAWomanContent(
    userNationVariable1,
    userNationVariable2,
    currentRegion
  );

  const roleModelMapContainerRef = useRef(null);
  const roleModelLeafletMapRef = useRef(null);

  useEffect(() => {
    if (
      activeTab !== 'issues' ||
      educationSelection?.type !== 'being-a-woman' ||
      beingWomanSubTab !== 'role-models'
    ) {
      if (roleModelLeafletMapRef.current) {
        roleModelLeafletMapRef.current.remove();
        roleModelLeafletMapRef.current = null;
      }
      return;
    }
    const L = window.L;
    if (!L || !roleModelMapContainerRef.current) return;

    if (roleModelLeafletMapRef.current) {
      roleModelLeafletMapRef.current.remove();
      roleModelLeafletMapRef.current = null;
    }

    const rmMap = L.map(roleModelMapContainerRef.current, {
      center: roleModelCountryCenter || [5.1521, 46.1996],
      zoom: roleModelCountryZoom || 6,
      zoomControl: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors • FemPowHer Role Models Map',
      maxZoom: 18
    }).addTo(rmMap);

    const roleModelsList = beingAWomanContent.roleModels || [];
    roleModelsList.forEach((rm) => {
      if (typeof rm.lat !== 'number' || typeof rm.lng !== 'number') return;
      const isSelected = selectedRoleModel && selectedRoleModel.id === rm.id;
      const pinHtml = `<div style="
        background:${isSelected ? '#6E0926' : '#E30B52'};
        color:#FFFFFF;
        border:2.5px solid #FEACEC;
        border-radius:9999px;
        padding:3px 9px;
        font-family:'Kefa',serif;
        font-size:11px;
        font-weight:800;
        white-space:nowrap;
        box-shadow:0 3px 10px rgba(159,19,58,0.45);
        cursor:pointer;
      ">${rm.name}</div>`;
      const icon = L.divIcon({
        className: 'fempowher-rolemodel-pin',
        html: pinHtml,
        iconSize: [120, 28],
        iconAnchor: [60, 14]
      });
      const marker = L.marker([rm.lat, rm.lng], { icon }).addTo(rmMap);
      marker.on('click', () => {
        setSelectedRoleModel(rm);
      });
    });

    setTimeout(() => {
      try {
        rmMap.invalidateSize();
      } catch (e) {}
    }, 120);

    roleModelLeafletMapRef.current = rmMap;

    return () => {
      if (roleModelLeafletMapRef.current) {
        roleModelLeafletMapRef.current.remove();
        roleModelLeafletMapRef.current = null;
      }
    };
  }, [
    activeTab,
    educationSelection,
    beingWomanSubTab,
    userNationVariable1,
    selectedRoleModel
  ]);

  // Automatically enrich visible Emergency Contact addresses into exact Google Search format
  // (<house_number> <road>, <suburb>, <city>, <postcode>, <country>) if an entry only has a city/region address
  useEffect(() => {
    if (activeTab !== 'emergency') return;
    const visibleItems = [
      ...closestHospitals.slice(0, visibleHospitalsCount),
      ...closestShelters.slice(0, visibleSheltersCount)
    ];
    let cancelled = false;

    const formatGoogleStyleAddress = (addrObj, fallbackAddr) => {
      if (!addrObj) return fallbackAddr;
      const cleanWard = (s) => (s ? String(s).replace(/\s+Ward\s+\d+$/i, '').trim() : '');
      const houseNum = (addrObj.house_number || '').trim();
      const road = (addrObj.road || addrObj.pedestrian || addrObj.street || addrObj.highway || '').trim();
      const streetLine = [houseNum, road].filter(Boolean).join(' ').trim();
      const suburb = cleanWard(
        addrObj.suburb || addrObj.neighbourhood || addrObj.quarter || addrObj.residential || addrObj.village || addrObj.hamlet || ''
      );
      const city = cleanWard(addrObj.city || addrObj.town || addrObj.municipality || addrObj.county || '');
      const postcode = (addrObj.postcode || '').trim();
      const country = (addrObj.country || '').trim();

      const rawParts = [streetLine, suburb, city, postcode, country].filter(Boolean);
      const deduped = [];
      for (const p of rawParts) {
        if (!deduped.some((ex) => ex.toLowerCase() === p.toLowerCase())) {
          deduped.push(p);
        }
      }
      return deduped.length >= 3 ? deduped.join(', ') : fallbackAddr;
    };

    (async () => {
      for (const item of visibleItems) {
        if (cancelled) break;
        if (enrichedAddressById[item.id]) continue;
        // Skip entries that already have hand-verified exact Google Search street addresses
        if (
          item.pertinentCenters ||
          item.id === 'world-hosp-1' ||
          item.id === 'world-hosp-2' ||
          item.id === 'world-safe-2' ||
          item.id.startsWith('usa-') ||
          item.id.startsWith('ma-') ||
          item.id.startsWith('gnws-') ||
          item.id.startsWith('kazakh-') ||
          item.id.startsWith('za-wiki-hosp-') ||
          item.id.startsWith('za-safe-user-') ||
          item.id.startsWith('canada-safe-user-') ||
          item.id.startsWith('namibia-hosp-') ||
          item.id.startsWith('zimbabwe-wiki-hosp-') ||
          item.id.startsWith('caboverde-hosp-') ||
          item.id.startsWith('nigeria-wiki-hosp-') ||
          item.id.startsWith('nigeria-safe-user-') ||
          item.id.startsWith('brazil-wiki-hosp-') ||
          item.id.startsWith('brazil-acolhimento-safe-') ||
          item.id.startsWith('brazil-legal-hosp-') ||
          item.id.startsWith('peru-aurora-safe-') ||
          item.id.startsWith('peru-minsa-hosp-') ||
          item.id.startsWith('latam-dir-') ||
          item.id.startsWith('sudan-krt-') ||
          item.id.startsWith('zw-fb-') ||
          item.id.startsWith('lila-')
        ) {
          continue;
        }
        const rawAddr = item.address?.en || '';

        const cacheKey = `fempowher_gaddr_v204_${item.id}`;
        try {
          const cached = localStorage.getItem(cacheKey);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed.addr) setEnrichedAddressById((prev) => ({ ...prev, [item.id]: parsed.addr }));
            if (parsed.phone) setEnrichedPhoneById((prev) => ({ ...prev, [item.id]: parsed.phone }));
            if (parsed.hours) setEnrichedHoursById((prev) => ({ ...prev, [item.id]: parsed.hours }));
            continue;
          }
        } catch (e) {}

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${item.lat}&lon=${item.lng}&addressdetails=1&extratags=1&accept-language=en`
          );
          if (!res.ok) continue;
          const data = await res.json();
          if (cancelled) break;
          const hasRealOnlineRoad = !!(data?.address?.road || data?.address?.pedestrian || data?.address?.street);
          const formatted = hasRealOnlineRoad ? formatGoogleStyleAddress(data?.address, rawAddr) : rawAddr;
          const onlinePhone =
            data?.extratags?.phone ||
            data?.extratags?.['contact:phone'] ||
            data?.extratags?.telephone ||
            '';
          const rawOnlineHours = data?.extratags?.opening_hours || '';
          const onlineHours =
            rawOnlineHours === '24/7'
              ? 'Open 24 hours'
              : rawOnlineHours
              ? rawOnlineHours
              : '';
          if (formatted) {
            setEnrichedAddressById((prev) => ({ ...prev, [item.id]: formatted }));
          }
          if (onlinePhone) {
            setEnrichedPhoneById((prev) => ({ ...prev, [item.id]: onlinePhone }));
          }
          if (onlineHours) {
            setEnrichedHoursById((prev) => ({ ...prev, [item.id]: onlineHours }));
          }
          try {
            localStorage.setItem(cacheKey, JSON.stringify({ addr: formatted, phone: onlinePhone, hours: onlineHours }));
          } catch (e) {}
        } catch (e) {}
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [activeTab, visibleHospitalsCount, visibleSheltersCount, regionId, customRegion, mapCenterCoords]);

  const extractContactLines = (clinic) => {
    const lines = [];
    const { cleanPhone } = getCleanClinicTitleAndPhone(clinic);
    const rawPhone = cleanPhone || enrichedPhoneById[clinic.id] || clinic.phone || '';
    if (rawPhone && String(rawPhone).trim()) {
      const cleanedPhone = String(rawPhone)
        .replace(/^(911|112|999|000|111|100|10177|113|190|Local Emergency)\s*\/\s*/i, '')
        .trim();
      const firstDial = cleanedPhone.split('/')[0].trim();
      lines.push({ label: 'Phone', value: cleanedPhone, href: `tel:${firstDial}` });
    }
    if (clinic.email && String(clinic.email).trim()) {
      lines.push({ label: 'Email', value: String(clinic.email).trim(), href: `mailto:${String(clinic.email).trim()}` });
    } else {
      const dirText = clinic.directionsText?.[lang] || clinic.directionsText?.en || '';
      const emailMatch = dirText.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g);
      if (emailMatch && emailMatch.length > 0) {
        lines.push({ label: 'Email', value: emailMatch.join(' / '), href: `mailto:${emailMatch[0]}` });
      }
    }
    if (clinic.website && String(clinic.website).trim()) {
      lines.push({ label: 'Website', value: String(clinic.website).trim(), href: String(clinic.website).trim() });
    }
    return lines;
  };

  const extractOpenHours = (clinic) => {
    if (clinic.openHours && String(clinic.openHours).trim()) {
      return String(clinic.openHours).trim();
    }
    if (enrichedHoursById[clinic.id] && String(enrichedHoursById[clinic.id]).trim()) {
      return String(enrichedHoursById[clinic.id]).trim();
    }
    return '';
  };

  const filteredClinics = useMemo(() => {
    return clinics.filter((c) => {
      if (clinicFilter === 'all') return true;
      if (clinicFilter === 'safe-haven') return isSafeHavenFacility(c);
      if (clinicFilter === 'obgyn') {
        return isWomensHealthFacility(c);
      }
      if (clinicFilter === 'clinic') return isClinicFacility(c);
      if (clinicFilter === 'hospital') return !isSafeHavenFacility(c) && !isClinicFacility(c);
      return c.type === clinicFilter;
    });
  }, [clinics, clinicFilter]);

  // Automatically dismiss FemPowHerPreloader after 2.6 seconds
  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2600);
    return () => clearTimeout(timer);
  }, [isLoading]);

  const navigateWithPreloader = (targetPage) => {
    setIsLoading(true);
    setCurrentPage(targetPage);
  };

  const speakText = (id, textToSpeak) => {
    if (!('speechSynthesis'in window)) {
      alert('Audio read-aloud: '+ textToSpeak);
      return;
    }
    window.speechSynthesis.cancel();
    if (speakingId === id) {
      setSpeakingId(null);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    const langObj = LANGUAGES.find((l) => l.code === lang);
    utterance.lang = langObj?.speechLang || 'en-US';
    utterance.rate = 0.92;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Unified region/location resolver for Anonymous, New Users, Returning Users, and In-App Search
  const resolveLocationAndSetRegion = async ({ nation = '', region = '', rawQuery = '', chosenLang = lang }) => {
    const cleanRegion = String(region || '').trim();
    const cleanNation = String(nation || '').trim();
    const combinedQuery = rawQuery.trim() || [cleanRegion, cleanNation].filter(Boolean).join(', ');
    const lower = combinedQuery.toLowerCase();

    if (!lower) {
      return { regionId: regionId || 'total-anon-earth', customRegion };
    }

    // 1. Cox's Bazar & Rohingya Camps (handles "Cox's Bazar", "Coz bazaar", "Cox bazaar", "Ukhiya", "Rohingya", etc.)
    if (
      lower.includes('cox') ||
      lower.includes('coz') ||
      lower.includes('bazar') ||
      lower.includes('bazaar') ||
      lower.includes('ukhiya') ||
      lower.includes('ukhia') ||
      lower.includes('rohingya') ||
      lower.includes('ruáingga') ||
      lower.includes('ruaingga') ||
      lower.includes('kutupalong') ||
      lower.includes('teknaf') ||
      lower.includes('ramu') ||
      lower.includes('chakaria') ||
      lower.includes('kutubdia') ||
      lower.includes('pekua') ||
      lower.includes('maheshkhali') ||
      lower.includes('nayapara') ||
      lower.includes('balukhali') ||
      lower.includes('bhasan char')
    ) {
      setCustomRegion(null);
      setRegionId('coxs-bazar');
      setMapCenterCoords([21.48, 92.03]);
      setMapZoom(10);
      return { regionId: 'coxs-bazar', customRegion: null };
    }

    // 2. Balochistan (handles "Balochistan", "Baluchistan", "Quetta", "Gwadar", "Turbat", "Kalat", "Khuzdar", "Makran", etc.)
    if (
      lower.includes('baloch') ||
      lower.includes('baluch') ||
      lower.includes('quetta') ||
      lower.includes('gwadar') ||
      lower.includes('turbat') ||
      lower.includes('khuzdar') ||
      lower.includes('kalat') ||
      lower.includes('makran') ||
      lower.includes('zhob') ||
      lower.includes('chaman') ||
      lower.includes('sibi') ||
      lower.includes('lasbela') ||
      lower.includes('panjgur') ||
      lower.includes('loralai') ||
      lower.includes('nushki') ||
      lower.includes('chagai') ||
      lower.includes('zahedan') ||
      lower.includes('chabahar')
    ) {
      const balochTownCoords = [
        { match: 'gwadar', lat: 25.1216, lon: 62.3254, zoom: 10, label: 'Gwadar, Balochistan' },
        { match: 'turbat', lat: 26.0081, lon: 63.0383, zoom: 10, label: 'Turbat, Balochistan' },
        { match: 'khuzdar', lat: 27.8165, lon: 66.6057, zoom: 10, label: 'Khuzdar, Balochistan' },
        { match: 'kalat', lat: 29.0258, lon: 66.5916, zoom: 10, label: 'Kalat, Balochistan' },
        { match: 'chaman', lat: 30.921, lon: 66.4597, zoom: 10, label: 'Chaman, Balochistan' },
        { match: 'zhob', lat: 31.3417, lon: 69.4486, zoom: 10, label: 'Zhob, Balochistan' },
        { match: 'sibi', lat: 29.543, lon: 67.8773, zoom: 10, label: 'Sibi, Balochistan' },
        { match: 'zahedan', lat: 29.4963, lon: 60.8629, zoom: 10, label: 'Zahedan, Sistan & Baluchestan' },
        { match: 'chabahar', lat: 25.2919, lon: 60.643, zoom: 10, label: 'Chabahar, Sistan & Baluchestan' }
      ];
      const specificTown = balochTownCoords.find((t) => lower.includes(t.match));
      if (specificTown) {
        const townReg = {
          id: 'custom',
          nameEn: specificTown.label,
          nameLocal: specificTown.label,
          country: cleanNation || 'Pakistan',
          defaultLang: chosenLang || 'bal',
          secondaryLang: 'en',
          center: [specificTown.lat, specificTown.lon],
          zoom: specificTown.zoom,
          userLocation: [specificTown.lat, specificTown.lon],
          userLocationLabel: {
            en: specificTown.label,
            rhg: specificTown.label,
            bn: specificTown.label,
            so: specificTown.label
          }
        };
        setCustomRegion(townReg);
        setRegionId('custom');
        setMapCenterCoords([specificTown.lat, specificTown.lon]);
        setMapZoom(specificTown.zoom);
        return { regionId: 'custom', customRegion: townReg };
      }
      setCustomRegion(null);
      setRegionId('balochistan-pakistan');
      setMapCenterCoords([28.95, 65.50]);
      setMapZoom(7);
      return { regionId: 'balochistan-pakistan', customRegion: null };
    }

    // 3. Mogadishu & Banadir, Somalia
    if (
      lower.includes('mogadishu') ||
      lower.includes('muqdisho') ||
      lower.includes('banadir') ||
      lower.includes('banaadir') ||
      lower.includes('baidoa') ||
      lower.includes('baydhabo')
    ) {
      setCustomRegion(null);
      setRegionId('somalia-mogadishu');
      setMapCenterCoords([2.0469, 45.3182]);
      setMapZoom(12);
      return { regionId: 'somalia-mogadishu', customRegion: null };
    }

    // 4. Dhaka, Bangladesh
    if (lower.includes('dhaka') || lower.includes('korail')) {
      setCustomRegion(null);
      setRegionId('dhaka-bangladesh');
      setMapCenterCoords([23.7806, 90.407]);
      setMapZoom(12);
      return { regionId: 'dhaka-bangladesh', customRegion: null };
    }

    // 4b. Massachusetts, United States
    if (lower.includes('massachusetts') || lower.includes('boston') || lower === 'ma, usa' || lower === 'ma, united states') {
      setCustomRegion(null);
      setRegionId('us-massachusetts');
      setMapCenterCoords([42.3601, -71.0589]);
      setMapZoom(9);
      return { regionId: 'us-massachusetts', customRegion: null };
    }

    // 4c. Explicit Sudan vs South Sudan match so searching "Sudan" never lands in South Sudan
    if (lower === 'sudan' || lower === 'republic of the sudan' || lower === 'khartoum' || lower === 'khartoum, sudan') {
      const sudanReg = {
        id: 'custom',
        nameEn: 'Sudan',
        nameLocal: 'Sudan',
        country: 'Sudan',
        defaultLang: chosenLang,
        secondaryLang: 'en',
        center: [15.5007, 32.5599],
        zoom: 5,
        userLocation: [15.5007, 32.5599],
        userLocationLabel: {
          en: 'Sudan',
          rhg: 'Sudan',
          bn: 'Sudan',
          so: 'Sudan'
        }
      };
      setCustomRegion(sudanReg);
      setRegionId('custom');
      setMapCenterCoords([15.5007, 32.5599]);
      setMapZoom(5);
      return { regionId: 'custom', customRegion: sudanReg };
    }

    // 5. Exact Nation Match (instant, 100% accurate center & country-wide zoom — e.g. "Türkiye", "Mexico", "Germany")
    const matchedDictEntry = Object.entries(NATION_TO_DEMONYM_MAP)
      .sort((a, b) => b[0].length - a[0].length)
      .find(([k]) => lower.includes(k))?.[1];

    if (
      matchedDictEntry &&
      !cleanRegion &&
      (lower === matchedDictEntry.nation.toLowerCase() ||
        Object.entries(NATION_TO_DEMONYM_MAP).some(([k, v]) => v === matchedDictEntry && lower === k))
    ) {
      const dictReg = {
        id: 'custom',
        nameEn: matchedDictEntry.nation,
        nameLocal: matchedDictEntry.nation,
        country: matchedDictEntry.nation,
        defaultLang: chosenLang,
        secondaryLang: 'en',
        center: matchedDictEntry.center,
        zoom: matchedDictEntry.zoom || 6,
        userLocation: matchedDictEntry.center,
        userLocationLabel: {
          en: matchedDictEntry.nation,
          rhg: matchedDictEntry.nation,
          bn: matchedDictEntry.nation,
          so: matchedDictEntry.nation
        }
      };
      setCustomRegion(dictReg);
      setRegionId('custom');
      setMapCenterCoords(matchedDictEntry.center);
      setMapZoom(matchedDictEntry.zoom || 6);
      return { regionId: 'custom', customRegion: dictReg };
    }

    // 5b. Multi-Provider Global Geocoding (Photon -> Open-Meteo -> Nominatim) so small rural villages
    //     like "Laluri" and every town/city on Earth resolve fast even if Nominatim rate-limits!

    const geocodePlace = async (qTry) => {
      // 5a. Photon (OpenStreetMap-backed, CORS-friendly, handles villages & multilingual queries cleanly)
      try {
        const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(qTry)}&limit=1`);
        if (res.ok) {
          const data = await res.json();
          const feat = data?.features?.[0];
          if (feat && Array.isArray(feat.geometry?.coordinates) && feat.geometry.coordinates.length >= 2) {
            const lon = parseFloat(feat.geometry.coordinates[0]);
            const lat = parseFloat(feat.geometry.coordinates[1]);
            const props = feat.properties || {};
            let maxSpan = null;
            if (Array.isArray(props.extent) && props.extent.length === 4) {
              const lonSpan = Math.abs(props.extent[2] - props.extent[0]);
              const latSpan = Math.abs(props.extent[1] - props.extent[3]);
              maxSpan = Math.max(latSpan, lonSpan);
            }
            const displayParts = [props.name, props.city || props.county, props.state, props.country].filter(Boolean);
            return {
              lat,
              lon,
              maxSpan,
              placeType: props.type || props.osm_value || '',
              country: props.country || '',
              shortName: props.name || qTry,
              displayName: displayParts.join(', ') || qTry
            };
          }
        }
      } catch (err) {}

      // 5b. Open-Meteo Global Geocoding (millions of rural villages & towns, CORS-friendly, no rate limits)
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(qTry)}&count=1&language=en&format=json`
        );
        if (res.ok) {
          const data = await res.json();
          const place = data?.results?.[0];
          if (place && typeof place.latitude === 'number' && typeof place.longitude === 'number') {
            const displayParts = [place.name, place.admin2, place.admin1, place.country].filter(Boolean);
            return {
              lat: place.latitude,
              lon: place.longitude,
              maxSpan: place.feature_code === 'PCLI' ? 12 : place.feature_code === 'ADM1' ? 4 : 0.25,
              placeType: place.feature_code || '',
              country: place.country || '',
              shortName: place.name || qTry,
              displayName: displayParts.join(', ') || qTry
            };
          }
        }
      } catch (err) {}

      // 5c. OpenStreetMap Nominatim (tertiary backup)
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&accept-language=en&q=${encodeURIComponent(qTry)}&limit=1`
        );
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            const place = data[0];
            let maxSpan = null;
            if (Array.isArray(place.boundingbox) && place.boundingbox.length === 4) {
              const latSpan = Math.abs(parseFloat(place.boundingbox[1]) - parseFloat(place.boundingbox[0]));
              const lonSpan = Math.abs(parseFloat(place.boundingbox[3]) - parseFloat(place.boundingbox[2]));
              maxSpan = Math.max(latSpan, lonSpan);
            }
            const parts = String(place.display_name || '').split(',').map((s) => s.trim()).filter(Boolean);
            return {
              lat: parseFloat(place.lat),
              lon: parseFloat(place.lon),
              maxSpan,
              placeType: place.type || '',
              country: parts[parts.length - 1] || '',
              shortName: parts[0] || qTry,
              displayName: place.display_name || qTry
            };
          }
        }
      } catch (err) {}

      return null;
    };

    const candidateQueries = [combinedQuery, cleanRegion, cleanNation].filter(Boolean);
    for (const qTry of candidateQueries) {
      const geo = await geocodePlace(qTry);
      if (geo && Number.isFinite(geo.lat) && Number.isFinite(geo.lon)) {
        const { lat, lon } = geo;
        let targetZoom = cleanRegion ? 9 : 11;
        if (geo.maxSpan !== null && Number.isFinite(geo.maxSpan)) {
          if (geo.maxSpan > 18) targetZoom = 5;
          else if (geo.maxSpan > 8) targetZoom = 6;
          else if (geo.maxSpan > 3.5) targetZoom = 7;
          else if (geo.maxSpan > 1.5) targetZoom = 8;
          else if (geo.maxSpan > 0.5) targetZoom = 9;
          else targetZoom = 11;
        } else if (geo.placeType === 'country') {
          targetZoom = 5;
        } else if (geo.placeType === 'state') {
          targetZoom = 7;
        }
        const resolvedCountryName =
          cleanNation ||
          (matchedDictEntry ? matchedDictEntry.nation : geo.country || geo.shortName);
        const labelShort =
          cleanRegion ||
          cleanNation ||
          (matchedDictEntry && lower === matchedDictEntry.nation.toLowerCase()
            ? matchedDictEntry.nation
            : geo.shortName);
        const newReg = {
          id: 'custom',
          nameEn: matchedDictEntry && !cleanRegion ? matchedDictEntry.nation : geo.displayName || combinedQuery,
          nameLocal: labelShort,
          country: resolvedCountryName,
          defaultLang: chosenLang,
          secondaryLang: 'en',
          center: [lat, lon],
          zoom: targetZoom,
          userLocation: [lat, lon],
          userLocationLabel: {
            en: labelShort,
            rhg: labelShort,
            bn: labelShort,
            so: labelShort
          }
        };
        setCustomRegion(newReg);
        setRegionId('custom');
        setMapCenterCoords([lat, lon]);
        setMapZoom(targetZoom);
        return { regionId: 'custom', customRegion: newReg };
      }
    }

    // 5b. Direct Nation Dictionary Match (instant offline fallback for any nation in NATION_TO_DEMONYM_MAP, e.g. Bhutan!)
    if (matchedDictEntry) {
      const dictReg = {
        id: 'custom',
        nameEn: matchedDictEntry.nation,
        nameLocal: matchedDictEntry.nation,
        country: matchedDictEntry.nation,
        defaultLang: chosenLang,
        secondaryLang: 'en',
        center: matchedDictEntry.center,
        zoom: matchedDictEntry.zoom || 6,
        userLocation: matchedDictEntry.center,
        userLocationLabel: {
          en: matchedDictEntry.nation,
          rhg: matchedDictEntry.nation,
          bn: matchedDictEntry.nation,
          so: matchedDictEntry.nation
        }
      };
      setCustomRegion(dictReg);
      setRegionId('custom');
      setMapCenterCoords(matchedDictEntry.center);
      setMapZoom(matchedDictEntry.zoom || 6);
      return { regionId: 'custom', customRegion: dictReg };
    }

    // 6. Offline / Fallback Lookup against our Global Facilities (loads any remaining continent slices on demand)
    let globalFacilities = [...loadedContinentCenters, ...(CLINICS_BY_REGION['total-anon-earth'] || [])];
    const searchTerms = [cleanRegion.toLowerCase(), cleanNation.toLowerCase(), lower].filter(Boolean);
    const findOfflineMatches = (pool) => {
      for (const term of searchTerms) {
        const matched = pool.filter((c) => {
          const hay = `${c.regionDistrict || ''} ${c.name?.en || ''} ${c.address?.en || ''}`.toLowerCase();
          if (term === 'sudan') {
            return hay.includes('sudan') && !hay.includes('south sudan');
          }
          return hay.includes(term);
        });
        if (matched.length > 0) return { term, matched };
      }
      return null;
    };
    let offlineHit = findOfflineMatches(globalFacilities);
    if (!offlineHit) {
      const allLoaded = await ensureContinentsLoaded(ALL_CONTINENT_KEYS);
      globalFacilities = [...allLoaded, ...(CLINICS_BY_REGION['total-anon-earth'] || [])];
      offlineHit = findOfflineMatches(globalFacilities);
    }
    if (offlineHit) {
      const { term, matched } = offlineHit;
      const avgLat = matched.reduce((acc, c) => acc + c.lat, 0) / matched.length;
      const avgLng = matched.reduce((acc, c) => acc + c.lng, 0) / matched.length;
      const targetZoom = cleanRegion && term === cleanRegion.toLowerCase() ? 9 : 6;
      const labelShort = cleanRegion || cleanNation || combinedQuery;
      const fallbackReg = {
        id: 'custom',
        nameEn: combinedQuery,
        nameLocal: labelShort,
        country: cleanNation || labelShort,
        defaultLang: chosenLang,
        secondaryLang: 'en',
        center: [avgLat, avgLng],
        zoom: targetZoom,
        userLocation: [avgLat, avgLng],
        userLocationLabel: {
          en: labelShort,
          rhg: labelShort,
          bn: labelShort,
          so: labelShort
        }
      };
      setCustomRegion(fallbackReg);
      setRegionId('custom');
      setMapCenterCoords([avgLat, avgLng]);
      setMapZoom(targetZoom);
      return { regionId: 'custom', customRegion: fallbackReg };
    }

    return { regionId: regionId || 'total-anon-earth', customRegion };
  };

  const handleGlobalRegionSearch = async (e) => {
    if (e) e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setIsSearchingGeo(true);
    setSearchFeedback('Searching Earth map...');
    const res = await resolveLocationAndSetRegion({ rawQuery: q, chosenLang: lang });
    setIsSearchingGeo(false);
    if (res.regionId === 'coxs-bazar') {
      setLang('rhg');
      setSearchFeedback('Matched Cox’s Bazar & Ukhiya Rohingya Camps');
    } else if (res.regionId === 'balochistan-pakistan') {
      setLang('bal');
      setSearchFeedback('Matched Balochistan Region');
    } else if (res.regionId === 'somalia-mogadishu') {
      setLang('so');
      setSearchFeedback('Matched Mogadishu, Somalia');
    } else if (res.customRegion) {
      setSearchFeedback(`Found "${res.customRegion.nameEn}" on Earth!`);
    }
  };

  useEffect(() => {
    if (isLoading || (currentPage !== 'MainApp'&& currentPage !== 'TotalAnon') || activeTab !== 'map') return;
    const L = window.L;
    if (!L || !mapContainerRef.current) return;

    const currentViewKey = `${regionId}_${customRegion ? `${customRegion.center[0]}_${customRegion.center[1]}_${customRegion.zoom}` : `${currentRegion.center[0]}_${currentRegion.center[1]}_${currentRegion.zoom}`}`;

    if (!leafletMapRef.current || leafletMapRef.current.getContainer() !== mapContainerRef.current) {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
        canvasPinLayerRef.current = null;
        tileLayerRef.current = null;
        tileLayerStyleRef.current = null;
      }
      const map = L.map(mapContainerRef.current, {
        center: currentRegion.center,
        zoom: currentRegion.zoom,
        zoomControl: false
      });
      L.control.zoom({ position: 'topright'}).addTo(map);
      leafletMapRef.current = map;
      layerGroupRef.current = L.layerGroup().addTo(map);
      canvasPinLayerRef.current = createCanvasPinLayer(L, {
        isSafeHavenFacility,
        isClinicFacility,
        getTooltipHtml: (clinic) => {
          const cName = getCleanClinicTitleAndPhone(clinic).cleanTitle;
          const safeNameHtml = cName.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          return isWomensHealthFacility(clinic)
            ? `<span style="display:inline-flex;align-items:center;gap:5px;"><span>${safeNameHtml}</span><svg viewBox="30.5 2.5 14.8 27.0" width="8.5" height="15" style="display:inline-block;flex-shrink:0;overflow:visible;" aria-hidden="true"><path d="${PREGNANT_WOMAN_SVG_PATH}" fill="#9F133A" fill-rule="evenodd"/></svg></span>`
            : safeNameHtml;
        },
        onSelectClinic: (clinic) => {
          setSelectedClinic(clinic);
          map.flyTo([clinic.lat, clinic.lng], Math.max(map.getZoom(), 11), { duration: 0.7 });
        }
      }).addTo(map);
      lastMapViewKeyRef.current = currentViewKey;
      setMapZoom(currentRegion.zoom);
      setMapCenterCoords(currentRegion.center);

      map.on('zoomend', () => {
        setMapZoom(map.getZoom());
      });

      // Layer 1 Live Discovery: When user zooms/pans into any region, rural district, or town on Earth (zoom >= 5),
      // automatically fetch real local hospitals, rural health posts, midwives, and safe havens
      map.on('moveend', async () => {
        const z = map.getZoom();
        const c = map.getCenter();
        const b = map.getBounds();
        // Dynamically lazy-load any continent slice(s) entering the visible map viewport
        const visibleContinents = getContinentsForBounds(b.getSouth(), b.getWest(), b.getNorth(), b.getEast(), z);
        if (visibleContinents.length > 0) {
          ensureContinentsLoaded(visibleContinents);
        }
        if (z >= 4) {
          setMapCenterCoords([c.lat, c.lng]);
        }
        // Live OpenStreetMap Overpass clinic discovery is permanently disabled:
        // all pins come strictly from verified official government and trusted NGO directories.
      });

      setTimeout(() => {
        map.invalidateSize();
        map.setView(currentRegion.center, currentRegion.zoom);
      }, 50);
    } else if (lastMapViewKeyRef.current !== currentViewKey) {
      lastMapViewKeyRef.current = currentViewKey;
      leafletMapRef.current.setView(currentRegion.center, currentRegion.zoom);
      setMapZoom(currentRegion.zoom);
      setMapCenterCoords(currentRegion.center);
    }

    const map = leafletMapRef.current;
    const lg = layerGroupRef.current;

    // Only rebuild the background tile layer when mapStyle actually changes (never flash tiles on pan/zoom/click!)
    if (!tileLayerRef.current || tileLayerStyleRef.current !== mapStyle) {
      if (tileLayerRef.current) {
        map.removeLayer(tileLayerRef.current);
      }
      if (mapStyle === 'satellite') {
        tileLayerRef.current = L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          {
            attribution: 'Satellite © Esri, Maxar, Earthstar Geographics',
            maxZoom: 18
          }
        ).addTo(map);
      } else {
        tileLayerRef.current = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors • FemPowHer Humanitarian Map',
          maxZoom: 18
        }).addTo(map);
      }
      tileLayerStyleRef.current = mapStyle;
    }

    lg.clearLayers();

    const userLoc = currentRegion.userLocation;
    const displayUser = UserNameChoiceInsert1;
    const userLabel =
      currentRegion.userLocationLabel?.[lang] || currentRegion.userLocationLabel?.en || 'Your Location';

    // Only place a personal userLocation marker when viewing a specific region (not on Global Planet View)
    if (regionId !== 'total-anon-earth') {
      const userMarker = L.marker(userLoc, {
        icon: L.divIcon({
          className: 'user-loc-icon',
          html: `<div style="width: 18px;
            height: 18px;
            background: #FFFFFF;
            border: 4px solid #9F133A;
            border-radius: 50%;
            box-shadow: 0 0 0 4px rgba(254,172,236,0.65), 0 2px 6px rgba(0,0,0,0.4);
          " title="${userLabel}"></div>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        })
      }).addTo(lg);
      userMarker.bindTooltip(`${displayUser}: ${userLabel}`, { direction: 'top', offset: [0, -10] });
    }

    // 60 FPS Retina Canvas Pin Layer: draws EVERY individual heart / hospital cross / clinic pin directly
    // (ZERO clustering bubbles!) in ~2-5 ms without creating thousands of slow DOM SVG elements
    if (canvasPinLayerRef.current) {
      canvasPinLayerRef.current.setData(filteredClinics, selectedClinic?.id || null);
    }

    if (activeRouteClinic) {
      const routeCoords = [userLoc, [activeRouteClinic.lat, activeRouteClinic.lng]];
      L.polyline(routeCoords, {
        color: '#9F133A',
        weight: 5,
        dashArray: '10, 8',
        opacity: 0.95
      }).addTo(lg);

      map.fitBounds(L.latLngBounds(routeCoords), { padding: [55, 55], maxZoom: 13 });
    }
  }, [isLoading, currentPage, activeTab, regionId, customRegion, lang, mapStyle, clinicFilter, selectedClinic, activeRouteClinic, liveDiscoveredClinics, loadedContinentCenters]);

  useEffect(() => {
    if ((isLoading || activeTab !== 'map' || (currentPage !== 'MainApp' && currentPage !== 'TotalAnon')) && leafletMapRef.current) {
      leafletMapRef.current.remove();
      leafletMapRef.current = null;
      canvasPinLayerRef.current = null;
      tileLayerRef.current = null;
      tileLayerStyleRef.current = null;
    }
  }, [isLoading, currentPage, activeTab]);

  const quickExitOverlay = h(QuickExitBtn1, {
    label: t.quickExitBtn || 'Quick Exit',
    isRtl,
    onBeforeExit: () => {
      if (isAnonymous || username === 'Anonymous' || currentPage === 'TotalAnon') {
        clearAnonymousCycleSession();
      }
    }
  });
  const withQuickExit = (node) => h(React.Fragment, null, node, quickExitOverlay);

  // 1. FemPowHerPreloader
  if (isLoading) {
    return withQuickExit(h(FemPowHerPreloader));
  }

  // 2. FemPowHerPreBoardingAPage
  if (currentPage === 'FemPowHerPreBoardingAPage') {
    return withQuickExit(h(FemPowHerPreBoardingAPage, {
      lang,
      setLang,
      onNavigate: (targetPage) => {
        if (targetPage === 'AnonPage1') {
          setIsAnonymous(true);
          setUsername('Anonymous');
        } else {
          setIsAnonymous(false);
        }
        setCurrentPage(targetPage);
      }
    }));
  }

  // 3. NewUserPage
  if (currentPage === 'NewUserPage') {
    return withQuickExit(h(NewUserPage, {
      lang,
      username,
      setUsername,
      password,
      setPassword,
      email,
      setEmail,
      onBack: () => setCurrentPage('FemPowHerPreBoardingAPage'),
      onRegisterUser: ({ username: newU, password: newP, email: newE }) => {
        const key = newU.toLowerCase();
        if (key === 'sydneyalc') {
          if (hashAccountCredential('sydneyalc', newP) !== DEFAULT_ACCOUNTS.sydneyalc.passwordHash) {
            return;
          }
          setUsername('sydneyalc');
          setPassword(newP);
          setEmail('');
          setLang('en');
          setWrittenLanguage('English');
          setAgeGroup('20-25');
          setCustomRegion(null);
          setRegionId('us-massachusetts');
          setMapCenterCoords([42.3601, -71.0589]);
          setMapZoom(9);
          setIsAnonymous(false);
          setAuthenticatedCycleUserPassword('sydneyalc', newP);
          setCycleCalendarState(loadUserCycleCalendarState('sydneyalc', newP));
          saveAccount({
            username: 'sydneyalc',
            passwordHash: DEFAULT_ACCOUNTS.sydneyalc.passwordHash,
            emailHash: DEFAULT_ACCOUNTS.sydneyalc.emailHash,
            lang: 'en',
            writtenLanguage: 'English',
            ageGroup: '20-25',
            nation: 'United States',
            region: 'Massachusetts',
            regionId: 'us-massachusetts',
            customRegion: null,
            isAnonymous: false,
            isFullWorldPrivilege: true
          });
          setActiveTab('map');
          navigateWithPreloader('MainApp');
          return;
        }
        setAuthenticatedCycleUserPassword(newU, newP);
        saveAccount({
          username: newU,
          password: newP,
          email: newE,
          lang,
          ageGroup,
          regionId
        });
        setIsAnonymous(false);
        setCycleCalendarState(loadUserCycleCalendarState(newU, newP));
        setCurrentPage('FemPowHerPreBoardingBPage');
      }
    }));
  }

  // 4. SignInPage
  if (currentPage === 'SignInPage') {
    return withQuickExit(h(SignInPage, {
      lang,
      username,
      setUsername,
      password,
      setPassword,
      onBack: () => setCurrentPage('FemPowHerPreBoardingAPage'),
      onSignInUser: ({ username: signU, password: signP }) => {
        const accounts = loadAccounts();
        const lookupKey = signU.trim().toLowerCase();
        const lookupEmailHash = hashAccountCredential('email', lookupKey);
        const acct =
          accounts[lookupKey] ||
          Object.values(accounts).find(
            (a) =>
              a &&
              ((a.emailHash && a.emailHash === lookupEmailHash) ||
                (a.email && String(a.email).trim().toLowerCase() === lookupKey))
          );
        if (!acct) {
          return { error: 'Username or email not found. Please check spelling or use New User.'};
        }
        const acctUserLower = String(acct.username || lookupKey).trim().toLowerCase();
        const inputPassHash = hashAccountCredential(acctUserLower, signP);
        const passMatches =
          (acct.passwordHash && acct.passwordHash === inputPassHash) ||
          (acct.password && acct.password === signP);
        if (!passMatches) {
          return { error: 'Incorrect password. Please try again.'};
        }
        const signLang = acct.lang || 'en';
        setUsername(acct.username);
        setPassword(signP);
        setEmail('');
        setLang(signLang);
        const matchedLangObj = LANGUAGES.find((l) => l.code === signLang);
        setWrittenLanguage(acct.writtenLanguage || (matchedLangObj ? matchedLangObj.name : 'English'));
        setAgeGroup(acct.ageGroup || '20-25');
        if (acct.customRegion) {
          setCustomRegion(acct.customRegion);
          setRegionId('custom');
          setMapCenterCoords(acct.customRegion.center);
          setMapZoom(acct.customRegion.zoom || 9);
        } else {
          setCustomRegion(null);
          const targetRegId = acct.regionId || 'total-anon-earth';
          setRegionId(targetRegId);
          const regObj = FEATURED_REGIONS.find((r) => r.id === targetRegId);
          if (regObj) {
            setMapCenterCoords(regObj.center);
            setMapZoom(regObj.zoom);
          }
        }
        setIsAnonymous(false);
        setAuthenticatedCycleUserPassword(acct.username, signP);
        setCycleCalendarState(loadUserCycleCalendarState(acct.username, signP));
        setActiveTab('map');
        navigateWithPreloader('MainApp');
        return { ok: true };
      }
    }));
  }

  // 5. AnonPage1
  if (currentPage === 'AnonPage1') {
    return withQuickExit(h(AnonPage1, {
      lang,
      setLang,
      ageGroup,
      setAgeGroup,
      onBack: () => {
        clearAnonymousCycleSession();
        setCycleCalendarState(createBlankCycleCalendarState());
        setCurrentPage('FemPowHerPreBoardingAPage');
      },
      // Top button: "Just Go Anonymously!"-> leads to TotalAnon (whole planet in English)
      onJustGoTotalAnon: () => {
        clearAnonymousCycleSession();
        setIsAnonymous(true);
        setUsername(TOTAL_ANON_CONFIG.username);
        setPassword('');
        setCycleCalendarState(createBlankCycleCalendarState());
        setLang(TOTAL_ANON_CONFIG.lang);
        setWrittenLanguage('English');
        setCustomRegion(null);
        setRegionId(TOTAL_ANON_CONFIG.regionId);
        setActiveTab('map');
        navigateWithPreloader('TotalAnon');
      },
      // Bottom button: "Explore My Region Anonymously!"-> leads to exact area with entered nation, region, language & age group
      onGoPreciseAnon: async ({ nation, region, lang: chosenLang, writtenLanguage: chosenWrittenLang, ageGroup: chosenAge }) => {
        clearAnonymousCycleSession();
        setIsAnonymous(true);
        setUsername('Anonymous');
        setPassword('');
        setCycleCalendarState(createBlankCycleCalendarState());
        setLang(chosenLang);
        if (chosenWrittenLang) {
          setWrittenLanguage(chosenWrittenLang);
        }
        setAgeGroup(chosenAge);

        await resolveLocationAndSetRegion({
          nation,
          region,
          chosenLang
        });

        setActiveTab('map');
        navigateWithPreloader('MainApp');
      }
    }));
  }

  // 6. FemPowHerPreBoardingBPage
  if (currentPage === 'FemPowHerPreBoardingBPage') {
    return withQuickExit(h(FemPowHerPreBoardingBPage, {
      lang,
      setLang,
      ageGroup,
      setAgeGroup,
      onBack: () => setCurrentPage('FemPowHerPreBoardingAPage'),
      onOpenMap: async ({ nation = '', region = '', lang: chosenLang = lang, writtenLanguage: chosenWrittenLang = writtenLanguage, ageGroup: chosenAge = ageGroup } = {}) => {
        setLang(chosenLang);
        if (chosenWrittenLang) {
          setWrittenLanguage(chosenWrittenLang);
        }
        setAgeGroup(chosenAge);

        const resolved = await resolveLocationAndSetRegion({
          nation,
          region,
          chosenLang
        });

        if (username && !isAnonymous) {
          saveAccount({
            username,
            password,
            email,
            lang: chosenLang,
            writtenLanguage: chosenWrittenLang,
            ageGroup: chosenAge,
            nation,
            region,
            regionId: resolved.regionId,
            customRegion: resolved.customRegion
          });
        }
        setActiveTab('map');
        navigateWithPreloader('MainApp');
      }
    }));
  }

  // 7. MainApp (MapPage + 5 Bottom Tabs)
  const regionNews = PUBLIC_HEALTH_NEWS[regionId] || PUBLIC_HEALTH_NEWS['coxs-bazar'];
  const userCountryForStories =
    currentRegion.country && currentRegion.country !== 'Global'
      ? currentRegion.country
      : currentRegion.nameEn && !currentRegion.nameEn.includes('Total Anon')
      ? currentRegion.nameEn
      : 'Your Country';
  const trUi = (key, fallback) => {
    if (UserLanguageChoice1 && typeof UserLanguageChoice1.translate === 'function') {
      return UserLanguageChoice1.translate(key, t[key] || fallback);
    }
    return t[key] || fallback;
  };
  const educationTableButtons = [
    {
      id: 'my-body',
      page: 'MyBodyHomePage',
      label: trUi('eduBtnMyBody', 'My Body'),
      fullWidth: true,
      ombreRow: 0,
      background: 'linear-gradient(135deg, #6E0926 0%, #8C0F33 100%)'
    },
    {
      id: 'family-planning',
      page: 'FamilyPlanningHomePage1',
      label: trUi('eduBtnFamilyPlanning', 'My Future'),
      fullWidth: true,
      ombreRow: 1,
      background: 'linear-gradient(135deg, #860E31 0%, #A41541 100%)'
    },
    {
      id: 'menstrual-cycle',
      page: 'MenstrualCycleHomePage',
      label: trUi('eduBtnMenstrualCycle', 'Menstrual Cycle'),
      ombreRow: 2,
      background: 'linear-gradient(135deg, #9F133A 0%, #BD2051 100%)'
    },
    {
      id: 'abortions',
      page: 'AbortionsHomePage1',
      label: trUi('eduBtnAbortions', 'Maternal Autonomy'),
      ombreRow: 2,
      background: 'linear-gradient(135deg, #9F133A 0%, #BD2051 100%)'
    },
    {
      id: 'sexual-health-conditions-hub',
      page: 'SexualHealthAndConditionsHubPage',
      label: trUi('eduBtnSexualHealthConditionsHub', 'Sexual Health, Conditions & Injuries'),
      ombreRow: 3,
      background: 'linear-gradient(135deg, #B91E4E 0%, #D6376B 100%)'
    },
    {
      id: 'pregnancy-birth-postpartum-hub',
      page: 'PregnancyBirthPostpartumLossHubPage',
      label: trUi('eduBtnPregBirthPostpartumHub', 'Pregnancy, Birth & Postpartum'),
      ombreRow: 3,
      background: 'linear-gradient(135deg, #B91E4E 0%, #D6376B 100%)'
    },
    {
      id: 'menopause',
      page: 'MenopauseHomePage',
      label: trUi('eduBtnMenopause', 'Menopause'),
      ombreRow: 4,
      background: 'linear-gradient(135deg, #CF366C 0%, #EA689A 100%)'
    },
    {
      id: 'worldview-stigmas-hub',
      page: 'WorldviewAndStigmasHubPage',
      label: trUi('eduBtnWorldviewStigmasHub', 'Worldview & Stigmas'),
      ombreRow: 4,
      background: 'linear-gradient(135deg, #CF366C 0%, #EA689A 100%)'
    }
  ];
  const activeEducationIssues =
    educationSelection?.type === 'age'
      ? AGE_SPECIFIC_ISSUES[educationSelection.id] || AGE_SPECIFIC_ISSUES['25-30']
      : educationSelection?.type === 'topic'
      ? getEducationTopicIssues(educationSelection.id, userCountryForStories, ageGroup)
      : [];
  const displayUsername = UserNameChoiceInsert1;
  const displayRegionName =
    currentRegion.id === 'total-anon-earth'
      ? t.totalAnonEarthLabel || currentRegion.nameEn
      : currentRegion.nameEn;
  const displayAgeGroup = formatDigitsForLang(ageGroup);

  return withQuickExit(h(
    'div',
    {
      dir: isRtl ? 'rtl' : 'ltr',
      className: 'fpw-app-shell h-screen w-screen overflow-hidden flex flex-col bg-white select-none'
    },

    h(
      'header',
      {
        className: 'text-white px-3.5 py-2.5 shadow-md flex flex-nowrap sm:flex-wrap items-center justify-between gap-2 z-30 shrink-0',
        style: { background: 'linear-gradient(90deg, #9F133A 0%, #CF366C 100%)'}
      },
      h(
        'div',
        { className: 'flex items-center gap-2 sm:gap-3 shrink-0' },
        h(
          'button',
          {
            type: 'button',
            onClick: () => {
              if (activeTab === 'issues' && educationPage !== null) {
                const parentHubMap = {
                  PregnancyAndBirthHomePage: 'PregnancyBirthPostpartumLossHubPage',
                  PostpartumHomePage: 'PregnancyBirthPostpartumLossHubPage',
                  LossOfAChildHomePage: 'PregnancyBirthPostpartumLossHubPage',
                  SexualHealthHomePage: 'SexualHealthAndConditionsHubPage',
                  DiseasesAndInjuriesHomePage: 'SexualHealthAndConditionsHubPage',
                  StigmasInWomensHealthHomePage1: 'WorldviewAndStigmasHubPage',
                  WorldviewHomePage: 'WorldviewAndStigmasHubPage'
                };
                setEducationPage(parentHubMap[educationPage] || null);
              } else if (activeTab !== 'map') {
                setActiveTab('map');
              } else {
                if (isAnonymous || username === 'Anonymous' || currentPage === 'TotalAnon') {
                  clearAnonymousCycleSession();
                  setCycleCalendarState(createBlankCycleCalendarState());
                }
                setCurrentPage('FemPowHerPreBoardingAPage');
              }
            },
            className: 'inline-flex items-center gap-1.5 text-sm font-bold cursor-pointer bg-transparent border-0 p-0 hover:opacity-80',
            style: { color: '#FEACEC' }
          },
          h('span', { 'aria-hidden': 'true' }, isRtl ? '→' : '←'),
          h('bdi', null, cleanBackLabel(t.backBtn, lang))
        ),
        h(
          'button',
          {
            onClick: () => setActiveTab('map'),
            className: 'font-bold text-lg tracking-tight flex items-center gap-1.5 text-white'
          },
          t.appName || 'FemPowHer'
        ),
        h(
          'span',
          {
            className: 'hidden md:inline-block text-xs px-2.5 py-0.5 rounded-full font-bold',
            style: { backgroundColor: '#9F133A', color: '#FEACEC', border: '1px solid #FEACEC'}
          },
          `${displayRegionName} • ${displayUsername} (${displayAgeGroup})`)
      ),

      h(
        'div',
        { className: 'flex items-center gap-2 min-w-0' },
        h(
          'div',
          {
            className: 'inline-grid items-center',
            style: { maxWidth: '48vw' }
          },
          h(
            'span',
            {
              'aria-hidden': 'true',
              className: 'invisible whitespace-pre rounded-xl border-2 py-1.5 text-xs font-bold pointer-events-none select-none',
              style: {
                gridArea: '1 / 1 / 2 / 2',
                paddingInlineStart: '12px',
                paddingInlineEnd: '22px',
                fontFamily: "'Kefa', Georgia, serif"
              }
            },
            writtenLanguage || 'Language'
          ),
          h('input', {
            type: 'text',
            list: 'main-world-languages-datalist',
            value: writtenLanguage,
            onChange: (e) => handleGlobalLanguageChange(e.target.value),
            placeholder: 'Language',
            className: 'w-full min-w-0 rounded-xl border-2 outline-none text-xs font-bold shadow-sm',
            style: {
              gridArea: '1 / 1 / 2 / 2',
              paddingInlineStart: '12px',
              paddingInlineEnd: '22px',
              paddingTop: '0.375rem',
              paddingBottom: '0.375rem',
              backgroundColor: '#FFFFFF',
              color: '#9F133A',
              borderColor: '#FEACEC',
              fontFamily: "'Kefa', Georgia, serif"
            }
          })
        ),
        h(
          'datalist',
          { id: 'main-world-languages-datalist' },
          WORLD_LANGUAGE_SUGGESTIONS.map((langName, idx) =>
            h('option', { key: idx, value: langName })
          )
        )
      )
    ),

    h(
      'main',
      { ref: mainScrollRef, className: 'flex-1 relative overflow-y-auto flex flex-col bg-white'},

      activeTab === 'map'&&
        h(
          'div',
          { className: 'flex-1 flex flex-col relative h-full'},
          h(
            'div',
            {
              className: 'bg-white border-b-2 px-3 py-2 flex flex-col gap-2 z-20 shadow-sm',
              style: { borderColor: '#FEACEC', paddingInlineEnd: '30px' }
            },
            // Top Row: Pink-outlined title centered on top, Search bar + Find + Satellite in top right in line with it
            h(
              'div',
              { className: 'relative flex flex-wrap items-center justify-between gap-2 w-full' },
              // Left spacer on desktop so the center badge stays dead-center while search sits on the right
              h('div', { className: 'hidden xl:block xl:w-[360px] shrink-0 pointer-events-none' }),
              // Centered pink-outlined Women's Safe Havens & OB/GYN title
              h(
                'div',
                { className: 'flex-1 flex justify-center' },
                h(
                  'span',
                  {
                    className: 'inline-flex items-center justify-center text-xs sm:text-sm font-bold px-4 py-1 rounded-xl shrink-0 text-center shadow-sm',
                    style: {
                      backgroundColor: '#FEACEC',
                      color: '#9F133A',
                      border: '2px solid #CF366C'
                    }
                  },
                  t.mapHeaderBadge
                )
              ),
              // Top-right Search bar + Find + Satellite toggle in line with the title
              h(
                'div',
                { className: 'flex flex-col items-end gap-1 shrink-0 ml-auto xl:w-[360px]' },
                h(
                  'div',
                  { className: 'flex items-center justify-end gap-1.5 flex-wrap' },
                  h(
                    'form',
                    { onSubmit: handleMapRuralJump, className: 'flex items-center gap-1' },
                    h('input', {
                      type: 'text',
                      value: mapRuralQuery,
                      onChange: (e) => setMapRuralQuery(e.target.value),
                      placeholder: t.mapSearchPlaceholder || 'Search any village, rural district, or town...',
                      className: 'px-2.5 py-1 rounded-lg border text-xs font-bold outline-none w-44 sm:w-52',
                      style: { borderColor: '#CF366C', color: '#9F133A', backgroundColor: '#FFF5FC' }
                    }),
                    h(
                      'button',
                      {
                        type: 'submit',
                        className: 'px-2.5 py-1 rounded-lg text-xs font-bold text-white shrink-0',
                        style: { backgroundColor: '#9F133A' }
                      },
                      isScanningLive ? (t.scanningBtn || 'Scanning...') : (t.findBtn || 'Find')
                    )
                  ),
                  h(
                    'button',
                    {
                      onClick: () => setMapStyle(mapStyle === 'district'? 'satellite': 'district'),
                      className: 'px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 shrink-0',
                      style: { backgroundColor: '#CF366C', color: '#FFFFFF'}
                    },
                    mapStyle === 'district'? `${t.satelliteToggle}`: `${t.illustratedMapToggle}`
                  )
                ),
                (() => {
                  const geoClosest = findClosestGeoPlace(mapRuralQuery);
                  if (!geoClosest || geoClosest.exact) return null;
                  return h(
                    'div',
                    { className: 'flex items-center gap-1.5 text-[11px] font-extrabold' },
                    h('span', { style: { color: '#9F133A' } }, 'Did you mean:'),
                    h(
                      'button',
                      {
                        type: 'button',
                        onClick: async () => {
                          const targetPlace = geoClosest.suggestion;
                          setMapRuralQuery(targetPlace);
                          setIsScanningLive(true);
                          await resolveLocationAndSetRegion({ rawQuery: targetPlace, chosenLang: lang });
                          setIsScanningLive(false);
                        },
                        className: 'px-2 py-0.5 rounded-full font-black underline cursor-pointer shadow-sm',
                        style: { backgroundColor: '#FEACEC', color: '#9F133A', border: '1px solid #CF366C' }
                      },
                      `${geoClosest.suggestion}?`
                    )
                  );
                })()
              )
            ),
            // Second Row: 5 filter options centered below the title
            h(
              'div',
              { className: 'flex items-center justify-center gap-2 overflow-x-auto py-0.5 flex-wrap' },
              [
                { id: 'all', label: t.filterAll },
                { id: 'safe-haven', label: t.filterSafeHaven },
                { id: 'obgyn', label: t.filterObgyn },
                { id: 'hospital', label: t.filterHospital },
                { id: 'clinic', label: t.filterClinics || 'Clinics & Healthcare Centers' }
              ].map((f) =>
                h(
                  'button',
                  {
                    key: f.id,
                    onClick: () => setClinicFilter(f.id),
                    className: 'px-3 py-1 rounded-lg text-xs font-bold transition shrink-0',
                    style:
                      clinicFilter === f.id
                        ? { backgroundColor: '#9F133A', color: '#FFFFFF'}
                        : { backgroundColor: '#FFF0FA', color: '#9F133A', border: '1px solid #FEACEC'}
                  },
                  f.label
                )
              )
            )
          ),

          activeRouteClinic &&
            h(
              'div',
              {
                className: 'text-white px-4 py-2.5 flex items-center justify-between gap-3 z-20 shadow-md',
                style: { backgroundColor: '#9F133A', borderBottom: '2px solid #FEACEC'}
              },
              h(
                'div',
                { className: 'text-xs'},
                h(
                  'div',
                  { className: 'font-bold uppercase tracking-wider text-[10px]', style: { color: '#FEACEC'} },
                  `${t.showingRouteTo} (${getDistanceKm(
                    currentRegion.userLocation[0],
                    currentRegion.userLocation[1],
                    activeRouteClinic.lat,
                    activeRouteClinic.lng
                  )} km ${t.distanceAway})`),
                h('div', { className: 'font-bold text-sm mt-0.5'}, activeRouteClinic.name?.[lang] || activeRouteClinic.name?.en || activeRouteClinic.names?.[lang] || activeRouteClinic.names?.en || ''),
                h(
                  'div',
                  { className: 'mt-0.5', style: { color: '#FEACEC'} },
                  activeRouteClinic.directionsText?.[lang] ||
                    activeRouteClinic.directionsText?.en ||
                    activeRouteClinic.details?.en ||
                    (activeRouteClinic.address?.[lang] || activeRouteClinic.address?.en
                      ? `Located at ${activeRouteClinic.address?.[lang] || activeRouteClinic.address?.en}.`
                      : activeRouteClinic.regionDistrict || '')
                )
              ),
              h(
                'div',
                { className: 'flex items-center gap-2 shrink-0'},
                h(
                  'button',
                  {
                    onClick: () =>
                      speakText(
                        'route-voice',
                        `${activeRouteClinic.name?.[lang] || activeRouteClinic.name?.en || activeRouteClinic.names?.en || ''}. ${
                          activeRouteClinic.directionsText?.[lang] ||
                          activeRouteClinic.directionsText?.en ||
                          activeRouteClinic.details?.en ||
                          activeRouteClinic.address?.[lang] ||
                          activeRouteClinic.address?.en ||
                          ''
                        }`),
                    className: 'px-2.5 py-1.5 rounded-lg font-bold text-xs',
                    style: { backgroundColor: '#FEACEC', color: '#9F133A'}
                  },
                  speakingId === 'route-voice' ? t.stopAudioBtn : t.listenAudioBtn),
                h(
                  'button',
                  {
                    onClick: () => setActiveRouteClinic(null),
                    className: 'px-2.5 py-1.5 rounded-lg text-white font-bold text-xs',
                    style: { backgroundColor: '#CF366C'}
                  },
                  t.clearRouteBtn
                )
              )
            ),

          h(
            'div',
            { className: 'flex-1 w-full h-full relative flex flex-col' },
            h('div', {
              ref: mapContainerRef,
              className: 'flex-1 w-full h-full z-10',
              style: { minHeight: '300px' }
            }),
            !selectedClinic && h(MapLegend1, { message: t.mapInstruction })
          ),

          selectedClinic &&
            (() => {
              const {
                mainTitle: cleanTitle,
                pertinentCenters: selectedPertinentCenters,
                cleanPhone,
                cleanHotline
              } = getHospitalMainTitleAndPertinentCenters(selectedClinic);
              const regEmergNum = getRegionalEmergencyNumberForClinic(selectedClinic, currentRegion);
              const firstEmergDial = String(regEmergNum).split('/')[0].trim();
              const dialTarget = cleanPhone ? cleanPhone.split('/')[0].trim() : firstEmergDial;
              return h(
                'div',
                {
                  className: 'absolute bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:w-[430px] bg-white rounded-3xl shadow-2xl border-2 p-4 z-20 max-h-[68vh] overflow-y-auto',
                  style: { borderColor: '#9F133A'}
                },
                h(
                  'div',
                  { className: 'flex items-start justify-between gap-2'},
                  h(
                    'div',
                    null,
                    h(
                      'h3',
                      { className: 'text-base sm:text-lg font-extrabold leading-snug', style: { color: '#9F133A'} },
                      cleanTitle,
                      isWomensHealthFacility(selectedClinic) &&
                        renderMaroonPregnantIcon(18, { marginInlineStart: '6px', verticalAlign: 'text-bottom' })
                    )
                  ),
                  h(
                    'button',
                    {
                      onClick: () => setSelectedClinic(null),
                      className: 'w-7 h-7 rounded-full font-bold text-sm flex items-center justify-center shrink-0',
                      style: { backgroundColor: '#FEACEC', color: '#9F133A'}
                    },
                    'X')
                ),
                h(
                  'div',
                  {
                    className: 'mt-2 text-xs space-y-1 p-2.5 rounded-xl border',
                    style: { backgroundColor: '#FFF5FC', borderColor: '#FEACEC', color: '#9F133A'}
                  },
                  h(
                    'div',
                    { className: 'font-bold leading-snug' },
                    selectedClinic.address?.[lang] || selectedClinic.address?.en || (typeof selectedClinic.address === 'string' ? selectedClinic.address : '')
                  ),
                  h(
                    'div',
                    { className: 'font-semibold opacity-90', style: { color: '#7A1634' } },
                    '(',
                    h(
                      'bdi',
                      null,
                      `${getDistanceKm(
                        currentRegion.userLocation[0],
                        currentRegion.userLocation[1],
                        selectedClinic.lat,
                        selectedClinic.lng
                      )} km`
                    ),
                    ` ${t.distanceAway})`
                  ),
                  (() => {
                    const { emergencyVal, womenVal } = splitEmergencyAndWomenHelpline(cleanHotline, regEmergNum);
                    const emergDialMatch = String(emergencyVal || firstEmergDial).match(/[\d+][\d\s-]{1,}/);
                    const emergDialHref = emergDialMatch ? emergDialMatch[0].replace(/[^\d+]/g, '') : firstEmergDial;
                    const womenDialMatch = String(womenVal || '').match(/[\d+][\d\s-]{1,}/);
                    const womenDialHref = womenDialMatch ? womenDialMatch[0].replace(/[^\d+]/g, '') : '';
                    const cleanPhoneHref = cleanPhone ? cleanPhone.replace(/[^\d+]/g, '') : '';
                    return h(
                      'div',
                      { className: 'space-y-0.5 pt-1' },
                      h(
                        'div',
                        { className: 'font-bold', style: { color: cleanPhone ? '#CF366C' : '#7A1634' } },
                        h('span', { style: { color: '#7A1634' } }, `${t.contactLabel || 'Contact:'} `),
                        cleanPhone
                          ? h(
                              'a',
                              {
                                href: `tel:${cleanPhoneHref}`,
                                className: 'underline font-extrabold',
                                style: { color: '#CF366C' }
                              },
                              h('bdi', null, cleanPhone)
                            )
                          : (t.noPhoneNumberListed || 'No Phone Number Listed')
                      ),
                      emergencyVal &&
                        h(
                          'div',
                          { className: 'font-bold', style: { color: '#CF366C' } },
                          h('span', { style: { color: '#7A1634' } }, `${t.emergencyHotlineLabel || 'Emergency Hotline:'} `),
                          h(
                            'a',
                            {
                              href: `tel:${emergDialHref}`,
                              className: 'underline font-extrabold',
                              style: { color: '#E30B52' }
                            },
                            h('bdi', null, emergencyVal)
                          )
                        ),
                      womenVal &&
                        h(
                          'div',
                          { className: 'font-bold', style: { color: '#CF366C' } },
                          h('span', { style: { color: '#7A1634' } }, `${t.womenHelpLineLabel || 'Women Help Line:'} `),
                          womenDialHref
                            ? h(
                                'a',
                                {
                                  href: `tel:${womenDialHref}`,
                                  className: 'underline font-extrabold',
                                  style: { color: '#CF366C' }
                                },
                                h('bdi', null, womenVal)
                              )
                            : h('bdi', null, womenVal)
                        )
                    );
                  })(),
                  selectedClinic.website &&
                    String(selectedClinic.website).trim() &&
                    h(
                      'div',
                      { className: 'font-bold pt-0.5 break-all', style: { color: '#7A1634' } },
                      `${t.websiteLabel || 'Website:'} `,
                      h(
                        'a',
                        {
                          href: String(selectedClinic.website).trim(),
                          target: '_blank',
                          rel: 'noopener noreferrer',
                          className: 'underline font-extrabold hover:opacity-80',
                          style: { color: '#CF366C' }
                        },
                        String(selectedClinic.website).trim()
                      )
                    )
                ),
                h(
                  'div',
                  { className: 'mt-2.5' },
                  h(
                    'ul',
                    { className: 'space-y-1.5' },
                    (() => {
                      const rawSvcs = [
                        ...(selectedClinic.services?.[lang] ||
                          selectedClinic.services?.en ||
                          (Array.isArray(selectedClinic.services) ? selectedClinic.services : []))
                      ].filter((s) => !/^\s*(?:data\s+)?source\s*:/i.test(String(s || '')));
                      const callAheadLocal = isSafeHavenFacility(selectedClinic)
                        ? (t.callAheadShelterText || 'Call ahead to confirm shelter availability, intake hours, and current services.')
                        : (t.callAheadClinicText || 'Call ahead to confirm current hours and available services.');
                      const activeTr =
                        translatedPopupDetails && translatedPopupDetails.clinicId === selectedClinic.id
                          ? translatedPopupDetails
                          : null;
                      // Dynamically append the localized call-ahead reminder if omitted during boilerplate trimming
                      const hasCallAheadAlready = rawSvcs.some((s) =>
                        /call ahead|confirm.*hours|confirm.*availability|confirm.*services/i.test(String(s || ''))
                      );
                      if (!hasCallAheadAlready) {
                        rawSvcs.push(callAheadLocal);
                      }
                      const decorated = rawSvcs.map((srv, idx) => {
                        const enSrv = selectedClinic.services?.en?.[idx] || '';
                        const combinedSrv = `${srv || ''} ${enSrv}`;
                        const isDisclaimerLine = /call ahead|not yet verified|not individually verified|does not|not an ob|unverified|confirm/i.test(combinedSrv);
                        const isFemaleHealthLine = !isDisclaimerLine && MATERNITY_NAME_REGEX.test(combinedSrv);
                        let displaySrv = srv;
                        if (/^call ahead to confirm/i.test(String(srv || ''))) {
                          displaySrv = callAheadLocal;
                        } else if (/^website\s*:/i.test(String(srv || ''))) {
                          displaySrv = String(srv).replace(/^website\s*:\s*/i, `${t.websiteLabel || 'Website:'} `);
                        } else if (activeTr && activeTr.svcs && activeTr.svcs[idx]) {
                          displaySrv = activeTr.svcs[idx];
                        }
                        return { srv: displaySrv, idx, isFemaleHealthLine };
                      });
                      // Place regular bullets first and any maternity-icon bullet cleanly at the bottom
                      const ordered = [
                        ...decorated.filter((item) => !item.isFemaleHealthLine),
                        ...decorated.filter((item) => item.isFemaleHealthLine)
                      ];
                      return ordered.map(({ srv, idx, isFemaleHealthLine }) =>
                        h(
                          'li',
                          {
                            key: idx,
                            className: 'text-xs flex items-start gap-2 font-bold leading-snug',
                            style: { color: '#9F133A' }
                          },
                          h(
                            'span',
                            {
                              className: 'w-4 shrink-0 flex items-center justify-center',
                              style: { marginTop: isFemaleHealthLine ? '1px' : '0px', color: '#CF366C' }
                            },
                            isFemaleHealthLine ? renderMaroonPregnantIcon(14) : '•'
                          ),
                          h('span', { className: 'flex-1' }, srv)
                        )
                      );
                    })()
                  ),
                  selectedPertinentCenters.length > 0 &&
                    h(
                      'ul',
                      { className: 'mt-2 space-y-1.5' },
                      selectedPertinentCenters.map((centerName, cIdx) =>
                        h(
                          'li',
                          {
                            key: `pc-${cIdx}`,
                            className: 'text-xs flex items-start gap-2 font-bold leading-snug',
                            style: { color: '#CF366C' }
                          },
                          h(
                            'span',
                            { className: 'w-4 shrink-0 flex items-center justify-center', style: { color: '#CF366C' } },
                            '•'
                          ),
                          h('span', { className: 'flex-1' }, centerName)
                        )
                      )
                    )
                ),
                h(
                  'div',
                  {
                    className: 'mt-2.5 text-xs p-2.5 rounded-xl border font-bold leading-snug space-y-1',
                    style: { backgroundColor: '#FFF0FA', borderColor: '#CF366C', color: '#9F133A' }
                  },
                  (() => {
                    const fallbackDesc =
                      selectedClinic.description?.[lang] ||
                      selectedClinic.description?.en ||
                      selectedClinic.notes?.[lang] ||
                      selectedClinic.notes?.en ||
                      '';
                    const localTapLine = t.tapGetDirectionsText || 'Tap Get Directions for live route & distance.';
                    const localLocPrefix = t.locatedAtPrefix || 'Located at';
                    const activeTr =
                      translatedPopupDetails && translatedPopupDetails.clinicId === selectedClinic.id
                        ? translatedPopupDetails
                        : null;
                    const rawDir =
                      selectedClinic.directionsText?.[lang] ||
                      selectedClinic.directionsText?.en ||
                      selectedClinic.details?.en ||
                      (fallbackDesc
                        ? `${fallbackDesc} Tap Get Directions for live route & distance.`
                        : `Located at ${selectedClinic.address?.en || selectedClinic.regionDistrict || ''}. Tap Get Directions for live route & distance.`);
                    // Cleanly split address/location, Tel:/Phone:, and Tap Get Directions onto separate lines
                    // and bind "Tel:" to its phone number with a non-breaking space so "Tel:" never orphans alone.
                    let mainPart = rawDir;
                    let tapPart = '';
                    let telPart = '';
                    const tapMatch = mainPart.match(/^(.*?)\s*(Tap Get Directions.*)$/i);
                    if (tapMatch) {
                      mainPart = tapMatch[1].trim();
                      tapPart = localTapLine;
                    } else {
                      tapPart = localTapLine;
                    }
                    const telMatch = mainPart.match(/^(.*?)\s*((?:Tel|Phone|Hotline)\s*:\s*.+)$/i);
                    if (telMatch) {
                      mainPart = telMatch[1].trim();
                      telPart = telMatch[2].trim().replace(/((?:Tel|Phone|Hotline):)\s+/gi, '$1\u00A0');
                    } else if (cleanPhone) {
                      telPart = `Tel:\u00A0${cleanPhone}.`;
                    }
                    if (/^Located (?:at|in)\s+/i.test(mainPart)) {
                      mainPart = mainPart.replace(/^Located (?:at|in)\s+/i, `${localLocPrefix} `);
                    } else if (activeTr && activeTr.dir) {
                      mainPart = activeTr.dir;
                    }
                    const lines = [];
                    if (mainPart) lines.push(h('div', { key: 'loc' }, mainPart));
                    if (telPart) lines.push(h('div', { key: 'tel', style: { color: '#CF366C' } }, telPart));
                    if (tapPart) lines.push(h('div', { key: 'tap', style: { color: '#CF366C' } }, tapPart));
                    return lines.length > 0 ? lines : rawDir;
                  })()
                ),
                h(
                  'div',
                  { className: 'mt-3 grid grid-cols-2 gap-2'},
                  h(
                    'button',
                    {
                      onClick: () => setActiveRouteClinic(selectedClinic),
                      className: 'py-2.5 px-3 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm',
                      style: { backgroundColor: '#9F133A'}
                    },
                    t.directionsBtn
                  ),
                  h(
                    'a',
                    {
                      href: `tel:${dialTarget}`,
                      className: 'py-2.5 px-3 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm text-center',
                      style: { backgroundColor: '#CF366C'}
                    },
                    cleanPhone ? t.callClinicBtn : `${t.callEmergencyBtn || 'Call Emergency'} (${firstEmergDial})`
                  )
                ),
                h(
                  'button',
                  {
                    onClick: () =>
                      speakText(
                        `clinic-${selectedClinic.id}`,
                        `${cleanTitle}. ${
                          selectedClinic.address?.[lang] || selectedClinic.address?.en || ''
                        }. ${(selectedClinic.services?.[lang] || selectedClinic.services?.en || []).filter((s) => !/^\s*(?:data\s+)?source\s*:/i.test(String(s || ''))).join('. ')}. ${
                          selectedClinic.directionsText?.[lang] || selectedClinic.directionsText?.en || ''
                        }`),
                    className: 'mt-2 w-full py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5',
                    style: { backgroundColor: '#FEACEC', color: '#9F133A'}
                  },
                  speakingId === `clinic-${selectedClinic.id}`? t.stopAudioBtn : t.listenAudioBtn
                )
              );
            })()
        ),

      activeTab === 'emergency'&&
        (() => {
          const areaCrisisInfo = getImmediateCrisisInfoForArea(currentRegion, closestHospitals, closestShelters);
          return h(
            'div',
            { className: 'max-w-3xl w-full mx-auto p-4 sm:p-6 space-y-8'},
            h(
              'div',
              {
                className: 'text-white p-5 rounded-3xl shadow-lg',
                style: { background: 'linear-gradient(135deg, #9F133A 0%, #CF366C 100%)'}
              },
              h('div', { className: 'text-xs font-bold uppercase tracking-wider', style: { color: '#FEACEC'} }, `${currentRegion.nameEn}`),
              h('h2', { className: 'text-xl sm:text-2xl font-bold mt-1'}, t.emergencyTitle),
              h('p', { className: 'text-xs sm:text-sm mt-1', style: { color: '#FEACEC'} }, t.emergencySubtitle)
            ),

            // IMMEDIATE CRISIS & EMERGENCY NUMBERS IN YOUR AREA (Matches sketch: one-line smaller title + dotted leader rows)
            h(
              'div',
              {
                className: 'w-full px-2 sm:px-6 py-2'
              },
              h(
                'h3',
                {
                  className: 'text-xs sm:text-base font-bold text-center whitespace-nowrap underline underline-offset-4 tracking-wide',
                  style: { color: '#E30B52'}
                },
                t.immediateCrisisNumbersTitle || 'Immediate Crisis & Emergency Numbers in Your Area'
              ),
              h(
                'div',
                { className: 'mt-4 flex flex-col space-y-2.5 max-w-xl mx-auto'},
                // 1. National Emergency Number . . . . . . . 123
                h(
                  'div',
                  {
                    className: 'flex items-baseline w-full text-xs sm:text-sm font-bold',
                    style: { color: '#E30B52'}
                  },
                  h('span', { className: 'shrink-0 pr-2'}, t.nationalEmergencyNumberLabel || 'National Emergency Number'),
                  h('span', {
                    className: 'flex-1 border-b-2 border-dotted mx-1',
                    style: { borderColor: '#E30B52'}
                  }),
                  h('span', { className: 'shrink-0 pl-2 font-extrabold'}, areaCrisisInfo.nationalNumber || areaCrisisInfo.emergencyNumber)
                ),
                // 2. Regional Emergency Number (if there is one) . . . . . . . xxx
                areaCrisisInfo.regionalNumber &&
                  h(
                    'div',
                    {
                      className: 'flex items-baseline w-full text-xs sm:text-sm font-bold',
                      style: { color: '#E30B52'}
                    },
                    h('span', { className: 'shrink-0 pr-2'}, t.regionalEmergencyNumberLabel || 'Regional Emergency Number'),
                    h('span', {
                      className: 'flex-1 border-b-2 border-dotted mx-1',
                      style: { borderColor: '#E30B52'}
                    }),
                    h('span', { className: 'shrink-0 pl-2 font-extrabold'}, areaCrisisInfo.regionalNumber)
                  ),
                // 3. Crisis lines . . . . . . . xxx (Translates "Crisis" while keeping original name in parentheses)
                areaCrisisInfo.crisisItems &&
                  areaCrisisInfo.crisisItems.length > 0 &&
                  areaCrisisInfo.crisisItems.map((item, idx) => {
                    const crisisPrefix = t.crisisLinePrefix || 'Crisis';
                    const localizedCrisisLabel = item.originalName
                      ? `${crisisPrefix} (${item.originalName})`
                      : crisisPrefix;
                    return h(
                      'div',
                      {
                        key: `crisis-line-${idx}`,
                        className: 'flex items-baseline w-full text-xs sm:text-sm font-bold',
                        style: { color: '#E30B52'}
                      },
                      h('span', { className: 'shrink-0 pr-2'}, localizedCrisisLabel),
                      h('span', {
                        className: 'flex-1 border-b-2 border-dotted mx-1',
                        style: { borderColor: '#E30B52'}
                      }),
                      h('span', { className: 'shrink-0 pl-2 font-extrabold'}, item.number)
                    );
                  })
              )
            ),

            // LIST 1: HOSPITALS (5 closest -> Extend by 5 up to 25)
          h(
            'div',
            { className: 'space-y-4'},
            h(
              'h3',
              {
                className: 'text-xl sm:text-2xl font-bold text-center tracking-wide pb-2 border-b-2',
                style: { color: '#9F133A', borderColor: '#FEACEC'}
              },
              t.hospitalsSectionTitle || 'Hospitals'
            ),
            h(
              'div',
              { className: 'flex flex-col items-center space-y-4'},
              closestHospitals.slice(0, visibleHospitalsCount).map((clinic) => {
                const contactLines = extractContactLines(clinic);
                const hasPhoneLine = contactLines.some((l) => l.label === 'Phone');
                const regEmergNum = getRegionalEmergencyNumberForClinic(clinic, currentRegion);
                const firstEmergDial = String(regEmergNum).split('/')[0].trim();
                const openHoursText = extractOpenHours(clinic);
                const exactAddr =
                  (!clinic.pertinentCenters && enrichedAddressById[clinic.id]) ||
                  clinic.address?.[lang] ||
                  clinic.address?.en ||
                  clinic.regionDistrict ||
                  '';
                const { mainTitle, pertinentCenters } = getHospitalMainTitleAndPertinentCenters(clinic);
                return h(
                  'div',
                  {
                    key: clinic.id,
                    className: 'w-full bg-white rounded-2xl p-4 sm:p-5 border-2 shadow-sm transition',
                    style: { borderColor: '#FEACEC'}
                  },
                  // Big Centered Main Hospital Title
                  h(
                    'h4',
                    {
                      className: 'text-lg sm:text-xl font-extrabold text-center leading-snug',
                      style: { color: '#9F133A'}
                    },
                    mainTitle,
                    isWomensHealthFacility(clinic) &&
                      renderMaroonPregnantIcon(20, { marginInlineStart: '6px', verticalAlign: 'text-bottom' })
                  ),
                  // Pertinent Women's / Maternity / OB-GYN Centers Listed Underneath Title
                  pertinentCenters.length > 0 &&
                    h(
                      'div',
                      { className: 'mt-1.5 space-y-0.5 text-center px-2' },
                      pertinentCenters.map((centerLine, cIdx) =>
                        h(
                          'div',
                          {
                            key: cIdx,
                            className: 'text-xs sm:text-sm font-bold leading-snug',
                            style: { color: '#CF366C' }
                          },
                          centerLine
                        )
                      )
                    ),
                  // Underneath Title: Start side Contact | End side Exact Address (in line with each other)
                  h(
                    'div',
                    {
                      className: 'grid grid-cols-2 gap-4 items-start mt-3 pt-3 border-t',
                      style: { borderColor: '#FEACEC'}
                    },
                    // Start Side: Contact
                    h(
                      'div',
                      { className: 'text-start space-y-1 pe-2'},
                      h(
                        'div',
                        {
                          className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
                          style: { color: '#9F133A'}
                        },
                        t.contactColumnLabel || 'CONTACT'
                      ),
                      !hasPhoneLine &&
                        h(
                          'div',
                          { className: 'space-y-0.5' },
                          h(
                            'div',
                            { className: 'text-xs sm:text-sm font-bold', style: { color: '#7A1634' } },
                            t.noPhoneNumberListed || 'No Phone Number Listed'
                          ),
                          h(
                            'div',
                            { className: 'text-xs sm:text-sm font-bold', style: { color: '#CF366C' } },
                            `${t.regionsEmergencyNumberLabel || "Region's Emergency Number:"} `,
                            h(
                              'a',
                              {
                                href: `tel:${firstEmergDial}`,
                                className: 'underline font-extrabold hover:opacity-80',
                                style: { color: '#E30B52' }
                              },
                              h('bdi', null, regEmergNum)
                            )
                          )
                        ),
                      contactLines.map((line, idx) =>
                        h(
                          'div',
                          { key: idx, className: 'text-xs sm:text-sm font-bold break-words', style: { color: '#CF366C'} },
                          line.href
                            ? h(
                                'a',
                                {
                                  href: line.href,
                                  target: line.label === 'Website' ? '_blank' : undefined,
                                  rel: line.label === 'Website' ? 'noopener noreferrer' : undefined,
                                  className: 'underline hover:opacity-80',
                                  style: { color: '#CF366C'}
                                },
                                h('bdi', null, line.value)
                              )
                            : h('bdi', null, line.value)
                        )
                      )
                    ),
                    // End Side: Exact Address (in line with Contact info)
                    h(
                      'div',
                      { className: 'text-end space-y-1 ps-2'},
                      h(
                        'div',
                        {
                          className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
                          style: { color: '#9F133A'}
                        },
                        t.addressColumnLabel || 'ADDRESS'
                      ),
                      h(
                        'div',
                        { className: 'text-xs sm:text-sm font-bold break-words', style: { color: '#CF366C'} },
                        exactAddr
                      )
                    )
                  ),
                  // Centered underneath Contact & Address: Open hours / 24/7
                  openHoursText &&
                    h(
                      'div',
                      {
                        className: 'mt-3 pt-2 border-t text-center text-xs sm:text-sm font-bold',
                        style: { borderColor: '#FEACEC', color: '#9F133A'}
                      },
                      openHoursText
                    )
                );
              })
            ),
            visibleHospitalsCount < Math.min(25, closestHospitals.length) &&
              h(
                'div',
                { className: 'flex justify-center pt-2'},
                h(
                  'button',
                  {
                    onClick: () => setVisibleHospitalsCount((prev) => Math.min(25, prev + 5)),
                    className: 'px-8 py-2.5 rounded-full font-bold text-sm text-white shadow-md transition hover:opacity-95',
                    style: { backgroundColor: '#9F133A', border: '2px solid #FEACEC'}
                  },
                  t.extendBtnLabel || 'Extend'
                )
              )
          ),

          // LIST 2: WOMEN'S SHELTERS (5 closest -> Extend by 5 up to 25)
          h(
            'div',
            { className: 'space-y-4 pt-4'},
            h(
              'h3',
              {
                className: 'text-xl sm:text-2xl font-bold text-center tracking-wide pb-2 border-b-2',
                style: { color: '#9F133A', borderColor: '#FEACEC'}
              },
              t.womensSheltersSectionTitle || 'Women’s Shelters'
            ),
            h(
              'div',
              { className: 'flex flex-col items-center space-y-4'},
              closestShelters.slice(0, visibleSheltersCount).map((clinic) => {
                const contactLines = extractContactLines(clinic);
                const hasPhoneLine = contactLines.some((l) => l.label === 'Phone');
                const regEmergNum = getRegionalEmergencyNumberForClinic(clinic, currentRegion);
                const firstEmergDial = String(regEmergNum).split('/')[0].trim();
                const openHoursText = extractOpenHours(clinic);
                const exactAddr =
                  enrichedAddressById[clinic.id] ||
                  clinic.address?.[lang] ||
                  clinic.address?.en ||
                  clinic.regionDistrict ||
                  '';
                return h(
                  'div',
                  {
                    key: clinic.id,
                    className: 'w-full bg-white rounded-2xl p-4 sm:p-5 border-2 shadow-sm transition',
                    style: { borderColor: '#FEACEC'}
                  },
                  // Centered Women's Shelter Title
                  h(
                    'h4',
                    {
                      className: 'text-base sm:text-lg font-bold text-center',
                      style: { color: '#9F133A'}
                    },
                    getCleanClinicTitleAndPhone(clinic).cleanTitle
                  ),
                  // Underneath Title: Left side Contact | Right side Exact Address (in line with each other)
                  h(
                    'div',
                    {
                      className: 'grid grid-cols-2 gap-4 items-start mt-3 pt-3 border-t',
                      style: { borderColor: '#FEACEC'}
                    },
                    // Start Side: Contact
                    h(
                      'div',
                      { className: 'text-start space-y-1 pe-2'},
                      h(
                        'div',
                        {
                          className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
                          style: { color: '#9F133A'}
                        },
                        t.contactColumnLabel || 'CONTACT'
                      ),
                      !hasPhoneLine &&
                        h(
                          'div',
                          { className: 'space-y-0.5' },
                          h(
                            'div',
                            { className: 'text-xs sm:text-sm font-bold', style: { color: '#7A1634' } },
                            t.noPhoneNumberListed || 'No Phone Number Listed'
                          ),
                          h(
                            'div',
                            { className: 'text-xs sm:text-sm font-bold', style: { color: '#CF366C' } },
                            `${t.regionsEmergencyNumberLabel || "Region's Emergency Number:"} `,
                            h(
                              'a',
                              {
                                href: `tel:${firstEmergDial}`,
                                className: 'underline font-extrabold hover:opacity-80',
                                style: { color: '#E30B52' }
                              },
                              h('bdi', null, regEmergNum)
                            )
                          )
                        ),
                      contactLines.map((line, idx) =>
                        h(
                          'div',
                          { key: idx, className: 'text-xs sm:text-sm font-bold break-words', style: { color: '#CF366C'} },
                          line.href
                            ? h(
                                'a',
                                {
                                  href: line.href,
                                  target: line.label === 'Website' ? '_blank' : undefined,
                                  rel: line.label === 'Website' ? 'noopener noreferrer' : undefined,
                                  className: 'underline hover:opacity-80',
                                  style: { color: '#CF366C'}
                                },
                                h('bdi', null, line.value)
                              )
                            : h('bdi', null, line.value)
                        )
                      )
                    ),
                    // End Side: Exact Address (in line with Contact info)
                    h(
                      'div',
                      { className: 'text-end space-y-1 ps-2'},
                      h(
                        'div',
                        {
                          className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
                          style: { color: '#9F133A'}
                        },
                        t.addressColumnLabel || 'ADDRESS'
                      ),
                      h(
                        'div',
                        { className: 'text-xs sm:text-sm font-bold break-words', style: { color: '#CF366C'} },
                        exactAddr
                      )
                    )
                  ),
                  // Centered underneath Contact & Address: Open hours / 24/7
                  openHoursText &&
                    h(
                      'div',
                      {
                        className: 'mt-3 pt-2 border-t text-center text-xs sm:text-sm font-bold',
                        style: { borderColor: '#FEACEC', color: '#9F133A'}
                      },
                      openHoursText
                    )
                );
              })
            ),
            visibleSheltersCount < Math.min(25, closestShelters.length) &&
              h(
                'div',
                { className: 'flex justify-center pt-2'},
                h(
                  'button',
                  {
                    onClick: () => setVisibleSheltersCount((prev) => Math.min(25, prev + 5)),
                    className: 'px-8 py-2.5 rounded-full font-bold text-sm text-white shadow-md transition hover:opacity-95',
                    style: { backgroundColor: '#9F133A', border: '2px solid #FEACEC'}
                  },
                  t.extendBtnLabel || 'Extend'
                )
              )
            )
          );
        })(),

      activeTab === 'being-a-woman'&&
        ((isAnonymous || username === 'Anonymous' || currentPage === 'TotalAnon') &&
        regionId === 'total-anon-earth' &&
        !customRegion
          ? h(AnonBeingAWomanWorldViewPage, {
              onBack: () => setActiveTab('map'),
              UserLanguageChoice1,
              lang,
              t
            })
          : h(BeingAWomanInHomePage, {
              onBack: () => setActiveTab('map'),
              userNationVariable1,
              userNationVariable2,
              UserLanguageChoice1,
              beingAWomanContent,
              roleModelCountryCenter,
              roleModelCountryZoom,
              lang,
              t
            })),

      activeTab === 'issues'&&
        (() => {
          const handleShowNearestClinicFromEdu = () => {
            const firstClinic = clinics[0];
            if (firstClinic) {
              setSelectedClinic(firstClinic);
              setActiveRouteClinic(firstClinic);
            }
            setActiveTab('map');
          };
          const commonEduPageProps = {
            onBack: () => setEducationPage(null),
            lang,
            UserLanguageChoice1,
            t,
            speakingId,
            speakText,
            onShowNearestClinic: handleShowNearestClinicFromEdu
          };

          const renderCombinedEducationHubPage = ({
            hubId,
            hubTitle,
            hubSubtitle,
            buttons
          }) => {
            const pageTitle = t.eduHeaderTitle || t.tabIssues || 'My Body & Health';
            return h(
              'div',
              {
                id: hubId,
                className: 'max-w-3xl w-full mx-auto p-4 sm:p-6 space-y-5'
              },
              h(
                'div',
                {
                  className: 'text-white p-5 rounded-3xl shadow-lg',
                  style: { background: 'linear-gradient(135deg, #9F133A 0%, #CF366C 100%)' }
                },
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: () => setEducationPage(null),
                    className:
                      'inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold cursor-pointer bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-full transition mb-3 border border-white/30',
                    style: { color: '#FFFFFF' }
                  },
                  h('span', { 'aria-hidden': 'true' }, isRtl ? '→' : '←'),
                  h('span', null, `${cleanBackLabel(t.backBtn, lang)} • ${pageTitle}`)
                ),
                h(
                  'div',
                  { className: 'text-xs font-bold uppercase tracking-wider', style: { color: '#FEACEC' } },
                  `${UserNameChoiceInsert1} • ${pageTitle}`
                ),
                h('h2', { className: 'text-xl sm:text-2xl font-extrabold mt-1' }, hubTitle),
                hubSubtitle &&
                  h('p', { className: 'text-xs sm:text-sm mt-1', style: { color: '#FEACEC' } }, hubSubtitle)
              ),
              h(
                'div',
                {
                  className:
                    buttons.length === 3
                      ? 'grid grid-cols-1 sm:grid-cols-3 gap-3.5'
                      : 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'
                },
                buttons.map((btn, idx) => {
                  const hubOmbreStops = [
                    'linear-gradient(135deg, #6E0926 0%, #8C0F33 100%)',
                    'linear-gradient(135deg, #9F133A 0%, #BD2051 100%)',
                    'linear-gradient(135deg, #CF366C 0%, #EA689A 100%)'
                  ];
                  const baseBg =
                    btn.background ||
                    (buttons.length === 2
                      ? idx === 0
                        ? hubOmbreStops[0]
                        : hubOmbreStops[2]
                      : hubOmbreStops[idx] || hubOmbreStops[1]);
                  return h(
                    'button',
                    {
                      key: btn.id,
                      type: 'button',
                      onClick: () => setEducationPage(btn.page),
                      className:
                        'w-full min-h-[96px] sm:min-h-[128px] px-5 py-4 rounded-2xl text-sm sm:text-base font-extrabold transition text-center flex flex-col items-center justify-center gap-1.5 shadow-md hover:shadow-lg hover:scale-[1.01] cursor-pointer leading-snug',
                      style: {
                        background: baseBg,
                        color: '#FFFFFF',
                        border: '2px solid #FFFFFF'
                      }
                    },
                    h('span', null, btn.label),
                    btn.desc &&
                      h(
                        'span',
                        {
                          className: 'text-[11px] sm:text-xs font-medium opacity-90',
                          style: { color: '#FFE4F3' }
                        },
                        btn.desc
                      )
                  );
                })
              )
            );
          };

          if (educationPage === 'PregnancyBirthPostpartumLossHubPage') {
            return renderCombinedEducationHubPage({
              hubId: 'PregnancyBirthPostpartumLossHubPage',
              hubTitle: trUi('eduBtnPregBirthPostpartumHub', 'Pregnancy, Birth & Postpartum'),
              hubSubtitle: trUi(
                'eduSubPregBirthPostpartumHub',
                'Choose a section below to explore pregnancy, childbirth, postpartum recovery, or pregnancy and child loss support.'
              ),
              buttons: [
                {
                  id: 'pregnancy-and-birth',
                  page: 'PregnancyAndBirthHomePage',
                  label: trUi('eduBtnPregnancyAndBirth', 'Pregnancy & Birth'),
                  desc: trUi('eduHubDescPregBirth', 'Pre-Conception, Pregnancy & Childbirth'),
                  shade: 'standard'
                },
                {
                  id: 'postpartum',
                  page: 'PostpartumHomePage',
                  label: trUi('eduBtnPostpartum', 'Postpartum'),
                  desc: trUi('eduHubDescPostpartum', 'Healing, body changes & support after birth'),
                  shade: 'standard'
                },
                {
                  id: 'loss-of-a-child',
                  page: 'LossOfAChildHomePage',
                  label: trUi('eduBtnLossOfChild', 'Loss'),
                  desc: trUi('eduHubDescLoss', 'Miscarriage, pregnancy loss & child loss care'),
                  shade: 'lighter'
                }
              ]
            });
          }

          if (educationPage === 'SexualHealthAndConditionsHubPage') {
            return renderCombinedEducationHubPage({
              hubId: 'SexualHealthAndConditionsHubPage',
              hubTitle: trUi('eduBtnSexualHealthConditionsHub', 'Sexual Health, Conditions & Injuries'),
              hubSubtitle: trUi(
                'eduSubSexualHealthConditionsHub',
                'Choose a section below to explore sexual health, STDs/STIs, or reproductive health conditions and injuries.'
              ),
              buttons: [
                {
                  id: 'sexual-health',
                  page: 'SexualHealthHomePage',
                  label: trUi('eduBtnSexualHealth', 'Sexual Health'),
                  desc: trUi('eduHubDescSexualHealth', 'Protection, consent, pleasure & STI/STD education'),
                  shade: 'standard'
                },
                {
                  id: 'diseases-injuries',
                  page: 'DiseasesAndInjuriesHomePage',
                  label: trUi('eduBtnDiseasesInjuries', 'Reproductive Health Diseases & Injuries'),
                  desc: trUi('eduHubDescDiseasesInjuries', 'Fibroids, fistulas, prolapse, FGM & chronic conditions'),
                  shade: 'darker'
                }
              ]
            });
          }

          if (educationPage === 'WorldviewAndStigmasHubPage') {
            return renderCombinedEducationHubPage({
              hubId: 'WorldviewAndStigmasHubPage',
              hubTitle: trUi('eduBtnWorldviewStigmasHub', 'Worldview & Stigmas'),
              hubSubtitle: trUi(
                'eduSubWorldviewStigmasHub',
                "Choose a section below to explore cultural perspectives, global traditions, and breaking stigmas in women's health."
              ),
              buttons: [
                {
                  id: 'stigmas-in-womens-health',
                  page: 'StigmasInWomensHealthHomePage1',
                  label: trUi('eduBtnStigmasInWomensHealth', "Stigmas in Women's Health"),
                  desc: trUi('eduHubDescStigmas', 'Unpacking myths, shame & taboos around our bodies'),
                  shade: 'lighter'
                },
                {
                  id: 'worldview',
                  page: 'WorldviewHomePage',
                  label: trUi('eduBtnWorldview', 'Worldview'),
                  desc: trUi('eduHubDescWorldview', "Global women's health experiences & cultural perspectives"),
                  shade: 'darker'
                }
              ]
            });
          }

          if (educationPage === 'MyBodyHomePage') {
            return h(MyBodyHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage(null),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'PregnancyAndBirthHomePage') {
            return h(PregnancyAndBirthHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyBirthPostpartumLossHubPage'),
              onNavigateEducationPage: (targetPage) => {
                setLossOriginPage('PregnancyAndBirthHomePage');
                setEducationPage(targetPage);
              }
            });
          }
          if (educationPage === 'PregnancyHomePage') {
            return h(PregnancyHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyAndBirthHomePage'),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'PreConceptionHomePage') {
            return h(PreConceptionHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyAndBirthHomePage'),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'ThinkingAboutBabyHomePage') {
            return h(ThinkingAboutBabyHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PreConceptionHomePage'),
              issues: getEducationTopicIssues('trying-to-conceive', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'TryingToHaveBabyHomePage') {
            return h(TryingToHaveBabyHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PreConceptionHomePage')
            });
          }
          if (educationPage === 'HardTimeGettingPregnantHomePage') {
            return h(HardTimeGettingPregnantHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PreConceptionHomePage')
            });
          }
          if (educationPage === 'FeelingGoodPregHomePage') {
            return h(FeelingGoodPregHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyHomePage'),
              issues: getEducationTopicIssues('pregnancy', userCountryForStories, ageGroup),
              tryingIssues: getEducationTopicIssues('trying-to-conceive', userCountryForStories, ageGroup),
              onNavigateEducationPage: (targetPage) => {
                setLossOriginPage('FeelingGoodPregHomePage');
                setEducationPage(targetPage);
              }
            });
          }
          if (educationPage === 'QuestionsPregHomePage') {
            return h(QuestionsPregHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyHomePage')
            });
          }
          if (educationPage === 'HardTimePregHomePage') {
            return h(HardTimePregHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyHomePage')
            });
          }
          if (educationPage === 'ChildbirthHomePage') {
            return h(ChildbirthHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyAndBirthHomePage'),
              issues: getEducationTopicIssues('childbirth', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'PostpartumHomePage') {
            return h(PostpartumHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyBirthPostpartumLossHubPage'),
              issues: getEducationTopicIssues('postpartum', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'MiscarriageHomePage') {
            return h(MiscarriageHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage(lossOriginPage || 'LossOfAChildHomePage'),
              issues: getEducationTopicIssues('miscarriage', userCountryForStories, ageGroup),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'LossOfAChildHomePage') {
            return h(LossOfAChildHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('PregnancyBirthPostpartumLossHubPage'),
              issues: getEducationTopicIssues('loss-of-a-child', userCountryForStories, ageGroup),
              onNavigateEducationPage: (targetPage) => {
                setLossOriginPage('LossOfAChildHomePage');
                setEducationPage(targetPage);
              }
            });
          }
          if (educationPage === 'PregnancyAfterLossHomePage') {
            return h(PregnancyAfterLossHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage(lossOriginPage || 'LossOfAChildHomePage'),
              issues: getEducationTopicIssues('pregnancy-after-loss', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'MenopauseHomePage') {
            return h(MenopauseHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage(null),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'WhatIsMenopauseHomePage') {
            return h(WhatIsMenopauseHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MenopauseHomePage')
            });
          }
          if (educationPage === 'StartingMenopauseHomePage') {
            return h(StartingMenopauseHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MenopauseHomePage')
            });
          }
          if (educationPage === 'HardTimeMenopauseHomePage') {
            return h(HardTimeMenopauseHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MenopauseHomePage')
            });
          }
          if (educationPage === 'AfterMenopauseHomePage') {
            return h(AfterMenopauseHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MenopauseHomePage'),
              issues: getEducationTopicIssues('menopause', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'MenstrualCycleHomePage') {
            return h(MenstrualCycleHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage(null),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'FirstPeriodHomePage') {
            return h(FirstPeriodHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MenstrualCycleHomePage'),
              issues: getEducationTopicIssues('menstrual-cycle', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'MyCycleSubHomePage') {
            return h(MyCycleSubHomePage, {
              ...commonEduPageProps,
              UserNameChoiceInsert1,
              formatDigitsForLang,
              cycleCalendarState,
              onNavigateEducationPage: (targetPage) => {
                if (targetPage === 'InteractiveCalendarHomePage1') {
                  setCalendarOriginPage('MyCycleSubHomePage');
                }
                setEducationPage(targetPage);
              },
              onBack: () => setEducationPage('MenstrualCycleHomePage')
            });
          }
          if (educationPage === 'FertilityAndMyCycleHomePage1') {
            return h(FertilityAndMyCycleHomePage1, {
              ...commonEduPageProps,
              UserNameChoiceInsert1,
              formatDigitsForLang,
              cycleCalendarState,
              onUpdateCycleCalendarState: (next) => setCycleCalendarState(next),
              onNavigateEducationPage: (targetPage) => {
                if (targetPage === 'InteractiveCalendarHomePage1') {
                  setCalendarOriginPage('FertilityAndMyCycleHomePage1');
                }
                setEducationPage(targetPage);
              },
              onBack: () => setEducationPage('MenstrualCycleHomePage')
            });
          }
          if (educationPage === 'InteractiveCalendarHomePage1') {
            return h(InteractiveCalendarHomePage1, {
              ...commonEduPageProps,
              UserNameChoiceInsert1,
              formatDigitsForLang,
              cycleCalendarState,
              onUpdateCycleCalendarState: (next) => setCycleCalendarState(next),
              onOpenCalendarSettings: () => setEducationPage('CalendarSettingsHomePage1'),
              onBack: () => setEducationPage(calendarOriginPage || 'MyCycleSubHomePage')
            });
          }
          if (
            educationPage === 'CalendarSettingsHomePage1' ||
            educationPage === 'CalenderSettingsHomePage1'
          ) {
            return h(CalendarSettingsHomePage1, {
              ...commonEduPageProps,
              UserNameChoiceInsert1,
              formatDigitsForLang,
              cycleCalendarState,
              onUpdateCycleCalendarState: (next) => setCycleCalendarState(next),
              onBack: () => setEducationPage('InteractiveCalendarHomePage1')
            });
          }
          if (educationPage === 'PainfulPeriodsHomePage') {
            return h(PainfulPeriodsHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MenstrualCycleHomePage')
            });
          }
          if (educationPage === 'PeriodStoppedHomePage') {
            return h(PeriodStoppedHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MenstrualCycleHomePage')
            });
          }
          if (educationPage === 'SexualHealthHomePage') {
            return h(SexualHealthHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('SexualHealthAndConditionsHubPage'),
              onNavigateEducationPage: (targetPage) => {
                setStdMenuOriginPage('SexualHealthHomePage');
                setEducationPage(targetPage);
              },
              issues: getEducationTopicIssues('sexual-health', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'STDMenuHomePage') {
            return h(STDMenuHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage(stdMenuOriginPage || 'SexualHealthHomePage'),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'WhatAreSTDsHomePage1') {
            return h(WhatAreSTDsHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('STDMenuHomePage')
            });
          }
          if (educationPage === 'ThinkIHaveSTDHomePage1') {
            return h(ThinkIHaveSTDHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('STDMenuHomePage')
            });
          }
          if (educationPage === 'JustDiagnosedSTDHomePage1') {
            return h(JustDiagnosedSTDHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('STDMenuHomePage')
            });
          }
          if (educationPage === 'TypesOfSTDsHomePage1') {
            return h(TypesOfSTDsHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('STDMenuHomePage'),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'STDsAndPregnancyHomePage1') {
            return h(STDsAndPregnancyHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('STDMenuHomePage')
            });
          }
          if (educationPage === 'TrichomonasHomePage1') {
            return h(TrichomonasHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'HPVHomePage1') {
            return h(HPVHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'ChlamydiaHomePage1') {
            return h(ChlamydiaHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'GonorrheaHomePage1') {
            return h(GonorrheaHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'HepatitisBHomePage1') {
            return h(HepatitisBHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'GenitalHerpesHomePage1') {
            return h(GenitalHerpesHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'HIVHomePage1') {
            return h(HIVHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'SyphilisHomePage1') {
            return h(SyphilisHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('TypesOfSTDsHomePage1')
            });
          }
          if (educationPage === 'FGMHomePage1') {
            return h(FGMHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('DiseasesAndInjuriesHomePage')
            });
          }
          if (educationPage === 'FistulasHomePage1') {
            return h(FistulasHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('DiseasesAndInjuriesHomePage')
            });
          }
          if (educationPage === 'FibroidsHomePage1') {
            return h(FibroidsHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('DiseasesAndInjuriesHomePage')
            });
          }
          if (educationPage === 'ProlapseHomePage1') {
            return h(ProlapseHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('DiseasesAndInjuriesHomePage')
            });
          }
          if (educationPage === 'PapSmearHomePage1') {
            return h(PapSmearHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MyBodyHomePage')
            });
          }
          if (educationPage === 'ObgynToolsHomePage1') {
            return h(ObgynToolsHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('MyBodyHomePage')
            });
          }
          if (educationPage === 'AbortionsHomePage1') {
            return h(AbortionsHomePage1, {
              ...commonEduPageProps
            });
          }
          if (educationPage === 'StigmasInWomensHealthHomePage1') {
            return h(StigmasInWomensHealthHomePage1, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('WorldviewAndStigmasHubPage')
            });
          }
          if (educationPage === 'FamilyPlanningHomePage1') {
            return h(FamilyPlanningHomePage1, {
              ...commonEduPageProps,
              UserNameChoiceInsert1,
              onBack: () => setEducationPage(null),
              onNavigateEducationPage: (targetPage) => setEducationPage(targetPage)
            });
          }
          if (educationPage === 'ForALovedOneHomePage') {
            return h(ForALovedOneHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('FamilyPlanningHomePage1'),
              issues: getEducationTopicIssues('for-loved-one', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'ForMeHomePage') {
            return h(ForMeHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('FamilyPlanningHomePage1'),
              issues: getEducationTopicIssues('for-me', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'DiseasesAndInjuriesHomePage') {
            return h(DiseasesAndInjuriesHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('SexualHealthAndConditionsHubPage'),
              onNavigateEducationPage: (targetPage) => {
                setStdMenuOriginPage('DiseasesAndInjuriesHomePage');
                setEducationPage(targetPage);
              },
              issues: getEducationTopicIssues('diseases-injuries', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'WorldviewHomePage') {
            return h(WorldviewHomePage, {
              ...commonEduPageProps,
              onBack: () => setEducationPage('WorldviewAndStigmasHubPage'),
              issues: getEducationTopicIssues('worldview', userCountryForStories, ageGroup)
            });
          }
          if (educationPage === 'BeingAWomanInHomePage') {
            return h(BeingAWomanInHomePage, {
              onBack: () => setEducationPage(null),
              userNationVariable1,
              userNationVariable2,
              beingAWomanContent,
              roleModelCountryCenter,
              roleModelCountryZoom,
              lang,
              t
            });
          }

          return h(MyBodyandHealthHomePage1, {
            UserNameChoiceInsert1,
            displayUsername: UserNameChoiceInsert1,
            UserLanguageChoice1,
            lang,
            t,
            AGE_GROUPS,
            ageGroup,
            setAgeGroup,
            formatDigitsForLang,
            educationTableButtons,
            setEducationPage
          });
        })(),

      activeTab === 'profile' &&
        h(YourProfileHomePage1, {
          UserNameChoiceInsert1,
          UserLanguageChoice1,
          lang,
          t,
          writtenLanguage,
          handleGlobalLanguageChange,
          ageGroup,
          setAgeGroup,
          AGE_GROUPS,
          userNationVariable1,
          onBackToMap: () => setActiveTab('map'),
          onOpenCycleCalendarFromProfile: () => {
            setCalendarOriginPage('MyCycleSubHomePage');
            setEducationPage('InteractiveCalendarHomePage1');
            setActiveTab('issues');
          },
          onOpenFamilyPlanningFromProfile: () => {
            setEducationPage('FamilyPlanningHomePage1');
            setActiveTab('issues');
          }
        }),

      activeTab === 'DatabasePage1' &&
        h(DatabasePage1, {
          allCenters: allGlobalEmergencyPool,
          enrichedAddressById,
          enrichedPhoneById,
          extractContactLines,
          extractOpenHours,
          getRegionalEmergencyNumberForClinic
        }),

      activeTab === 'HelplinesPage1' &&
        h(HelplinesPage1, {
          getRegionalEmergencyNumberForClinic
        })
    ),

    // BOTTOM NAVIGATION BAR (Sinks down very thin on MyBodyHomePage unless hovered!)
    h(
      'nav',
      {
        className: `fpw-bottom-nav ${
          activeTab === 'issues' && educationPage === 'MyBodyHomePage'
            ? 'fpw-bottom-nav-autohide'
            : ''
        } bg-white border-t-2 grid grid-cols-5 z-30 shrink-0 shadow-[0_-4px_12px_rgba(159,19,58,0.12)] relative`,
        style: { borderColor: '#9F133A'}
      },
      [
        { id: 'map', title: t.tabMap, sub: t.tabMapSub },
        { id: 'emergency', title: t.tabEmergency, sub: null },
        {
          id: 'issues',
          title: t.tabIssues || 'My Body & Health',
          sub: null
        },
        (isAnonymous || username === 'Anonymous' || currentPage === 'TotalAnon') &&
        regionId === 'total-anon-earth' &&
        !customRegion
          ? { id: 'being-a-woman', title: 'Being a Woman Worldview', sub: null }
          : { id: 'being-a-woman', title: 'Being A Woman In', sub: userNationVariable1 },
        { id: 'profile', title: t.tabProfile, isProfile: true }
      ].map((tab, idx) => {
        const active =
          activeTab === tab.id ||
          (tab.id === 'map' && (activeTab === 'DatabasePage1' || activeTab === 'HelplinesPage1'));
        const tabButton = h(
          'button',
          {
            key: tab.id,
            onClick: () => {
              if (tab.id === 'issues') {
                setEducationSelection(null);
                setEducationPage(null);
              }
              setActiveTab(tab.id);
              setIsMapHover(false);
            },
            className: 'fpw-bottom-nav-btn w-full h-full py-2 px-1 flex flex-col items-center justify-center text-center transition font-bold cursor-pointer',
            style: {
              borderRight: idx < 4 ? '1.5px solid #CF366C': 'none',
              backgroundColor: active ? '#9F133A': '#FFFFFF',
              color: active ? '#FFFFFF': '#9F133A'}
          },
          tab.isProfile &&
            h(
              'svg',
              {
                className: 'w-5 h-5 mb-0.5',
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: active ? '#FEACEC': '#9F133A',
                strokeWidth: '2.2'},
              h('circle', { cx: '12', cy: '7', r: '4'}),
              h('path', { d: 'M5 21v-2a7 7 0 0 1 14 0v2Z'})
            ),
          h('span', { className: 'text-[10.5px] sm:text-xs leading-tight line-clamp-2'}, tab.title),
          tab.sub &&
            h(
              'span',
              {
                className: 'text-[9.5px] sm:text-[10px] mt-0.5 leading-tight line-clamp-2 sm:line-clamp-1',
                style: { color: active ? '#FEACEC': '#CF366C'}
              },
              tab.sub
            )
        );

        if (tab.id === 'map') {
          return h(
            'div',
            {
              key: 'map-dropup-wrapper',
              className: 'relative flex flex-col items-stretch justify-stretch',
              onMouseEnter: () => setIsMapHover(true),
              onMouseLeave: () => setIsMapHover(false)
            },
            isMapHover &&
              h(
                'div',
                {
                  className: 'absolute bottom-full left-0 right-0 pb-1.5 px-1.5 z-50 flex flex-col items-center gap-1.5'
                },
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: (e) => {
                      e.stopPropagation();
                      setActiveTab('DatabasePage1');
                      setIsMapHover(false);
                    },
                    className: 'w-full py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm text-white shadow-xl transition cursor-pointer text-center',
                    style: {
                      background: 'linear-gradient(135deg, #6E0926 0%, #8F1034 100%)',
                      border: '2px solid #FEACEC'
                    }
                  },
                  'Database'
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: (e) => {
                      e.stopPropagation();
                      setActiveTab('HelplinesPage1');
                      setIsMapHover(false);
                    },
                    className: 'w-full py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm text-white shadow-xl transition cursor-pointer text-center',
                    style: {
                      background: 'linear-gradient(135deg, #8F1034 0%, #CF366C 100%)',
                      border: '2px solid #FEACEC'
                    }
                  },
                  'Helplines'
                )
              ),
            tabButton
          );
        }

        return tabButton;
      })
    )
  ));
}
