/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useEffect, useRef } from 'https://esm.sh/react@18.3.1';

const h = React.createElement;

export default function QuickExitBtn1({ label, isRtl, onBeforeExit }) {
  const lastEscRef = useRef(0);
  const onBeforeExitRef = useRef(onBeforeExit);
  onBeforeExitRef.current = onBeforeExit;

  const triggerQuickExit = () => {
    try {
      if (typeof onBeforeExitRef.current === 'function') {
        onBeforeExitRef.current();
      }
    } catch (e) {}

    try {
      window.sessionStorage.clear();
    } catch (e) {}

    try {
      document.title = 'New Tab';
      const rootEl = document.getElementById('root');
      if (rootEl) {
        rootEl.style.display = 'none';
      }
      document.documentElement.style.backgroundColor = '#FFFFFF';
      document.body.style.backgroundColor = '#FFFFFF';
    } catch (e) {}

    try {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        window.location.replace('about:blank');
      } else {
        window.location.replace('https://www.google.com');
      }
    } catch (e) {
      window.location.href = 'about:blank';
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        const now = Date.now();
        if (now - lastEscRef.current <= 600) {
          lastEscRef.current = 0;
          triggerQuickExit();
        } else {
          lastEscRef.current = now;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const displayLabel = (label || 'Quick Exit').toUpperCase();

  return h(
    'button',
    {
      type: 'button',
      id: 'QuickExitBtn1',
      className: 'fpw-quick-exit-btn select-none cursor-pointer',
      onClick: triggerQuickExit,
      'aria-label': 'Quick Exit — leave this site immediately',
      title: 'Quick Exit (click or press Esc twice)',
      style: {
        position: 'fixed',
        top: '50%',
        transform: 'translateY(-50%)',
        right: isRtl ? 'auto' : 0,
        left: isRtl ? 0 : 'auto',
        zIndex: 99999,
        background: 'linear-gradient(180deg, #6E0926 0%, #9F133A 100%)',
        color: '#FFFFFF',
        border: '2px solid #FEACEC',
        borderRight: isRtl ? '2px solid #FEACEC' : 'none',
        borderLeft: isRtl ? 'none' : '2px solid #FEACEC',
        borderRadius: isRtl ? '0 10px 10px 0' : '10px 0 0 10px',
        boxShadow: isRtl
          ? '3px 0 14px rgba(110, 9, 38, 0.38)'
          : '-3px 0 14px rgba(110, 9, 38, 0.38)',
        padding: '12px 7px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px'
      }
    },
    h(
      'svg',
      {
        width: '14',
        height: '14',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: '#FEACEC',
        strokeWidth: '2.2',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true'
      },
      h('path', { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' }),
      h('polyline', { points: '16 17 21 12 16 7' }),
      h('line', { x1: '21', y1: '12', x2: '9', y2: '12' })
    ),
    h(
      'span',
      {
        style: {
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          fontSize: '11px',
          fontWeight: 800,
          letterSpacing: '0.12em',
          lineHeight: 1
        }
      },
      displayLabel
    )
  );
}
