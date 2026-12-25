<!--
  FemPowHer
  Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey
  Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
  SPDX-License-Identifier: CC-BY-4.0
  https://creativecommons.org/licenses/by/4.0/
-->

# FemPowHerLangReviewDB1: Two-Part Per-Language Translation & Destigmatization Review Databases

Every language FemPowHer translates into has its own dedicated two-part CSV file in this folder (`<Language>_<code>_ReviewDB.csv`) so Sydney can track every meaningful wording change and hand a single clean spreadsheet directly to a native female speaker, clinician, or midwife for that language to review.

## Two Sections Inside Every Language Database

### Section 1: `SECTION_1_NO_SHAME` (Variable: `NoShameFemPowHer`)
Tracks **stigma-free replacements**: terms where the common or only widely recognized everyday word in that language carries built-in cultural or religious shame, moral blame, hopelessness, or ritual impurity (for example: Menopause, Miscarriage / Pregnancy Loss, Menstruation, Postpartum 40-day period, FGM, STDs, Abortion).

### Section 2: `SECTION_2_WORD_ADAPTATION` (Variable: `FemPowHerWordAdaptations1`)
Tracks **notable word-choice & women's health nuance adaptations**: clear, meaningful wording differences that naturally arise when translating delicate women's health topics or when a language lacks a direct 1-to-1 equivalent word (for example: using a warmer or clearer descriptive phrase, avoiding an ambiguous literal translation like "Legend" -> "folklore", or choosing everyday accessible women's health phrasing over dense textbook jargon).
- **Do NOT log trivial grammar or routine 1-to-1 words.** Only log choices where the wording meaningfully shifts from the literal English, substitutes an alternate concept, or affects tone/clarity on a delicate health topic.

## Special Rule for Arabic Variations (`Arabic_ar_ReviewDB.csv`)
All Arabic dialect variations live as **clearly separated regional sections inside the single main `Arabic_ar_ReviewDB.csv` sheet**, each with its own `SECTION_1_NO_SHAME` and `SECTION_2_WORD_ADAPTATION` entries:
1. Modern Standard Arabic (`ar` / الفصحى - Core Shared Baseline)
2. Sudanese Arabic (`ar-SD` / عربي سوداني)
3. Egyptian Arabic (`ar-EG` / مصري)
4. Levantine Arabic (`ar-LEV` / شامي - Syria, Lebanon, Palestine, Jordan)
5. Yemeni Arabic (`ar-YE` / عربي يمني)
6. Maghrebi / Darija (`ar-MA` / الدارجة - Morocco, Algeria, Tunisia)
7. Hassaniya Arabic (`ar-MR` / حسانية - Mauritania)
*(Additional Arabic variations such as Gulf or Iraqi Arabic can be appended as new clearly labeled variation sections inside `Arabic_ar_ReviewDB.csv`.)*

## Exact CSV Column Schema (14 Columns)
1. `Section` (`SECTION_1_NO_SHAME` or `SECTION_2_WORD_ADAPTATION`)
2. `Entry ID` (e.g., `ar-msa-ns-01`, `ar-sd-wa-01`, `tpi-ns-01`, `scl-ns-01`)
3. `Language` (e.g., `Arabic (العربية)`, `Tok Pisin (Papua New Guinea)`, `Shina (شینا)`)
4. `Language Code` (e.g., `ar`, `ar-SD`, `tpi`, `scl`, `ht`, `de`)
5. `English Term / Original Phrasing`
6. `Literal or Everyday Term (Avoided / Different)`
7. `FemPowHer Chosen Term (Exact Script + Transliteration)`
8. `Literal Back-Translation in English`
9. `Reason for Choice / Why Better Understood in Women's Health`
10. `Website Locations (Pages / Tabs / Translation Keys)`
11. `Total Times Mentioned Across Website`
12. `Question for Native Female Reviewer`
13. `Native Reviewer Status` (`Pending Native Review`, `Approved`, or `Needs Edit`)
14. `Native Reviewer Feedback`

## Currently Created Language Spreadsheets (30 Files Total)
- **Original 21 Built-In Languages:** `Arabic_ar` (with 7 dialect sub-sections), `Urdu_ur`, `Russian_ru`, `Swahili_sw`, `Somali_so`, `Rohingya_rhg`, `Amharic_am`, `Dari_prs`, `Pashto_ps`, `Persian_fa`, `Balochi_bal`, `Hindi_hi`, `Bangla_bn`, `Spanish_es`, `Portuguese_pt`, `French_fr`, `Kurdish_ku`, `Chinese_zh`, `Uzbek_uz`, `Turkish_tr`, `Mongolian_mn`.
- **Top 5 Additional European Languages:** `German_de`, `Italian_it`, `Polish_pl`, `Ukrainian_uk`, `Dutch_nl`.
- **Additional Requested & Regional Languages:** `TokPisin_tpi` (Papua New Guinea), `Shina_scl` (Northern Pakistan / Gilgit-Baltistan), `HaitianCreole_ht` (Haiti), `Indonesian_id` (Indonesia / Southeast Asia).

## Google Drive Editable Exports (`google_drive_ready/` & Live Google Drive Folder)
- **Live Google Drive Folder (`FemPowHer Language Work`):** `https://drive.google.com/drive/folders/1xz3bOQTo-StA7Wa5y2dVaAtkQ2E1zJ5Q` (Folder ID: `1xz3bOQTo-StA7Wa5y2dVaAtkQ2E1zJ5Q`)
  - Master Native Google Doc (`FemPowHer 30-Language Master Review Guide (Google Doc)`): ID `1WljN5eQdyh_ExZ5QS_Pj5IQJMXfP-hpLobwDCbwI-uI`
  - Master Native Google Sheet (`FemPowHer 30-Language Master Review Sheet (All-in-One)`): ID `1HQVh2qtR8krC4j2gSEEdW2hwlLXSUiROauIz9FMe0kk`
  - Subfolder `Individual Languages - Google Docs (30)`: ID `1tXKbS4y2byaPbo7l8x9wHXEgsHEDwwqT`
  - Subfolder `Individual Languages - Google Sheets (30)`: ID `1xsWUg-iUZYIqzkTSuxaryAY9L-sMD2vy`
- `google_drive_ready/FemPowHer_30_Languages_GoogleDocs_Editable.html`: Local source for the Master Google Doc.
- `google_drive_ready/per_language_docs/<Language>_<code>_ReviewDB.html`: Local sources for all 30 individual Google Docs.
- `google_drive_ready/FemPowHer_30_Languages_AllInOne_Sheets.csv`: Local source for the Master Google Sheet.

## Adding New Languages
When translating into a language that does not yet have a file in this folder, create `<Language>_<code>_ReviewDB.csv` using the exact 14-column header above, keep `SECTION_1_NO_SHAME` rows grouped first and `SECTION_2_WORD_ADAPTATION` rows grouped second, and never use long hyphens (em-dashes or en-dashes) in any text.
