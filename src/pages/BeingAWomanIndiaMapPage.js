import React, { useState, useEffect, useMemo } from 'https://esm.sh/react@18.3.1';
import { renderSubpageBackButton } from './PregnancyHomePage.js?v=383';
import {
  INDIA_MAP_VIEWBOX,
  INDIA_STATES_SVG_DATA
} from '../data/indiaStatesMapSvgData.js?v=383';

const h = React.createElement;

// ============================================================================
// India Map Story Configurations
// - Tab 1: 'realities' ("Health Realities & Risks" — better name than "Negative alerts")
// - Tab 2: 'positive'  ("Positive Stories")
// - Tab 3: 'notes'     ("FemPowHer Notes" — clean map only, no story add-ons yet)
// ============================================================================
export const INDIA_REALITIES_STORIES = [
  {
    id: 'uterus-scams',
    title: 'Uterus Scams',
    color: '#F97316', // Vibrant orange matching sketch
    stateIds: ['INRJ', 'INMH', 'INAP', 'INBR', 'INCT'],
    regionNote: 'Bihar, Chhattisgarh, Rajasthan, Maharashtra & Andhra Pradesh'
  },
  {
    id: 'female-infanticide-example',
    title: 'Female Infanticide (Example)',
    color: '#14B8A6', // Vibrant teal matching sketch
    stateIds: ['INBR'],
    regionNote: 'Bihar (Example)'
  }
];

export const INDIA_POSITIVE_STORIES = [
  {
    id: 'community-maternal-care-example',
    title: 'Community Maternal Care Wins (Example)',
    color: '#9333EA',
    stateIds: ['INKL', 'INTN', 'INMH'],
    regionNote: 'Kerala, Tamil Nadu & Maharashtra (Example)'
  },
  {
    id: 'women-led-health-education-example',
    title: 'Women-Led Health Education (Example)',
    color: '#E11D48',
    stateIds: ['INTN', 'INKA'],
    regionNote: 'Tamil Nadu & Karnataka (Example)'
  }
];

// Top 3 Languages of India (shown directly as checkboxes in top-left box)
const INDIA_TOP_3_LANGUAGES = [
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' }
];

