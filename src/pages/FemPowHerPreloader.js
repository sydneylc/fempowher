/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React from 'https://esm.sh/react@18.3.1';
import { LOADING_SCREEN_WORD_ROWS } from '../data/translations.js?v=429';

const h = React.createElement;

// ============================================================================
// FemPowHerPreloader — Automatic Loading Screen
// Solid #CF366C background, 10 rows of plain #FEACEC Kefa words moving across,
// and large "FemPowHer"centered at the bottom in #FEACEC.
// ============================================================================
export default function FemPowHerPreloader() {
  return h(
    'div',
    {
      className: 'fixed inset-0 z-50 flex flex-col justify-between overflow-hidden select-none',
      style: {
        backgroundColor: '#CF366C',
        color: '#FEACEC',
        fontFamily: "'Kefa', 'Noto Sans Bengali', 'Noto Sans Hanifi Rohingya', Georgia, serif"
      }
    },
    h(
      'div',
      {
        className: 'flex-1 min-h-0 flex flex-col justify-between overflow-hidden',
        style: {
          paddingTop: 'clamp(4px, 1.4vh, 16px)',
          paddingBottom: 'clamp(4px, 1.4vh, 16px)'
        }
      },
      LOADING_SCREEN_WORD_ROWS.map((rowWords, rowIdx) => {
        const repeated = [...rowWords, ...rowWords, ...rowWords];
        const animClass = rowIdx % 2 === 0 ? 'train-ticker-left' : 'train-ticker-right';
        return h(
          'div',
          {
            key: rowIdx,
            className: 'flex-1 min-h-0 w-full flex items-center overflow-x-hidden overflow-y-visible whitespace-nowrap'
          },
          h(
            'div',
            { className: animClass },
            repeated.map((word, wIdx) =>
              h(
                'span',
                {
                  key: wIdx,
                  className: 'inline-block font-normal tracking-wide',
                  style: {
                    color: '#FEACEC',
                    fontSize: 'clamp(11px, min(4.2vh, 3.8vw), 36px)',
                    lineHeight: '1.15',
                    marginLeft: 'clamp(8px, 1.8vw, 28px)',
                    marginRight: 'clamp(8px, 1.8vw, 28px)'
                  }
                },
                word
              )
            )
          )
        );
      })
    ),
    h(
      'div',
      {
        className: 'text-center shrink-0',
        style: {
          paddingTop: 'clamp(4px, 1.2vh, 12px)',
          paddingBottom: 'clamp(8px, 3vh, 32px)'
        }
      },
      h(
        'div',
        {
          className: 'font-normal tracking-wide',
          style: {
            color: '#FEACEC',
            fontSize: 'clamp(24px, min(11vh, 11vw), 72px)',
            lineHeight: '1.05'
          }
        },
        'FemPowHer'
      )
    )
  );
}
