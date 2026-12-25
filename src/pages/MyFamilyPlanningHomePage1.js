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
import { isRtlLanguage } from '../data/translations.js?v=429';

const h = React.createElement;

const STORAGE_KEY = 'fempowher_my_family_planning_flipbook_v1';

const NATION_CURRENCY_LIST = [
  { nation: 'Lebanon', currency: 'LBP' },
  { nation: 'Jordan', currency: 'JOD' },
  { nation: 'Syria', currency: 'SYP' },
  { nation: 'Bangladesh', currency: 'BDT' },
  { nation: 'Pakistan', currency: 'PKR' },
  { nation: 'Afghanistan', currency: 'AFN' },
  { nation: 'India', currency: 'INR' },
  { nation: 'Ethiopia', currency: 'ETB' },
  { nation: 'Somalia', currency: 'SOS' },
  { nation: 'Sudan', currency: 'SDG' },
  { nation: 'Kenya', currency: 'KES' },
  { nation: 'Nigeria', currency: 'NGN' },
  { nation: 'Egypt', currency: 'EGP' },
  { nation: 'Yemen', currency: 'YER' },
  { nation: 'Iraq', currency: 'IQD' },
  { nation: 'Palestine', currency: 'ILS' },
  { nation: 'Turkey', currency: 'TRY' },
  { nation: 'Uganda', currency: 'UGX' },
  { nation: 'Tanzania', currency: 'TZS' },
  { nation: 'Ghana', currency: 'GHS' },
  { nation: 'South Africa', currency: 'ZAR' },
  { nation: 'Democratic Republic of the Congo', currency: 'CDF' },
  { nation: 'Morocco', currency: 'MAD' },
  { nation: 'Tunisia', currency: 'TND' },
  { nation: 'Saudi Arabia', currency: 'SAR' },
  { nation: 'United Arab Emirates', currency: 'AED' },
  { nation: 'United States', currency: 'USD' },
  { nation: 'United Kingdom', currency: 'GBP' },
  { nation: 'Canada', currency: 'CAD' },
  { nation: 'Australia', currency: 'AUD' },
  { nation: 'Germany / EU', currency: 'EUR' },
  { nation: 'France', currency: 'EUR' },
  { nation: 'Spain', currency: 'EUR' },
  { nation: 'Mexico', currency: 'MXN' },
  { nation: 'Colombia', currency: 'COP' },
  { nation: 'Peru', currency: 'PEN' },
  { nation: 'Brazil', currency: 'BRL' },
  { nation: 'Venezuela', currency: 'VES' },
  { nation: 'Guatemala', currency: 'GTQ' },
  { nation: 'Philippines', currency: 'PHP' },
  { nation: 'Indonesia', currency: 'IDR' },
  { nation: 'Myanmar', currency: 'MMK' },
  { nation: 'Vietnam', currency: 'VND' },
  { nation: 'Ukraine', currency: 'UAH' },
  { nation: 'Other / Prefer not to say', currency: 'USD' }
];

const CURRENCIES = [
  { code: 'USD', label: 'USD ($) — US Dollar' },
  { code: 'EUR', label: 'EUR (€) — Euro' },
  { code: 'GBP', label: 'GBP (£) — British Pound' },
  { code: 'LBP', label: 'LBP — Lebanese Pound' },
  { code: 'JOD', label: 'JOD — Jordanian Dinar' },
  { code: 'SYP', label: 'SYP — Syrian Pound' },
  { code: 'BDT', label: 'BDT (৳) — Bangladeshi Taka' },
  { code: 'PKR', label: 'PKR (Rs) — Pakistani Rupee' },
  { code: 'AFN', label: 'AFN — Afghan Afghani' },
  { code: 'INR', label: 'INR (₹) — Indian Rupee' },
  { code: 'ETB', label: 'ETB — Ethiopian Birr' },
  { code: 'SOS', label: 'SOS — Somali Shilling' },
  { code: 'SDG', label: 'SDG — Sudanese Pound' },
  { code: 'KES', label: 'KES — Kenyan Shilling' },
  { code: 'NGN', label: 'NGN (₦) — Nigerian Naira' },
  { code: 'EGP', label: 'EGP — Egyptian Pound' },
  { code: 'YER', label: 'YER — Yemeni Rial' },
  { code: 'IQD', label: 'IQD — Iraqi Dinar' },
  { code: 'ILS', label: 'ILS (₪) — Shekel' },
  { code: 'TRY', label: 'TRY (₺) — Turkish Lira' },
  { code: 'UGX', label: 'UGX — Ugandan Shilling' },
  { code: 'TZS', label: 'TZS — Tanzanian Shilling' },
  { code: 'GHS', label: 'GHS — Ghanaian Cedi' },
  { code: 'ZAR', label: 'ZAR — South African Rand' },
  { code: 'CDF', label: 'CDF — Congolese Franc' },
  { code: 'MAD', label: 'MAD — Moroccan Dirham' },
  { code: 'TND', label: 'TND — Tunisian Dinar' },
  { code: 'SAR', label: 'SAR — Saudi Riyal' },
  { code: 'AED', label: 'AED — UAE Dirham' },
  { code: 'CAD', label: 'CAD — Canadian Dollar' },
  { code: 'AUD', label: 'AUD — Australian Dollar' },
  { code: 'MXN', label: 'MXN — Mexican Peso' },
  { code: 'COP', label: 'COP — Colombian Peso' },
  { code: 'PEN', label: 'PEN — Peruvian Sol' },
  { code: 'BRL', label: 'BRL — Brazilian Real' },
  { code: 'VES', label: 'VES — Venezuelan Bolívar' },
  { code: 'GTQ', label: 'GTQ — Guatemalan Quetzal' },
  { code: 'PHP', label: 'PHP — Philippine Peso' },
  { code: 'IDR', label: 'IDR — Indonesian Rupiah' },
  { code: 'MMK', label: 'MMK — Myanmar Kyat' },
  { code: 'VND', label: 'VND — Vietnamese Dong' },
  { code: 'UAH', label: 'UAH — Ukrainian Hryvnia' }
];

const ALL_PHRASES = [
  'My Family Planning',
  'All Questions Optional • Saved Privately',
  'Answer only what feels comfortable. You can skip any page, write in your own words, or jump straight to your custom passport anytime.',
  'Hear This Page',
  'Listen',
  'Stop',
  'Skip this page',
  'Back',
  'Next Page',
  'See My Custom Passport',
  'Edit My Flipbook Answers',
  'Page',
  'of',
  'Yes',
  'No',
  'Sometimes / A little',
  'Not right now / Thinking about it',
  'Currently pregnant',
  'Skip / Prefer not to say',
  'About Me',
  'A Little About You (Simple Dropdowns)',
  'Pick any you like — or skip any dropdown. Your currency will automatically show on your money pages.',
  'Your age:',
  'Your nation:',
  'Your currency:',
  'Under 15',
  'Protection',
  'Do you use contraception (birth control)?',
  'There is zero judgment here — whether you use a method now, do not, or are just learning.',
  'If yes, which type(s) do you use?',
  'Birth Control Pills',
  'IUD (Copper or Hormonal)',
  'Arm Implant',
  '3-Month Injection',
  'Condoms (External or Internal)',
  'Vaginal Ring or Patch',
  'Emergency Contraception',
  'Natural / Cycle / Breastfeeding (LAM)',
  'Permanent Method',
  'Or write in another method...',
  'Children',
  'Do you have kids?',
  'This space is built for you whether you have zero children, one child, or a big family of four or more.',
  'If yes, how many children do you have?',
  'Or type exact number:',
  'Work & Living',
  'Do you have a job?',
  'Every way of surviving and caring for yourself matters — formal job, home work, aid, or family support.',
  'Yes, I have a job',
  'No, I do not have a formal job',
  'What is your monthly income?',
  'What kind of work do you do? (optional)',
  'How do you make a living for yourself and your family?',
  'How do you make a living for yourself?',
  'Partner / husband income',
  'Family or relatives help',
  'NGO / Humanitarian aid or vouchers',
  'Small work (selling, sewing, cooking, farming)',
  'Student / scholarship / stipend',
  'Community or neighbor help',
  'Finding it hard to get by right now',
  'Write in your own words how you make a living...',
  'About how much money may you get in a month?',
  'It changes every month / hard to know exact amount',
  'My Savings',
  'Are you able to save for yourself?',
  'Even if saving feels impossible right now, you are not alone — and you can still record your wishes here.',
  'If yes, how much can you save for yourself each month?',
  'What do you wish to save toward? (optional — safety fund, school, business)',
  'Kids Savings',
  'Are you able to save for your children?',
  'Shown because you shared that you have children (or are expecting). Skip anytime if you prefer.',
  'If yes, how much can you save for your children each month?',
  'What are you saving for? (optional — school, food, clinic, clothes)',
  'Who Lives With Me',
  'Do you have a partner or family member(s) currently involved or living with you?',
  'Do you have a partner or family member(s) currently involved or living with you and your kids?',
  'You can tap who is around you or write it in your own words.',
  'No, I am on my own right now',
  'Who is involved or living with you? (tap any or write in):',
  'Partner / Husband',
  'Mother',
  'Father',
  'Grandmother / Elder',
  'Sister / Brother',
  'In-laws',
  'Trusted Friend / Roommate',
  'Or write in who lives with or helps you...',
  'Shared Finances',
  'Does that partner or family member(s) contribute to your finances?',
  'Does that partner or family member(s) contribute to your finances and your kids’?',
  'Knowing who shares costs helps your passport build realistic meters for you.',
  'Yes, regularly',
  'About how much do they contribute each month? (optional)',
  'What do they help cover? (optional):',
  'Rent / Shelter',
  'Food & Water',
  'School / Childcare',
  'Clinic & Medicine',
  'Monthly Cash',
  'Write any note about financial help in your own words...',
  'Your Customized Pocket Passport',
  'Built only from what you chose to share. Turn pages on or off below, or go back to the flipbook anytime.',
  'questions answered',
  'Skipped / Not entered',
  'Customize Which Pages Appear in Your Passport:',
  'My Snapshot',
  'Money & Savings Jars',
  'My Protection',
  'My People & Support',
  'Monthly Money',
  'Saving for Myself',
  'Saving for My Kids',
  'Partner / Family Help',
  'MONTHLY',
  'FOR MYSELF',
  'FOR MY KIDS',
  'Find Nearest Women’s Clinic or Safe Haven on Map'
];

