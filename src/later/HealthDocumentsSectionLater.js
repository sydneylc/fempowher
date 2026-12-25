/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// ============================================================================
// PARKED FOR LATER RELEASE: Health Documents Section (from Your Profile)
// ============================================================================
// Original location: src/pages/YourProfileHomePage1.js
// Git snapshot branch: later/health-documents
// Roadmap doc: FUTURE_RELEASES.md
//
// Includes:
// 1. UserHealthDocumentsBubble1 ("{UserName}'s Health Documents" + "Password Always Required to Open")
// 2. HealthDocumentsPasswordGate1 (Password setup & verification before opening)
// 3. HealthDocumentsVaultSpace1 (Unlocked 3-category vault: My Documents, Family Documents, Health ID)
// 4. Local password-encrypted storage helpers + file/photo upload & written record saver
//
// How to re-enable later inside YourProfileHomePage1.js:
//   1. Import `useHealthDocumentsVault` and `renderHealthDocumentsProfileBubble` (or render the sub-pages
//      when `profileSubPage === 'HealthDocumentsPasswordGate'` / `'HealthDocumentsVaultSpace'`).
//   2. Pass `UserNameChoiceInsert1`, `tr`, `isRtl`, `favState`, `toggleDocCategoryFavoriteStar`,
//      and `setProfileSubPage`.
// ============================================================================

import React, { useState } from 'https://esm.sh/react@18.3.1';
import {
  encryptCycleDataWithPassword,
  decryptCycleDataWithPassword,
  hashAccountCredential
} from '../data/cycleCalendarData.js?v=382';
import {
  renderFavoriteStarIcon,
  renderNeonPinkHeartLockIcon
} from '../pages/YourProfileHomePage1.js?v=382';

const h = React.createElement;

// ============================================================================
// Helper: Password-Encrypted Health Documents Vault Storage Keys
// ============================================================================
export function getHealthDocsHashKey(usernameKey) {
  const cleanUser = String(usernameKey || 'anon').trim().toLowerCase() || 'anon';
  return `fempowher_health_docs_pw_hash_v1_${cleanUser}`;
}

export function getHealthDocsVaultKey(usernameKey) {
  const cleanUser = String(usernameKey || 'anon').trim().toLowerCase() || 'anon';
  return `fempowher_health_docs_vault_v1_${cleanUser}`;
}

