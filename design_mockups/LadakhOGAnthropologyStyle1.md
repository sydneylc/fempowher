<!--
  FemPowHer
  Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey
  Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
  SPDX-License-Identifier: CC-BY-4.0
  https://creativecommons.org/licenses/by/4.0/
-->

# LadakhOGAnthropologyStyle1

**Canonical Reference Implementation:** `src/pages/LadakhTraditionalBirthPage1.js` (git commit `e38a69d`, `v393`)  
**Structural Base:** `design_mockups/fempowherMagCulturalBase1.html` adapted to the FemPowHer dark crimson color palette.

Whenever the user calls up **`LadakhOGAnthropologyStyle1`** for a new medical anthropology, traditional reproductive care, or cultural ethnography page, follow this exact design system:

## 1. Layout & Staggered Sticky Photography Stage
- Root page container uses `min-h-full shrink-0 select-text overflow-x-clip` so the sticky backdrop extends cleanly across the full page height inside `App.js`'s `<main>` scroller.
- **Left Margin Spine:** `w-[13%] sm:w-[15%] lg:w-[16%]` solid deep dark red (`#4A0A1E`) with `SCROLL ↓` (`text-[10px] font-bold tracking-widest uppercase`, `#FFD6EA`) anchored near the bottom.
- **Staggered Right-Bleed Sticky Backdrop:** `top-[16px] bottom-[24px] left-[14%] sm:left-[16%] lg:left-[17%] right-0`, hard 90-degree corners (`rounded-none`), displaying 2 to 4 regional photographs (`object-cover`) that cross-fade smoothly (`transition-opacity duration-700`) with gentle slow scroll parallax (`translate3d(0, -parallaxOffset, 0)`).
- **Dark Red Crimson Scrim over Photos:** `linear-gradient(180deg, rgba(64, 10, 28, 0.56) 0%, rgba(54, 10, 26, 0.48) 48%, rgba(44, 6, 20, 0.70) 100%)`.

## 2. Header, Back Button & Provenance Notes
- **Standard FemPowHer Back Button:** Top-left pill button matching `PregnancyHomePage.js` (`backgroundColor: '#9F133A'`, `color: '#FFFFFF'`, `border: '2px solid #FEACEC'`, `rounded-full`, `px-4 py-2 text-xs sm:text-sm font-bold`).
- **Page Title (`h1`):** Editorial serif (`"Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif`), `text-3xl sm:text-5xl lg:text-[54px] font-black`, `#FFE4F0` with deep shadow.
- **Adaptation Credit Subtitle:** Directly under the title (`text-sm sm:text-base font-bold`, `#FFD6EA` with strong dark shadow), crediting the ethnographers and publisher.
- **Research Timeframe Note:** Crisp high-contrast line underneath with the main dates in `#FFFFFF` (`text-sm sm:text-base font-extrabold`) and the parenthetical disclaimer inline in a smaller font size (`text-[11px] sm:text-xs font-semibold italic`, `#FFE4F0`).
- **No `Topics Key` dropdown and no `Search keyword in page...` bar.**

## 3. Editorial Body Typography & Standing Rules
- **NO Bubbles Anywhere:** Never wrap images, captions, sections, glossary entries, or citations in rounded card bubbles (except the standard FemPowHer `← Back` button).
- **NO Bullet Dots, NO Left Vertical Accent Line, NO Side Emoticons/SVG Badges:** Pure editorial magazine headings (`h2`, `#FFE4F0`) and direct prose paragraphs (`#FFFFFF`, `text-base sm:text-lg lg:text-[20px] font-bold leading-[1.68]`) flowing cleanly over the left margin and staggered photography.
- **Inline Cultural Definitions, Zero Inline Scholar Citations:** Define unfamiliar cultural and medical terms naturally inside the paragraphs, and keep all academic and photographic citations cleanly in the closing band at the bottom.

## 4. Inline Archival & Regional Photography Rules
- **Hard 90-Degree Corners Always** (`rounded-none`, no outer bubble wrapper, no floating labels unless explicitly requested).
- **Crop Archive Borders Cleanly:** Strip any baked-in white scan/archive borders off archival images while keeping full credit in the bottom citation.
- **Honor Natural Proportions:** When showing documentary drawings, diagrams, or manuscripts (such as vertical portrait plates paired with a horizontal manuscript), arrange them so their natural aspect ratios shine without cropping (for example, side-by-side vertical portraits matched in height via numeric flex ratios above a full-width horizontal plate), with an **italicized caption ending in a period** directly underneath.
- **Side Photo Columns:** Optional compact vertical column of hard-corner archival photographs beside a body section (no outer bubble, no bottom title label).

## 5. Closing Editorial Band (Glossary + Full Citation)
- Full-width closing `<section>` separated by `border-t-2 border-[#9F133A]`, soft rose-ivory background (`#FFF5F8`), dark burgundy-charcoal text (`#2B111A` / `#3A1824`), and crisp hairline dividers (`border-[#E6B8C7]` and `border-[#9F133A]`) with zero bubbles.
- **`Key of Cultural & Medical Terms`:** 2-column architectural grid repeating and expanding definitions of every cultural/regional term introduced in the article.
- **`Full Citation`:** Complete academic bibliographic citation, open-access link (when available), and full Creative Commons / archival image credits.