// Built-in instant Arabic dictionary so Arabic switches immediately with zero English flicker,
// while live neural translation covers all 250+ UserLanguageChoice1 languages and caches locally!
const INSTANT_AR = {
  'My Family Planning': 'تخطيط حياتي وأسرتي',
  'All Questions Optional • Saved Privately': 'جميع الأسئلة اختيارية • محفوظة بسرّية على جهازكِ',
  'Answer only what feels comfortable. You can skip any page, write in your own words, or jump straight to your custom passport anytime.':
    'أجيبي فقط عمّا ترتاحين لمشاركته. يمكنكِ تخطّي أي صفحة أو الكتابة بكلماتكِ الخاصة أو الانتقال لجوازكِ المخصّص في أي وقت.',
  'Hear This Page': 'اسمعي هذه الصفحة',
  'Listen': 'استمعي',
  'Stop': 'إيقاف',
  'Skip this page': 'تخطّي هذه الصفحة',
  'Back': 'السابق',
  'Next Page': 'الصفحة التالية',
  'See My Custom Passport': 'افتحي جوازي المخصّص',
  'Edit My Flipbook Answers': 'تعديل إجابات الكتيّب',
  'Page': 'صفحة',
  'of': 'من',
  'Yes': 'نعم',
  'No': 'لا',
  'Sometimes / A little': 'أحياناً / قليلاً',
  'Not right now / Thinking about it': 'ليس الآن / أفكّر بالأمر',
  'Currently pregnant': 'حامل حالياً',
  'Skip / Prefer not to say': 'تخطّي / أفضّل عدم الإجابة',
  'About Me': 'عني',
  'A Little About You (Simple Dropdowns)': 'معلومات بسيطة عنكِ (قوائم سهلة)',
  'Pick any you like — or skip any dropdown. Your currency will automatically show on your money pages.':
    'اختاري ما ترغبين به أو تخطّي أي خانة. ستظهر عملتكِ تلقائياً في صفحات المال والادخار.',
  'Your age:': 'عمركِ:',
  'Your nation:': 'بلدكِ:',
  'Your currency:': 'عملتكِ:',
  'Under 15': 'أقل من 15',
  'Protection': 'الحماية',
  'Do you use contraception (birth control)?': 'هل تستخدمين وسيلة لمنع الحمل (تنظيم الحمل)؟',
  'There is zero judgment here — whether you use a method now, do not, or are just learning.':
    'لا يوجد أي حكم هنا — سواء كنتِ تستخدمين وسيلة حالياً، أو لا، أو ما زلتِ تتعرفين على الخيارات.',
  'If yes, which type(s) do you use?': 'إذا كانت الإجابة نعم، أي نوع تستخدمين؟',
  'Birth Control Pills': 'حبوب منع الحمل',
  'IUD (Copper or Hormonal)': 'اللولب (نحاسي أو هرموني)',
  'Arm Implant': 'غرسة الذراع',
  '3-Month Injection': 'إبرة كل 3 أشهر',
  'Condoms (External or Internal)': 'الواقي (ذكري أو أنثوي)',
  'Vaginal Ring or Patch': 'الحلقة المهبلية أو اللصقة',
  'Emergency Contraception': 'حبة الطوارئ',
  'Natural / Cycle / Breastfeeding (LAM)': 'الطريقة الطبيعية / الرضاعة',
  'Permanent Method': 'وسيلة دائمة',
  'Or write in another method...': 'أو اكتبي وسيلة أخرى هنا...',
  'Children': 'الأطفال',
  'Do you have kids?': 'هل لديكِ أطفال؟',
  'This space is built for you whether you have zero children, one child, or a big family of four or more.':
    'هذه المساحة مصمّمة لكِ سواء لم يكن لديكِ أطفال بعد، أو كان لديكِ طفل واحد، أو عائلة كبيرة من أربعة أو أكثر.',
  'If yes, how many children do you have?': 'إذا كانت الإجابة نعم، كم عدد أطفالكِ؟',
  'Or type exact number:': 'أو اكتبي العدد الدقيق:',
  'Work & Living': 'العمل والمعيشة',
  'Do you have a job?': 'هل لديكِ عمل (وظيفة)؟',
  'Every way of surviving and caring for yourself matters — formal job, home work, aid, or family support.':
    'كل طريقة تعيلين بها نفسكِ وأسرتكِ مهمة ومحترمة — عمل رسمي أو منزلي أو مساعدة أو دعم عائلي.',
  'Yes, I have a job': 'نعم، لديّ عمل',
  'No, I do not have a formal job': 'لا، ليس لديّ وظيفة رسمية',
  'What is your monthly income?': 'ما هو دخلكِ الشهري تقريباً؟',
  'What kind of work do you do? (optional)': 'ما نوع عملكِ؟ (اختياري)',
  'How do you make a living for yourself and your family?': 'كيف تدبّرين المعيشة لنفسكِ ولأسرتكِ؟',
  'How do you make a living for yourself?': 'كيف تدبّرين المعيشة لنفسكِ؟',
  'Partner / husband income': 'دخل الزوج / الشريك',
  'Family or relatives help': 'مساعدة الأهل أو الأقارب',
  'NGO / Humanitarian aid or vouchers': 'مساعدات إنسانية / منظمات / قسائم',
  'Small work (selling, sewing, cooking, farming)': 'عمل بسيط (بيع، خياطة، طبخ، زراعة)',
  'Student / scholarship / stipend': 'طالبة / منحة دراسية',
  'Community or neighbor help': 'دعم المجتمع أو الجيران',
  'Finding it hard to get by right now': 'أواجه صعوبة في تدبير المعيشة حالياً',
  'Write in your own words how you make a living...': 'اكتبي بكلماتكِ الخاصة كيف تدبّرين معيشتكِ...',
  'About how much money may you get in a month?': 'وكم تقريباً من المال قد تحصلين عليه في الشهر؟',
  'It changes every month / hard to know exact amount': 'يتغيّر كل شهر / يصعب تحديد مبلغ ثابت',
  'My Savings': 'ادخاري',
  'Are you able to save for yourself?': 'هل تستطيعين الادخار لنفسكِ؟',
  'Even if saving feels impossible right now, you are not alone — and you can still record your wishes here.':
    'حتى لو كان الادخار صعباً الآن، لستِ وحدكِ — ويمكنكِ تسجيل أمنياتكِ وخططكِ هنا متى شئتِ.',
  'If yes, how much can you save for yourself each month?': 'إذا نعم، كم تستطيعين الادخار لنفسكِ شهرياً؟',
  'What do you wish to save toward? (optional — safety fund, school, business)':
    'لماذا تتمنين الادخار؟ (اختياري — طوارئ، دراسة، مشروع، أمان)',
  'Kids Savings': 'ادخار الأطفال',
  'Are you able to save for your children?': 'هل تستطيعين الادخار لأطفالكِ؟',
  'Shown because you shared that you have children (or are expecting). Skip anytime if you prefer.':
    'تظهر هذه الصفحة لأنكِ ذكرتِ أن لديكِ أطفالاً (أو تنتظرين طفلاً). يمكنكِ تخطّيها في أي وقت.',
  'If yes, how much can you save for your children each month?': 'إذا نعم، كم تستطيعين الادخار لأطفالكِ شهرياً؟',
  'What are you saving for? (optional — school, food, clinic, clothes)':
    'لماذا تدّخرين لهم؟ (اختياري — مدرسة، طعام، عيادة، ملابس)',
  'Who Lives With Me': 'من يعيش معي',
  'Do you have a partner or family member(s) currently involved or living with you?':
    'هل لديكِ شريك أو أفراد من العائلة متواجدون أو يعيشون معكِ حالياً؟',
  'Do you have a partner or family member(s) currently involved or living with you and your kids?':
    'هل لديكِ شريك أو أفراد من العائلة متواجدون أو يعيشون معكِ ومع أطفالكِ حالياً؟',
  'You can tap who is around you or write it in your own words.': 'يمكنكِ اختيار الأشخاص حولكِ أو كتابتهم بكلماتكِ.',
  'No, I am on my own right now': 'لا، أنا وحدي حالياً',
  'Who is involved or living with you? (tap any or write in):': 'من المتواجد أو يعيش معكِ؟ (اختاري أو اكتبي):',
  'Partner / Husband': 'الزوج / الشريك',
  'Mother': 'أمي',
  'Father': 'أبي',
  'Grandmother / Elder': 'جدتي / كبيرة العائلة',
  'Sister / Brother': 'أختي / أخي',
  'In-laws': 'أهل الزوج',
  'Trusted Friend / Roommate': 'صديقة موثوقة / رفيقة سكن',
  'Or write in who lives with or helps you...': 'أو اكتبي من يعيش معكِ أو يساعدكِ...',
  'Shared Finances': 'المشاركة المالية',
  'Does that partner or family member(s) contribute to your finances?':
    'هل يساهم هذا الشريك أو أفراد العائلة في مصاريفكِ المالية؟',
  'Does that partner or family member(s) contribute to your finances and your kids’?':
    'هل يساهم هذا الشريك أو أفراد العائلة في مصاريفكِ ومصاريف أطفالكِ؟',
  'Knowing who shares costs helps your passport build realistic meters for you.':
    'معرفة من يشارك في المصاريف تساعد جوازكِ على بناء مقاييس واقعية لكِ.',
  'Yes, regularly': 'نعم، بانتظام',
  'About how much do they contribute each month? (optional)': 'كم تقريباً يساهمون في الشهر؟ (اختياري)',
  'What do they help cover? (optional):': 'بماذا يساعدون في الدفع؟ (اختياري):',
  'Rent / Shelter': 'الإيجار / السكن',
  'Food & Water': 'الطعام والماء',
  'School / Childcare': 'المدرسة / الرعاية',
  'Clinic & Medicine': 'العيادة والدواء',
  'Monthly Cash': 'مبلغ شهري',
  'Write any note about financial help in your own words...': 'اكتبي أي ملاحظة عن المساعدة المالية بكلماتكِ...',
  'Your Customized Pocket Passport': 'جوازكِ الجيبي المخصّص لكِ',
  'Built only from what you chose to share. Turn pages on or off below, or go back to the flipbook anytime.':
    'مبني فقط على ما اخترتِ مشاركته. يمكنكِ تفعيل أو إخفاء الصفحات أدناه، أو العودة للكتيّب في أي وقت.',
  'questions answered': 'أسئلة تمت الإجابة عنها',
  'Skipped / Not entered': 'تم التخطّي / غير مُدخل',
  'Customize Which Pages Appear in Your Passport:': 'خصّصي الصفحات التي تظهر في جوازكِ:',
  'My Snapshot': 'ملخّصي',
  'Money & Savings Jars': 'حصالات المال والادخار',
  'My Protection': 'حمايتي',
  'My People & Support': 'الأشخاص والدعم',
  'Monthly Money': 'المال الشهري',
  'Saving for Myself': 'ادخاري لنفسي',
  'Saving for My Kids': 'ادخاري لأطفالي',
  'Partner / Family Help': 'مساهمة الشريك / العائلة',
  'MONTHLY': 'شهرياً',
  'FOR MYSELF': 'لنفسي',
  'FOR MY KIDS': 'لأطفالي',
  'Find Nearest Women’s Clinic or Safe Haven on Map': 'ابحثي عن أقرب عيادة نسائية أو ملاذ آمن على الخريطة'
};

