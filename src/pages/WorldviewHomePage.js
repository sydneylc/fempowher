/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey
 *
 * Licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0).
 * SPDX-License-Identifier: CC-BY-4.0
 * https://creativecommons.org/licenses/by/4.0/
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
