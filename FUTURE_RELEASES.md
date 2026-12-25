<!--
  FemPowHer
  Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey
  Licensed under Creative Commons Attribution 4.0 International (CC BY 4.0)
  SPDX-License-Identifier: CC-BY-4.0
  https://creativecommons.org/licenses/by/4.0/
-->

# FemPowHer — Future Releases (Later)

Features and components parked out of the main v1 experience so the core site stays clear, uncluttered, and faster to ship. Everything here is preserved and ready to re-enable when the time is right.

---

## 1. Health Documents Vault (`Your Profile`)
- **Status:** Parked for a later release
- **Parked Code:** `src/later/HealthDocumentsSectionLater.js`
- **Git Snapshot Branch:** `later/health-documents` (snapshot of `main` right before removal)
- **Original Location:** Bubble 3 + sub-pages inside `src/pages/YourProfileHomePage1.js`
- **What's Included:**
  - **Profile Bubble (`UserHealthDocumentsBubble1`):** `"{UserName}'s Health Documents"` card with the *"Password Always Required to Open"* badge and 3 favoritable category pills (`My Documents`, `Family Documents`, `Health ID`) with the neon-pink heart padlock icon.
  - **Password Gate (`HealthDocumentsPasswordGate1`):** Always requires password creation (first time) or password verification before unlocking.
  - **Encrypted Vault Space (`HealthDocumentsVaultSpace1`):** Local password-encrypted document keeper supporting photo/PDF uploads, written medical/ID notes, downloads, deletions, and star-favorite reordering across all 3 categories.
- **Why It's Parked for Now:**
  - Keeps **Your Profile** focused on Settings and Favorites while the core FemPowHer experience launches without overcrowding the main idea.
- **Things to Decide Before Shipping Later:**
  - Password recovery / warning flow (what happens if a user forgets their vault password).
  - Storage limits & backup/export options for larger photos/PDFs (since browser `localStorage` has a ~5 MB cap; consider IndexedDB or encrypted export files when bringing it back).
  - Re-wire into `src/pages/YourProfileHomePage1.js` using `useHealthDocumentsVault`, `HealthDocumentsPasswordGate`, `HealthDocumentsVaultSpace`, and `UserHealthDocumentsBubble` from `src/later/HealthDocumentsSectionLater.js`.

---

## Template for Future Parked Ideas
*(Copy this block whenever another connecting idea should wait for a later release)*

```markdown
## N. [Feature Name] ([Where It Lived])
- **Status:** Parked for a later release
- **Parked Code:** `src/later/...`
- **Git Snapshot Branch:** `later/...` (optional)
- **What's Included:** Short summary of the components/data saved.
- **Why It's Parked for Now:** How removing it protects the clarity of v1.
- **Things to Decide Before Shipping Later:** Open questions or prerequisites.
```