// ============================================================================
// Hook: Full Health Documents Vault State, Encryption, Upload & Categories
// ============================================================================
export function useHealthDocumentsVault({
  UserNameChoiceInsert1 = 'User',
  tr = (_key, fallback) => fallback,
  favState = { docFavTimestamps: {} },
  setProfileSubPage = () => {}
}) {
  const cleanUserKey = String(UserNameChoiceInsert1 || 'anon').trim().toLowerCase() || 'anon';

  const [storedDocsPassHash, setStoredDocsPassHash] = useState(() => {
    try {
      return localStorage.getItem(getHealthDocsHashKey(cleanUserKey)) || '';
    } catch (_) {
      return '';
    }
  });
  const [unlockedDocsPassword, setUnlockedDocsPassword] = useState('');
  const [passwordInputVal, setPasswordInputVal] = useState('');
  const [passwordConfirmVal, setPasswordConfirmVal] = useState('');
  const [passwordErrorMsg, setPasswordErrorMsg] = useState('');
  const [activeDocCategory, setActiveDocCategory] = useState('my-documents');

  // Vault contents (only decrypted in memory while unlockedDocsPassword is set!)
  const [vaultData, setVaultData] = useState({
    'my-documents': [],
    'family-documents': [],
    'health-id': []
  });

  // Form states for uploading a new document or ID inside the unlocked vault
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocNotes, setNewDocNotes] = useState('');
  const [uploadStatusMsg, setUploadStatusMsg] = useState('');

  const handleRequestOpenHealthDocs = (targetCategory = 'my-documents') => {
    setActiveDocCategory(targetCategory);
    setPasswordInputVal('');
    setPasswordConfirmVal('');
    setPasswordErrorMsg('');
    // Always require password entry when opening Health Documents from the profile tab
    setUnlockedDocsPassword('');
    setProfileSubPage('HealthDocumentsPasswordGate');
  };

  const handleUnlockOrCreateHealthDocsPassword = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const pass = passwordInputVal.trim();
    if (!pass || pass.length < 3) {
      setPasswordErrorMsg(
        tr('healthDocsPassTooShort', 'Please enter a password of at least 3 characters.')
      );
      return;
    }

    if (!storedDocsPassHash) {
      // Setting up password for the first time
      if (pass !== passwordConfirmVal.trim()) {
        setPasswordErrorMsg(
          tr('healthDocsPassMismatch', 'Passwords do not match. Please type the same password twice.')
        );
        return;
      }
      const newHash = hashAccountCredential(`health_docs_${cleanUserKey}`, pass);
      try {
        localStorage.setItem(getHealthDocsHashKey(cleanUserKey), newHash);
      } catch (_) {}
      setStoredDocsPassHash(newHash);
      setUnlockedDocsPassword(pass);
      const initialEmptyVault = {
        'my-documents': [],
        'family-documents': [],
        'health-id': []
      };
      setVaultData(initialEmptyVault);
      try {
        const enc = encryptCycleDataWithPassword(
          initialEmptyVault,
          `hdocs_${cleanUserKey}`,
          pass
        );
        if (enc) {
          localStorage.setItem(getHealthDocsVaultKey(cleanUserKey), enc);
        }
      } catch (_) {}
      setPasswordInputVal('');
      setPasswordConfirmVal('');
      setPasswordErrorMsg('');
      setProfileSubPage('HealthDocumentsVaultSpace');
      return;
    }

    // Verifying existing password
    const checkHash = hashAccountCredential(`health_docs_${cleanUserKey}`, pass);
    if (checkHash !== storedDocsPassHash) {
      setPasswordErrorMsg(
        tr('healthDocsWrongPassword', 'Incorrect password. Your Health Documents remain locked.')
      );
      return;
    }

    // Decrypt vault with the verified password
    let loadedVault = {
      'my-documents': [],
      'family-documents': [],
      'health-id': []
    };
    try {
      const rawCipher = localStorage.getItem(getHealthDocsVaultKey(cleanUserKey));
      if (rawCipher) {
        const dec = decryptCycleDataWithPassword(
          rawCipher,
          `hdocs_${cleanUserKey}`,
          pass
        );
        if (dec && typeof dec === 'object') {
          loadedVault = {
            'my-documents': Array.isArray(dec['my-documents']) ? dec['my-documents'] : [],
            'family-documents': Array.isArray(dec['family-documents']) ? dec['family-documents'] : [],
            'health-id': Array.isArray(dec['health-id']) ? dec['health-id'] : []
          };
        }
      }
    } catch (_) {}

    setUnlockedDocsPassword(pass);
    setVaultData(loadedVault);
    setPasswordInputVal('');
    setPasswordErrorMsg('');
    setProfileSubPage('HealthDocumentsVaultSpace');
  };

  const persistEncryptedVault = (nextVault) => {
    setVaultData(nextVault);
    if (!unlockedDocsPassword) return;
    try {
      const enc = encryptCycleDataWithPassword(
        nextVault,
        `hdocs_${cleanUserKey}`,
        unlockedDocsPassword
      );
      if (enc) {
        localStorage.setItem(getHealthDocsVaultKey(cleanUserKey), enc);
      }
    } catch (_) {}
  };

  const handleFileUpload = (e) => {
    const files = Array.from((e.target && e.target.files) || []);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target && ev.target.result ? String(ev.target.result) : '';
        const entry = {
          id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          title: newDocTitle.trim() || file.name,
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          sizeKb: Math.max(1, Math.round((file.size || 0) / 1024)),
          notes: newDocNotes.trim(),
          uploadedAt: new Date().toISOString().slice(0, 10),
          dataUrl
        };
        setVaultData((prev) => {
          const catList = Array.isArray(prev[activeDocCategory]) ? prev[activeDocCategory] : [];
          const nextVault = {
            ...prev,
            [activeDocCategory]: [entry, ...catList]
          };
          if (unlockedDocsPassword) {
            try {
              const enc = encryptCycleDataWithPassword(
                nextVault,
                `hdocs_${cleanUserKey}`,
                unlockedDocsPassword
              );
              if (enc) {
                localStorage.setItem(getHealthDocsVaultKey(cleanUserKey), enc);
              }
            } catch (_) {}
          }
          return nextVault;
        });
        setNewDocTitle('');
        setNewDocNotes('');
        setUploadStatusMsg(
          tr('healthDocSavedSuccess', 'Encrypted & saved to your Health Documents vault!')
        );
        setTimeout(() => setUploadStatusMsg(''), 3500);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleAddTextOnlyNoteOrId = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!newDocTitle.trim() && !newDocNotes.trim()) return;
    const entry = {
      id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: newDocTitle.trim() || tr('healthIdRecordDefaultTitle', 'Health ID / Medical Record'),
      fileName: '',
      mimeType: 'text/plain',
      sizeKb: 1,
      notes: newDocNotes.trim(),
      uploadedAt: new Date().toISOString().slice(0, 10),
      dataUrl: ''
    };
    const catList = Array.isArray(vaultData[activeDocCategory]) ? vaultData[activeDocCategory] : [];
    const nextVault = {
      ...vaultData,
      [activeDocCategory]: [entry, ...catList]
    };
    persistEncryptedVault(nextVault);
    setNewDocTitle('');
    setNewDocNotes('');
    setUploadStatusMsg(
      tr('healthDocSavedSuccess', 'Encrypted & saved to your Health Documents vault!')
    );
    setTimeout(() => setUploadStatusMsg(''), 3500);
  };

  const handleDeleteVaultDocument = (docId) => {
    const catList = Array.isArray(vaultData[activeDocCategory]) ? vaultData[activeDocCategory] : [];
    const nextVault = {
      ...vaultData,
      [activeDocCategory]: catList.filter((d) => d.id !== docId)
    };
    persistEncryptedVault(nextVault);
  };

  const rawDocCategories = [
    {
      id: 'my-documents',
      label: tr('myDocumentsBtnLabel', 'My Documents'),
      desc: tr(
        'myDocumentsCategoryDesc',
        'Upload and save your personal clinic papers, prescriptions, lab results, maternity cards, or vaccination records.'
      )
    },
    {
      id: 'family-documents',
      label: tr('familyDocumentsBtnLabel', 'Family Documents'),
      desc: tr(
        'familyDocumentsCategoryDesc',
        'Upload and save your children’s or family members’ birth records, immunization cards, and clinic papers.'
      )
    },
    {
      id: 'health-id',
      label: tr('healthIdBtnLabel', 'Health ID'),
      desc: tr(
        'healthIdCategoryDesc',
        'Upload photos of your Health ID, refugee / UNHCR registration card, clinic ID card, blood type, and emergency medical notes.'
      )
    }
  ];

  // Sort the 3 Health Document category buttons so favorited (yellow star) buttons rise vertically to the top!
  const sortedDocCategories = [...rawDocCategories].sort((a, b) => {
    const tA = (favState.docFavTimestamps && favState.docFavTimestamps[a.id]) || 0;
    const tB = (favState.docFavTimestamps && favState.docFavTimestamps[b.id]) || 0;
    if (tA && !tB) return -1;
    if (!tA && tB) return 1;
    if (tA && tB) return tA - tB;
    return 0;
  });

  return {
    storedDocsPassHash,
    unlockedDocsPassword,
    setUnlockedDocsPassword,
    passwordInputVal,
    setPasswordInputVal,
    passwordConfirmVal,
    setPasswordConfirmVal,
    passwordErrorMsg,
    activeDocCategory,
    setActiveDocCategory,
    vaultData,
    newDocTitle,
    setNewDocTitle,
    newDocNotes,
    setNewDocNotes,
    uploadStatusMsg,
    rawDocCategories,
    sortedDocCategories,
    handleRequestOpenHealthDocs,
    handleUnlockOrCreateHealthDocsPassword,
    handleFileUpload,
    handleAddTextOnlyNoteOrId,
    handleDeleteVaultDocument
  };
}

