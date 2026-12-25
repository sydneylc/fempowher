/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React from 'https://esm.sh/react@18.3.1';
import { renderSubpageBackButton } from './PregnancyHomePage.js?v=429';

const h = React.createElement;

export default function PapSmearHomePage1({
  onBack,
  UserLanguageChoice1 = null,
  lang = 'en',
  t = {}
}) {
  const tr = (key, fallback) => {
    if (UserLanguageChoice1 && typeof UserLanguageChoice1.translate === 'function') {
      return UserLanguageChoice1.translate(key, t[key] || fallback);
    }
    return t[key] || fallback;
  };

  return h(
    'div',
    {
      id: 'PapSmearHomePage1',
      className: 'w-full min-h-[75vh] bg-white flex flex-col px-4 sm:px-8 pt-4 pb-20'
    },
    h(
      'div',
      { className: 'w-full max-w-4xl mx-auto flex flex-col gap-6' },
      h(
        'div',
        { className: 'flex items-center justify-between gap-3' },
        renderSubpageBackButton(onBack, tr)
      ),
      h(
        'header',
        { className: 'pt-2 border-b-2 border-[#F3C8DA] pb-4' },
        h(
          'h1',
          { className: 'text-2xl sm:text-4xl font-black tracking-tight text-[#9F133A]' },
          tr('papSmearHomePageTitle', 'Pap Smear Medical Test')
        )
      ),
      h('div', {
        id: 'PapSmearHomePageContent1',
        className: 'w-full flex-1 min-h-[40vh]'
      })
    )
  );
}