function resolveTranslateTargetCode(lang = 'en', UserLanguageChoice1 = null) {
  const rawTarget =
    (UserLanguageChoice1 &&
      typeof UserLanguageChoice1 === 'object' &&
      UserLanguageChoice1.translateTarget &&
      UserLanguageChoice1.translateTarget !== 'en'
      ? UserLanguageChoice1.translateTarget
      : null) ||
    (UserLanguageChoice1 && typeof UserLanguageChoice1 === 'object' && UserLanguageChoice1.code
      ? UserLanguageChoice1.code
      : null) ||
    lang ||
    'en';
  const code = String(rawTarget).toLowerCase().trim();
  if (!code || code === 'en') return 'en';
  if (code === 'prs') return 'fa';
  if (code === 'rhg') return 'bn';
  return code;
}

const DEFAULT_DATA = {
  age: '',
  nation: '',
  currency: 'USD',
  usesContraception: '',
  contraceptionTypes: [],
  contraceptionOther: '',
  hasKids: '',
  kidsCount: '',
  hasJob: '',
  jobIncome: '',
  jobKind: '',
  livingWays: [],
  livingOther: '',
  monthlyMoney: '',
  monthlyVaries: false,
  canSaveSelf: '',
  saveSelfAmount: '',
  saveSelfGoal: '',
  canSaveKids: '',
  saveKidsAmount: '',
  saveKidsGoal: '',
  hasPartnerOrFamily: '',
  involvedWho: [],
  involvedOther: '',
  partnerContributes: '',
  contribAmount: '',
  contribFor: [],
  contribNote: '',
  visibleModules: { profile: true, money: true, protect: true, circle: true }
};

function loadSavedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_DATA,
        ...parsed,
        visibleModules: { ...DEFAULT_DATA.visibleModules, ...(parsed.visibleModules || {}) }
      };
    }
  } catch (e) {}
  return { ...DEFAULT_DATA };
}

// Custom Zero-Emoji Speaker Wave SVG
function renderSpeakerSvg(color = 'currentColor', className = 'w-4 h-4 shrink-0') {
  return h(
    'svg',
    {
      viewBox: '0 0 24 24',
      className,
      fill: 'none',
      stroke: color,
      strokeWidth: '2.2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true'
    },
    h('polygon', { points: '11 5 6 9 2 9 2 15 6 15 11 19 11 5', fill: color }),
    h('path', { d: 'M15.4 8.6a4.8 4.8 0 0 1 0 6.8' }),
    h('path', { d: 'M18.8 5.6a8.8 8.8 0 0 1 0 12.8' })
  );
}

function renderCheckSvg(color = '#FFFFFF') {
  return h(
    'svg',
    {
      viewBox: '0 0 24 24',
      className: 'w-4 h-4 shrink-0',
      fill: 'none',
      stroke: color,
      strokeWidth: '2.8',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true'
    },
    h('path', { d: 'M5 13l4 4L19 7' })
  );
}

function renderSavingsJarSvg(fillPct, label, accent = '#10B981', centerText = '', clipId = 'jar') {
  const clamped = Math.max(10, Math.min(96, fillPct));
  const liquidH = Math.round((clamped / 100) * 82);
  const liquidY = 114 - liquidH;
  return h(
    'svg',
    { viewBox: '0 0 140 144', className: 'w-28 sm:w-32 h-32 mx-auto select-none', 'aria-hidden': 'true' },
    h('rect', { x: '38', y: '8', width: '64', height: '13', rx: '5', fill: '#F59E0B', stroke: '#78350F', strokeWidth: '2.4' }),
    h('rect', { x: '46', y: '21', width: '48', height: '7', rx: '3', fill: '#FDE68A', stroke: '#78350F', strokeWidth: '2' }),
    h('rect', { x: '26', y: '28', width: '88', height: '90', rx: '20', fill: '#FFFDF9', stroke: '#78350F', strokeWidth: '2.4' }),
    h('clipPath', { id: clipId }, h('rect', { x: '29', y: '31', width: '82', height: '84', rx: '17' })),
    h(
      'g',
      { clipPath: `url(#${clipId})` },
      h('rect', { x: '26', y: String(liquidY), width: '88', height: String(liquidH + 10), fill: accent }),
      h('ellipse', { cx: '70', cy: String(liquidY), rx: '44', ry: '5.5', fill: '#FFFFFF', opacity: '0.35' }),
      h('circle', { cx: '48', cy: String(Math.min(106, liquidY + 18)), r: '6', fill: '#FACC15', stroke: '#92400E', strokeWidth: '1.5' }),
      h('circle', { cx: '71', cy: String(Math.min(108, liquidY + 24)), r: '6', fill: '#FACC15', stroke: '#92400E', strokeWidth: '1.5' }),
      h('circle', { cx: '91', cy: String(Math.min(105, liquidY + 15)), r: '6', fill: '#FACC15', stroke: '#92400E', strokeWidth: '1.5' })
    ),
    h('rect', { x: '32', y: '61', width: '76', height: '22', rx: '11', fill: 'rgba(255,255,255,0.94)' }),
    h('text', { x: '70', y: '76', textAnchor: 'middle', fontSize: '11', fontWeight: '900', fill: '#5B0A23' }, centerText || `${clamped}%`),
    h('rect', { x: '12', y: '123', width: '116', height: '18', rx: '9', fill: '#9F133A' }),
    h('text', { x: '70', y: '135.5', textAnchor: 'middle', fontSize: '9.5', fontWeight: '900', fill: '#FFFFFF' }, label)
  );
}

