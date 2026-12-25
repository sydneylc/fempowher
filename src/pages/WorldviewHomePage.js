/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React from 'https://esm.sh/react@18.3.1';
import AnonBeingAWomanWorldViewPage from './AnonBeingAWomanWorldViewPage.js?v=429';

const h = React.createElement;

export default function WorldviewHomePage({
  onBack,
  UserLanguageChoice1 = null,
  lang = 'en',
  t = {}
}) {
  return h(AnonBeingAWomanWorldViewPage, {
    onBack,
    UserLanguageChoice1,
    lang,
    t
  });
}
