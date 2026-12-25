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
import LadakhTraditionalBirthPage1 from './LadakhTraditionalBirthPage1.js?v=429';
import HimachalGaddiTraditionalPregnancyPage1 from './HimachalGaddiTraditionalPregnancyPage1.js?v=429';
import {
  INDIA_MAP_VIEWBOX,
  INDIA_STATES_SVG_DATA
} from '../data/indiaStatesMapSvgData.js?v=429';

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
    title: 'The Issue of Hysterectomy Scamming',
    topic: 'Reproductive Health Procedures',
    color: '#F97316', // Orange
    stateIds: ['INRJ', 'INMH', 'INAP', 'INBR', 'INCT'],
    regionNote: 'Bihar, Chhattisgarh, Rajasthan, Maharashtra & Andhra Pradesh'
  },
  {
    id: 'maternal-genital-tb',
    title: 'Genital & Maternal Tuberculosis (TB)',
    topic: 'Reproductive Health Diseases',
    color: '#B91C1C', // Deep Red
    stateIds: [],
    isNational: true,
    regionNote: 'India (National / Rural & Urban)'
  },
  {
    id: 'female-infanticide',
    title: 'Female Infanticide',
    topic: 'Child & Girl-Child Exploitation',
    color: '#14B8A6', // Teal
    stateIds: ['INBR'],
    regionNote: 'Bihar (Kosi region / Katihar)'
  },
  {
    id: 'sex-selective-abortion',
    title: 'Female Foeticide',
    topic: 'Child & Girl-Child Exploitation',
    color: '#E11D48', // Crimson
    stateIds: ['INPB', 'INHR', 'INDL'],
    regionNote: 'North India (Punjab, Haryana, Delhi)'
  },
  {
    id: 'child-marriage',
    title: 'Child Marriage & Early Childbearing',
    topic: 'Child & Girl-Child Exploitation',
    color: '#EC4899', // Magenta Pink
    stateIds: ['INWB', 'INRJ'],
    regionNote: 'West Bengal, Rajasthan & National'
  },
  {
    id: 'bride-trafficking',
    title: 'Bride Trafficking',
    topic: 'Child & Girl-Child Exploitation',
    color: '#9333EA', // Purple
    stateIds: ['INHR', 'INAS', 'INWB', 'INBR', 'INJH'],
    regionNote: 'Haryana (trafficked from Assam, West Bengal, Bihar, Jharkhand)'
  },
  {
    id: 'devadasi-system',
    title: 'Exploitation within Devadasi System',
    topic: 'Child & Girl-Child Exploitation',
    color: '#4F46E5', // Indigo
    stateIds: ['INKA', 'INMH'],
    regionNote: 'Karnataka & Maharashtra'
  },
  {
    id: 'adolescent-consent-rights',
    title: 'Age of Consent & Teen Rights',
    topic: 'Child & Girl-Child Exploitation',
    color: '#0D9488', // Deep Teal
    stateIds: [],
    isNational: true,
    regionNote: 'India (National)'
  },
  {
    id: 'caste-healthcare-discrimination',
    title: 'Female Reproductive Care Caste Discrimination',
    topic: 'Caste-Related Issues',
    color: '#7C3AED', // Violet
    stateIds: [],
    isNational: true,
    regionNote: 'India (National)'
  },
  {
    id: 'caste-sex-work',
    title: 'Caste-Based Sex Work',
    topic: 'Caste-Related Issues',
    color: '#CA8A04', // Amber Gold
    stateIds: ['INUP', 'INMP', 'INRJ'],
    regionNote: 'Uttar Pradesh, Madhya Pradesh & Rajasthan'
  },
  {
    id: 'sexual-violence-safety',
    title: 'Sexual Violence & Rape Justice',
    topic: 'Sexual Violence & Safety',
    color: '#0284C7', // Sky Blue
    stateIds: ['INDL'],
    regionNote: 'Delhi & National'
  },
  {
    id: 'digital-sexual-violence',
    title: 'Online Sexual Abuse & Image Coercion',
    topic: 'Sexual Violence & Safety',
    color: '#334155', // Slate
    stateIds: [],
    isNational: true,
    regionNote: 'India (National)'
  }
];

