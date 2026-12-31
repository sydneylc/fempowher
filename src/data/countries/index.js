/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// Modular Country Directories (split out from worldCentersDirectory.js country by country)
import { BANGLADESH_CENTERS } from './bangladesh.js?v=475';
import { UZBEKISTAN_CENTERS } from './uzbekistan.js?v=517';
import { INDIA_CENTERS } from './india.js?v=518';
import { MONGOLIA_CENTERS } from './mongolia.js?v=517';
import { TANZANIA_CENTERS } from './tanzania.js?v=517';

export const COUNTRY_DIRECTORIES_BY_KEY = {
  bangladesh: BANGLADESH_CENTERS,
  uzbekistan: UZBEKISTAN_CENTERS,
  india: INDIA_CENTERS,
  mongolia: MONGOLIA_CENTERS,
  tanzania: TANZANIA_CENTERS
};

export const COUNTRY_DIRECTORY_CENTERS = [
  ...BANGLADESH_CENTERS,
  ...UZBEKISTAN_CENTERS,
  ...INDIA_CENTERS,
  ...MONGOLIA_CENTERS,
  ...TANZANIA_CENTERS
];
