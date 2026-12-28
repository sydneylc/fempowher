/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState, useEffect, useMemo } from 'https://esm.sh/react@18.3.1';
import { renderSubpageBackButton } from './PregnancyHomePage.js?v=429';
import UsaSpecializedMaternalAutonomyMapPage from './UsaSpecializedMaternalAutonomyMapPage.js?v=491';
import {
  USA_MAP_VIEWBOX,
  USA_MAP_SEPARATOR_PATH,
  USA_STATES_SVG_DATA
} from '../data/usaStatesMapSvgData.js?v=487';

const h = React.createElement;

// ============================================================================
// USA Map Story Configurations (Ready for US stories across all 4 tabs!)
// - Tab 1: 'realities' ("FemPowHer Health Concerns")
// - Tab 2: 'positive'  ("FemPowHer Health Wins")
// - Tab 3: 'traditional' ("Traditional Female Reproductive Health")
// - Tab 4: 'notes'     ("FemPowHer Notes" - clean map only, no side panel)
// ============================================================================
export const USA_REALITIES_STORIES = [
  {
    id: 'planned-parenthood-closures',
    title: 'Closure of Planned Parenthood Health Centers',
    topic: 'Reproductive Rights & Access',
    color: '#F97316', // Orange
    stateIds: [
      'USCA',
      'USIL',
      'USIN',
      'USIA',
      'USLA',
      'USMI',
      'USMN',
      'USNY',
      'USOH',
      'USTX',
      'USUT',
      'USVT',
      'USWA'
    ],
    regionNote:
      'Confirmed 2024 to 2026 closures in CA, IA, IL, IN, LA, MI, MN, NY, OH, TX, UT, VT & WA (KFF tracks 57 total closures/consolidations nationwide since Jan 2025)',
    subtitleCredit:
      'Tracked from regional Planned Parenthood affiliate closure announcements, KFF Women\'s Health Policy, Guttmacher Institute, and The New York Times (2024 to 2026).',
    fieldworkNote:
      'KFF tracks 57 Planned Parenthood closures and consolidations nationwide since January 2025; highlighted states show confirmed 2024 to 2026 closures.',
    fullCitation:
      'Sources include Planned Parenthood Great Northwest, Hawai\'i, Alaska, Indiana, Kentucky (PPGNHAIK) Closure Announcements; Planned Parenthood Mar Monte, Greater New York, Greater Ohio, Southwest Ohio, North Central States, Gulf Coast, and Utah affiliate notices; KFF Women\'s Health Policy (2025 to 2026); Guttmacher Institute (2025 to 2026); and Caroline Kitchener & Ashley Cai, The New York Times (December 22, 2025).',
    sourceUrl:
      'https://www.plannedparenthood.org/planned-parenthood-great-northwest-hawaii-alaska-indiana-kentuck/patients/health-center-locations/closure-announcements',
    sourceUrlLabel: 'PPGNHAIK Closure Announcements'
  },
  {
    id: 'anti-abortion-crisis-pregnancy-centers',
    title: 'Crisis Pregnancy Centers (Misleading "Medical" Clinics)',
    topic: 'Reproductive Rights & Access',
    color: '#E11D48', // Crimson Rose
    stateIds: [],
    isNational: true,
    regionNote: 'All USA (Nationwide, frequently opening next to or replacing Planned Parenthood clinics)',
    subtitleCredit:
      'Faith-based centers that market themselves as medical clinics next to or in the wake of Planned Parenthood closures, operating to steer pregnant people away from maternal autonomy rather than providing full reproductive medical care.',
    fieldworkNote:
      'Featured reporting: The New York Times (December 22, 2025), "The Planned Parenthood Closed. A Christian Clinic Seized the Moment" (Ames, Iowa).',
    fullCitation:
      'Kitchener, Caroline, and Ashley Cai. "The Planned Parenthood Closed. A Christian Clinic Seized the Moment." The New York Times, December 22, 2025.',
    sourceUrl:
      'https://www.nytimes.com/2025/12/22/us/politics/planned-parenthood-christian-clinic.html',
    sourceUrlLabel: 'The New York Times (December 22, 2025)'
  }
];

export const USA_POSITIVE_STORIES = [];

export const USA_TRADITIONAL_STORIES = [];

const USA_TOPIC_SECTION_ORDER = [
  'Maternal Health & Mortality',
  'Reproductive Rights & Access',
  'Reproductive Health Procedures',
  'Reproductive Health Diseases',
  'Healthcare Equity & Disparities',
  'Sexual Violence & Safety',
  'Menstrual Health',
  'Workplace & Parental Rights',
  "Women's Autonomy",
  'Traditional Childbirth & Midwifery',
  'Indigenous & Community Care Traditions'
];

// Top 3 Non-English Languages Spoken in the USA (shown directly as checkboxes in header strip)
const USA_TOP_3_LANGUAGES = [
  { code: 'es', label: 'Spanish', native: 'Español' },
  { code: 'zh-CN', label: 'Chinese', native: '中文' },
  { code: 'tl', label: 'Tagalog', native: 'Tagalog' }
];