// ============================================================================
// SUB-PAGE 1: HealthDocumentsPasswordGate1 (Password Always Required!)
// ============================================================================
export function HealthDocumentsPasswordGate({
  UserNameChoiceInsert1 = 'User',
  tr = (_key, fallback) => fallback,
  isRtl = false,
  vault,
  onBack = () => {}
}) {
  return h(
    'div',
    {
      id: 'HealthDocumentsPasswordGate1',
      dir: isRtl ? 'rtl' : 'ltr',
      className: 'max-w-xl w-full mx-auto p-4 sm:p-6 space-y-5 select-none'
    },
    h(
      'div',
      {
        className: 'bg-white rounded-3xl p-6 border-[2.5px] border-black shadow-md space-y-4'
      },
      h(
        'div',
        { className: 'flex items-center justify-between gap-2 flex-wrap border-b-2 border-black pb-3' },
        h(
          'h2',
          { className: 'text-lg sm:text-xl font-black text-[#9F133A] flex items-center gap-2' },
          renderNeonPinkHeartLockIcon(26),
          h('span', null, `${UserNameChoiceInsert1}'s Health Documents`)
        ),
        h(
          'button',
          {
            type: 'button',
            onClick: onBack,
            className:
              'px-3 py-1 rounded-xl border-2 border-black bg-white hover:bg-black/5 text-xs font-black text-black cursor-pointer'
          },
          `${isRtl ? '→' : '←'} ${tr('backBtnLabel', 'Back')}`
        )
      ),
      h(
        'p',
        { className: 'text-xs sm:text-sm font-bold text-black/85 leading-relaxed' },
        vault.storedDocsPassHash
          ? tr(
              'enterHealthDocsPassPrompt',
              'A password is always required to open your Health Documents vault. Enter your password below to unlock My Documents, Family Documents, and Health ID.'
            )
          : tr(
              'createHealthDocsPassPrompt',
              'Create a private password to lock your Health Documents vault. You will need this password every time you open My Documents, Family Documents, or Health ID.'
            )
      ),
      h(
        'form',
        { onSubmit: vault.handleUnlockOrCreateHealthDocsPassword, className: 'space-y-3' },
        h(
          'div',
          { className: 'space-y-1' },
          h(
            'label',
            { className: 'block text-xs font-black uppercase text-[#9F133A]' },
            vault.storedDocsPassHash
              ? tr('enterVaultPasswordLabel', 'Health Documents Password')
              : tr('createVaultPasswordLabel', 'Create Health Documents Password')
          ),
          h('input', {
            type: 'password',
            value: vault.passwordInputVal,
            onChange: (e) => vault.setPasswordInputVal(e.target.value),
            placeholder: tr('typePasswordPlaceholder', 'Type your password...'),
            autoFocus: true,
            className:
              'w-full px-4 py-3 rounded-xl border-2 border-black bg-white text-black font-bold text-sm outline-none'
          })
        ),
        !vault.storedDocsPassHash &&
          h(
            'div',
            { className: 'space-y-1' },
            h(
              'label',
              { className: 'block text-xs font-black uppercase text-[#9F133A]' },
              tr('confirmVaultPasswordLabel', 'Confirm Password')
            ),
            h('input', {
              type: 'password',
              value: vault.passwordConfirmVal,
              onChange: (e) => vault.setPasswordConfirmVal(e.target.value),
              placeholder: tr('retypePasswordPlaceholder', 'Type your password again...'),
              className:
                'w-full px-4 py-3 rounded-xl border-2 border-black bg-white text-black font-bold text-sm outline-none'
            })
          ),
        vault.passwordErrorMsg &&
          h(
            'div',
            {
              className:
                'p-3 rounded-xl border-2 border-black bg-[#FFE4E6] text-xs font-black text-[#9F133A]'
            },
            vault.passwordErrorMsg
          ),
        h(
          'button',
          {
            type: 'submit',
            className:
              'w-full py-3.5 px-5 rounded-2xl border-2 border-black text-white font-black text-sm sm:text-base shadow-md cursor-pointer transition-transform active:scale-98 flex items-center justify-center gap-2.5',
            style: {
              background: 'linear-gradient(135deg, #9F133A 0%, #CF366C 100%)'
            }
          },
          renderNeonPinkHeartLockIcon(24),
          h(
            'span',
            null,
            vault.storedDocsPassHash
              ? tr('unlockHealthDocsBtn', 'Unlock Health Documents')
              : tr('setPasswordAndOpenBtn', 'Set Password & Open Health Documents')
          )
        )
      )
    )
  );
}