// "Other" dropdown grouped in exact requested order:
// 1. Other Indian Languages
// 2. South Asian Languages & English
// 3. All Other World Languages
const INDIA_OTHER_LANGUAGE_GROUPS = [
  {
    groupTitle: 'Other Indian Languages',
    items: [
      { code: 'te', label: 'Telugu', native: 'తెలుగు' },
      { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
      { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
      { code: 'ur', label: 'Urdu', native: 'اردو' },
      { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
      { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
      { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
      { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
      { code: 'as', label: 'Assamese', native: 'অসমীয়া' },
      { code: 'mai', label: 'Maithili', native: 'मैथिली' },
      { code: 'ks', label: 'Kashmiri', native: 'कॉशुर / کٲشُر' },
      { code: 'gom', label: 'Konkani', native: 'कोंकणी' },
      { code: 'mni-Mtei', label: 'Manipuri (Meitei)', native: 'মৈতৈলোন্' },
      { code: 'sa', label: 'Sanskrit', native: 'संस्कृतम्' },
      { code: 'sd', label: 'Sindhi', native: 'سنڌي' },
      { code: 'doi', label: 'Dogri', native: 'डोगरी' }
    ]
  },
  {
    groupTitle: 'South Asian Languages & English',
    items: [
      { code: 'en', label: 'English', native: 'English' },
      { code: 'ne', label: 'Nepali', native: 'नेपाली' },
      { code: 'si', label: 'Sinhala', native: 'සිංහල' },
      { code: 'dz', label: 'Dzongkha (Bhutan)', native: 'རྫོང་ཁ' },
      { code: 'ps', label: 'Pashto', native: 'پښتو' },
      { code: 'fa', label: 'Dari / Persian', native: 'دری / فارسی' },
      { code: 'dv', label: 'Dhivehi (Maldives)', native: 'ދިވެހި' }
    ]
  },
  {
    groupTitle: 'All Other World Languages',
    items: [
      { code: 'ar', label: 'Arabic', native: 'العربية' },
      { code: 'es', label: 'Spanish', native: 'Español' },
      { code: 'fr', label: 'French', native: 'Français' },
      { code: 'pt', label: 'Portuguese', native: 'Português' },
      { code: 'ru', label: 'Russian', native: 'Русский' },
      { code: 'zh-CN', label: 'Chinese', native: '中文' },
      { code: 'sw', label: 'Swahili', native: 'Kiswahili' },
      { code: 'so', label: 'Somali', native: 'Soomaali' },
      { code: 'am', label: 'Amharic', native: 'አማርኛ' },
      { code: 'tr', label: 'Turkish', native: 'Türkçe' },
      { code: 'ku', label: 'Kurdish', native: 'Kurdî' },
      { code: 'uz', label: 'Uzbek', native: 'Oʻzbekcha' },
      { code: 'mn', label: 'Mongolian', native: 'Монгол' },
      { code: 'de', label: 'German', native: 'Deutsch' },
      { code: 'it', label: 'Italian', native: 'Italiano' },
      { code: 'pl', label: 'Polish', native: 'Polski' },
      { code: 'uk', label: 'Ukrainian', native: 'Українська' },
      { code: 'nl', label: 'Dutch', native: 'Nederlands' },
      { code: 'ht', label: 'Haitian Creole', native: 'Kreyòl Ayisyen' },
      { code: 'id', label: 'Indonesian', native: 'Bahasa Indonesia' },
      { code: 'ja', label: 'Japanese', native: '日本語' },
      { code: 'ko', label: 'Korean', native: '한국어' },
      { code: 'vi', label: 'Vietnamese', native: 'Tiếng Việt' }
    ]
  }
];

// Fast built-in translations for India's top 3 languages (Hindi, Bengali, Marathi)
const INDIA_BUILTIN_I18N = {
  hi: {
    'Female Reproductive Care Stories in': 'महिला प्रजनन स्वास्थ्य कहानियां:',
    'INDIA': 'भारत',
    'Health Realities & Risks': 'स्वास्थ्य वास्तविकताएं और जोखिम',
    'Positive Stories': 'सकारात्मक कहानियां',
    'FemPowHer Notes': 'फ़ेमपावर नोट्स',
    'Languages': 'भाषाएं',
    'of map & stories': 'मानचित्र और कहानियां',
    'Top 3 Languages of India': 'भारत की शीर्ष 3 भाषाएं',
    'Other': 'अन्य',
    'Health Realities & Stories': 'स्वास्थ्य वास्तविकताएं और कहानियां',
    "Positive Women's Health Stories": 'सकारात्मक महिला स्वास्थ्य कहानियां',
    'Media Directory': 'मीडिया निर्देशिका',
    'Uterus Scams': 'गर्भाशय सर्जरी घोटाले',
    'Female Infanticide (Example)': 'कन्या भ्रूण हत्या (उदाहरण)',
    'Community Maternal Care Wins (Example)': 'सामुदायिक मातृ देखभाल सफलता (उदाहरण)',
    'Women-Led Health Education (Example)': 'महिला-नेतृत्व स्वास्थ्य शिक्षा (उदाहरण)',
    'Hover a story to outline its states. Click to open its page.': 'राज्यों को देखने के लिए माउस ले जाएं। पेज खोलने के लिए क्लिक करें।',
    'Rajasthan': 'राजस्थान',
    'Maharashtra': 'महाराष्ट्र',
    'Andhra Pradesh': 'आंध्र प्रदेश',
    'Bihar': 'बिहार',
    'Chhattisgarh': 'छत्तीसगढ़',
    'Gujarat': 'गुजरात',
    'Madhya Pradesh': 'मध्य प्रदेश',
    'Uttar Pradesh': 'उत्तर प्रदेश',
    'West Bengal': 'पश्चिम बंगाल',
    'Tamil Nadu': 'तमिलनाडु',
    'Karnataka': 'कर्नाटक',
    'Kerala': 'केरल',
    'Telangana': 'तेलंगाना',
    'Odisha': 'ओडिशा',
    'Jharkhand': 'झारखंड',
    'Punjab': 'पंजाब',
    'Haryana': 'हरियाणा',
    'Assam': 'असम',
    'Uttarakhand': 'उत्तराखंड',
    'Himachal Pr.': 'हिमाचल प्र.',
    'Goa': 'गोवा',
    'Delhi': 'दिल्ली',
    'Ladakh': 'लद्दाख',
    'J & K': 'जम्मू-कश्मीर'
  },
  bn: {
    'Female Reproductive Care Stories in': 'নারী প্রজনন স্বাস্থ্য গল্প:',
    'INDIA': 'ভারত',
    'Health Realities & Risks': 'স্বাস্থ্য বাস্তবতা ও ঝুঁকি',
    'Positive Stories': 'ইতিবাচক গল্প',
    'FemPowHer Notes': 'ফেমপাওয়ার নোটস',
    'Languages': 'ভাষাসমূহ',
    'of map & stories': 'মানচিত্র ও গল্পের জন্য',
    'Top 3 Languages of India': 'ভারতের শীর্ষ ৩টি ভাষা',
    'Other': 'অন্যান্য',
    'Health Realities & Stories': 'স্বাস্থ্য বাস্তবতা ও গল্প',
    "Positive Women's Health Stories": 'ইতিবাচক নারী স্বাস্থ্য গল্প',
    'Media Directory': 'মিডিয়া ডিরেক্টরি',
    'Uterus Scams': 'জরায়ু অস্ত্রোপচার প্রতারণা',
    'Female Infanticide (Example)': 'কন্যাশিশু হত্যা (উদাহরণ)',
    'Community Maternal Care Wins (Example)': 'কমিউনিটি মাতৃসেবা সাফল্য (উदाहरण)',
    'Women-Led Health Education (Example)': 'নারী-নেতৃত্বাধীন স্বাস্থ্য শিক্ষা (উদাহরণ)',
    'Rajasthan': 'রাজস্থান',
    'Maharashtra': 'মহারাষ্ট্র',
    'Andhra Pradesh': 'অন্ধ্র প্রদেশ',
    'Bihar': 'বিহার',
    'Chhattisgarh': 'ছত্তিশগড়',
    'West Bengal': 'পশ্চিমবঙ্গ',
    'Gujarat': 'গুজরাট',
    'Madhya Pradesh': 'মধ্যপ্রদেশ',
    'Uttar Pradesh': 'উত্তরপ্রদেশ',
    'Tamil Nadu': 'তামিলনাড়ু',
    'Karnataka': 'কর্ণাটক',
    'Kerala': 'কেরালা',
    'Telangana': 'তেলেঙ্গানা',
    'Odisha': 'ওড়িশা',
    'Jharkhand': 'ঝাড়খণ্ড',
    'Assam': 'আসাম'
  },
  mr: {
    'Female Reproductive Care Stories in': 'महिला प्रजनन आरोग्य कथा:',
    'INDIA': 'भारत',
    'Health Realities & Risks': 'आरोग्य वास्तव आणि धोके',
    'Positive Stories': 'सकारात्मक कथा',
    'FemPowHer Notes': 'फेमपावर नोट्स',
    'Languages': 'भाषा',
    'of map & stories': 'नकाशा आणि कथांसाठी',
    'Top 3 Languages of India': 'भारतातील प्रमुख ३ भाषा',
    'Other': 'इतर',
    'Health Realities & Stories': 'आरोग्य वास्तव आणि कथा',
    "Positive Women's Health Stories": 'सकारात्मक महिला आरोग्य कथा',
    'Media Directory': 'मीडिया निर्देशिका',
    'Uterus Scams': 'गर्भाशय शस्त्रक्रिया फसवणूक',
    'Female Infanticide (Example)': 'स्त्री भ्रूणहत्या (उदाहरण)',
    'Rajasthan': 'राजस्थान',
    'Maharashtra': 'महाराष्ट्र',
    'Andhra Pradesh': 'आंध्र प्रदेश',
    'Bihar': 'बिहार',
    'Chhattisgarh': 'छत्तीसगड',
    'Gujarat': 'गुजरात',
    'Madhya Pradesh': 'मध्य प्रदेश',
    'Uttar Pradesh': 'उत्तर प्रदेश',
    'West Bengal': 'पश्चिम बंगाल',
    'Tamil Nadu': 'तामिळनाडू',
    'Karnataka': 'कर्नाटक',
    'Kerala': 'केरळ',
    'Telangana': 'तेलंगणा',
    'Odisha': 'ओडिशा',
    'Jharkhand': 'झारखंड',
    'Goa': 'गोवा'
  }
};

// The 4 curated India GIF lady characters standing together at bottom-left of the map
const INDIA_FOUR_GIF_LADIES = [
  { id: 'outlook', src: './assets/bw-india-outlook.gif?v=383', alt: 'Indian woman character 1' },
  { id: 'health', src: './assets/bw-india-health.gif?v=383', alt: 'Indian woman character 2' },
  { id: 'rolemodels', src: './assets/bw-india-rolemodels.gif?v=383', alt: 'Indian woman character 3' },
  { id: 'alerts', src: './assets/bw-india-alerts.gif?v=383', alt: 'Indian woman character 4' }
];

export default function BeingAWomanIndiaMapPage({
  onBack,
  lang = 'en',
  t = {}
}) {
  // 3-Way Latch: 'realities' | 'positive' | 'notes'
  const [activeLatchTab, setActiveLatchTab] = useState('realities');

  // Map + Stories Language (defaults to user's app language, changeable via Top 3 or Other)
  const [mapLang, setMapLang] = useState(lang || 'en');
  const [isOtherLangOpen, setIsOtherLangOpen] = useState(false);
  const [translatedDict, setTranslatedDict] = useState({});

  // Hover & Subpage navigation state
  const [hoveredStoryId, setHoveredStoryId] = useState(null);
  const [hoveredStateId, setHoveredStateId] = useState(null);
  const [activeSubPage, setActiveSubPage] = useState(null); // { type: 'story' | 'media-directory', title, color? }

  useEffect(() => {
    setMapLang(lang || 'en');
  }, [lang]);

  // Translate map & story strings whenever mapLang changes
  useEffect(() => {
    const code = String(mapLang || 'en').trim();
    const baseCode = code.toLowerCase().split('-')[0];
    if (!code || baseCode === 'en') {
      setTranslatedDict({});
      return;
    }

    const initialMap = { ...(INDIA_BUILTIN_I18N[baseCode] || {}) };
    const cacheKey = `fempowher_india_map_i18n_v1_${code}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        Object.assign(initialMap, JSON.parse(cached) || {});
      }
    } catch (e) {}
    setTranslatedDict(initialMap);

    const allPhrases = [
      'Female Reproductive Care Stories in',
      'INDIA',
      'Health Realities & Risks',
      'Positive Stories',
      'FemPowHer Notes',
      'Languages',
      'of map & stories',
      'Top 3 Languages of India',
      'Other',
      'Health Realities & Stories',
      "Positive Women's Health Stories",
      'Media Directory',
      'Hover a story to outline its states. Click to open its page.',
      ...INDIA_REALITIES_STORIES.map((s) => s.title),
      ...INDIA_POSITIVE_STORIES.map((s) => s.title),
      ...INDIA_STATES_SVG_DATA.map((st) => st.shortLabel)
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

  // Active stories list depending on 3-way latch
  const activeStories = useMemo(() => {
    if (activeLatchTab === 'realities') return INDIA_REALITIES_STORIES;
    if (activeLatchTab === 'positive') return INDIA_POSITIVE_STORIES;
    return []; // 'notes' = clean map without add-ons
  }, [activeLatchTab]);

  // Build lookup: stateId -> array of active stories in that state
  const storiesByStateId = useMemo(() => {
    const map = {};
    for (const story of activeStories) {
      for (const sid of story.stateIds) {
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
    () => INDIA_STATES_SVG_DATA.find((st) => st.id === hoveredStateId) || null,
    [hoveredStateId]
  );

  // ============================================================================
  // BLANK SUBPAGE VIEW (When a story like "Uterus Scams" or "Media Directory" is clicked)
  // Intentionally clean/blank inside for now, ready for future content!
  // ============================================================================
  if (activeSubPage) {
    return h(
      'div',
      {
        id: 'IndiaStoryBlankSubPage1',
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
            { className: 'flex items-center justify-center gap-2.5 px-2 sm:px-28 mt-1 sm:mt-0' },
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
          )
        ),
        // Intentionally blank canvas ready for future story or media directory content
        h('div', { className: 'flex-1 min-h-[420px] w-full bg-white' })
      )
    );
  }

  // Helper to resolve current selected language display name
  const currentLangDisplay = (() => {
    const topMatch = INDIA_TOP_3_LANGUAGES.find((l) => l.code === mapLang);
    if (topMatch) return `${topMatch.label} (${topMatch.native})`;
    for (const grp of INDIA_OTHER_LANGUAGE_GROUPS) {
      const m = grp.items.find((l) => l.code === mapLang);
      if (m) return m.label;
    }
    return mapLang === 'en' ? 'English' : mapLang.toUpperCase();
  })();

  const isNotesTab = activeLatchTab === 'notes';

  return h(
    'div',
    {
      id: 'BeingAWomanIndiaMapPage1',
      className: 'min-h-full w-full shrink-0 bg-white flex flex-col overflow-x-hidden pb-8'
    },
    // Top Header Bar with Back button + "Female Reproductive Care Stories in INDIA"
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
                  ['en', 'es', 'fr', 'de', 'pt', 'it', 'nl', 'sv', 'no', 'pl', 'tr', 'vi', 'id', 'tl', 'sw', 'so'].includes(mapLang)
                    ? 'tracking-[0.22em]'
                    : 'tracking-normal'
                }`,
                style: { color: '#9F133A' }
              },
              tr('INDIA')
            )
          )
        ),

        // 3-Way Toggle Latch centered above the map
        h(
          'div',
          { className: 'mt-2.5 flex justify-center' },
          h(
            'div',
            {
              id: 'IndiaStories3WayLatch1',
              className: 'inline-flex flex-wrap sm:flex-nowrap items-center p-1 rounded-full border-2 border-[#2B2235] bg-[#FFF5FA] shadow-sm gap-1'
            },
            [
              {
                id: 'realities',
                label: tr('Health Realities & Risks'),
                activeBg: '#FDE047',
                activeText: '#2B2235'
              },
              {
                id: 'positive',
                label: tr('Positive Stories'),
                activeBg: '#9F133A',
                activeText: '#FFFFFF'
              },
              {
                id: 'notes',
                label: tr('FemPowHer Notes'),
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
                  className: `px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                    isAct ? 'shadow-xs border border-[#2B2235]' : 'hover:bg-[#FFE4F0]'
                  }`,
                  style: isAct
                    ? { backgroundColor: tab.activeBg, color: tab.activeText }
                    : { backgroundColor: 'transparent', color: '#4A0E24' }
                },
                tab.label
              );
            })
          )
        )
      )
    ),

    // Main 3-Column Interactive Map Stage:
    // Left Column: Languages box (top-left) + 4 India GIF Ladies (bottom-left)
    // Center Column: Crisp SimpleMaps India SVG with multi-color split state borders & matching dots under state names
    // Right Column: Story List Box + Media Directory button (shown on Realities & Positive tabs; hidden on FemPowHer Notes!)
    h(
      'div',
      { className: 'max-w-7xl w-full mx-auto px-3 sm:px-6 mt-2 flex-1' },
      h(
        'div',
        {
          className: 'relative w-full bg-white rounded-3xl border-2 border-[#F3C8DA] shadow-sm p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch'
        },

        // ====================================================================
        // LEFT COLUMN (lg:col-span-3): Top-Left Languages Selector + Bottom-Left 4 India GIF Ladies
        // ====================================================================
        h(
          'div',
          { className: 'lg:col-span-3 flex flex-col justify-between gap-4 z-20' },
          // Top-Left: Languages Box (Top 3 Languages of India + Other Dropdown)
          h(
            'div',
            {
              id: 'IndiaMapLanguagesBox1',
              className: 'rounded-2xl border-2 border-[#2B2235] bg-[#FFFBFD] p-3.5 shadow-xs space-y-2.5'
            },
            h(
              'div',
              null,
              h(
                'div',
                { className: 'text-sm font-extrabold text-[#2B2235] leading-tight' },
                tr('Languages')
              ),
              h(
                'div',
                { className: 'text-[10.5px] font-bold text-[#9F133A]' },
                `${tr('of map & stories')} (${currentLangDisplay})`
              )
            ),
            h(
              'div',
              { className: 'text-[10px] font-extrabold uppercase tracking-wider text-[#6e5d78] border-b border-[#F3C8DA] pb-1' },
              tr('Top 3 Languages of India')
            ),
            h(
              'div',
              { className: 'flex flex-col gap-1.5' },
              INDIA_TOP_3_LANGUAGES.map((lItem) => {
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
                    className: `flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer transition ${
                      checked
                        ? 'bg-[#FFE4F0] border-[#9F133A] text-[#9F133A]'
                        : 'bg-white border-[#E5DCE8] text-[#2B2235] hover:bg-[#FFF5FA]'
                    }`
                  },
                  h('input', {
                    type: 'checkbox',
                    checked,
                    readOnly: true,
                    className: 'w-4 h-4 accent-[#9F133A] pointer-events-none shrink-0'
                  }),
                  h('span', { className: 'flex-1' }, lItem.label),
                  h('span', { className: 'text-[11px] opacity-75' }, lItem.native)
                );
              })
            ),
            // "Other" button opening Indian -> South Asian & English -> All Other World Languages
            h(
              'div',
              { className: 'relative pt-0.5' },
              h(
                'button',
                {
                  type: 'button',
                  id: 'IndiaMapOtherLangBtn1',
                  onClick: () => setIsOtherLangOpen((v) => !v),
                  className: 'w-full px-3 py-1.5 rounded-xl border-2 border-[#2B2235] bg-white hover:bg-[#FFF0F6] text-xs font-extrabold text-[#2B2235] flex items-center justify-between cursor-pointer transition'
                },
                h('span', null, tr('Other')),
                h('span', { className: 'text-[10px] text-[#9F133A]' }, isOtherLangOpen ? '▲' : '▼')
              ),
              isOtherLangOpen &&
                h(
                  'div',
                  {
                    id: 'IndiaMapOtherLangMenu1',
                    className: 'absolute left-0 right-0 top-full mt-1.5 max-h-72 overflow-y-auto rounded-2xl border-2 border-[#9F133A] bg-white shadow-2xl p-2 space-y-2.5 z-50'
                  },
                  INDIA_OTHER_LANGUAGE_GROUPS.map((grp) =>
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
          ),

          // Bottom-Left Corner of Map: All 4 India GIF Lady Characters standing proud side-by-side!
          h(
            'div',
            {
              id: 'IndiaFourGifLadiesCorner1',
              className: 'mt-auto pt-2 flex flex-col items-center lg:items-start'
            },
            h(
              'div',
              {
                className: 'w-full h-36 sm:h-40 rounded-2xl border-2 border-[#FEACEC] bg-[#FFF8FB] px-1 flex items-end justify-center overflow-hidden shadow-xs'
              },
              INDIA_FOUR_GIF_LADIES.map((lady) =>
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
        ),

        // ====================================================================
        // CENTER COLUMN (lg:col-span-6 or col-span-9 on Notes): Interactive SimpleMaps India SVG
        // ====================================================================
        h(
          'div',
          {
            className: `${
              isNotesTab ? 'lg:col-span-9' : 'lg:col-span-6'
            } relative flex flex-col items-center justify-center min-h-[460px] sm:min-h-[500px]`
          },
          // Floating state hover readout pill
          hoveredStateObj &&
            h(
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
            ),

          h(
            'svg',
            {
              id: 'IndiaInteractiveStatesSvg1',
              viewBox: INDIA_MAP_VIEWBOX,
              className: 'w-full h-auto max-h-[530px] select-none',
              xmlns: 'http://www.w3.org/2000/svg'
            },
            // Layer 1: Base State Fills & Default Crisp Borders
            h(
              'g',
              { id: 'india-base-states-layer' },
              INDIA_STATES_SVG_DATA.map((st) => {
                const stateStories = isNotesTab ? [] : storiesByStateId[st.id] || [];
                const isMatchedByHoverStory = Boolean(
                  hoveredStoryObj && hoveredStoryObj.stateIds.includes(st.id)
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

                return h('path', {
                  key: `base-${st.id}`,
                  id: `india-state-${st.id}`,
                  d: st.d,
                  fill: fillCol,
                  stroke: '#64748B',
                  strokeWidth: '1.15',
                  strokeLinejoin: 'round',
                  opacity: dimmed ? 0.45 : 1,
                  className: stateStories.length > 0 ? 'cursor-pointer transition-all duration-150' : 'transition-all duration-150',
                  onMouseEnter: () => setHoveredStateId(st.id),
                  onMouseLeave: () => setHoveredStateId((prev) => (prev === st.id ? null : prev)),
                  onClick: () => {
                    if (isNotesTab) return;
                    if (stateStories.length === 1) {
                      setActiveSubPage({
                        type: 'story',
                        id: stateStories[0].id,
                        title: stateStories[0].title,
                        color: stateStories[0].color
                      });
                    } else if (stateStories.length > 1) {
                      // Highlight first story or let user see both in the side card
                      setHoveredStoryId(stateStories[0].id);
                    }
                  }
                });
              })
            ),

            // Layer 2: Multi-Color Split State Borders!
            // If 1 story is in a state -> full solid colored border.
            // If 2+ stories are in a state -> splits exact state perimeter into equal colored segments (2 = halves, 3 = thirds, etc.)!
            !isNotesTab &&
              h(
                'g',
                { id: 'india-story-borders-layer', className: 'pointer-events-none' },
                INDIA_STATES_SVG_DATA.map((st) => {
                  const stateStories = storiesByStateId[st.id] || [];
                  if (stateStories.length === 0) return null;

                  // If user is hovering a specific story in the right-side card, emphasize that story's exact states cleanly!
                  if (hoveredStoryObj) {
                    if (!hoveredStoryObj.stateIds.includes(st.id)) return null;
                    return h('path', {
                      key: `hover-outline-${st.id}`,
                      d: st.d,
                      fill: 'none',
                      stroke: hoveredStoryObj.color,
                      strokeWidth: '6.2',
                      strokeLinejoin: 'round',
                      strokeLinecap: 'round'
                    });
                  }

                  const n = stateStories.length;
                  if (n === 1) {
                    return h('path', {
                      key: `outline-single-${st.id}`,
                      d: st.d,
                      fill: 'none',
                      stroke: stateStories[0].color,
                      strokeWidth: '4.4',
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
                        strokeWidth: '4.8',
                        strokeLinejoin: 'round',
                        strokeLinecap: 'butt',
                        strokeDasharray: `${seg.toFixed(3)} ${(100 - seg).toFixed(3)}`,
                        strokeDashoffset: `${(-idx * seg).toFixed(3)}`
                      })
                    )
                  );
                })
              ),

            // Layer 3: Crisp State Names + Matching Colored Dots Directly Under Each State Name
            h(
              'g',
              { id: 'india-state-labels-layer', className: 'pointer-events-none' },
              INDIA_STATES_SVG_DATA.map((st) => {
                const stateStories = isNotesTab ? [] : storiesByStateId[st.id] || [];
                const isSmallUT = ['INCH', 'INDL', 'INGA', 'INDH', 'INPY', 'INSK', 'INLD'].includes(st.id);
                const fontSize = isSmallUT ? 8.5 : 10.5;
                const displayLbl = tr(st.shortLabel);
                const dotGap = 11.5;
                const totalDotSpan = (stateStories.length - 1) * dotGap;

                return h(
                  'g',
                  { key: `lbl-grp-${st.id}` },
                  h(
                    'text',
                    {
                      x: st.labelX,
                      y: st.labelY,
                      textAnchor: 'middle',
                      fontSize,
                      fontWeight: stateStories.length > 0 ? '800' : '700',
                      fill: '#1F2937',
                      stroke: '#FFFFFF',
                      strokeWidth: '2.6',
                      paintOrder: 'stroke'
                    },
                    displayLbl
                  ),
                  // Matching colored dot(s) directly underneath the state name!
                  stateStories.length > 0 &&
                    stateStories.map((story, idx) => {
                      const cx = st.labelX - totalDotSpan / 2 + idx * dotGap;
                      const cy = st.labelY + 11.5;
                      const isEmphasized = hoveredStoryObj && hoveredStoryObj.id === story.id;
                      return h('circle', {
                        key: `dot-${st.id}-${story.id}`,
                        cx: cx.toFixed(1),
                        cy: cy.toFixed(1),
                        r: isEmphasized ? '6.2' : '4.8',
                        fill: story.color,
                        stroke: '#FFFFFF',
                        strokeWidth: '1.6'
                      });
                    })
                );
              })
            )
          ),

          h(
            'div',
            { className: 'w-full text-right text-[10px] font-semibold text-[#94A3B8] pr-1 mt-1' },
            'India Map SVG: SimpleMaps.com'
          )
        ),

        // ====================================================================
        // RIGHT COLUMN (lg:col-span-3): Story List Bubble + Media Directory Button
        // Hidden completely on Tab 3 ("FemPowHer Notes") per user sketch!
        // ====================================================================
        !isNotesTab &&
          h(
            'div',
            { className: 'lg:col-span-3 flex flex-col justify-center gap-4 z-20' },
            // Story List Bubble
            h(
              'div',
              {
                id: 'IndiaStoriesSideCard1',
                className: 'rounded-3xl border-2 border-[#2B2235] bg-white p-4 shadow-sm space-y-3'
              },
              h(
                'h2',
                {
                  className: 'text-base sm:text-lg font-black text-[#2B2235] leading-snug border-b-2 border-[#2B2235] pb-2 text-center'
                },
                activeLatchTab === 'realities'
                  ? tr('Health Realities & Stories')
                  : tr("Positive Women's Health Stories")
              ),
              h(
                'p',
                { className: 'text-[10.5px] font-bold text-[#6e5d78] leading-snug text-center' },
                tr('Hover a story to outline its states. Click to open its page.')
              ),
              h(
                'div',
                { className: 'flex flex-col gap-2' },
                activeStories.map((story) => {
                  const isHov = hoveredStoryId === story.id;
                  return h(
                    'button',
                    {
                      key: story.id,
                      type: 'button',
                      id: `india-story-btn-${story.id}`,
                      onMouseEnter: () => setHoveredStoryId(story.id),
                      onMouseLeave: () => setHoveredStoryId((prev) => (prev === story.id ? null : prev)),
                      onClick: () =>
                        setActiveSubPage({
                          type: 'story',
                          id: story.id,
                          title: story.title,
                          color: story.color
                        }),
                      className: `w-full text-left px-3 py-2.5 rounded-2xl border-2 flex items-center gap-2.5 transition cursor-pointer ${
                        isHov ? 'shadow-md scale-[1.015]' : 'shadow-2xs hover:bg-[#FFF8FB]'
                      }`,
                      style: {
                        borderColor: isHov ? story.color : '#2B2235',
                        backgroundColor: isHov ? `${story.color}18` : '#FFFFFF'
                      }
                    },
                    h('span', {
                      className: 'w-4 h-4 rounded-full shrink-0 border border-black/25 shadow-2xs',
                      style: { backgroundColor: story.color }
                    }),
                    h(
                      'span',
                      { className: 'text-xs sm:text-sm font-extrabold text-[#2B2235] leading-tight flex-1' },
                      tr(story.title)
                    ),
                    h('span', { className: 'text-xs font-black text-[#9F133A] shrink-0' }, '→')
                  );
                })
              )
            ),

            // Media Directory Button directly underneath
            h(
              'button',
              {
                type: 'button',
                id: 'IndiaMediaDirectoryBtn1',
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
          )
      )
    )
  );
}