export const INDIA_POSITIVE_STORIES = [
  {
    id: 'period-end-of-sentence',
    title: 'Period. End of Sentence. (Menstrual Health)',
    topic: 'Menstrual Health',
    color: '#10B981', // Emerald Green
    stateIds: ['INUP'],
    regionNote: 'Uttar Pradesh (Hapur)'
  },
  {
    id: 'tamil-nadu-seamstresses-advocacy',
    title: "Fighting for Tamil Nadu's Seamstresses",
    topic: 'Workplace & Labor Rights',
    color: '#9333EA', // Purple
    stateIds: ['INTN'],
    regionNote: 'Tamil Nadu (Garment Sector)'
  },
  {
    id: 'freedom-to-be-single',
    title: "Freedom to Be Single & Women's Autonomy",
    topic: "Women's Autonomy",
    color: '#E11D48', // Rose Red
    stateIds: [],
    isNational: true,
    regionNote: 'India (National)'
  }
];

export const INDIA_TRADITIONAL_STORIES = [
  {
    id: 'ladakh-traditional-birth-amchi',
    title: 'Traditional Birth & Amchi Care in Ladakh',
    topic: 'Traditional Childbirth & Midwifery',
    color: '#0891B2', // Himalayan Turquoise
    stateIds: ['INLA'],
    regionNote: 'Ladakh (Zangskar & Leh)',
    subtitleCredit:
      'Adapted for general readers from ethnographic fieldwork by Laurent Pordié and Pascale Hancart Petitet (Duke University Press, 2022).',
    fieldworkNote:
      'This research was conducted in 1998-2003 (practices and healthcare access may have changed since then).',
    fullCitation:
      'Pordié, Laurent, and Pascale Hancart Petitet. "The Amchi at the Margins: Notes on Childbirth Practices in Ladakh." In Healing at the Periphery: Ethnographies of Tibetan Medicine in India, edited by Laurent Pordié and Stephan Kloos. Durham, NC: Duke University Press, 2022.',
    sourceUrl: 'https://hal.science/hal-03970045v1',
    sourceUrlLabel: 'Open-access manuscript via HAL Open Science'
  },
  {
    id: 'himachal-gaddi-traditional-pregnancy-diet',
    title: 'Traditional Pregnancy Diet & Herbal Care Among the Gaddi People',
    topic: 'Traditional Pregnancy Diet & Herbal Care',
    color: '#EA580C', // Warm Saffron Orange
    stateIds: ['INHP'],
    regionNote: 'Himachal Pradesh (Kangra District)',
    subtitleCredit:
      'Summarized for general readers from field research by Bindia Dutt and Snehlata Maheshwari (International Journal of Social Sciences Review, October 2023).',
    fieldworkNote:
      'This study interviewed 100 Gaddi women aged 40 and above in Kangra District, Himachal Pradesh (published October 2023).',
    fullCitation:
      'Dutt, Bindia, and Snehlata Maheshwari. "Traditional Dietary Practices Followed by Gaddi Tribe of Himachal Pradesh To Manage Major Discomforts and Complications Associated with Pregnancy." International Journal of Social Sciences Review 4, no. 2 (October 2023): 43-54.'
  }
];