// ============================================================================
// SUB-PAGE 2: HealthDocumentsVaultSpace1 (Unlocked 3-Button Space)
// ============================================================================
export function HealthDocumentsVaultSpace({
  UserNameChoiceInsert1 = 'User',
  tr = (_key, fallback) => fallback,
  isRtl = false,
  favState = { docFavTimestamps: {} },
  toggleDocCategoryFavoriteStar = () => {},
  vault,
  onLockAndBack = () => {}
}) {
  const activeCatObj =
    vault.rawDocCategories.find((c) => c.id === vault.activeDocCategory) ||
    vault.rawDocCategories[0];
  const currentDocsList = Array.isArray(vault.vaultData[activeCatObj.id])
    ? vault.vaultData[activeCatObj.id]
    : [];

  return h(
    'div',
    {
      id: 'HealthDocumentsVaultSpace1',
      dir: isRtl ? 'rtl' : 'ltr',
      className: 'max-w-2xl w-full mx-auto p-4 sm:p-6 space-y-5 select-none'
    },
    h(
      'div',
      {
        className: 'bg-white rounded-3xl p-5 sm:p-6 border-[2.5px] border-black shadow-md space-y-5'
      },
      // Header with Lock & Back button
      h(
        'div',
        { className: 'flex items-center justify-between gap-2 flex-wrap border-b-2 border-black pb-3.5' },
        h(
          'div',
          null,
          h(
            'h2',
            { className: 'text-xl sm:text-2xl font-black text-[#9F133A]' },
            `${UserNameChoiceInsert1}'s Health Documents`
          ),
          h(
            'p',
            { className: 'text-xs font-bold text-black/75' },
            tr(
              'healthDocsVaultSub',
              'Password-locked personal & family healthcare document keeper (auto-locks when you leave).'
            )
          )
        ),
        h(
          'button',
          {
            type: 'button',
            onClick: () => {
              vault.setUnlockedDocsPassword('');
              onLockAndBack();
            },
            className:
              'px-3.5 py-1.5 rounded-xl border-2 border-black bg-[#FFF0FA] hover:bg-[#FCE4F4] text-xs font-black text-[#9F133A] cursor-pointer inline-flex items-center gap-2'
          },
          renderNeonPinkHeartLockIcon(20),
          h('span', null, tr('lockAndBackBtn', 'Lock & Back to Profile'))
        )
      ),

      // The 3 Buttons inside the unlocked space: My Documents, Family Documents, and Health ID
      h(
        'div',
        { className: 'flex flex-col gap-2.5' },
        vault.sortedDocCategories.map((cat) => {
          const isFav = Boolean(favState.docFavTimestamps && favState.docFavTimestamps[cat.id]);
          const isSelected = activeCatObj.id === cat.id;
          const docCount = Array.isArray(vault.vaultData[cat.id]) ? vault.vaultData[cat.id].length : 0;
          return h(
            'button',
            {
              key: cat.id,
              type: 'button',
              onClick: () => vault.setActiveDocCategory(cat.id),
              className:
                'w-full px-4 py-3 rounded-full border-[2.5px] flex items-center justify-between gap-3 cursor-pointer transition-transform active:scale-[0.99] shadow-sm',
              style: {
                borderColor: isSelected ? '#000000' : '#CF366C',
                backgroundColor: isSelected ? '#FCE4F4' : '#FFFFFF',
                boxShadow: isSelected ? '0 0 0 2px #9F133A' : 'none'
              }
            },
            h(
              'div',
              { className: 'flex items-center gap-2.5 min-w-0' },
              renderFavoriteStarIcon(isFav, () => toggleDocCategoryFavoriteStar(cat.id)),
              h(
                'span',
                { className: 'text-base sm:text-lg font-black text-[#9F133A] truncate' },
                cat.label
              )
            ),
            h(
              'span',
              {
                className:
                  'px-2.5 py-0.5 rounded-full border border-black bg-white text-xs font-black text-black shrink-0'
              },
              `${docCount} ${docCount === 1 ? 'doc' : 'docs'}`
            )
          );
        })
      ),

      // Active Category Upload & Record Area
      h(
        'div',
        {
          className: 'p-4 sm:p-5 rounded-3xl border-2 border-black bg-[#FFF9FC] space-y-4'
        },
        h(
          'div',
          { className: 'space-y-1' },
          h(
            'h3',
            { className: 'text-base sm:text-lg font-black text-[#9F133A]' },
            activeCatObj.label
          ),
          h('p', { className: 'text-xs font-bold text-black/80' }, activeCatObj.desc)
        ),

        // Title & Optional Notes inputs + File Upload Trigger
        h(
          'div',
          { className: 'space-y-2.5 bg-white p-4 rounded-2xl border-2 border-black' },
          h(
            'div',
            { className: 'text-xs font-black uppercase text-[#9F133A]' },
            tr('addOrUploadDocHeader', 'Upload a Document Photo / PDF or Save a Health Record:')
          ),
          h('input', {
            type: 'text',
            value: vault.newDocTitle,
            onChange: (e) => vault.setNewDocTitle(e.target.value),
            placeholder: tr(
              'docTitlePlaceholder',
              'Document title (e.g., Vaccination Card, Clinic ID, Child Birth Record)...'
            ),
            className:
              'w-full px-3.5 py-2 rounded-xl border-2 border-black text-xs sm:text-sm font-bold text-black outline-none'
          }),
          h('textarea', {
            rows: 2,
            value: vault.newDocNotes,
            onChange: (e) => vault.setNewDocNotes(e.target.value),
            placeholder: tr(
              'docNotesPlaceholder',
              'Optional notes (e.g., ID number, blood type, clinic name, date, medicine dose)...'
            ),
            className:
              'w-full px-3.5 py-2 rounded-xl border-2 border-black text-xs sm:text-sm font-bold text-black outline-none resize-y'
          }),
          h(
            'div',
            { className: 'flex flex-wrap items-center gap-2.5 pt-1' },
            h(
              'label',
              {
                className:
                  'px-4 py-2.5 rounded-2xl border-2 border-black text-white font-black text-xs sm:text-sm cursor-pointer shadow-sm inline-flex items-center gap-2',
                style: {
                  background: 'linear-gradient(135deg, #9F133A 0%, #CF366C 100%)'
                }
              },
              h('span', null, '+'),
              h('span', null, tr('uploadFileOrPhotoBtn', 'Upload Document / Photo')),
              h('input', {
                type: 'file',
                accept: 'image/*,.pdf,.doc,.docx,.txt',
                multiple: true,
                onChange: vault.handleFileUpload,
                className: 'hidden'
              })
            ),
            h(
              'button',
              {
                type: 'button',
                onClick: vault.handleAddTextOnlyNoteOrId,
                className:
                  'px-4 py-2.5 rounded-2xl border-2 border-black bg-[#FFF0FA] hover:bg-[#FCE4F4] text-[#9F133A] font-black text-xs sm:text-sm cursor-pointer'
              },
              tr('saveWrittenRecordBtn', 'Save Written Record / ID Note')
            )
          ),
          vault.uploadStatusMsg &&
            h(
              'div',
              {
                className:
                  'p-2.5 rounded-xl border border-[#059669] bg-[#ECFDF5] text-xs font-black text-[#065F46]'
              },
              `✓ ${vault.uploadStatusMsg}`
            )
        ),

        // Saved Documents List inside this category
        h(
          'div',
          { className: 'space-y-2.5' },
          h(
            'div',
            { className: 'text-xs font-black uppercase text-black/75' },
            `${tr('savedInCategoryLabel', 'Saved in')} ${activeCatObj.label} (${currentDocsList.length}):`
          ),
          currentDocsList.length === 0
            ? h(
                'div',
                {
                  className:
                    'p-4 rounded-2xl border-2 border-dashed border-black/30 bg-white text-center text-xs font-bold text-black/65'
                },
                tr(
                  'noDocsUploadedYetMsg',
                  'No documents saved here yet. Use "Upload Document / Photo" above to add one.'
                )
              )
            : currentDocsList.map((doc) =>
                h(
                  'div',
                  {
                    key: doc.id,
                    className:
                      'p-3.5 rounded-2xl border-2 border-black bg-white flex flex-col gap-2 shadow-xs'
                  },
                  h(
                    'div',
                    { className: 'flex items-start justify-between gap-2' },
                    h(
                      'div',
                      { className: 'min-w-0' },
                      h(
                        'div',
                        { className: 'text-sm font-black text-[#9F133A] break-words' },
                        doc.title
                      ),
                      h(
                        'div',
                        { className: 'text-[11px] font-bold text-black/65' },
                        `${doc.uploadedAt}${doc.fileName ? ` • ${doc.fileName} (${doc.sizeKb} KB)` : ''}`
                      )
                    ),
                    h(
                      'div',
                      { className: 'flex items-center gap-1.5 shrink-0' },
                      doc.dataUrl &&
                        h(
                          'a',
                          {
                            href: doc.dataUrl,
                            download: doc.fileName || `${doc.title}.dat`,
                            className:
                              'px-2.5 py-1 rounded-lg border border-black bg-[#FFF0FA] text-[11px] font-black text-[#9F133A] no-underline'
                          },
                          tr('downloadDocBtn', 'Download')
                        ),
                      h(
                        'button',
                        {
                          type: 'button',
                          onClick: () => vault.handleDeleteVaultDocument(doc.id),
                          className:
                            'px-2 py-1 rounded-lg border border-black bg-white hover:bg-black/5 text-[11px] font-black text-black cursor-pointer'
                        },
                        '✕'
                      )
                    )
                  ),
                  doc.notes &&
                    h(
                      'p',
                      {
                        className:
                          'text-xs font-bold text-black/85 bg-[#FFF9FC] p-2.5 rounded-xl border border-black/15 whitespace-pre-wrap break-words'
                      },
                      doc.notes
                    ),
                  doc.dataUrl &&
                    doc.mimeType &&
                    doc.mimeType.startsWith('image/') &&
                    h('img', {
                      src: doc.dataUrl,
                      alt: doc.title,
                      className:
                        'max-h-56 w-auto rounded-xl border border-black/30 object-contain mx-auto mt-1'
                    })
                )
              )
        )
      )
    )
  );
}