// "Other" dropdown grouped cleanly:
// 1. Common US Languages & English
// 2. All Other World Languages
const USA_OTHER_LANGUAGE_GROUPS = [
  {
    groupTitle: 'Common US Languages & English',
    items: [
      { code: 'en', label: 'English', native: 'English' },
      { code: 'vi', label: 'Vietnamese', native: 'Tiếng Việt' },
      { code: 'ar', label: 'Arabic', native: 'العربية' },
      { code: 'fr', label: 'French', native: 'Français' },
      { code: 'ko', label: 'Korean', native: '한국어' },
      { code: 'ru', label: 'Russian', native: 'Русский' },
      { code: 'pt', label: 'Portuguese', native: 'Português' },
      { code: 'ht', label: 'Haitian Creole', native: 'Kreyòl Ayisyen' },
      { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
      { code: 'ur', label: 'Urdu', native: 'اردو' },
      { code: 'de', label: 'German', native: 'Deutsch' },
      { code: 'it', label: 'Italian', native: 'Italiano' },
      { code: 'pl', label: 'Polish', native: 'Polski' },
      { code: 'ja', label: 'Japanese', native: '日本語' },
      { code: 'fa', label: 'Persian / Farsi', native: 'فارسی' },
      { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
      { code: 'te', label: 'Telugu', native: 'తెలుగు' },
      { code: 'bn', label: 'Bengali', native: 'বাংলা' },
      { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' }
    ]
  },
  {
    groupTitle: 'All Other World Languages',
    items: [
      { code: 'sw', label: 'Swahili', native: 'Kiswahili' },
      { code: 'so', label: 'Somali', native: 'Soomaali' },
      { code: 'am', label: 'Amharic', native: 'አማርኛ' },
      { code: 'tr', label: 'Turkish', native: 'Türkçe' },
      { code: 'uk', label: 'Ukrainian', native: 'Українська' },
      { code: 'id', label: 'Indonesian', native: 'Bahasa Indonesia' },
      { code: 'th', label: 'Thai', native: 'ไทย' },
      { code: 'my', label: 'Burmese', native: 'မြန်မာ' },
      { code: 'ne', label: 'Nepali', native: 'नेपाली' },
      { code: 'ps', label: 'Pashto', native: 'پښتو' },
      { code: 'nl', label: 'Dutch', native: 'Nederlands' },
      { code: 'sv', label: 'Swedish', native: 'Svenska' },
      { code: 'el', label: 'Greek', native: 'Ελληνικά' },
      { code: 'he', label: 'Hebrew', native: 'עברית' }
    ]
  }
];

const USA_FOUR_GIF_LADIES = [
  { id: 'outlook', src: './assets/bw-usa_canada-outlook.gif?v=429', alt: 'USA woman icon 1' },
  { id: 'health', src: './assets/bw-usa_canada-health.gif?v=429', alt: 'USA woman icon 2' },
  { id: 'rolemodels', src: './assets/bw-usa_canada-rolemodels.gif?v=429', alt: 'USA woman icon 3' },
  { id: 'alerts', src: './assets/bw-usa_canada-alerts.gif?v=429', alt: 'USA woman icon 4' }
];

export default function BeingAWomanUsaMapPage({ onBack, lang = 'en', t = {} }) {
  // 4-way latch: 'realities' | 'positive' | 'traditional' | 'notes'
  const [activeLatchTab, setActiveLatchTab] = useState('realities');
  // Story organization toggle: 'topic' (default) | 'state'
  const [storyGroupMode, setStoryGroupMode] = useState('topic');
  // Selected translation language for this map page (defaults to English 'en')
  const [mapLang, setMapLang] = useState('en');
  const [isOtherLangOpen, setIsOtherLangOpen] = useState(false);
  const [translatedDict, setTranslatedDict] = useState({});
  // Hover / interaction state
  const [hoveredStoryId, setHoveredStoryId] = useState(null);
  const [hoveredStateId, setHoveredStateId] = useState(null);
  // Active blank subpage (when clicking a story button or Media Directory)
  const [activeSubPage, setActiveSubPage] = useState(null);
  // Dedicated USA Specialized Maternal Autonomy Map page view
  const [isMaternalAutonomyMapOpen, setIsMaternalAutonomyMapOpen] = useState(false);

  // Translate all UI strings, story titles, and state names whenever mapLang changes
  useEffect(() => {
    const code = mapLang || 'en';
    if (code === 'en') {
      setTranslatedDict({});
      return;
    }

    const cacheKey = `fempowher_usa_map_tr_v1_${code}`;
    let initialMap = {};
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && typeof cached === 'object') {
        initialMap = { ...cached };
      }
    } catch (e) {}

    setTranslatedDict(initialMap);

    const allPhrases = [
      'Female Reproductive Care Stories in',
      'USA',
      'FemPowHer',
      'Health Concerns',
      'Health Wins',
      'Traditional Female',
      'Reproductive Health',
      'Notes',
      'FemPowHer Health Concerns',
      'FemPowHer Health Wins',
      'Traditional Female Reproductive Health',
      'FemPowHer Notes',
      'Languages',
      'Other',
      'Media Directory',
      'By Topic',
      'By State',
      'All of USA',
      'All USA',
      'USA Specialized Maternal Autonomy Map',
      'Hover a story to outline its states. Click to open its page.',
      'Stories coming soon. Hover any state on the map to explore.',
      ...USA_TOPIC_SECTION_ORDER,
      ...USA_REALITIES_STORIES.map((s) => s.title),
      ...USA_POSITIVE_STORIES.map((s) => s.title),
      ...USA_TRADITIONAL_STORIES.map((s) => s.title),
      ...USA_STATES_SVG_DATA.map((st) => st.name)
    ];

    const missing = allPhrases.filter((p) => !initialMap[p]);
    if (missing.length === 0) return;

    let cancelled = false;
    const batches = [];
    for (let i = 0; i < missing.length; i += 12) {
      batches.push(missing.slice(i, i + 12));
    }

    Promise.all(
      batches.map((batch) =>
        fetch(
          `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
            code
          )}&dt=t&q=${encodeURIComponent(batch.join('\n'))}`
        )
          .then((r) => r.json())
          .then((data) => {
            if (!data || !Array.isArray(data[0])) return;
            const full = data[0].map((seg) => seg[0] || '').join('');
            const lines = full.split('\n');
            batch.forEach((orig, idx) => {
              if (lines[idx] && lines[idx].trim()) {
                initialMap[orig] = lines[idx].trim();
              }
            });
          })
          .catch(() => {})
      )
    ).then(() => {
      if (cancelled) return;
      try {
        localStorage.setItem(cacheKey, JSON.stringify(initialMap));
      } catch (e) {}
      setTranslatedDict({ ...initialMap });
    });

    return () => {
      cancelled = true;
    };
  }, [mapLang]);

  const tr = (text) => {
    if (!text) return '';
    return translatedDict[text] || text;
  };

  // Active stories list depending on 4-way latch
  const activeStories = useMemo(() => {
    if (activeLatchTab === 'realities') return USA_REALITIES_STORIES;
    if (activeLatchTab === 'positive') return USA_POSITIVE_STORIES;
    if (activeLatchTab === 'traditional') return USA_TRADITIONAL_STORIES;
    return [];
  }, [activeLatchTab]);

  // Build lookup: stateId -> array of active stories in that state
  const storiesByStateId = useMemo(() => {
    const map = {};
    for (const story of activeStories) {
      for (const sid of story.stateIds || []) {
        if (!map[sid]) map[sid] = [];
        map[sid].push(story);
      }
    }
    return map;
  }, [activeStories]);

  const hoveredStoryObj = useMemo(
    () => activeStories.find((s) => s.id === hoveredStoryId) || null,
    [activeStories, hoveredStoryId]
  );

  const hoveredStateObj = useMemo(
    () => USA_STATES_SVG_DATA.find((st) => st.id === hoveredStateId) || null,
    [hoveredStateId]
  );

  // Organize stories into subsections either By Topic (default) OR By State (+ "All of USA" at the end)
  const groupedStorySections = useMemo(() => {
    if (storyGroupMode === 'state') {
      const stateNameById = {};
      for (const st of USA_STATES_SVG_DATA) {
        stateNameById[st.id] = st.name;
      }
      const byStateMap = {};
      const nationalStories = [];
      for (const story of activeStories) {
        if (story.isNational || !story.stateIds || story.stateIds.length === 0) {
          nationalStories.push(story);
        } else {
          for (const sid of story.stateIds) {
            const stName = stateNameById[sid] || sid;
            if (!byStateMap[stName]) byStateMap[stName] = [];
            byStateMap[stName].push(story);
          }
        }
      }
      const sections = Object.keys(byStateMap)
        .sort((a, b) => a.localeCompare(b))
        .map((stName) => ({
          sectionKey: `state-${stName}`,
          sectionTitle: stName,
          stories: byStateMap[stName]
        }));
      if (nationalStories.length > 0) {
        sections.push({
          sectionKey: 'state-all-of-usa',
          sectionTitle: 'All of USA',
          stories: nationalStories
        });
      }
      return sections;
    }

    const byTopicMap = {};
    for (const story of activeStories) {
      const topic = story.topic || 'Other Issues';
      if (!byTopicMap[topic]) byTopicMap[topic] = [];
      byTopicMap[topic].push(story);
    }
    const orderedTopics = [
      ...USA_TOPIC_SECTION_ORDER.filter((tp) => byTopicMap[tp] && byTopicMap[tp].length > 0),
      ...Object.keys(byTopicMap).filter((tp) => !USA_TOPIC_SECTION_ORDER.includes(tp))
    ];
    return orderedTopics.map((tp) => ({
      sectionKey: `topic-${tp}`,
      sectionTitle: tp,
      stories: byTopicMap[tp]
    }));
  }, [activeStories, storyGroupMode]);

  // ============================================================================
  // DEDICATED PAGE: USA Specialized Maternal Autonomy Map
  // ============================================================================
  if (isMaternalAutonomyMapOpen) {
    return h(UsaSpecializedMaternalAutonomyMapPage, {
      onBack: () => setIsMaternalAutonomyMapOpen(false),
      lang,
      t,
      tr
    });
  }

  // ============================================================================
  // SUBPAGE VIEW (When clicking a story button or Media Directory)
  // ============================================================================
  if (activeSubPage) {
    const showMaternalAutonomyMapBtn =
      activeSubPage.id === 'planned-parenthood-closures' ||
      activeSubPage.id === 'anti-abortion-crisis-pregnancy-centers';

    return h(
      'div',
      {
        id: 'UsaStoryBlankSubPage1',
        className: 'min-h-full w-full bg-white flex flex-col p-4 sm:p-6'
      },
      h(
        'div',
        { className: 'max-w-5xl w-full mx-auto flex flex-col flex-1' },
        h(
          'div',
          { className: 'relative flex flex-col sm:flex-row items-center justify-center min-h-[48px] pb-4 border-b-2 border-[#FEACEC]' },
          h(
            'div',
            { className: 'w-full sm:w-auto sm:absolute sm:left-0 sm:top-0 z-20' },
            renderSubpageBackButton(() => setActiveSubPage(null), t, lang)
          ),
          h(
            'div',
            { className: 'flex flex-col items-center justify-center px-2 sm:px-28 mt-1 sm:mt-0 text-center' },
            h(
              'div',
              { className: 'flex items-center justify-center gap-2.5' },
              activeSubPage.color &&
                h('span', {
                  className: 'w-4 h-4 rounded-full border-2 border-[#2B2235] shrink-0',
                  style: { backgroundColor: activeSubPage.color }
                }),
              h(
                'h1',
                {
                  className: 'text-xl sm:text-3xl font-extrabold text-center tracking-tight',
                  style: { color: '#9F133A' }
                },
                tr(activeSubPage.title)
              )
            ),
            activeSubPage.subtitleCredit &&
              h(
                'p',
                {
                  className: 'mt-2 max-w-2xl text-xs sm:text-sm font-bold leading-snug text-[#4A0E24]'
                },
                activeSubPage.subtitleCredit
              ),
            activeSubPage.fieldworkNote &&
              h(
                'div',
                {
                  className: 'mt-2 inline-flex items-center px-3 py-1 rounded-full bg-[#FFF5FA] border border-[#FEACEC] text-[11px] sm:text-xs font-extrabold text-[#9F133A]'
                },
                activeSubPage.fieldworkNote
              )
          )
        ),
        // Prominent button to open the USA Specialized Maternal Autonomy Map page
        showMaternalAutonomyMapBtn &&
          h(
            'div',
            { className: 'pt-5 flex justify-center' },
            h(
              'button',
              {
                type: 'button',
                id: 'OpenUsaMaternalAutonomyMapFromStoryBtn1',
                onClick: () => setIsMaternalAutonomyMapOpen(true),
                className: 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#2B2235] bg-[#FFF0F6] hover:bg-[#FFE4F0] shadow-md text-xs sm:text-sm font-black text-[#9F133A] cursor-pointer transition active:scale-95'
              },
              h('span', null, tr('USA Specialized Maternal Autonomy Map')),
              h('span', { className: 'font-black' }, '→')
            )
          ),
        // Clean canvas ready for future story or media directory content
        h('div', { className: 'flex-1 min-h-[300px] w-full bg-white' }),
        activeSubPage.fullCitation &&
          h(
            'div',
            {
              id: 'UsaStoryCitationBox1',
              className: 'mt-6 pt-4 border-t-2 border-[#FEACEC] bg-[#FFFBFD] rounded-2xl p-4 sm:p-5 border border-[#F3C8DA] space-y-1.5'
            },
            h(
              'div',
              { className: 'text-[11px] font-black uppercase tracking-wider text-[#9F133A]' },
              'Full Citation'
            ),
            h(
              'p',
              { className: 'text-xs sm:text-sm font-semibold leading-relaxed text-[#2B2235]' },
              activeSubPage.fullCitation
            ),
            activeSubPage.sourceUrl &&
              h(
                'div',
                { className: 'pt-1 text-xs font-bold text-[#6E0926]' },
                `${activeSubPage.sourceUrlLabel || 'Source'}: `,
                h(
                  'a',
                  {
                    href: activeSubPage.sourceUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'underline text-[#CF366C] hover:opacity-80 break-all'
                  },
                  activeSubPage.sourceUrl
                )
              )
          )
      )
    );
  }

  // Helper to resolve current selected language display name
  const currentLangDisplay = (() => {
    const topMatch = USA_TOP_3_LANGUAGES.find((l) => l.code === mapLang);
    if (topMatch) return `${topMatch.label} (${topMatch.native})`;
    for (const grp of USA_OTHER_LANGUAGE_GROUPS) {
      const m = grp.items.find((l) => l.code === mapLang);
      if (m) return m.label;
    }
    return mapLang === 'en' ? 'English' : mapLang.toUpperCase();
  })();

  const isNotesTab = activeLatchTab === 'notes';

  return h(
    'div',
    {
      id: 'BeingAWomanUsaMapPage1',
      className: 'min-h-full w-full shrink-0 bg-white flex flex-col overflow-x-hidden pb-8'
    },
    // Top Header Bar with Back button + "Female Reproductive Care Stories in USA"
    h(
      'div',
      { className: 'w-full px-4 sm:px-6 pt-2.5 pb-1.5 bg-white' },
      h(
        'div',
        { className: 'max-w-7xl w-full mx-auto' },
        h(
          'div',
          { className: 'relative flex flex-col items-center justify-center min-h-[54px]' },
          h(
            'div',
            { className: 'w-full sm:w-auto sm:absolute sm:left-0 sm:top-0 z-20' },
            renderSubpageBackButton(onBack, t, lang)
          ),
          h(
            'div',
            { className: 'w-full text-center px-2 sm:px-28' },
            h(
              'div',
              {
                className: 'text-sm sm:text-lg font-extrabold tracking-tight leading-snug',
                style: { color: '#2B2235' }
              },
              tr('Female Reproductive Care Stories in')
            ),
            h(
              'h1',
              {
                className: `text-2xl sm:text-3xl font-black leading-none mt-0.5 ${
                  ['en', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'sv', 'pl', 'tr', 'vi', 'id', 'tl', 'sw', 'so', 'ht'].includes(mapLang)
                    ? 'tracking-[0.22em]'
                    : 'tracking-normal'
                }`,
                style: { color: '#9F133A' }
              },
              tr('USA')
            )
          )
        ),

        // ====================================================================
        // CONDENSED HORIZONTAL LANGUAGES STRIP (directly ABOVE the 4-way latch)
        // ====================================================================
        h(
          'div',
          { className: 'mt-2 flex justify-center relative z-30' },
          h(
            'div',
            {
              id: 'UsaMapLanguagesBox1',
              className: 'inline-flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1 rounded-2xl sm:rounded-full border border-[#2B2235] bg-[#FFFBFD] shadow-2xs'
            },
            h(
              'span',
              { className: 'text-[11px] font-black text-[#9F133A] tracking-tight pr-0.5 whitespace-nowrap' },
              `${tr('Languages')}:`
            ),
            USA_TOP_3_LANGUAGES.map((lItem) => {
              const checked = mapLang === lItem.code;
              return h(
                'label',
                {
                  key: lItem.code,
                  onClick: (e) => {
                    e.preventDefault();
                    setMapLang(checked ? 'en' : lItem.code);
                    setIsOtherLangOpen(false);
                  },
                  className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-extrabold cursor-pointer transition whitespace-nowrap ${
                    checked
                      ? 'bg-[#FFE4F0] border-[#9F133A] text-[#9F133A]'
                      : 'bg-white border-[#E5DCE8] text-[#2B2235] hover:bg-[#FFF5FA]'
                  }`
                },
                h('input', {
                  type: 'checkbox',
                  checked,
                  readOnly: true,
                  className: 'w-3 h-3 accent-[#9F133A] pointer-events-none shrink-0'
                }),
                h('span', null, lItem.label)
              );
            }),
            // Compact "Other" dropdown button opening Common US Languages & English -> All Other World Languages
            h(
              'div',
              { className: 'relative' },
              h(
                'button',
                {
                  type: 'button',
                  id: 'UsaMapOtherLangBtn1',
                  onClick: () => setIsOtherLangOpen((v) => !v),
                  className: `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-extrabold cursor-pointer transition whitespace-nowrap ${
                    !['en', 'es', 'zh-CN', 'tl'].includes(mapLang)
                      ? 'bg-[#9F133A] border-[#9F133A] text-white'
                      : 'bg-white border-[#2B2235] text-[#2B2235] hover:bg-[#FFF0F6]'
                  }`
                },
                h(
                  'span',
                  null,
                  !['en', 'es', 'zh-CN', 'tl'].includes(mapLang) ? currentLangDisplay : tr('Other')
                ),
                h(
                  'span',
                  {
                    className: `text-[9px] ${
                      !['en', 'es', 'zh-CN', 'tl'].includes(mapLang) ? 'text-[#FEACEC]' : 'text-[#9F133A]'
                    }`
                  },
                  isOtherLangOpen ? '▲' : '▼'
                )
              ),
              isOtherLangOpen &&
                h(
                  'div',
                  {
                    id: 'UsaMapOtherLangMenu1',
                    className: 'absolute right-0 sm:left-1/2 sm:-translate-x-1/2 top-full mt-1.5 w-64 max-h-72 overflow-y-auto rounded-2xl border-2 border-[#9F133A] bg-white shadow-2xl p-2 space-y-2 z-50 text-left'
                  },
                  USA_OTHER_LANGUAGE_GROUPS.map((grp) =>
                    h(
                      'div',
                      { key: grp.groupTitle, className: 'space-y-1' },
                      h(
                        'div',
                        {
                          className: 'text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-lg bg-[#FFF0F6] text-[#9F133A]'
                        },
                        grp.groupTitle
                      ),
                      h(
                        'div',
                        { className: 'flex flex-col gap-0.5' },
                        grp.items.map((opt) => {
                          const isSel = mapLang === opt.code;
                          return h(
                            'button',
                            {
                              key: `${grp.groupTitle}-${opt.code}`,
                              type: 'button',
                              onClick: () => {
                                setMapLang(opt.code);
                                setIsOtherLangOpen(false);
                              },
                              className: `w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center justify-between gap-2 cursor-pointer transition ${
                                isSel
                                  ? 'bg-[#9F133A] text-white'
                                  : 'text-[#2B2235] hover:bg-[#FFF0F6]'
                              }`
                            },
                            h('span', null, opt.label),
                            h(
                              'span',
                              { className: `text-[10.5px] ${isSel ? 'text-[#FEACEC]' : 'text-[#6e5d78]'}` },
                              opt.native
                            )
                          );
                        })
                      )
                    )
                  )
                )
            )
          )
        ),

        // 4-Way Double-Line Toggle Latch (exact same pill footprint as India!)
        h(
          'div',
          { className: 'mt-2 flex justify-center' },
          h(
            'div',
            {
              id: 'UsaStories4WayLatch1',
              className: 'inline-grid grid-cols-2 sm:grid-cols-4 items-stretch p-1 rounded-2xl sm:rounded-full border-2 border-[#2B2235] bg-[#FFF5FA] shadow-sm gap-1 max-w-[540px] w-full'
            },
            [
              {
                id: 'realities',
                line1: tr('FemPowHer'),
                line2: tr('Health Concerns'),
                activeBg: '#FDE047',
                activeText: '#2B2235'
              },
              {
                id: 'positive',
                line1: tr('FemPowHer'),
                line2: tr('Health Wins'),
                activeBg: '#9F133A',
                activeText: '#FFFFFF'
              },
              {
                id: 'traditional',
                line1: tr('Traditional Female'),
                line2: tr('Reproductive Health'),
                activeBg: '#B81D58',
                activeText: '#FFFFFF'
              },
              {
                id: 'notes',
                line1: tr('FemPowHer'),
                line2: tr('Notes'),
                activeBg: '#CF366C',
                activeText: '#FFFFFF'
              }
            ].map((tab) => {
              const isAct = activeLatchTab === tab.id;
              return h(
                'button',
                {
                  key: tab.id,
                  type: 'button',
                  onClick: () => {
                    setActiveLatchTab(tab.id);
                    setHoveredStoryId(null);
                  },
                  className: `px-2.5 sm:px-3 py-1 rounded-xl sm:rounded-full text-[10.5px] sm:text-[11.5px] leading-[1.15] font-extrabold transition cursor-pointer flex flex-col items-center justify-center text-center ${
                    isAct ? 'shadow-xs border border-[#2B2235]' : 'hover:bg-[#FFE4F0]'
                  }`,
                  style: isAct
                    ? { backgroundColor: tab.activeBg, color: tab.activeText }
                    : { backgroundColor: 'transparent', color: '#4A0E24' }
                },
                h('span', { className: 'whitespace-nowrap' }, tab.line1),
                h('span', { className: 'whitespace-nowrap' }, tab.line2)
              );
            })
          )
        )
      )
    ),

    // Main Interactive Map Stage:
    // Left/Center: Crisp Wikimedia CC0 Blank US Map SVG (50 States + DC) + 4 USA GIF Ladies in bottom-left corner
    // Right Column: Story List Box + Media Directory button (hidden on FemPowHer Notes!)
    h(
      'div',
      { className: 'max-w-7xl w-full mx-auto px-3 sm:px-6 mt-2 flex-1' },
      h(
        'div',
        {
          className: 'relative w-full bg-white rounded-3xl border-2 border-[#F3C8DA] shadow-sm p-3 sm:p-4 pb-16 sm:pb-14 grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch'
        },

        // ====================================================================
        // MAP STAGE (md:col-span-8 on Tabs 1-3, md:col-span-12 on Notes)
        // ====================================================================
        h(
          'div',
          {
            className: `${
              isNotesTab ? 'md:col-span-12' : 'md:col-span-8'
            } relative flex flex-col items-center justify-center min-h-[380px] sm:min-h-[440px]`
          },
          // Top-center floating pill slot: shows state readout while hovering a state,
          // OR clickable "USA Specialized Maternal Autonomy Map ->" button when on Health Concerns!
          hoveredStateObj
            ? h(
                'div',
                {
                  className: 'absolute top-2 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full border-2 border-[#2B2235] bg-white/95 shadow-md text-xs font-extrabold text-[#2B2235] flex items-center gap-2 pointer-events-none whitespace-nowrap'
                },
                h('span', null, tr(hoveredStateObj.name)),
                !isNotesTab &&
                  (storiesByStateId[hoveredStateObj.id] || []).length > 0 &&
                  h(
                    'span',
                    { className: 'inline-flex items-center gap-1.5 pl-1 border-l border-[#E5DCE8]' },
                    (storiesByStateId[hoveredStateObj.id] || []).map((st) =>
                      h(
                        'span',
                        { key: st.id, className: 'inline-flex items-center gap-1 text-[11px] text-[#9F133A]' },
                        h('span', {
                          className: 'w-2.5 h-2.5 rounded-full inline-block',
                          style: { backgroundColor: st.color }
                        }),
                        tr(st.title)
                      )
                    )
                  )
              )
            : activeLatchTab === 'realities' &&
              h(
                'button',
                {
                  type: 'button',
                  id: 'UsaMaternalAutonomyMapPillBtn1',
                  onClick: () => setIsMaternalAutonomyMapOpen(true),
                  className: 'absolute top-2 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-full border-2 border-[#2B2235] bg-[#FFF0F6] hover:bg-[#FFE4F0] shadow-md text-xs font-black text-[#9F133A] inline-flex items-center gap-1.5 cursor-pointer transition whitespace-nowrap active:scale-95'
                },
                h('span', null, tr('USA Specialized Maternal Autonomy Map')),
                h('span', { className: 'font-black' }, '→')
              ),

          h(
            'svg',
            {
              id: 'UsaInteractiveStatesSvg1',
              viewBox: USA_MAP_VIEWBOX,
              className: 'w-full h-auto max-h-[465px] select-none',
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

            // Layer 1: Base State Fills & Default Crisp Borders
            h(
              'g',
              { id: 'usa-base-states-layer' },
              USA_STATES_SVG_DATA.map((st) => {
                const stateStories = isNotesTab ? [] : storiesByStateId[st.id] || [];
                const isMatchedByHoverStory = Boolean(
                  hoveredStoryObj && (hoveredStoryObj.isNational || (hoveredStoryObj.stateIds || []).includes(st.id))
                );
                const isHoverState = hoveredStateId === st.id;
                const dimmed = Boolean(hoveredStoryObj && !isMatchedByHoverStory);

                let fillCol = '#F8FAFC';
                if (isMatchedByHoverStory) {
                  fillCol = `${hoveredStoryObj.color}24`;
                } else if (isHoverState) {
                  fillCol = '#FFF0F6';
                } else if (stateStories.length > 0) {
                  fillCol = '#FFFDF9';
                }

                const handleStateClick = () => {
                  if (isNotesTab) return;
                  if (stateStories.length === 1) {
                    setActiveSubPage({
                      type: 'story',
                      ...stateStories[0]
                    });
                  } else if (stateStories.length > 1) {
                    setHoveredStoryId(stateStories[0].id);
                  }
                };

                const pathEl = h('path', {
                  key: `base-${st.id}`,
                  id: `usa-state-${st.id}`,
                  d: st.d,
                  fill: fillCol,
                  stroke: '#64748B',
                  strokeWidth: '1.15',
                  strokeLinejoin: 'round',
                  opacity: dimmed ? 0.45 : 1,
                  className: stateStories.length > 0 ? 'cursor-pointer transition-all duration-150' : 'transition-all duration-150',
                  onMouseEnter: () => setHoveredStateId(st.id),
                  onMouseLeave: () => setHoveredStateId((prev) => (prev === st.id ? null : prev)),
                  onClick: handleStateClick
                });

                if (st.circleCx && st.circleCy) {
                  return h(
                    'g',
                    { key: `base-grp-${st.id}` },
                    pathEl,
                    h('circle', {
                      cx: st.circleCx,
                      cy: st.circleCy,
                      r: st.circleR || 5.2,
                      fill: fillCol,
                      stroke: '#64748B',
                      strokeWidth: '1.2',
                      opacity: dimmed ? 0.45 : 1,
                      className: stateStories.length > 0 ? 'cursor-pointer transition-all duration-150' : 'transition-all duration-150',
                      onMouseEnter: () => setHoveredStateId(st.id),
                      onMouseLeave: () => setHoveredStateId((prev) => (prev === st.id ? null : prev)),
                      onClick: handleStateClick
                    })
                  );
                }
                return pathEl;
              })
            ),

            // Layer 2: Multi-Color Split State Borders (identical to India!)
            !isNotesTab &&
              h(
                'g',
                { id: 'usa-story-borders-layer', className: 'pointer-events-none' },
                USA_STATES_SVG_DATA.map((st) => {
                  if (hoveredStoryObj) {
                    if (!hoveredStoryObj.isNational && !(hoveredStoryObj.stateIds || []).includes(st.id)) return null;
                    if (st.circleCx && st.circleCy) {
                      return h('circle', {
                        key: `hover-outline-${st.id}`,
                        cx: st.circleCx,
                        cy: st.circleCy,
                        r: (st.circleR || 5.2) + 1.4,
                        fill: 'none',
                        stroke: hoveredStoryObj.color,
                        strokeWidth: hoveredStoryObj.isNational ? '2.2' : '3.6'
                      });
                    }
                    return h('path', {
                      key: `hover-outline-${st.id}`,
                      d: st.d,
                      fill: 'none',
                      stroke: hoveredStoryObj.color,
                      strokeWidth: hoveredStoryObj.isNational ? '2.2' : '5.2',
                      strokeLinejoin: 'round',
                      strokeLinecap: 'round'
                    });
                  }

                  const stateStories = storiesByStateId[st.id] || [];
                  if (stateStories.length === 0) return null;

                  const n = stateStories.length;
                  if (n === 1) {
                    if (st.circleCx && st.circleCy) {
                      return h('circle', {
                        key: `outline-single-${st.id}`,
                        cx: st.circleCx,
                        cy: st.circleCy,
                        r: (st.circleR || 5.2) + 1.2,
                        fill: 'none',
                        stroke: stateStories[0].color,
                        strokeWidth: '3.0'
                      });
                    }
                    return h('path', {
                      key: `outline-single-${st.id}`,
                      d: st.d,
                      fill: 'none',
                      stroke: stateStories[0].color,
                      strokeWidth: '3.8',
                      strokeLinejoin: 'round',
                      strokeLinecap: 'round'
                    });
                  }

                  // 2 or more stories in one state: split perimeter cleanly into N equal color segments!
                  const seg = 100 / n;
                  return h(
                    'g',
                    { key: `outline-multi-${st.id}` },
                    stateStories.map((story, idx) =>
                      h('path', {
                        key: `seg-${st.id}-${story.id}`,
                        d: st.d,
                        pathLength: '100',
                        fill: 'none',
                        stroke: story.color,
                        strokeWidth: '4.2',
                        strokeLinejoin: 'round',
                        strokeLinecap: 'butt',
                        strokeDasharray: `${seg.toFixed(3)} ${(100 - seg).toFixed(3)}`,
                        strokeDashoffset: `${(-idx * seg).toFixed(3)}`
                      })
                    )
                  );
                })
              ),

            // Layer 3: Crisp State Postal Labels + Callout Leader Lines for Small Northeast States + Matching Dots
            h(
              'g',
              { id: 'usa-state-labels-layer', className: 'pointer-events-none' },
              USA_STATES_SVG_DATA.map((st) => {
                const stateStories = isNotesTab ? [] : storiesByStateId[st.id] || [];
                const isCallout = Boolean(st.callout);
                const fontSize = isCallout ? 9.5 : 10.5;
                const dotGap = 10.5;
                const totalDotSpan = (stateStories.length - 1) * dotGap;
                const isHoverState = hoveredStateId === st.id;

                return h(
                  'g',
                  { key: `lbl-grp-${st.id}` },
                  isCallout &&
                    h('line', {
                      x1: st.callout.tx,
                      y1: st.callout.ty,
                      x2: st.callout.lx - (st.callout.lx > st.callout.tx ? 12 : 0),
                      y2: st.callout.ly - 2,
                      stroke: isHoverState ? '#9F133A' : '#94A3B8',
                      strokeWidth: isHoverState ? '1.4' : '1.0'
                    }),
                  h(
                    'text',
                    {
                      x: st.labelX,
                      y: st.labelY,
                      textAnchor: 'middle',
                      fontSize,
                      fontWeight: stateStories.length > 0 || isHoverState ? '800' : '700',
                      fill: isHoverState ? '#9F133A' : '#1F2937',
                      stroke: '#FFFFFF',
                      strokeWidth: '2.6',
                      paintOrder: 'stroke'
                    },
                    st.shortLabel
                  ),
                  stateStories.length > 0 &&
                    stateStories.map((story, idx) => {
                      const cx = st.labelX - totalDotSpan / 2 + idx * dotGap;
                      const cy = st.labelY + 10.5;
                      const isEmphasized = hoveredStoryObj && hoveredStoryObj.id === story.id;
                      return h('circle', {
                        key: `dot-${st.id}-${story.id}`,
                        cx: cx.toFixed(1),
                        cy: cy.toFixed(1),
                        r: isEmphasized ? '5.6' : '4.4',
                        fill: story.color,
                        stroke: '#FFFFFF',
                        strokeWidth: '1.5'
                      });
                    })
                );
              })
            )
          )
        ),

        // ====================================================================
        // RIGHT COLUMN (md:col-span-4): Story List Bubble + Media Directory Button
        // Hidden completely on Tab 4 ("FemPowHer Notes")!
        // ====================================================================
        !isNotesTab &&
          h(
            'div',
            { className: 'md:col-span-4 flex flex-col justify-center gap-3.5 z-20' },
            h(
              'div',
              {
                id: 'UsaStoriesSideCard1',
                className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-4 shadow-sm space-y-3'
              },
              h(
                'h2',
                {
                  className: 'text-base sm:text-lg font-black text-[#2B2235] leading-snug border-b-2 border-[#2B2235] pb-2 text-center'
                },
                activeLatchTab === 'realities'
                  ? tr('FemPowHer Health Concerns')
                  : activeLatchTab === 'positive'
                  ? tr('FemPowHer Health Wins')
                  : tr('Traditional Female Reproductive Health')
              ),
              h(
                'div',
                { className: 'flex items-center justify-between gap-2 pt-0.5' },
                h(
                  'p',
                  { className: 'text-[10px] font-bold text-[#6e5d78] leading-snug text-left flex-1' },
                  tr('Hover a story to outline its states. Click to open its page.')
                ),
                h(
                  'div',
                  {
                    id: 'UsaStorySortToggle1',
                    className: 'inline-flex items-center p-0.5 rounded-lg border border-[#2B2235] bg-[#FFF5FA] shrink-0'
                  },
                  [
                    { id: 'topic', label: tr('By Topic') },
                    { id: 'state', label: tr('By State') }
                  ].map((mode) => {
                    const activeMode = storyGroupMode === mode.id;
                    return h(
                      'button',
                      {
                        key: mode.id,
                        type: 'button',
                        id: `usa-sort-${mode.id}-btn`,
                        onClick: () => setStoryGroupMode(mode.id),
                        className: `px-2 py-0.5 rounded-md text-[10px] font-black transition cursor-pointer whitespace-nowrap ${
                          activeMode
                            ? 'bg-[#2B2235] text-white shadow-2xs'
                            : 'text-[#4A0E24] hover:bg-[#FFE4F0]'
                        }`
                      },
                      mode.label
                    );
                  })
                )
              ),
              h(
                'div',
                { className: 'flex flex-col gap-2.5 max-h-[340px] overflow-y-auto pr-1' },
                groupedStorySections.length === 0
                  ? h(
                      'div',
                      {
                        className: 'rounded-2xl border border-dashed border-[#F3C8DA] bg-[#FFFBFD] px-3.5 py-6 text-center text-xs font-bold text-[#6e5d78] leading-relaxed'
                      },
                      tr('Stories coming soon. Hover any state on the map to explore.')
                    )
                  : groupedStorySections.map((sec) =>
                      h(
                        'div',
                        { key: sec.sectionKey, className: 'flex flex-col gap-1.5' },
                        h(
                          'div',
                          {
                            className: 'text-[10px] font-black uppercase tracking-wider text-[#9F133A] border-b border-[#F3C8DA] pb-0.5 px-0.5'
                          },
                          tr(sec.sectionTitle)
                        ),
                        sec.stories.map((story) => {
                          const isHov = hoveredStoryId === story.id;
                          return h(
                            'button',
                            {
                              key: `${sec.sectionKey}-${story.id}`,
                              type: 'button',
                              id: `usa-story-btn-${story.id}`,
                              onMouseEnter: () => setHoveredStoryId(story.id),
                              onMouseLeave: () => setHoveredStoryId((prev) => (prev === story.id ? null : prev)),
                              onClick: () =>
                                setActiveSubPage({
                                  type: 'story',
                                  ...story
                                }),
                              className: `w-full text-left px-2.5 py-2 rounded-2xl border-2 flex items-center gap-2 transition cursor-pointer ${
                                isHov ? 'shadow-md' : 'shadow-2xs hover:bg-[#FFF8FB]'
                              }`,
                              style: {
                                borderColor: isHov ? story.color : '#2B2235',
                                backgroundColor: isHov ? `${story.color}18` : '#FFFFFF'
                              }
                            },
                            h('span', {
                              className: 'w-3.5 h-3.5 rounded-full shrink-0 border border-black/25 shadow-2xs',
                              style: { backgroundColor: story.color }
                            }),
                            h(
                              'div',
                              { className: 'flex-1 min-w-0' },
                              h(
                                'div',
                                { className: 'text-xs font-extrabold text-[#2B2235] leading-snug' },
                                tr(story.title)
                              ),
                              story.isNational &&
                                storyGroupMode !== 'state' &&
                                h(
                                  'span',
                                  {
                                    className: 'inline-block mt-0.5 px-1.5 py-0.2 rounded-full text-[9.5px] font-black bg-[#FFF0F6] text-[#9F133A] border border-[#FEACEC]'
                                  },
                                  tr('All USA')
                                )
                            ),
                            h('span', { className: 'text-xs font-black text-[#9F133A] shrink-0' }, '→')
                          );
                        })
                      )
                    )
              )
            ),

            // Media Directory Button directly underneath
            h(
              'button',
              {
                type: 'button',
                id: 'UsaMediaDirectoryBtn1',
                onClick: () =>
                  setActiveSubPage({
                    type: 'media-directory',
                    id: 'media-directory',
                    title: 'Media Directory',
                    color: '#9F133A'
                  }),
                className: 'w-full py-3 px-4 rounded-2xl border-2 border-[#2B2235] bg-white hover:bg-[#FFF0F6] text-sm sm:text-base font-black text-[#2B2235] shadow-sm transition cursor-pointer text-center active:scale-95'
              },
              tr('Media Directory')
            )
          ),

        // Bottom-Left Corner (cleanly below Alaska, visible across ALL 4 latch tabs):
        // Small, clean, borderless row of the 4 USA GIF ladies!
        h(
          'div',
          {
            id: 'UsaFourGifLadiesCorner1',
            className: 'absolute left-3.5 bottom-2 z-20 pointer-events-none flex items-end'
          },
          h(
            'div',
            {
              className: 'w-[144px] sm:w-[164px] h-[46px] sm:h-[52px] flex items-end justify-start overflow-hidden'
            },
            USA_FOUR_GIF_LADIES.map((lady) =>
              h(
                'div',
                {
                  key: lady.id,
                  className: 'w-1/4 h-full flex items-end justify-center overflow-visible'
                },
                h('img', {
                  src: lady.src,
                  alt: lady.alt,
                  className: 'h-[155%] w-auto max-w-none object-contain select-none pointer-events-none translate-y-[14%]'
                })
              )
            )
          )
        )
      )
    )
  );
}