const TOPIC_SECTION_ORDER = [
  'Reproductive Health Procedures',
  'Reproductive Health Diseases',
  'Child & Girl-Child Exploitation',
  'Caste-Related Issues',
  'Sexual Violence & Safety',
  'Menstrual Health',
  'Workplace & Labor Rights',
  "Women's Autonomy",
  'Traditional Childbirth & Midwifery',
  'Traditional Pregnancy Diet & Herbal Care'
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
    'FemPowHer': 'फ़ेमपावर',
    'Health Concerns': 'स्वास्थ्य चिंताएं',
    'Health Wins': 'स्वास्थ्य सफलताएं',
    'Traditional Female': 'पारंपरिक महिला',
    'Reproductive Health': 'प्रजनन स्वास्थ्य',
    'Notes': 'नोट्स',
    'FemPowHer Health Concerns': 'फ़ेमपावर स्वास्थ्य चिंताएं',
    'FemPowHer Health Wins': 'फ़ेमपावर स्वास्थ्य सफलताएं',
    'Traditional Female Reproductive Health': 'पारंपरिक महिला प्रजनन स्वास्थ्य',
    'FemPowHer Notes': 'फ़ेमपावर नोट्स',
    'Languages': 'भाषाएं',
    'of map & stories': 'मानचित्र और कहानियां',
    'Top 3 Languages of India': 'भारत की शीर्ष 3 भाषाएं',
    'Other': 'अन्य',
    'Media Directory': 'मीडिया निर्देशिका',
    'The Issue of Hysterectomy Scamming': 'हिस्टेरेक्टॉमी घोटाले की समस्या',
    'Female Infanticide': 'कन्या शिशु हत्या',
    'Female Foeticide': 'कन्या भ्रूण हत्या',
    'Bride Trafficking': 'दुल्हन तस्करी',
    'Child Marriage & Early Childbearing': 'बाल विवाह और कम उम्र में मातृत्व',
    'Exploitation within Devadasi System': 'देवदासी प्रथा में शोषण',
    'Caste-Based Sex Work': 'जाति-आधारित यौन कार्य',
    'Sexual Violence & Rape Justice': 'यौन हिंसा और बलात्कार न्याय',
    'Age of Consent & Teen Rights': 'सहमति की उम्र और किशोर अधिकार',
    'Genital & Maternal Tuberculosis (TB)': 'जननांग और मातृ टीबी (क्षय रोग)',
    'Female Reproductive Care Caste Discrimination': 'महिला प्रजनन स्वास्थ्य में जातिगत भेदभाव',
    'Online Sexual Abuse & Image Coercion': 'ऑनलाइन यौन शोषण और तस्वीर दबाव',
    'Period. End of Sentence. (Menstrual Health)': 'पीरियड. एंड ऑफ सेंटेंस. (माहवारी स्वास्थ्य)',
    "Fighting for Tamil Nadu's Seamstresses": 'तमिलनाडु की महिला दर्जी कर्मियों के लिए संघर्ष',
    "Freedom to Be Single & Women's Autonomy": 'अविवाहित रहने की आज़ादी और महिला स्वायत्तता',
    'Reproductive Health Procedures': 'प्रजनन स्वास्थ्य प्रक्रियाएं',
    'Reproductive Health Diseases': 'प्रजनन स्वास्थ्य रोग',
    'Child & Girl-Child Exploitation': 'बाल एवं बालिका शोषण',
    'Caste-Related Issues': 'जाति से जुड़े मुद्दे',
    'Sexual Violence & Safety': 'यौन हिंसा और सुरक्षा',
    'Menstrual Health': 'माहवारी स्वास्थ्य',
    'Workplace & Labor Rights': 'कार्यस्थल और श्रम अधिकार',
    "Women's Autonomy": 'महिला स्वायत्तता',
    'By Topic': 'विषय के अनुसार',
    'By State': 'राज्य के अनुसार',
    'All of India': 'संपूर्ण भारत',
    'Traditional Birth & Amchi Care in Ladakh': 'लद्दाख में पारंपरिक प्रसव और आमची देखभाल',
    'Traditional Childbirth & Midwifery': 'पारंपरिक प्रसव और दाई देखभाल',
    'All India': 'संपूर्ण भारत',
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
    'FemPowHer': 'ফেমপাওয়ার',
    'Health Concerns': 'স্বাস্থ্য উদ্বেগ',
    'Health Wins': 'স্বাস্থ্য সাফল্য',
    'Traditional Female': 'ঐতিহ্যবাহী নারী',
    'Reproductive Health': 'প্রজনন স্বাস্থ্য',
    'Notes': 'নোটস',
    'FemPowHer Health Concerns': 'ফেমপাওয়ার স্বাস্থ্য উদ্বেগ',
    'FemPowHer Health Wins': 'ফেমপাওয়ার স্বাস্থ্য সাফল্য',
    'Traditional Female Reproductive Health': 'ঐতিহ্যবাহী নারী প্রজনন স্বাস্থ্য',
    'FemPowHer Notes': 'ফেমপাওয়ার নোটস',
    'Languages': 'ভাষাসমূহ',
    'of map & stories': 'মানচিত্র ও গল্পের জন্য',
    'Top 3 Languages of India': 'ভারতের শীর্ষ ৩টি ভাষা',
    'Other': 'অন্যান্য',
    'Media Directory': 'মিডিয়া ডিরেক্টরি',
    'The Issue of Hysterectomy Scamming': 'হিস্টেরেকটমি প্রতারণার সমস্যা',
    'Female Infanticide': 'কন্যাশিশু হত্যা',
    'Female Foeticide': 'কন্যাভ্রূণ হত্যা',
    'Bride Trafficking': 'বধূ পাচার',
    'Child Marriage & Early Childbearing': 'বাল্যবিবাহ ও অল্প বয়সে মাতৃত্ব',
    'Exploitation within Devadasi System': 'দেবদাসী প্রথায় শোষণ',
    'Caste-Based Sex Work': 'জাতিভিত্তিক যৌন কাজ',
    'Sexual Violence & Rape Justice': 'যৌন সহিংসতা ও ধর্ষণ বিচার',
    'Age of Consent & Teen Rights': 'সম্মতির বয়স ও কিশোরী অধিকার',
    'Genital & Maternal Tuberculosis (TB)': 'জননাঙ্গ ও মাতৃ যক্ষ্মা (টিবি)',
    'Female Reproductive Care Caste Discrimination': 'নারী প্রজনন স্বাস্থ্যে জাতিগত বৈষম্য',
    'Online Sexual Abuse & Image Coercion': 'অনলাইন যৌন নির্যাতন ও ছবি জবরদস্তি',
    'Period. End of Sentence. (Menstrual Health)': 'পিরিয়ড. এন্ড অফ সেন্টেন্স. (মাসিক স্বাস্থ্য)',
    "Fighting for Tamil Nadu's Seamstresses": 'তামিলনাড়ুর নারী পোশাককর্মীদের জন্য লড়াই',
    "Freedom to Be Single & Women's Autonomy": 'অবিবাহিত থাকার স্বাধীনতা ও নারীর স্বায়ত্তশাসন',
    'Reproductive Health Procedures': 'প্রজনন স্বাস্থ্য প্রক্রিয়া',
    'Reproductive Health Diseases': 'প্রজনন স্বাস্থ্য রোগ',
    'Child & Girl-Child Exploitation': 'শিশু ও কন্যাশিশু শোষণ',
    'Caste-Related Issues': 'জাতি সংক্রান্ত বিষয়',
    'Sexual Violence & Safety': 'যৌন সহিংসতা ও নিরাপত্তা',
    'By Topic': 'বিষয় অনুযায়ী',
    'By State': 'রাজ্য অনুযায়ী',
    'All of India': 'সমগ্র ভারত',
    'All India': 'সমগ্র ভারত',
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
    'FemPowHer': 'फेमपावर',
    'Health Concerns': 'आरोग्य चिंता',
    'Health Wins': 'आरोग्य यश',
    'Traditional Female': 'पारंपारिक महिला',
    'Reproductive Health': 'प्रजनन आरोग्य',
    'Notes': 'नोट्स',
    'FemPowHer Health Concerns': 'फेमपावर आरोग्य चिंता',
    'FemPowHer Health Wins': 'फेमपावर आरोग्य यश',
    'Traditional Female Reproductive Health': 'पारंपारिक महिला प्रजनन आरोग्य',
    'FemPowHer Notes': 'फेमपावर नोट्स',
    'Languages': 'भाषा',
    'of map & stories': 'नकाशा आणि कथांसाठी',
    'Top 3 Languages of India': 'भारतातील प्रमुख ३ भाषा',
    'Other': 'इतर',
    'Media Directory': 'मीडिया निर्देशिका',
    'The Issue of Hysterectomy Scamming': 'हिस्टेरेक्टॉमी फसवणुकीचा प्रश्न',
    'Female Infanticide': 'स्त्री अर्भकहत्या',
    'Female Foeticide': 'स्त्री भ्रूणहत्या',
    'Bride Trafficking': 'वधू तस्करी',
    'Child Marriage & Early Childbearing': 'बालविवाह आणि लवकर मातृत्व',
    'Exploitation within Devadasi System': 'देवदासी प्रथेतील शोषण',
    'Caste-Based Sex Work': 'जातीआधारित लैंगिक काम',
    'Sexual Violence & Rape Justice': 'लैंगिक हिंसाचार आणि बलात्कार न्याय',
    'Age of Consent & Teen Rights': 'संमतीचे वय आणि किशोरवयीन हक्क',
    'Genital & Maternal Tuberculosis (TB)': 'जननेंद्रिय आणि मातृ क्षयरोग (टीबी)',
    'Female Reproductive Care Caste Discrimination': 'महिला प्रजनन आरोग्यातील जातीय भेदभाव',
    'Online Sexual Abuse & Image Coercion': 'ऑनलाइन लैंगिक शोषण आणि फोटो दबाव',
    'Period. End of Sentence. (Menstrual Health)': 'पिरियड. एंड ऑफ सेन्टेन्स. (मासिक पाळी आरोग्य)',
    "Fighting for Tamil Nadu's Seamstresses": 'तामिळनाडूतील महिला कामगारांसाठी लढा',
    "Freedom to Be Single & Women's Autonomy": 'अविवाहित राहण्याचे स्वातंत्र्य आणि महिला स्वायत्तता',
    'Reproductive Health Procedures': 'प्रजनन आरोग्य प्रक्रिया',
    'Reproductive Health Diseases': 'प्रजनन आरोग्य आजार',
    'Child & Girl-Child Exploitation': 'बाल व मुलगी शोषण',
    'Caste-Related Issues': 'जातीशी संबंधित मुद्दे',
    'Sexual Violence & Safety': 'लैंगिक हिंसाचार आणि सुरक्षा',
    'By Topic': 'विषयानुसार',
    'By State': 'राज्यानुसार',
    'All of India': 'संपूर्ण भारत',
    'Traditional Birth & Amchi Care in Ladakh': 'लद्दाख में पारंपरिक प्रसव और आमची देखभाल',
    'Traditional Childbirth & Midwifery': 'पारंपरिक प्रसव और दाई देखभाल',
    'All India': 'संपूर्ण भारत',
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
  { id: 'outlook', src: './assets/bw-india-outlook.gif?v=429', alt: 'Indian woman character 1' },
  { id: 'health', src: './assets/bw-india-health.gif?v=429', alt: 'Indian woman character 2' },
  { id: 'rolemodels', src: './assets/bw-india-rolemodels.gif?v=429', alt: 'Indian woman character 3' },
  { id: 'alerts', src: './assets/bw-india-alerts.gif?v=429', alt: 'Indian woman character 4' }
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

  // Hover, Story Organization Mode ('topic' = default, 'state' = by state + All of India at end), & Subpage navigation
  const [storyGroupMode, setStoryGroupMode] = useState('topic');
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
      'of map & stories',
      'Top 3 Languages of India',
      'Other',
      'Media Directory',
      'By Topic',
      'By State',
      'All of India',
      'All India',
      'Hover a story to outline its states. Click to open its page.',
      ...TOPIC_SECTION_ORDER,
      ...INDIA_REALITIES_STORIES.map((s) => s.title),
      ...INDIA_POSITIVE_STORIES.map((s) => s.title),
      ...INDIA_TRADITIONAL_STORIES.map((s) => s.title),
      ...INDIA_STATES_SVG_DATA.map((st) => st.name),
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

  // Active stories list depending on 4-way latch
  const activeStories = useMemo(() => {
    if (activeLatchTab === 'realities') return INDIA_REALITIES_STORIES;
    if (activeLatchTab === 'positive') return INDIA_POSITIVE_STORIES;
    if (activeLatchTab === 'traditional') return INDIA_TRADITIONAL_STORIES;
    return []; // 'notes' = clean map without story add-ons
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

  // Organize stories into subsections either By Topic (default) OR By State (+ "All of India" at the end)
  const groupedStorySections = useMemo(() => {
    if (storyGroupMode === 'state') {
      const stateNameById = {};
      for (const st of INDIA_STATES_SVG_DATA) {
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
          sectionKey: 'state-all-of-india',
          sectionTitle: 'All of India',
          stories: nationalStories
        });
      }
      return sections;
    }

    // Default ('topic'): Group by curated topic subsections in clean order
    const byTopicMap = {};
    for (const story of activeStories) {
      const topic = story.topic || 'Other Issues';
      if (!byTopicMap[topic]) byTopicMap[topic] = [];
      byTopicMap[topic].push(story);
    }
    const orderedTopics = [
      ...TOPIC_SECTION_ORDER.filter((tp) => byTopicMap[tp] && byTopicMap[tp].length > 0),
      ...Object.keys(byTopicMap).filter((tp) => !TOPIC_SECTION_ORDER.includes(tp))
    ];
    return orderedTopics.map((tp) => ({
      sectionKey: `topic-${tp}`,
      sectionTitle: tp,
      stories: byTopicMap[tp]
    }));
  }, [activeStories, storyGroupMode]);

  // ============================================================================
  // BLANK SUBPAGE VIEW (When a story like "Uterus Scams" or "Media Directory" is clicked)
  // Intentionally clean/blank inside for now, ready for future content!
  // ============================================================================
  if (activeSubPage) {
    if (activeSubPage.id === 'ladakh-traditional-birth-amchi') {
      return h(LadakhTraditionalBirthPage1, {
        onBack: () => setActiveSubPage(null),
        lang,
        mapLang,
        t
      });
    }
    if (activeSubPage.id === 'himachal-gaddi-traditional-pregnancy-diet') {
      return h(HimachalGaddiTraditionalPregnancyPage1, {
        onBack: () => setActiveSubPage(null),
        lang,
        mapLang,
        t
      });
    }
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
        // Intentionally blank canvas ready for future story or media directory content
        h('div', { className: 'flex-1 min-h-[340px] w-full bg-white' }),
        // Optional Research Citation Footer (shown when the entry has an academic/ethnographic citation)
        activeSubPage.fullCitation &&
          h(
            'div',
            {
              id: 'IndiaStoryCitationBox1',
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

        // ====================================================================
        // CONDENSED HORIZONTAL LANGUAGES STRIP (directly ABOVE the 3-way latch!)
        // ====================================================================
        h(
          'div',
          { className: 'mt-2 flex justify-center relative z-30' },
          h(
            'div',
            {
              id: 'IndiaMapLanguagesBox1',
              className: 'inline-flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1 rounded-2xl sm:rounded-full border border-[#2B2235] bg-[#FFFBFD] shadow-2xs'
            },
            h(
              'span',
              { className: 'text-[11px] font-black text-[#9F133A] tracking-tight pr-0.5 whitespace-nowrap' },
              `${tr('Languages')}:`
            ),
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
            // Compact "Other" dropdown button opening Indian -> South Asian & English -> All Other World Languages
            h(
              'div',
              { className: 'relative' },
              h(
                'button',
                {
                  type: 'button',
                  id: 'IndiaMapOtherLangBtn1',
                  onClick: () => setIsOtherLangOpen((v) => !v),
                  className: `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-extrabold cursor-pointer transition whitespace-nowrap ${
                    !['en', 'hi', 'bn', 'mr'].includes(mapLang)
                      ? 'bg-[#9F133A] border-[#9F133A] text-white'
                      : 'bg-white border-[#2B2235] text-[#2B2235] hover:bg-[#FFF0F6]'
                  }`
                },
                h(
                  'span',
                  null,
                  !['en', 'hi', 'bn', 'mr'].includes(mapLang) ? currentLangDisplay : tr('Other')
                ),
                h(
                  'span',
                  {
                    className: `text-[9px] ${
                      !['en', 'hi', 'bn', 'mr'].includes(mapLang) ? 'text-[#FEACEC]' : 'text-[#9F133A]'
                    }`
                  },
                  isOtherLangOpen ? '▲' : '▼'
                )
              ),
              isOtherLangOpen &&
                h(
                  'div',
                  {
                    id: 'IndiaMapOtherLangMenu1',
                    className: 'absolute right-0 sm:left-1/2 sm:-translate-x-1/2 top-full mt-1.5 w-64 max-h-72 overflow-y-auto rounded-2xl border-2 border-[#9F133A] bg-white shadow-2xl p-2 space-y-2 z-50 text-left'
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
          )
        ),

        // 4-Way Double-Line Toggle Latch (same compact pill footprint as before!)
        h(
          'div',
          { className: 'mt-2 flex justify-center' },
          h(
            'div',
            {
              id: 'IndiaStories3WayLatch1',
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
    // Left/Center: Crisp SimpleMaps India SVG + 4 India GIF Ladies in the bottom-left corner of the map
    // Right Column: Story List Box + Media Directory button (shown on Realities & Positive tabs; hidden on FemPowHer Notes!)
    h(
      'div',
      { className: 'max-w-7xl w-full mx-auto px-3 sm:px-6 mt-2 flex-1' },
      h(
        'div',
        {
          className: 'relative w-full bg-white rounded-3xl border-2 border-[#F3C8DA] shadow-sm p-3 sm:p-4 pb-12 sm:pb-11 grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch'
        },

        // ====================================================================
        // MAP STAGE (md:col-span-8 on Realities/Positive, md:col-span-12 on Notes)
        // Includes Interactive SimpleMaps India SVG + Bottom-Left 4 India GIF Ladies!
        // ====================================================================
        h(
          'div',
          {
            className: `${
              isNotesTab ? 'md:col-span-12' : 'md:col-span-8'
            } relative flex flex-col items-center justify-center min-h-[410px] sm:min-h-[450px]`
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
              className: 'w-full h-auto max-h-[470px] select-none',
              xmlns: 'http://www.w3.org/2000/svg'
            },
            // Layer 1: Base State Fills & Default Crisp Borders
            h(
              'g',
              { id: 'india-base-states-layer' },
              INDIA_STATES_SVG_DATA.map((st) => {
                const stateStories = isNotesTab ? [] : storiesByStateId[st.id] || [];
                const isMatchedByHoverStory = Boolean(
                  hoveredStoryObj && (hoveredStoryObj.isNational || hoveredStoryObj.stateIds.includes(st.id))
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
                        ...stateStories[0]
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
                  // If user is hovering a specific story in the right-side card, emphasize its exact states (or all of India for National stories)!
                  if (hoveredStoryObj) {
                    if (!hoveredStoryObj.isNational && !hoveredStoryObj.stateIds.includes(st.id)) return null;
                    return h('path', {
                      key: `hover-outline-${st.id}`,
                      d: st.d,
                      fill: 'none',
                      stroke: hoveredStoryObj.color,
                      strokeWidth: hoveredStoryObj.isNational ? '2.6' : '6.2',
                      strokeLinejoin: 'round',
                      strokeLinecap: 'round'
                    });
                  }

                  const stateStories = storiesByStateId[st.id] || [];
                  if (stateStories.length === 0) return null;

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

          // (4 India GIF ladies are placed cleanly in the bottom-left corner of the outer map card below!)
        ),

        // ====================================================================
        // RIGHT COLUMN (md:col-span-4): Story List Bubble + Media Directory Button
        // Hidden completely on Tab 3 ("FemPowHer Notes") per user sketch!
        // ====================================================================
        !isNotesTab &&
          h(
            'div',
            { className: 'md:col-span-4 flex flex-col justify-center gap-3.5 z-20' },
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
                // Exact Top-Right Organize Toggle ("By Topic" default vs "By State")!
                h(
                  'div',
                  {
                    id: 'IndiaStorySortToggle1',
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
                        id: `india-sort-${mode.id}-btn`,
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
                groupedStorySections.map((sec) =>
                  h(
                    'div',
                    { key: sec.sectionKey, className: 'flex flex-col gap-1.5' },
                    // Small, clean subsection heading organizing the issues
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
                          id: `india-story-btn-${story.id}`,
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
                              tr('All India')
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
          ),

        // Bottom-Left Corner (under Lakshadweep, visible across ALL 3 latch tabs):
        // Small, clean, borderless row of the 4 India GIF ladies!
        h(
          'div',
          {
            id: 'IndiaFourGifLadiesCorner1',
            className: 'absolute left-3.5 bottom-2 z-20 pointer-events-none flex items-end'
          },
          h(
            'div',
            {
              className: 'w-[144px] sm:w-[164px] h-[46px] sm:h-[52px] flex items-end justify-start overflow-hidden'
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
      )
    )
  );
}
