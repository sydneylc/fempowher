/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useRef, useState, useEffect } from 'https://esm.sh/react@18.3.1';
import { renderSubpageBackButton } from './PregnancyHomePage.js?v=429';
import { renderGearHeartIcon } from '../data/cycleCalendarData.js?v=429';

const h = React.createElement;

export default function MyBodyHomePage({
  onBack,
  onOpenMyBodySettings = null,
  onNavigateEducationPage = null,
  UserLanguageChoice1 = null,
  lang = 'en',
  t = {}
}) {
  const iframeRef = useRef(null);
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [isSettingsPageOpen, setIsSettingsPageOpen] = useState(false);
  const [isFullScreenMap, setIsFullScreenMap] = useState(false);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event && event.data && event.data.type === 'MY_BODY_SCROLL') {
        const st = Number(event.data.scrollTop) || 0;
        // Wide hysteresis dead-band (>80px to shrink, <12px to expand) prevents
        // any iframe-height feedback bounce loop on short pages like My Body Settings!
        setIsScrolledDown((prev) => {
          if (st > 80) return true;
          if (st < 12) return false;
          return prev;
        });
      }
      if (event && event.data && event.data.type === 'MY_BODY_SETTINGS_PAGE_STATE') {
        const openNow = Boolean(event.data.isOpen);
        setIsSettingsPageOpen(openNow);
        if (openNow) setIsScrolledDown(false);
      }
      if (event && event.data && event.data.type === 'MY_BODY_FULLSCREEN_STATE') {
        setIsFullScreenMap(Boolean(event.data.isFullScreen));
      }
      if (
        event &&
        event.data &&
        event.data.type === 'MY_BODY_NAVIGATE_PAGE' &&
        typeof event.data.page === 'string' &&
        typeof onNavigateEducationPage === 'function'
      ) {
        onNavigateEducationPage(event.data.page);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onNavigateEducationPage]);

  const activeLangCode =
    (UserLanguageChoice1 && typeof UserLanguageChoice1 === 'object' && (UserLanguageChoice1.translateTarget || UserLanguageChoice1.code)) ||
    lang ||
    'en';

  useEffect(() => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          { type: 'MY_BODY_SET_LANG', lang: activeLangCode },
          '*'
        );
      }
    } catch (err) {}
  }, [activeLangCode]);

  const MY_SETTINGS_BTN_I18N = {
    en: 'My Settings',
    hi: 'मेरी सेटिंग्स',
    ru: 'Мои настройки',
    es: 'Mis Ajustes',
    ar: 'إعداداتي',
    fr: 'Mes Réglages',
    ur: 'میری ترتیبات',
    bn: 'আমার সেটিংস',
    sw: 'Mipangilio Yangu',
    pt: 'Minhas Configurações',
    zh: '我的设置',
    fa: 'تنظیمات من',
    prs: 'تنظیمات من',
    ps: 'زما ترتیبات',
    am: 'የእኔ ቅንብሮች',
    so: 'Dejintayda',
    tr: 'Ayarlarım',
    de: 'Meine Einstellungen',
    it: 'Le mie impostazioni',
    pl: 'Moje ustawienia',
    uk: 'Мої налаштування',
    nl: 'Mijn instellingen',
    id: 'Pengaturan Saya',
    tet: 'Ha’u-nia Konfigurasaun',
    ht: 'Anviwònman Mwen',
    tpi: 'Ol Seting Bilong Mi',
    ku: 'Mîhengên Min',
    uz: 'Mening sozlamalarim',
    mn: 'Миний тохиргоо',
    bal: 'منی ترتیبات',
    rhg: 'আঁর সেটিংস',
    scl: 'میئی ترتیبات'
  };

  const MY_BODY_SETTINGS_TITLE_I18N = {
    en: 'My Body Settings',
    hi: 'मेरा शरीर सेटिंग्स',
    ru: 'Настройки «Моё тело»',
    es: 'Ajustes de Mi Cuerpo',
    ar: 'إعدادات جسمي',
    fr: 'Réglages de Mon Corps',
    ur: 'میرا جسم کی ترتیبات',
    bn: 'আমার শরীর সেটিংস',
    sw: 'Mipangilio ya Mwili Wangu',
    pt: 'Configurações do Meu Corpo',
    zh: '我的身体设置',
    fa: 'تنظیمات بدن من',
    prs: 'تنظیمات بدن من',
    ps: 'زما د بدن ترتیبات',
    am: 'የሰውነቴ ቅንብሮች',
    so: 'Dejinta Jidhkayga',
    tr: 'Vücudum Ayarları',
    de: 'Mein Körper Einstellungen',
    it: 'Impostazioni Il mio corpo',
    pl: 'Ustawienia Moje ciało',
    uk: 'Налаштування «Моє тіло»',
    nl: 'Mijn lichaam instellingen',
    id: 'Pengaturan Tubuh Saya',
    ht: 'Anviwònman Kò Mwen',
    tpi: 'Seting Bilong Bodi Bilong Mi',
    ku: 'Mîhengên Laşê Min',
    uz: 'Mening tanam sozlamalari',
    mn: 'Миний биеийн тохиргоо',
    bal: 'منی جان ءِ ترتیبات',
    rhg: 'আঁর গা সেটিংস',
    scl: 'میئی وجود ترتیبات'
  };

  const tr = (key, fallback) => {
    const baseCode = String(activeLangCode || 'en').toLowerCase().split('-')[0];
    if (key === 'mySettingsBtn' && baseCode !== 'en' && (MY_SETTINGS_BTN_I18N[activeLangCode] || MY_SETTINGS_BTN_I18N[baseCode])) {
      return MY_SETTINGS_BTN_I18N[activeLangCode] || MY_SETTINGS_BTN_I18N[baseCode];
    }
    if (key === 'myBodySettingsTitle' && baseCode !== 'en' && (MY_BODY_SETTINGS_TITLE_I18N[activeLangCode] || MY_BODY_SETTINGS_TITLE_I18N[baseCode])) {
      return MY_BODY_SETTINGS_TITLE_I18N[activeLangCode] || MY_BODY_SETTINGS_TITLE_I18N[baseCode];
    }
    if (UserLanguageChoice1 && typeof UserLanguageChoice1.translate === 'function') {
      return UserLanguageChoice1.translate(key, t[key] || fallback);
    }
    return t[key] || fallback;
  };

  const handleTopBackClick = () => {
    if (isSettingsPageOpen) {
      try {
        if (iframeRef.current && iframeRef.current.contentWindow && typeof iframeRef.current.contentWindow.toggleMyBodySettingsDrawer === 'function') {
          iframeRef.current.contentWindow.toggleMyBodySettingsDrawer(false);
          setIsSettingsPageOpen(false);
          return;
        }
      } catch (err) {}
      setIsSettingsPageOpen(false);
      return;
    }
    if (typeof onBack === 'function') {
      onBack();
    }
  };
  const handleMyBodySettingsClick = () => {
    if (typeof onOpenMyBodySettings === 'function') {
      onOpenMyBodySettings();
      return;
    }
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        const win = iframeRef.current.contentWindow;
        if (typeof win.toggleMyBodySettingsDrawer === 'function') {
          win.toggleMyBodySettingsDrawer();
          return;
        }
      }
    } catch (err) {
      // Ignore cross-origin frame access if any
    }
  };

  const compactHeader = isScrolledDown && !isSettingsPageOpen;

  return h(
    'div',
    {
      id: 'MyBodyHomePageList1',
      'data-piece-list': 'MyBodySettingsButton1,BigScreenButton1,SmallScreenButton1,InteractiveTopSettings1,InteractiveAgeCarousel1,InteractiveAgeDial1,InteractiveActiveBodyFilters1,InteractiveAgeButtonsCarousel1,OrganButtons1,ConceptionComponents1,PregnancyComponents1,MyBodyImage1,MyBodyOrganDescriptionBottom1,MyBodySettings1',
      className: isFullScreenMap
        ? 'fixed inset-0 z-[9999] w-screen h-screen bg-white flex flex-col overflow-hidden'
        : 'min-h-full w-full shrink-0 bg-white flex flex-col overflow-x-hidden'
    },
    // Top Header Bar with Back Button + My Body / My Body Settings Title + Top-Right MyBodySettingsButton1 (Hidden completely when BigScreenButton1 is active!)
    !isFullScreenMap &&
      h(
        'div',
        {
          className: `w-full px-3 sm:px-5 shrink-0 bg-white border-b border-[#FEACEC]/50 transition-all duration-150 ${
            compactHeader ? 'py-0.5' : 'pt-2.5 pb-1.5'
          }`
        },
      h(
        'div',
        { className: 'max-w-7xl w-full mx-auto flex items-center justify-between gap-2' },
        h(
          'div',
          {
            className: `shrink-0 origin-left transition-transform duration-150 ${
              compactHeader ? 'scale-75' : 'scale-100'
            }`
          },
          renderSubpageBackButton(handleTopBackClick, t, lang)
        ),
        h(
          'h1',
          {
            className: `font-extrabold text-center flex-1 transition-all duration-150 ${
              compactHeader ? 'text-sm sm:text-base leading-tight' : 'text-xl sm:text-2xl'
            }`,
            style: { color: '#9F133A' }
          },
          isSettingsPageOpen
            ? tr('myBodySettingsTitle', 'My Body Settings')
            : tr('eduBtnMyBody', 'My Body')
        ),
        // Top-Right Corner (Always Available): MyBodySettingsButton1 (New button using the same Gear-with-a-Heart icon as the Cycle Calendar)
        h(
          'button',
          {
            id: 'MyBodySettingsButton1',
            'data-piece-name': 'MyBodySettingsButton1',
            type: 'button',
            onClick: handleMyBodySettingsClick,
            className: `shrink-0 origin-right flex items-center gap-2 px-2.5 py-1.5 rounded-xl border-2 border-black bg-white hover:bg-black/5 shadow-sm cursor-pointer transition-all duration-150 active:scale-95 ${
              compactHeader ? 'scale-75' : 'scale-100'
            }`,
            title: tr('mySettingsBtn', 'My Settings')
          },
          renderGearHeartIcon(h, 28, '#000000', '#CF366C'),
          h(
            'span',
            { className: 'text-xs sm:text-sm font-extrabold text-black' },
            tr('mySettingsBtn', 'My Settings')
          )
        )
      )
    ),
    // Embedded MyBodyInteractiveHomePage1.html
    h('iframe', {
      ref: iframeRef,
      src: './MyBodyInteractiveHomePage1.html?v=548&old=218',
      title: tr('eduBtnMyBody', 'My Body'),
      className: 'flex-1 w-full h-full border-0 bg-white',
      style: { backgroundColor: '#ffffff' },
      onLoad: () => {
        try {
          if (iframeRef.current && iframeRef.current.contentWindow) {
            const win = iframeRef.current.contentWindow;
            if (win.ReproductiveModel) {
              window.ReproductiveModel = win.ReproductiveModel;
            }
            if (typeof win.applyMyBodyLanguage === 'function') {
              win.applyMyBodyLanguage(activeLangCode);
            } else {
              win.postMessage({ type: 'MY_BODY_SET_LANG', lang: activeLangCode }, '*');
            }
            win.addEventListener(
              'scroll',
              () => {
                const top = win.scrollY || (win.document && win.document.documentElement && win.document.documentElement.scrollTop) || 0;
                setIsScrolledDown(top > 20);
              },
              { passive: true }
            );
          }
        } catch (err) {
          // Ignore cross-origin frame access if any
        }
      }
    })
  );
}