// ============================================================================
// PROFILE BUBBLE: UserHealthDocumentsBubble1
// ============================================================================
export function UserHealthDocumentsBubble({
  UserNameChoiceInsert1 = 'User',
  tr = (_key, fallback) => fallback,
  favState = { docFavTimestamps: {} },
  toggleDocCategoryFavoriteStar = () => {},
  vault
}) {
  return h(
    'div',
    {
      id: 'UserHealthDocumentsBubble1',
      className: 'bg-white rounded-[32px] p-6 border-[2.5px] shadow-sm space-y-4',
      style: { borderColor: '#CF366C' }
    },
    h(
      'div',
      { className: 'text-center space-y-1' },
      h(
        'h3',
        {
          className: 'text-xl sm:text-2xl font-black',
          style: { color: '#9F133A' }
        },
        `${UserNameChoiceInsert1}'s ${tr('healthDocumentsTitleSuffix', 'Health Documents')}`
      ),
      h(
        'div',
        {
          className:
            'inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black bg-[#FFF0FA] text-[11px] font-black text-[#9F133A]'
        },
        renderNeonPinkHeartLockIcon(18),
        h('span', null, 'Password Always Required to Open')
      )
    ),

    // 3 Favoritable Buttons that trigger the required Password Gate before opening that section
    h(
      'div',
      { className: 'flex flex-col items-center gap-3 pt-1' },
      vault.sortedDocCategories.map((cat) => {
        const isFav = Boolean(favState.docFavTimestamps && favState.docFavTimestamps[cat.id]);
        return h(
          'div',
          {
            key: `preview-${cat.id}`,
            onClick: () => vault.handleRequestOpenHealthDocs(cat.id),
            className:
              'w-full max-w-md px-5 py-3.5 rounded-full border-[2.5px] flex items-center justify-between gap-3 shadow-sm cursor-pointer transition-transform active:scale-[0.99]',
            style: {
              borderColor: '#CF366C',
              backgroundColor: '#FFF5FA'
            }
          },
          h(
            'div',
            { className: 'flex items-center gap-3 min-w-0' },
            renderFavoriteStarIcon(isFav, () => toggleDocCategoryFavoriteStar(cat.id)),
            h(
              'span',
              {
                className: 'text-base sm:text-lg font-black leading-tight truncate',
                style: { color: '#9F133A' }
              },
              cat.label
            )
          ),
          renderNeonPinkHeartLockIcon(24)
        );
      })
    )
  );
}
