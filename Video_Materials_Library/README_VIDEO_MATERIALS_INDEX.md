<!--
  FemPowHer
  Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey
  Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
  SPDX-License-Identifier: CC-BY-4.0
  https://creativecommons.org/licenses/by/4.0/
-->

# FemPowHer Anatomy Map Video Materials Library (`Video_Materials_Library`)

This folder contains all saved interactive anatomy map video animations, their individual step-by-step part animations, and the reusable code components (`VidspecificLabel` and `PlugVideoIntoChoiceButton1`).

---

## 1. Master Player (Both Videos in One Interactive Switcher)
- **`00_All_Saved_Videos_Master_Player_FullMenstrualCycle_And_FullMensesCycle.html`**
  - Lets you switch between **`FullMenstrualCycle` (7 Parts)** and **`FullMensesCycle` (5 Parts)**, play/pause, or scrub directly to any individual part.

---

## 2. `FullMenstrualCycle_7_Parts_Full_Menstrual_Cycle/`
The complete **7-part Full Menstrual Cycle (`FullMenstrualCycle`)** sequence (currently plugged into **`First period`** and **`Menstruation`** via `PlugVideoIntoChoiceButton1`):
1. **`00_FullMenstrualCycle_Complete_7_Part_Video.html`** — Complete 7-part animation playing continuously from start to finish.
2. **`Part_1_of_7_Unfertilized_Egg_Travels_Through_Fallopian_Tube_And_Uterine_Lining_Thickens.html`** — Egg releases from the continuous collection of eggs in the right ovary & travels through the Fallopian tube with **`VidspecificLabel("Unfertilized Egg")`** while the red uterine lining thickens inward with **`VidspecificLabel("Uterine Lining Thickening")`**.
3. **`Part_2_of_7_Unfertilized_Egg_Enters_Uterine_Cavity_Does_Not_Latch_On.html`** — Unfertilized egg enters the uterine cavity with a plush, thickened uterine lining and floats freely without latching onto the wall.
4. **`Part_3_of_7_Unfertilized_Egg_Disintegrates_Into_Organic_Banana_Peel_Lining_Shedding_Flaps.html`** — Unfertilized egg breaks apart and disintegrates right into the organic banana-peel lining flaps curling inward toward the center with **`VidspecificLabel("Uterine Lining Shedding")`**.
5. **`Part_4_of_7_Gooey_Metaball_Menstrual_Liquid_Coalesces_And_Fills_Uterine_Cavity.html`** — Gooey crimson menstrual liquid coalesces with surface tension, sloshes, and fills to the top of the empty uterine cavity.
6. **`Part_5_of_7_Cavity_Empties_Down_As_Fluid_Squeezes_Through_Cervix_And_Vaginal_Canal.html`** — Uterine cavity slowly empties downward as gooey menstrual fluid squeezes through the narrow cervix and pinches into drops down the vaginal canal.
7. **`Part_6_of_7_Outside_Droplets_Drip_From_Vaginal_Opening_With_Menstrual_Blood_VidspecificLabel.html`** — Crimson menstrual droplets emerge out of the vaginal opening below with the temporary red **`VidspecificLabel("Menstrual Blood")`**.
8. **`Part_7_of_7_Final_Drops_Fall_And_Outside_Droplets_Plus_VidspecificLabels_Disappear_Cleanly.html`** — Remaining drops finish falling and the outside droplets + **`VidspecificLabel("Menstrual Blood")`** disappear cleanly back to the resting map.

---

## 3. `FullMensesCycle_5_Parts_Menses_Shedding_And_Flow/`
The saved **5-part Period / Menses Shedding & Gooey Metaball Liquid Flow (`FullMensesCycle`)** sequence:
1. **`00_FullMensesCycle_Complete_5_Part_Video.html`** — Complete 5-part menses shedding and flow animation.
2. **`Part_1_of_5_Uterine_Lining_Thickens_Inward_With_VidspecificLabel.html`** — Red uterine lining thickens inward with **`VidspecificLabel("Uterine Lining Thickening")`**.
3. **`Part_2_of_5_Organic_Banana_Peel_Lining_Flaps_Curl_Toward_Center_With_Shedding_VidspecificLabel.html`** — Organic banana-peel lining flaps curl inward toward the center with **`VidspecificLabel("Uterine Lining Shedding")`**.
4. **`Part_3_of_5_Gooey_Metaball_Menstrual_Liquid_Coalesces_And_Fills_Uterine_Cavity.html`** — Gooey crimson menstrual liquid coalesces and fills the empty uterine cavity to the top.
5. **`Part_4_of_5_Fluid_Squeezes_Down_Canal_And_Drips_Out_With_Menstrual_Blood_VidspecificLabel.html`** — Fluid squeezes down through the cervix & vaginal canal and drips out below the vaginal opening with **`VidspecificLabel("Menstrual Blood")`**.
6. **`Part_5_of_5_Last_Drops_Fall_And_Outside_Droplets_Plus_Menstrual_Blood_Label_Fade_Cleanly.html`** — Final drops finish falling and the outside droplets + **`VidspecificLabel("Menstrual Blood")`** disappear cleanly.

---

## 4. Reusable Code Variables & Components
- **`PlugVideoIntoChoiceButton1`:**
  ```javascript
  const PlugVideoIntoChoiceButton1 = {
    first_period: 'FullMenstrualCycle',
    first_period_cycle_link: 'FullMenstrualCycle',
    menstruation_age: 'FullMenstrualCycle',
    menstruation: 'FullMenstrualCycle'
  };
  ```
  Plugging any choice button ID or preset name into `PlugVideoIntoChoiceButton1` (or calling `registerPlugVideoIntoChoiceButton1(choiceButtonId, videoName)`) automatically:
  1. Adds the mini Play badge (`▶`) next to the toggle (`+` / `✓`) on that choice button.
  2. Brings up the **Play (`▶`)**, **Pause (`⏸`)**, and **Slow-Down Half-Speed Pink Turtle (`0.5x`)** buttons to the left of `BigScreenButton1` when that choice button is clicked.
  3. Plays that exact video sequence on the anatomy map when Play is pressed.

- **`VidspecificLabel` (`renderVidspecificLabel`):**
  Reusable temporary red dotted-line + dot + bold crimson callout label that appears only while its specific video stage is active on the map and disappears cleanly when that stage ends.