// Custom FemPowHer-style Cartoon Scene for each Flipbook Page (Zero Emojis!)
function renderFlipbookSceneSvg(pageId, data, trPhrase) {
  const cur = data.currency || 'USD';
  if (pageId === 'about') {
    return h(
      'svg',
      { viewBox: '0 0 200 130', className: 'w-44 h-28 mx-auto select-none', 'aria-hidden': 'true' },
      h('circle', { cx: '62', cy: '66', r: '52', fill: '#FFF4DC', stroke: '#F472B6', strokeWidth: '2.5' }),
      h('circle', { cx: '62', cy: '48', r: '24', fill: '#1E1418' }),
      h('path', { d: 'M30 112 C32 88, 44 82, 62 82 C80 82, 92 88, 94 112 Z', fill: '#CF366C' }),
      h('ellipse', { cx: '62', cy: '56', rx: '19', ry: '22', fill: '#8D5534' }),
      h('ellipse', { cx: '50', cy: '60', rx: '4.5', ry: '2.5', fill: '#E11D48', opacity: '0.45' }),
      h('ellipse', { cx: '74', cy: '60', rx: '4.5', ry: '2.5', fill: '#E11D48', opacity: '0.45' }),
      h('path', { d: 'M51 54 Q55 50 59 54 M65 54 Q69 50 73 54', fill: 'none', stroke: '#1E1A1B', strokeWidth: '2.1', strokeLinecap: 'round' }),
      h('path', { d: 'M55 65 Q62 71 69 65 Z', fill: '#FFFFFF', stroke: '#1E1A1B', strokeWidth: '1.6' }),
      h('circle', { cx: '146', cy: '58', r: '32', fill: '#E0F2FE', stroke: '#0284C7', strokeWidth: '2.4' }),
      h('path', { d: 'M124 48 Q138 40 150 52 Q160 60 172 48', fill: 'none', stroke: '#10B981', strokeWidth: '7', strokeLinecap: 'round' }),
      h('path', { d: 'M126 70 Q144 64 166 74', fill: 'none', stroke: '#10B981', strokeWidth: '6', strokeLinecap: 'round' }),
      h('circle', { cx: '166', cy: '94', r: '18', fill: '#FEF3C7', stroke: '#D97706', strokeWidth: '2.4' }),
      h('text', { x: '166', y: '98', textAnchor: 'middle', fontSize: '10.5', fontWeight: '900', fill: '#92400E' }, cur)
    );
  }
  if (pageId === 'contraception') {
    return h(
      'svg',
      { viewBox: '0 0 220 130', className: 'w-48 h-28 mx-auto select-none', 'aria-hidden': 'true' },
      h('circle', { cx: '110', cy: '76', r: '46', fill: '#FDF2F8', stroke: '#CF366C', strokeWidth: '2.2' }),
      h('ellipse', { cx: '110', cy: '64', rx: '26', ry: '28', fill: '#0D9488' }),
      h('path', { d: 'M80 116 C83 92, 95 88, 110 88 C125 88, 137 92, 140 116 Z', fill: '#6D28D9' }),
      h('ellipse', { cx: '110', cy: '65', rx: '18', ry: '20', fill: '#BC8058' }),
      h('circle', { cx: '103', cy: '63', r: '2.4', fill: '#1E1A1B' }),
      h('circle', { cx: '117', cy: '63', r: '2.4', fill: '#1E1A1B' }),
      h('path', { d: 'M104 73 Q110 77 116 73', fill: 'none', stroke: '#1E1A1B', strokeWidth: '2', strokeLinecap: 'round' }),
      h('circle', { cx: '42', cy: '42', r: '24', fill: '#FFFFFF', stroke: '#9F133A', strokeWidth: '2' }),
      h('circle', { cx: '42', cy: '42', r: '11', fill: 'none', stroke: '#0284C7', strokeWidth: '4.5' }),
      h('circle', { cx: '178', cy: '42', r: '24', fill: '#FFFFFF', stroke: '#9F133A', strokeWidth: '2' }),
      h('rect', { x: '164', y: '32', width: '28', height: '20', rx: '4', fill: '#FCE7F3', stroke: '#CF366C', strokeWidth: '1.8' }),
      h('circle', { cx: '171', cy: '39', r: '2.5', fill: '#CF366C' }),
      h('circle', { cx: '178', cy: '39', r: '2.5', fill: '#CF366C' }),
      h('circle', { cx: '185', cy: '39', r: '2.5', fill: '#CF366C' }),
      h('circle', { cx: '171', cy: '46', r: '2.5', fill: '#CF366C' }),
      h('circle', { cx: '178', cy: '46', r: '2.5', fill: '#CF366C' }),
      h('circle', { cx: '185', cy: '46', r: '2.5', fill: '#FACC15' }),
      h('circle', { cx: '110', cy: '20', r: '16', fill: '#FFFFFF', stroke: '#0D9488', strokeWidth: '2' }),
      h('line', { x1: '101', y1: '15', x2: '119', y2: '15', stroke: '#0D9488', strokeWidth: '3.2', strokeLinecap: 'round' }),
      h('line', { x1: '110', y1: '15', x2: '110', y2: '27', stroke: '#D97706', strokeWidth: '3.2', strokeLinecap: 'round' })
    );
  }
  if (pageId === 'kids') {
    return h(
      'svg',
      { viewBox: '0 0 220 126', className: 'w-48 h-28 mx-auto select-none', 'aria-hidden': 'true' },
      h('circle', { cx: '56', cy: '64', r: '46', fill: '#FFF4DC', stroke: '#F472B6', strokeWidth: '2.2' }),
      h('circle', { cx: '56', cy: '48', r: '20', fill: '#1E1418' }),
      h('path', { d: 'M28 104 C30 82, 42 78, 56 78 C70 78, 82 82, 84 104 Z', fill: '#CF366C' }),
      h('ellipse', { cx: '56', cy: '54', rx: '16', ry: '18', fill: '#8D5534' }),
      h('path', { d: 'M47 52 Q51 48 55 52 M57 52 Q61 48 65 52', fill: 'none', stroke: '#1E1A1B', strokeWidth: '2', strokeLinecap: 'round' }),
      h('path', { d: 'M50 61 Q56 66 62 61', fill: 'none', stroke: '#1E1A1B', strokeWidth: '2', strokeLinecap: 'round' }),
      h('rect', { x: '68', y: '80', width: '18', height: '22', rx: '3', fill: '#FEF3C7', stroke: '#92400E', strokeWidth: '1.8' }),
      h('circle', { cx: '164', cy: '64', r: '46', fill: '#FFF7ED', stroke: '#EA580C', strokeWidth: '2.2' }),
      h('ellipse', { cx: '158', cy: '48', rx: '20', ry: '22', fill: '#9E143A' }),
      h('path', { d: 'M132 104 C134 82, 145 78, 158 78 C171 78, 182 82, 184 104 Z', fill: '#4E8752' }),
      h('ellipse', { cx: '158', cy: '48', rx: '14', ry: '16', fill: '#D2966E' }),
      h('path', { d: 'M150 47 Q154 44 157 47 M159 47 Q163 44 166 47', fill: 'none', stroke: '#1E1A1B', strokeWidth: '1.8', strokeLinecap: 'round' }),
      h('path', { d: 'M153 55 Q158 59 163 55', fill: 'none', stroke: '#1E1A1B', strokeWidth: '1.8', strokeLinecap: 'round' }),
      h('circle', { cx: '182', cy: '76', r: '11', fill: '#1E1418' }),
      h('circle', { cx: '182', cy: '79', r: '9.5', fill: '#BC8058' }),
      h('path', { d: 'M170 106 C172 92, 177 89, 182 89 C187 89, 192 92, 194 106 Z', fill: '#FACC15' })
    );
  }
  if (pageId === 'work') {
    return h(
      'svg',
      { viewBox: '0 0 210 124', className: 'w-44 h-28 mx-auto select-none', 'aria-hidden': 'true' },
      h('circle', { cx: '68', cy: '64', r: '48', fill: '#ECFDF5', stroke: '#10B981', strokeWidth: '2.2' }),
      h('circle', { cx: '68', cy: '44', r: '22', fill: '#181214' }),
      h('path', { d: 'M38 106 C40 82, 52 78, 68 78 C84 78, 96 82, 98 106 Z', fill: '#0D9488' }),
      h('ellipse', { cx: '68', cy: '54', rx: '18', ry: '20', fill: '#59311B' }),
      h('path', { d: 'M58 52 Q62 48 66 52 M70 52 Q74 48 78 52', fill: 'none', stroke: '#1E1A1B', strokeWidth: '2', strokeLinecap: 'round' }),
      h('path', { d: 'M61 62 Q68 67 75 62 Z', fill: '#FFFFFF', stroke: '#1E1A1B', strokeWidth: '1.6' }),
      h('ellipse', { cx: '154', cy: '96', rx: '28', ry: '9', fill: '#F59E0B', stroke: '#92400E', strokeWidth: '2' }),
      h('ellipse', { cx: '154', cy: '84', rx: '28', ry: '9', fill: '#FBBF24', stroke: '#92400E', strokeWidth: '2' }),
      h('ellipse', { cx: '154', cy: '72', rx: '28', ry: '9', fill: '#FDE68A', stroke: '#92400E', strokeWidth: '2' }),
      h('rect', { x: '122', y: '28', width: '64', height: '28', rx: '14', fill: '#9F133A' }),
      h('text', { x: '154', y: '46', textAnchor: 'middle', fontSize: '12', fontWeight: '900', fill: '#FFFFFF' }, cur)
    );
  }
  if (pageId === 'saveSelf' || pageId === 'saveKids') {
    const isKids = pageId === 'saveKids';
    const amt = Number(isKids ? data.saveKidsAmount : data.saveSelfAmount) || 0;
    const can = isKids ? data.canSaveKids : data.canSaveSelf;
    const baseInc = Number(data.jobIncome || data.monthlyMoney) || amt * 2 || 100;
    const pct = amt > 0 ? Math.min(95, Math.max(25, Math.round((amt / Math.max(amt, baseInc)) * 100))) : can === 'yes' ? 65 : can === 'sometimes' ? 35 : 14;
    return renderSavingsJarSvg(
      pct,
      trPhrase(isKids ? 'FOR MY KIDS' : 'FOR MYSELF'),
      isKids ? '#F59E0B' : '#10B981',
      amt > 0 ? `${amt} ${cur}` : `${pct}%`,
      isKids ? 'fpJarKids' : 'fpJarSelf'
    );
  }
  // involved / contrib
  const people = [
    { x: 42, skin: '#8D5534', top: '#CF366C' },
    { x: 96, skin: '#BC8058', top: '#2563EB' },
    { x: 150, skin: '#59311B', top: '#D97706' },
    { x: 200, skin: '#D2966E', top: '#0D9488' }
  ];
  return h(
    'svg',
    { viewBox: '0 0 240 116', className: 'w-52 h-24 mx-auto select-none', 'aria-hidden': 'true' },
    ...people.map((p, idx) =>
      h(
        'g',
        { key: idx, transform: `translate(${p.x}, 58)` },
        h('circle', { cx: '0', cy: '0', r: '26', fill: '#FFF4DC', stroke: p.top, strokeWidth: '2.2' }),
        h('path', { d: 'M-16 18 C-14 6, 14 6, 16 18 Z', fill: p.top }),
        h('circle', { cx: '0', cy: '-4', r: '11', fill: p.skin }),
        h('circle', { cx: '-4', cy: '-5', r: '1.6', fill: '#1E1A1B' }),
        h('circle', { cx: '4', cy: '-5', r: '1.6', fill: '#1E1A1B' }),
        h('path', { d: 'M-4 0 Q0 4 4 0', fill: 'none', stroke: '#1E1A1B', strokeWidth: '1.6', strokeLinecap: 'round' })
      )
    ),
    h('path', { d: 'M120 12 C116 6, 108 7, 108 14 C108 20, 120 27, 120 30 C120 27, 132 20, 132 14 C132 7, 124 6, 120 12 Z', fill: '#CF366C' })
  );
}

export default function MyFamilyPlanningHomePage1({
  onBack,
  UserLanguageChoice1 = null,
  lang = 'en',
  t = {},
  speakingId = null,
  speakText = null,
  onShowNearestClinic = null
}) {
  const [data, setData] = useState(loadSavedData);
  const [mode, setMode] = useState('flipbook'); // 'flipbook' | 'passport'
  const [pageIdx, setPageIdx] = useState(0);
  const [translatedMap, setTranslatedMap] = useState({});

  const activeCode =
    (UserLanguageChoice1 && typeof UserLanguageChoice1 === 'object' && UserLanguageChoice1.code) ||
    lang ||
    'en';
  const tlTarget = resolveTranslateTargetCode(activeCode, UserLanguageChoice1);
  const rtl = isRtlLanguage(activeCode, UserLanguageChoice1?.writtenLanguage);

  // Persist user's optional answers privately on device
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }, [data]);

  // Translate 100% of phrases into UserLanguageChoice1 (cached locally + instant Arabic!)
  useEffect(() => {
    if (!tlTarget || tlTarget === 'en') {
      setTranslatedMap({});
      return;
    }
    const cacheKey = `fempowher_mfp_flipbook_i18n_v1_${tlTarget}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === 'object') {
          setTranslatedMap(parsed);
          return;
        }
      }
    } catch (e) {}

    let cancelled = false;
    const payload = ALL_PHRASES.join('\n');
    fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
        tlTarget
      )}&dt=t&q=${encodeURIComponent(payload)}`
    )
      .then((r) => r.json())
      .then((res) => {
        if (cancelled || !res || !Array.isArray(res[0])) return;
        const fullTranslated = res[0].map((seg) => seg[0] || '').join('');
        const lines = fullTranslated.split('\n');
        const mapObj = {};
        ALL_PHRASES.forEach((orig, idx) => {
          if (lines[idx] && lines[idx].trim()) {
            mapObj[orig] = lines[idx].trim();
          }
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
  }, [tlTarget]);

  const trPhrase = (phrase) => {
    if (!phrase) return '';
    if (tlTarget === 'en' && activeCode === 'en') return phrase;
    if (translatedMap && translatedMap[phrase]) return translatedMap[phrase];
    if (tlTarget === 'ar' && INSTANT_AR[phrase]) return INSTANT_AR[phrase];
    return phrase;
  };

  const hasKidsBool = data.hasKids === 'yes' || data.hasKids === 'pregnant';

  const pages = useMemo(() => {
    const list = [
      { id: 'about', short: trPhrase('About Me') },
      { id: 'contraception', short: trPhrase('Protection') },
      { id: 'kids', short: trPhrase('Children') },
      { id: 'work', short: trPhrase('Work & Living') },
      { id: 'saveSelf', short: trPhrase('My Savings') }
    ];
    if (hasKidsBool) {
      list.push({ id: 'saveKids', short: trPhrase('Kids Savings') });
    }
    list.push({ id: 'involved', short: trPhrase('Who Lives With Me') });
    if (data.hasPartnerOrFamily !== 'no') {
      list.push({ id: 'contrib', short: trPhrase('Shared Finances') });
    }
    return list;
  }, [hasKidsBool, data.hasPartnerOrFamily, tlTarget, translatedMap]);

  const safeIdx = Math.min(pageIdx, Math.max(0, pages.length - 1));
  const curPage = pages[safeIdx];

  const updateField = (field, val) => setData((prev) => ({ ...prev, [field]: val }));
  const toggleArrayField = (field, item) =>
    setData((prev) => {
      const list = Array.isArray(prev[field]) ? prev[field] : [];
      const exists = list.includes(item);
      return { ...prev, [field]: exists ? list.filter((x) => x !== item) : [...list, item] };
    });

  const handleNationChange = (val) => {
    const found = NATION_CURRENCY_LIST.find((n) => n.nation === val);
    setData((prev) => ({
      ...prev,
      nation: val,
      currency: found && found.currency ? found.currency : prev.currency
    }));
  };

  const triggerSpeak = (id, text) => {
    if (typeof speakText === 'function') {
      speakText(id, text, activeCode);
      return;
    }
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = activeCode || 'en';
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  };

  const renderAudioBtn = (id, text, compact = false) => {
    const isSpeaking = speakingId === id;
    return h(
      'button',
      {
        type: 'button',
        onClick: (e) => {
          e.stopPropagation();
          triggerSpeak(id, text);
        },
        className: compact
          ? 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer transition hover:opacity-90 shrink-0'
          : 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition hover:opacity-90 shadow-sm shrink-0',
        style: compact
          ? { backgroundColor: '#FCE7F3', color: '#9F133A', border: '1.5px solid #CF366C' }
          : { backgroundColor: '#9F133A', color: '#FFFFFF' }
      },
      renderSpeakerSvg(compact ? '#9F133A' : '#FFFFFF', compact ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'),
      h('span', null, isSpeaking ? trPhrase('Stop') : trPhrase(compact ? 'Listen' : 'Hear This Page'))
    );
  };

  const renderCurrencyInput = (field, placeholder = '0') =>
    h(
      'div',
      {
        className: 'flex items-center rounded-2xl overflow-hidden border-2 bg-white max-w-xs',
        style: { borderColor: '#CF366C' }
      },
      h('input', {
        type: 'number',
        min: '0',
        inputMode: 'decimal',
        value: data[field] || '',
        placeholder,
        onChange: (e) => updateField(field, e.target.value),
        className: 'w-full px-3.5 py-2.5 text-sm font-extrabold outline-none bg-white',
        style: { color: '#3B1220' }
      }),
      h(
        'span',
        {
          className: 'px-3.5 py-2.5 text-xs font-black shrink-0',
          style: { backgroundColor: '#FCE7F3', color: '#9F133A' }
        },
        data.currency || 'USD'
      )
    );

  const countAnswered = () => {
    let c = 0;
    if (data.age) c++;
    if (data.nation) c++;
    if (data.usesContraception) c++;
    if (data.hasKids) c++;
    if (data.hasJob) c++;
    if (data.monthlyMoney || data.jobIncome) c++;
    if (data.canSaveSelf) c++;
    if (hasKidsBool && data.canSaveKids) c++;
    if (data.hasPartnerOrFamily) c++;
    if (data.partnerContributes) c++;
    return c;
  };

  const renderFlipPageBody = () => {
    const id = curPage.id;

    if (id === 'about') {
      const ages = [trPhrase('Under 15'), ...Array.from({ length: 50 }, (_, i) => String(i + 15)), '65+'];
      return h(
        'div',
        { className: 'space-y-4' },
        h(
          'div',
          { className: 'text-center space-y-2' },
          renderFlipbookSceneSvg('about', data, trPhrase),
          h('h2', { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } }, trPhrase('A Little About You (Simple Dropdowns)')),
          h('p', { className: 'text-xs sm:text-sm max-w-xl mx-auto', style: { color: '#5B2A3A' } }, trPhrase('Pick any you like — or skip any dropdown. Your currency will automatically show on your money pages.')),
          h('div', { className: 'flex justify-center' }, renderAudioBtn('mfp-p1', `${trPhrase('A Little About You (Simple Dropdowns)')}. ${trPhrase('Pick any you like — or skip any dropdown. Your currency will automatically show on your money pages.')}`))
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1' },
          h(
            'label',
            { className: 'block p-3.5 rounded-2xl border-2 bg-white space-y-1.5', style: { borderColor: '#FBCFE8' } },
            h('span', { className: 'text-xs font-black', style: { color: '#9F133A' } }, trPhrase('Your age:')),
            h(
              'select',
              {
                value: data.age,
                onChange: (e) => updateField('age', e.target.value),
                className: 'w-full p-2.5 rounded-xl border text-sm font-bold bg-[#FFFDF9]',
                style: { borderColor: '#F472B6', color: '#3B1220' }
              },
              h('option', { value: '' }, trPhrase('Skip / Prefer not to say')),
              ...ages.map((a) => h('option', { key: a, value: a }, a))
            )
          ),
          h(
            'label',
            { className: 'block p-3.5 rounded-2xl border-2 bg-white space-y-1.5', style: { borderColor: '#FBCFE8' } },
            h('span', { className: 'text-xs font-black', style: { color: '#9F133A' } }, trPhrase('Your nation:')),
            h(
              'select',
              {
                value: data.nation,
                onChange: (e) => handleNationChange(e.target.value),
                className: 'w-full p-2.5 rounded-xl border text-sm font-bold bg-[#FFFDF9]',
                style: { borderColor: '#F472B6', color: '#3B1220' }
              },
              h('option', { value: '' }, trPhrase('Skip / Prefer not to say')),
              ...NATION_CURRENCY_LIST.map((n) => h('option', { key: n.nation, value: n.nation }, n.nation))
            )
          ),
          h(
            'label',
            { className: 'block p-3.5 rounded-2xl border-2 bg-white space-y-1.5', style: { borderColor: '#FBCFE8' } },
            h('span', { className: 'text-xs font-black', style: { color: '#9F133A' } }, trPhrase('Your currency:')),
            h(
              'select',
              {
                value: data.currency,
                onChange: (e) => updateField('currency', e.target.value),
                className: 'w-full p-2.5 rounded-xl border text-sm font-bold bg-[#FFFDF9]',
                style: { borderColor: '#F472B6', color: '#3B1220' }
              },
              ...CURRENCIES.map((c) => h('option', { key: c.code, value: c.code }, c.label))
            )
          )
        )
      );
    }

    if (id === 'contraception') {
      const types = [
        'Birth Control Pills',
        'IUD (Copper or Hormonal)',
        'Arm Implant',
        '3-Month Injection',
        'Condoms (External or Internal)',
        'Vaginal Ring or Patch',
        'Emergency Contraception',
        'Natural / Cycle / Breastfeeding (LAM)',
        'Permanent Method'
      ];
      return h(
        'div',
        { className: 'space-y-4' },
        h(
          'div',
          { className: 'text-center space-y-2' },
          renderFlipbookSceneSvg('contraception', data, trPhrase),
          h('h2', { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } }, trPhrase('Do you use contraception (birth control)?')),
          h('p', { className: 'text-xs sm:text-sm max-w-xl mx-auto', style: { color: '#5B2A3A' } }, trPhrase('There is zero judgment here — whether you use a method now, do not, or are just learning.')),
          h('div', { className: 'flex justify-center' }, renderAudioBtn('mfp-p2', `${trPhrase('Do you use contraception (birth control)?')}. ${trPhrase('There is zero judgment here — whether you use a method now, do not, or are just learning.')}`))
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-3 gap-2.5' },
          ...[['yes', 'Yes'], ['no', 'No'], ['thinking', 'Not right now / Thinking about it']].map(([val, lbl]) => {
            const on = data.usesContraception === val;
            return h(
              'button',
              {
                key: val,
                type: 'button',
                onClick: () => updateField('usesContraception', val),
                className: 'p-3.5 rounded-2xl border-2 text-sm font-extrabold cursor-pointer transition flex items-center justify-center gap-2',
                style: {
                  backgroundColor: on ? '#9F133A' : '#FFFFFF',
                  color: on ? '#FFFFFF' : '#5B0A23',
                  borderColor: on ? '#9F133A' : '#FBCFE8'
                }
              },
              on && renderCheckSvg('#FFFFFF'),
              h('span', null, trPhrase(lbl))
            );
          })
        ),
        data.usesContraception === 'yes' &&
          h(
            'div',
            { className: 'p-4 rounded-2xl border-2 space-y-3', style: { backgroundColor: '#FFF5F8', borderColor: '#F472B6' } },
            h('div', { className: 'text-xs font-black', style: { color: '#9F133A' } }, trPhrase('If yes, which type(s) do you use?')),
            h(
              'div',
              { className: 'flex flex-wrap gap-2' },
              ...types.map((tp) => {
                const on = data.contraceptionTypes.includes(tp);
                return h(
                  'button',
                  {
                    key: tp,
                    type: 'button',
                    onClick: () => toggleArrayField('contraceptionTypes', tp),
                    className: 'px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer border transition',
                    style: {
                      backgroundColor: on ? '#CF366C' : '#FFFFFF',
                      color: on ? '#FFFFFF' : '#3B1220',
                      borderColor: on ? '#CF366C' : '#F472B6'
                    }
                  },
                  trPhrase(tp)
                );
              })
            ),
            h('input', {
              type: 'text',
              value: data.contraceptionOther,
              onChange: (e) => updateField('contraceptionOther', e.target.value),
              placeholder: trPhrase('Or write in another method...'),
              className: 'w-full px-3.5 py-2 rounded-xl border text-xs font-semibold bg-white',
              style: { borderColor: '#FBCFE8', color: '#3B1220' }
            })
          )
      );
    }

    if (id === 'kids') {
      const nums = ['1', '2', '3', '4', '5', '6', '7', '8+'];
      return h(
        'div',
        { className: 'space-y-4' },
        h(
          'div',
          { className: 'text-center space-y-2' },
          renderFlipbookSceneSvg('kids', data, trPhrase),
          h('h2', { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } }, trPhrase('Do you have kids?')),
          h('p', { className: 'text-xs sm:text-sm max-w-xl mx-auto', style: { color: '#5B2A3A' } }, trPhrase('This space is built for you whether you have zero children, one child, or a big family of four or more.')),
          h('div', { className: 'flex justify-center' }, renderAudioBtn('mfp-p3', `${trPhrase('Do you have kids?')}. ${trPhrase('This space is built for you whether you have zero children, one child, or a big family of four or more.')}`))
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-3 gap-2.5' },
          ...[['no', 'No'], ['yes', 'Yes'], ['pregnant', 'Currently pregnant']].map(([val, lbl]) => {
            const on = data.hasKids === val;
            return h(
              'button',
              {
                key: val,
                type: 'button',
                onClick: () => updateField('hasKids', val),
                className: 'p-3.5 rounded-2xl border-2 text-sm font-extrabold cursor-pointer transition flex items-center justify-center gap-2',
                style: {
                  backgroundColor: on ? '#9F133A' : '#FFFFFF',
                  color: on ? '#FFFFFF' : '#5B0A23',
                  borderColor: on ? '#9F133A' : '#FBCFE8'
                }
              },
              on && renderCheckSvg('#FFFFFF'),
              h('span', null, trPhrase(lbl))
            );
          })
        ),
        data.hasKids === 'yes' &&
          h(
            'div',
            { className: 'p-4 rounded-2xl border-2 space-y-3', style: { backgroundColor: '#FFF7ED', borderColor: '#FDBA74' } },
            h('div', { className: 'text-xs font-black', style: { color: '#9A3412' } }, trPhrase('If yes, how many children do you have?')),
            h(
              'div',
              { className: 'flex flex-wrap gap-2' },
              ...nums.map((n) => {
                const on = data.kidsCount === n;
                return h(
                  'button',
                  {
                    key: n,
                    type: 'button',
                    onClick: () => updateField('kidsCount', n),
                    className: 'w-11 h-11 rounded-2xl text-sm font-black cursor-pointer border-2 transition',
                    style: {
                      backgroundColor: on ? '#EA580C' : '#FFFFFF',
                      color: on ? '#FFFFFF' : '#7C2D12',
                      borderColor: on ? '#EA580C' : '#FDBA74'
                    }
                  },
                  n
                );
              })
            ),
            h(
              'div',
              { className: 'flex items-center gap-2' },
              h('span', { className: 'text-xs font-bold', style: { color: '#9A3412' } }, trPhrase('Or type exact number:')),
              h('input', {
                type: 'number',
                min: '1',
                max: '20',
                value: nums.includes(data.kidsCount) ? '' : data.kidsCount,
                onChange: (e) => updateField('kidsCount', e.target.value),
                className: 'w-20 px-2.5 py-1.5 rounded-xl border text-xs font-extrabold bg-white',
                style: { borderColor: '#FDBA74', color: '#3B1220' }
              })
            )
          )
      );
    }

    if (id === 'work') {
      const livingOpts = [
        'Partner / husband income',
        'Family or relatives help',
        'NGO / Humanitarian aid or vouchers',
        'Small work (selling, sewing, cooking, farming)',
        'Student / scholarship / stipend',
        'Community or neighbor help',
        'Finding it hard to get by right now'
      ];
      return h(
        'div',
        { className: 'space-y-4' },
        h(
          'div',
          { className: 'text-center space-y-2' },
          renderFlipbookSceneSvg('work', data, trPhrase),
          h('h2', { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } }, trPhrase('Do you have a job?')),
          h('p', { className: 'text-xs sm:text-sm max-w-xl mx-auto', style: { color: '#5B2A3A' } }, trPhrase('Every way of surviving and caring for yourself matters — formal job, home work, aid, or family support.')),
          h('div', { className: 'flex justify-center' }, renderAudioBtn('mfp-p4', `${trPhrase('Do you have a job?')}. ${trPhrase('Every way of surviving and caring for yourself matters — formal job, home work, aid, or family support.')}`))
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' },
          ...[['yes', 'Yes, I have a job'], ['no', 'No, I do not have a formal job']].map(([val, lbl]) => {
            const on = data.hasJob === val;
            return h(
              'button',
              {
                key: val,
                type: 'button',
                onClick: () => updateField('hasJob', val),
                className: 'p-3.5 rounded-2xl border-2 text-sm font-extrabold cursor-pointer transition flex items-center justify-center gap-2',
                style: {
                  backgroundColor: on ? '#9F133A' : '#FFFFFF',
                  color: on ? '#FFFFFF' : '#5B0A23',
                  borderColor: on ? '#9F133A' : '#FBCFE8'
                }
              },
              on && renderCheckSvg('#FFFFFF'),
              h('span', null, trPhrase(lbl))
            );
          })
        ),
        data.hasJob === 'yes' &&
          h(
            'div',
            { className: 'p-4 rounded-2xl border-2 space-y-3', style: { backgroundColor: '#ECFDF5', borderColor: '#6EE7B7' } },
            h('div', { className: 'text-xs font-black', style: { color: '#065F46' } }, trPhrase('What is your monthly income?')),
            renderCurrencyInput('jobIncome', '0'),
            h('input', {
              type: 'text',
              value: data.jobKind,
              onChange: (e) => updateField('jobKind', e.target.value),
              placeholder: trPhrase('What kind of work do you do? (optional)'),
              className: 'w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold bg-white',
              style: { borderColor: '#A7F3D0', color: '#3B1220' }
            })
          ),
        data.hasJob === 'no' &&
          h(
            'div',
            { className: 'p-4 rounded-2xl border-2 space-y-3', style: { backgroundColor: '#FFFDF7', borderColor: '#FDE68A' } },
            h(
              'div',
              { className: 'text-xs font-black', style: { color: '#92400E' } },
              trPhrase(hasKidsBool ? 'How do you make a living for yourself and your family?' : 'How do you make a living for yourself?')
            ),
            h(
              'div',
              { className: 'flex flex-wrap gap-1.5' },
              ...livingOpts.map((opt) => {
                const on = data.livingWays.includes(opt);
                return h(
                  'button',
                  {
                    key: opt,
                    type: 'button',
                    onClick: () => toggleArrayField('livingWays', opt),
                    className: 'px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border',
                    style: {
                      backgroundColor: on ? '#D97706' : '#FFFFFF',
                      color: on ? '#FFFFFF' : '#78350F',
                      borderColor: on ? '#D97706' : '#FCD34D'
                    }
                  },
                  trPhrase(opt)
                );
              })
            ),
            h('textarea', {
              rows: 2,
              value: data.livingOther,
              onChange: (e) => updateField('livingOther', e.target.value),
              placeholder: trPhrase('Write in your own words how you make a living...'),
              className: 'w-full px-3.5 py-2 rounded-xl border text-xs font-semibold bg-white',
              style: { borderColor: '#FCD34D', color: '#3B1220' }
            }),
            h(
              'div',
              { className: 'pt-1 space-y-2' },
              h('div', { className: 'text-xs font-black', style: { color: '#92400E' } }, trPhrase('About how much money may you get in a month?')),
              renderCurrencyInput('monthlyMoney', '0'),
              h(
                'label',
                { className: 'inline-flex items-center gap-2 text-xs font-semibold cursor-pointer', style: { color: '#78350F' } },
                h('input', {
                  type: 'checkbox',
                  checked: !!data.monthlyVaries,
                  onChange: (e) => updateField('monthlyVaries', e.target.checked),
                  className: 'rounded'
                }),
                h('span', null, trPhrase('It changes every month / hard to know exact amount'))
              )
            )
          )
      );
    }

    if (id === 'saveSelf' || id === 'saveKids') {
      const isKids = id === 'saveKids';
      const fieldCan = isKids ? 'canSaveKids' : 'canSaveSelf';
      const fieldAmt = isKids ? 'saveKidsAmount' : 'saveSelfAmount';
      const fieldGoal = isKids ? 'saveKidsGoal' : 'saveSelfGoal';
      const qTitle = isKids ? 'Are you able to save for your children?' : 'Are you able to save for yourself?';
      const qSub = isKids
        ? 'Shown because you shared that you have children (or are expecting). Skip anytime if you prefer.'
        : 'Even if saving feels impossible right now, you are not alone — and you can still record your wishes here.';
      const qAmt = isKids
        ? 'If yes, how much can you save for your children each month?'
        : 'If yes, how much can you save for yourself each month?';
      const qGoal = isKids
        ? 'What are you saving for? (optional — school, food, clinic, clothes)'
        : 'What do you wish to save toward? (optional — safety fund, school, business)';
      const activeBg = isKids ? '#D97706' : '#059669';
      const softBg = isKids ? '#FFFBEB' : '#ECFDF5';
      const softBorder = isKids ? '#FCD34D' : '#6EE7B7';
      const textDark = isKids ? '#92400E' : '#065F46';

      return h(
        'div',
        { className: 'space-y-4' },
        h(
          'div',
          { className: 'text-center space-y-2' },
          renderFlipbookSceneSvg(id, data, trPhrase),
          h('h2', { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } }, trPhrase(qTitle)),
          h('p', { className: 'text-xs sm:text-sm max-w-xl mx-auto', style: { color: '#5B2A3A' } }, trPhrase(qSub)),
          h('div', { className: 'flex justify-center' }, renderAudioBtn(`mfp-${id}`, `${trPhrase(qTitle)}. ${trPhrase(qSub)}`))
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-3 gap-2.5' },
          ...[['yes', 'Yes'], ['sometimes', 'Sometimes / A little'], ['no', 'No']].map(([val, lbl]) => {
            const on = data[fieldCan] === val;
            return h(
              'button',
              {
                key: val,
                type: 'button',
                onClick: () => updateField(fieldCan, val),
                className: 'p-3.5 rounded-2xl border-2 text-sm font-extrabold cursor-pointer transition flex items-center justify-center gap-2',
                style: {
                  backgroundColor: on ? activeBg : '#FFFFFF',
                  color: on ? '#FFFFFF' : textDark,
                  borderColor: on ? activeBg : softBorder
                }
              },
              on && renderCheckSvg('#FFFFFF'),
              h('span', null, trPhrase(lbl))
            );
          })
        ),
        (data[fieldCan] === 'yes' || data[fieldCan] === 'sometimes') &&
          h(
            'div',
            { className: 'p-4 rounded-2xl border-2 space-y-3', style: { backgroundColor: softBg, borderColor: softBorder } },
            h('div', { className: 'text-xs font-black', style: { color: textDark } }, trPhrase(qAmt)),
            renderCurrencyInput(fieldAmt, '0'),
            h('input', {
              type: 'text',
              value: data[fieldGoal],
              onChange: (e) => updateField(fieldGoal, e.target.value),
              placeholder: trPhrase(qGoal),
              className: 'w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold bg-white',
              style: { borderColor: softBorder, color: '#3B1220' }
            })
          )
      );
    }

    if (id === 'involved') {
      const whoOpts = ['Partner / Husband', 'Mother', 'Father', 'Grandmother / Elder', 'Sister / Brother', 'In-laws', 'Trusted Friend / Roommate'];
      const qTitle = hasKidsBool
        ? 'Do you have a partner or family member(s) currently involved or living with you and your kids?'
        : 'Do you have a partner or family member(s) currently involved or living with you?';
      return h(
        'div',
        { className: 'space-y-4' },
        h(
          'div',
          { className: 'text-center space-y-2' },
          renderFlipbookSceneSvg('involved', data, trPhrase),
          h('h2', { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } }, trPhrase(qTitle)),
          h('p', { className: 'text-xs sm:text-sm max-w-xl mx-auto', style: { color: '#5B2A3A' } }, trPhrase('You can tap who is around you or write it in your own words.')),
          h('div', { className: 'flex justify-center' }, renderAudioBtn('mfp-p7', `${trPhrase(qTitle)}. ${trPhrase('You can tap who is around you or write it in your own words.')}`))
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' },
          ...[['yes', 'Yes'], ['no', 'No, I am on my own right now']].map(([val, lbl]) => {
            const on = data.hasPartnerOrFamily === val;
            return h(
              'button',
              {
                key: val,
                type: 'button',
                onClick: () => updateField('hasPartnerOrFamily', val),
                className: 'p-3.5 rounded-2xl border-2 text-sm font-extrabold cursor-pointer transition flex items-center justify-center gap-2',
                style: {
                  backgroundColor: on ? '#9F133A' : '#FFFFFF',
                  color: on ? '#FFFFFF' : '#5B0A23',
                  borderColor: on ? '#9F133A' : '#FBCFE8'
                }
              },
              on && renderCheckSvg('#FFFFFF'),
              h('span', null, trPhrase(lbl))
            );
          })
        ),
        data.hasPartnerOrFamily === 'yes' &&
          h(
            'div',
            { className: 'p-4 rounded-2xl border-2 space-y-3', style: { backgroundColor: '#FFF5F8', borderColor: '#F472B6' } },
            h('div', { className: 'text-xs font-black', style: { color: '#9F133A' } }, trPhrase('Who is involved or living with you? (tap any or write in):')),
            h(
              'div',
              { className: 'flex flex-wrap gap-1.5' },
              ...whoOpts.map((w) => {
                const on = data.involvedWho.includes(w);
                return h(
                  'button',
                  {
                    key: w,
                    type: 'button',
                    onClick: () => toggleArrayField('involvedWho', w),
                    className: 'px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border',
                    style: {
                      backgroundColor: on ? '#CF366C' : '#FFFFFF',
                      color: on ? '#FFFFFF' : '#3B1220',
                      borderColor: on ? '#CF366C' : '#F472B6'
                    }
                  },
                  trPhrase(w)
                );
              })
            ),
            h('input', {
              type: 'text',
              value: data.involvedOther,
              onChange: (e) => updateField('involvedOther', e.target.value),
              placeholder: trPhrase('Or write in who lives with or helps you...'),
              className: 'w-full px-3.5 py-2 rounded-xl border text-xs font-semibold bg-white',
              style: { borderColor: '#FBCFE8', color: '#3B1220' }
            })
          )
      );
    }

    // Financial contribution page
    const cOpts = ['Rent / Shelter', 'Food & Water', 'School / Childcare', 'Clinic & Medicine', 'Monthly Cash'];
    const qTitle8 = hasKidsBool
      ? 'Does that partner or family member(s) contribute to your finances and your kids’?'
      : 'Does that partner or family member(s) contribute to your finances?';
    return h(
      'div',
      { className: 'space-y-4' },
      h(
        'div',
        { className: 'text-center space-y-2' },
        renderFlipbookSceneSvg('contrib', data, trPhrase),
        h('h2', { className: 'text-xl sm:text-2xl font-black', style: { color: '#9F133A' } }, trPhrase(qTitle8)),
        h('p', { className: 'text-xs sm:text-sm max-w-xl mx-auto', style: { color: '#5B2A3A' } }, trPhrase('Knowing who shares costs helps your passport build realistic meters for you.')),
        h('div', { className: 'flex justify-center' }, renderAudioBtn('mfp-p8', `${trPhrase(qTitle8)}. ${trPhrase('Knowing who shares costs helps your passport build realistic meters for you.')}`))
      ),
      h(
        'div',
        { className: 'grid grid-cols-1 sm:grid-cols-3 gap-2.5' },
        ...[['yes', 'Yes, regularly'], ['sometimes', 'Sometimes / A little'], ['no', 'No']].map(([val, lbl]) => {
          const on = data.partnerContributes === val;
          return h(
            'button',
            {
              key: val,
              type: 'button',
              onClick: () => updateField('partnerContributes', val),
              className: 'p-3.5 rounded-2xl border-2 text-sm font-extrabold cursor-pointer transition flex items-center justify-center gap-2',
              style: {
                backgroundColor: on ? '#0F766E' : '#FFFFFF',
                color: on ? '#FFFFFF' : '#115E59',
                borderColor: on ? '#0F766E' : '#99F6E4'
              }
            },
            on && renderCheckSvg('#FFFFFF'),
            h('span', null, trPhrase(lbl))
          );
        })
      ),
      (data.partnerContributes === 'yes' || data.partnerContributes === 'sometimes') &&
        h(
          'div',
          { className: 'p-4 rounded-2xl border-2 space-y-3', style: { backgroundColor: '#F0FDFA', borderColor: '#5EEAD4' } },
          h('div', { className: 'text-xs font-black', style: { color: '#0F766E' } }, trPhrase('About how much do they contribute each month? (optional)')),
          renderCurrencyInput('contribAmount', '0'),
          h('div', { className: 'text-xs font-black pt-1', style: { color: '#0F766E' } }, trPhrase('What do they help cover? (optional):')),
          h(
            'div',
            { className: 'flex flex-wrap gap-1.5' },
            ...cOpts.map((c) => {
              const on = data.contribFor.includes(c);
              return h(
                'button',
                {
                  key: c,
                  type: 'button',
                  onClick: () => toggleArrayField('contribFor', c),
                  className: 'px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border',
                  style: {
                    backgroundColor: on ? '#0F766E' : '#FFFFFF',
                    color: on ? '#FFFFFF' : '#115E59',
                    borderColor: on ? '#0F766E' : '#99F6E4'
                  }
                },
                trPhrase(c)
              );
            })
          ),
          h('input', {
            type: 'text',
            value: data.contribNote,
            onChange: (e) => updateField('contribNote', e.target.value),
            placeholder: trPhrase('Write any note about financial help in your own words...'),
            className: 'w-full px-3.5 py-2 rounded-xl border text-xs font-semibold bg-white',
            style: { borderColor: '#99F6E4', color: '#3B1220' }
          })
        )
    );
  };

  const renderPassportView = () => {
    const cur = data.currency || 'USD';
    const monthly = data.hasJob === 'yes' ? data.jobIncome : data.monthlyMoney;
    const fmt = (v) => (v ? `${v} ${cur}` : trPhrase('Skipped / Not entered'));
    const m = data.visibleModules;

    return h(
      'div',
      { className: 'rounded-3xl overflow-hidden border-2 shadow-lg', style: { backgroundColor: '#FFFDF9', borderColor: '#9F133A' } },
      h(
        'div',
        {
          className: 'p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3',
          style: { background: 'linear-gradient(135deg, #9F133A 0%, #CF366C 100%)', color: '#FFFFFF' }
        },
        h(
          'div',
          null,
          h('div', { className: 'text-xs font-bold opacity-90' }, `${countAnswered()} ${trPhrase('questions answered')} • ${cur}`),
          h('h2', { className: 'text-2xl font-black mt-0.5' }, trPhrase('Your Customized Pocket Passport')),
          h('p', { className: 'text-xs opacity-90 mt-1' }, trPhrase('Built only from what you chose to share. Turn pages on or off below, or go back to the flipbook anytime.'))
        ),
        h(
          'div',
          { className: 'flex items-center gap-2 flex-wrap' },
          renderAudioBtn('mfp-passport', `${trPhrase('Your Customized Pocket Passport')}. ${trPhrase('Built only from what you chose to share. Turn pages on or off below, or go back to the flipbook anytime.')}`),
          h(
            'button',
            {
              type: 'button',
              onClick: () => setMode('flipbook'),
              className: 'px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer bg-white',
              style: { color: '#9F133A' }
            },
            trPhrase('Edit My Flipbook Answers')
          )
        )
      ),
      h(
        'div',
        { className: 'p-4 sm:p-6 space-y-5' },
        h(
          'div',
          { className: 'p-3.5 rounded-2xl border', style: { backgroundColor: '#FAF6EE', borderColor: '#DFCEB2' } },
          h('div', { className: 'text-xs font-black mb-2', style: { color: '#9F133A' } }, trPhrase('Customize Which Pages Appear in Your Passport:')),
          h(
            'div',
            { className: 'flex flex-wrap gap-2' },
            ...[
              ['profile', 'My Snapshot'],
              ['money', 'Money & Savings Jars'],
              ['protect', 'My Protection'],
              ['circle', 'My People & Support']
            ].map(([k, lbl]) =>
              h(
                'button',
                {
                  key: k,
                  type: 'button',
                  onClick: () =>
                    setData((prev) => ({
                      ...prev,
                      visibleModules: { ...prev.visibleModules, [k]: !prev.visibleModules[k] }
                    })),
                  className: 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold cursor-pointer border',
                  style: {
                    backgroundColor: m[k] ? '#9F133A' : '#FFFFFF',
                    color: m[k] ? '#FFFFFF' : '#5B2A3A',
                    borderColor: '#CF366C'
                  }
                },
                m[k] && renderCheckSvg('#FFFFFF'),
                h('span', null, trPhrase(lbl))
              )
            )
          )
        ),
        h(
          'div',
          { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
          m.profile &&
            h(
              'div',
              { className: 'p-4 rounded-2xl border-2 bg-white space-y-2', style: { borderColor: '#FBCFE8' } },
              h(
                'div',
                { className: 'flex items-center justify-between' },
                h('span', { className: 'text-sm font-black', style: { color: '#9F133A' } }, trPhrase('My Snapshot')),
                renderAudioBtn('mfp-snap', `${trPhrase('My Snapshot')}. ${data.nation || ''} ${data.age || ''}`, true)
              ),
              h(
                'div',
                { className: 'grid grid-cols-2 gap-2 text-xs' },
                h('div', { className: 'p-2.5 rounded-xl bg-[#FFF5F8]' }, h('div', { className: 'opacity-70' }, trPhrase('Your age:')), h('div', { className: 'font-black' }, data.age || trPhrase('Skipped / Not entered'))),
                h('div', { className: 'p-2.5 rounded-xl bg-[#FFF5F8]' }, h('div', { className: 'opacity-70' }, trPhrase('Your nation:')), h('div', { className: 'font-black' }, data.nation || trPhrase('Skipped / Not entered'))),
                h('div', { className: 'p-2.5 rounded-xl bg-[#FFF5F8]' }, h('div', { className: 'opacity-70' }, trPhrase('Your currency:')), h('div', { className: 'font-black' }, cur)),
                h(
                  'div',
                  { className: 'p-2.5 rounded-xl bg-[#FFF5F8]' },
                  h('div', { className: 'opacity-70' }, trPhrase('Children')),
                  h(
                    'div',
                    { className: 'font-black' },
                    data.hasKids === 'yes'
                      ? `${trPhrase('Yes')} (${data.kidsCount || '?'})`
                      : data.hasKids === 'no'
                        ? trPhrase('No')
                        : data.hasKids === 'pregnant'
                          ? trPhrase('Currently pregnant')
                          : trPhrase('Skipped / Not entered')
                  )
                )
              )
            ),
          m.money &&
            h(
              'div',
              { className: 'p-4 rounded-2xl border-2 bg-white space-y-3', style: { borderColor: '#A7F3D0' } },
              h(
                'div',
                { className: 'flex items-center justify-between' },
                h('span', { className: 'text-sm font-black', style: { color: '#065F46' } }, trPhrase('Money & Savings Jars')),
                renderAudioBtn('mfp-money', `${trPhrase('Monthly Money')}: ${fmt(monthly)}. ${trPhrase('Saving for Myself')}: ${fmt(data.saveSelfAmount)}.`, true)
              ),
              h(
                'div',
                { className: `grid grid-cols-2 ${hasKidsBool ? 'sm:grid-cols-3' : ''} gap-2 text-center` },
                renderSavingsJarSvg(monthly ? 72 : 16, trPhrase('MONTHLY'), '#0284C7', monthly ? `${monthly} ${cur}` : '--', 'pJarM'),
                renderSavingsJarSvg(data.saveSelfAmount ? 65 : 16, trPhrase('FOR MYSELF'), '#10B981', data.saveSelfAmount ? `${data.saveSelfAmount} ${cur}` : '--', 'pJarS'),
                hasKidsBool &&
                  renderSavingsJarSvg(data.saveKidsAmount ? 60 : 16, trPhrase('FOR MY KIDS'), '#F59E0B', data.saveKidsAmount ? `${data.saveKidsAmount} ${cur}` : '--', 'pJarK')
              ),
              data.livingOther &&
                h('div', { className: 'text-xs p-2 rounded-xl bg-amber-50 text-amber-950' }, h('strong', null, `${trPhrase('Work & Living')}: `), data.livingOther)
            ),
          m.protect &&
            h(
              'div',
              { className: 'p-4 rounded-2xl border-2 bg-white space-y-2', style: { borderColor: '#DDD6FE' } },
              h(
                'div',
                { className: 'flex items-center justify-between' },
                h('span', { className: 'text-sm font-black', style: { color: '#6D28D9' } }, trPhrase('My Protection')),
                renderAudioBtn('mfp-prot', `${trPhrase('My Protection')}. ${data.contraceptionTypes.map(trPhrase).join(', ') || trPhrase('Skipped / Not entered')}`, true)
              ),
              h(
                'div',
                { className: 'text-xs font-bold', style: { color: '#3B1220' } },
                data.usesContraception === 'yes'
                  ? [...data.contraceptionTypes.map(trPhrase), ...(data.contraceptionOther ? [data.contraceptionOther] : [])].join(' • ') || trPhrase('Yes')
                  : data.usesContraception === 'no'
                    ? trPhrase('No')
                    : data.usesContraception === 'thinking'
                      ? trPhrase('Not right now / Thinking about it')
                      : trPhrase('Skipped / Not entered')
              )
            ),
          m.circle &&
            h(
              'div',
              { className: 'p-4 rounded-2xl border-2 bg-white space-y-2', style: { borderColor: '#99F6E4' } },
              h(
                'div',
                { className: 'flex items-center justify-between' },
                h('span', { className: 'text-sm font-black', style: { color: '#0F766E' } }, trPhrase('My People & Support')),
                renderAudioBtn('mfp-circ', `${trPhrase('My People & Support')}. ${trPhrase('Partner / Family Help')}: ${fmt(data.contribAmount)}`, true)
              ),
              h(
                'div',
                { className: 'text-xs space-y-1', style: { color: '#134E4A' } },
                h(
                  'div',
                  null,
                  h('strong', null, `${trPhrase('Who Lives With Me')}: `),
                  data.hasPartnerOrFamily === 'yes'
                    ? [...data.involvedWho.map(trPhrase), ...(data.involvedOther ? [data.involvedOther] : [])].join(' • ') || trPhrase('Yes')
                    : data.hasPartnerOrFamily === 'no'
                      ? trPhrase('No, I am on my own right now')
                      : trPhrase('Skipped / Not entered')
                ),
                h(
                  'div',
                  null,
                  h('strong', null, `${trPhrase('Partner / Family Help')}: `),
                  data.partnerContributes
                    ? `${trPhrase(data.partnerContributes === 'yes' ? 'Yes, regularly' : data.partnerContributes === 'sometimes' ? 'Sometimes / A little' : 'No')}${data.contribAmount ? ` — ${data.contribAmount} ${cur}` : ''}`
                    : trPhrase('Skipped / Not entered')
                )
              )
            )
        ),
        typeof onShowNearestClinic === 'function' &&
          h(
            'div',
            { className: 'pt-2 text-center' },
            h(
              'button',
              {
                type: 'button',
                onClick: onShowNearestClinic,
                className: 'px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold text-white cursor-pointer shadow-sm',
                style: { backgroundColor: '#0F766E' }
              },
              trPhrase('Find Nearest Women’s Clinic or Safe Haven on Map')
            )
          )
      )
    );
  };

  return h(
    'div',
    {
      id: 'MyFamilyPlanningHomePage1',
      dir: rtl ? 'rtl' : 'ltr',
      className: 'min-h-full w-full shrink-0 bg-white flex flex-col p-4 sm:p-6 overflow-x-hidden'
    },
    h(
      'div',
      { className: 'max-w-4xl w-full mx-auto space-y-4' },
      renderSubpageBackButton(onBack, t, activeCode),
      h(
        'div',
        { className: 'text-center space-y-1' },
        h(
          'span',
          {
            className: 'inline-block px-3 py-0.5 rounded-full text-[11px] font-extrabold',
            style: { backgroundColor: '#FCE7F3', color: '#9F133A' }
          },
          trPhrase('All Questions Optional • Saved Privately')
        ),
        h(
          'h1',
          { className: 'text-2xl sm:text-3xl font-extrabold', style: { color: '#9F133A' } },
          trPhrase('My Family Planning')
        )
      ),
      mode === 'passport'
        ? renderPassportView()
        : h(
            'div',
            {
              className: 'rounded-3xl overflow-hidden border-2 shadow-lg',
              style: { backgroundColor: '#FFFDF9', borderColor: '#CF366C' }
            },
            // Calm Flipbook Header + Clickable Page Pills
            h(
              'div',
              {
                className: 'p-4 space-y-3',
                style: { background: 'linear-gradient(135deg, #FCE7F3 0%, #FFF4DC 100%)', borderBottom: '2px solid #FBCFE8' }
              },
              h(
                'div',
                { className: 'flex items-center justify-between flex-wrap gap-2' },
                h(
                  'span',
                  { className: 'text-xs font-black', style: { color: '#9F133A' } },
                  `${trPhrase('Page')} ${safeIdx + 1} ${trPhrase('of')} ${pages.length} — ${curPage.short}`
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: () => setMode('passport'),
                    className: 'px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer border bg-white',
                    style: { color: '#9F133A', borderColor: '#CF366C' }
                  },
                  trPhrase('See My Custom Passport')
                )
              ),
              h('p', { className: 'text-xs', style: { color: '#6B3749' } }, trPhrase('Answer only what feels comfortable. You can skip any page, write in your own words, or jump straight to your custom passport anytime.')),
              h(
                'div',
                { className: 'flex items-center gap-1.5 overflow-x-auto pb-1' },
                ...pages.map((pg, idx) =>
                  h(
                    'button',
                    {
                      key: pg.id,
                      type: 'button',
                      onClick: () => setPageIdx(idx),
                      className: 'px-2.5 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap cursor-pointer border transition',
                      style: {
                        backgroundColor: idx === safeIdx ? '#9F133A' : '#FFFFFF',
                        color: idx === safeIdx ? '#FFFFFF' : '#6B3749',
                        borderColor: idx === safeIdx ? '#9F133A' : '#FBCFE8'
                      }
                    },
                    `${idx + 1}. ${pg.short}`
                  )
                )
              )
            ),
            // Active Single-Topic Flipbook Page
            h('div', { className: 'p-4 sm:p-6' }, renderFlipPageBody()),
            // Footer: Back • Skip • Next
            h(
              'div',
              {
                className: 'px-4 sm:px-6 py-3.5 flex items-center justify-between flex-wrap gap-2 border-t',
                style: { backgroundColor: '#FFF5F8', borderColor: '#FBCFE8' }
              },
              h(
                'button',
                {
                  type: 'button',
                  disabled: safeIdx === 0,
                  onClick: () => setPageIdx((p) => Math.max(0, p - 1)),
                  className: 'px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer border disabled:opacity-40 bg-white',
                  style: { color: '#9F133A', borderColor: '#F472B6' }
                },
                trPhrase('Back')
              ),
              h(
                'button',
                {
                  type: 'button',
                  onClick: () => {
                    if (safeIdx < pages.length - 1) setPageIdx((p) => p + 1);
                    else setMode('passport');
                  },
                  className: 'px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer underline',
                  style: { color: '#6B3749' }
                },
                trPhrase('Skip this page')
              ),
              h(
                'button',
                {
                  type: 'button',
                  onClick: () => {
                    if (safeIdx < pages.length - 1) setPageIdx((p) => p + 1);
                    else setMode('passport');
                  },
                  className: 'px-5 py-2 rounded-xl text-xs font-extrabold text-white cursor-pointer shadow-sm',
                  style: { backgroundColor: '#9F133A' }
                },
                safeIdx === pages.length - 1 ? trPhrase('See My Custom Passport') : trPhrase('Next Page')
              )
            )
          )
    )
  );
}
