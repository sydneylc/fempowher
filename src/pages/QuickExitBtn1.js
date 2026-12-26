/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState, useEffect, useRef } from 'https://esm.sh/react@18.3.1';

const h = React.createElement;

export default function QuickExitBtn1({ label, isRtl, onBeforeExit }) {
  // 'expanded' = compact Quick Exit! tab
  // 'slinked'  = smaller slimmer tab peeking out from the side after idle
  const [dockState, setDockState] = useState('expanded');
  const [isHovered, setIsHovered] = useState(false);
  const idleTimerRef = useRef(null);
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

  // Auto-slink away into a slimmer side tab after 5.5s of no interaction
  const scheduleAutoSlink = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setDockState('slinked');
    }, 5500);
  };

  useEffect(() => {
    scheduleAutoSlink();
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, []);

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

  const baseText = (label || 'Quick Exit').trim();
  const displayLabel = baseText.endsWith('!') ? baseText : `${baseText}!`;

  const isExpanded = dockState === 'expanded' || isHovered;

  const handleMouseEnter = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    scheduleAutoSlink();
  };

  const handleClick = (e) => {
    // On touch screens without hover, tapping the slinked tab pops it open first; clicking when expanded exits immediately
    if (!isExpanded) {
      e.preventDefault();
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      setIsHovered(true);
      setDockState('expanded');
      return;
    }
    triggerQuickExit();
  };

  const borderRadiusSide = isRtl ? '0 8px 8px 0' : '8px 0 0 8px';

  return h(
    'button',
    {
      type: 'button',
      id: 'QuickExitBtn1',
      className: 'fpw-quick-exit-dock fpw-quick-exit-btn select-none cursor-pointer',
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onClick: handleClick,
      'aria-label': 'Quick Exit - leave this site immediately',
      title: isExpanded
        ? 'Quick Exit! (click or press Esc twice)'
        : 'Hover to open Quick Exit',
      style: {
        position: 'fixed',
        top: '58px',
        right: isRtl ? 'auto' : 0,
        left: isRtl ? 0 : 'auto',
        zIndex: 99999,
        background: 'linear-gradient(180deg, #6E0926 0%, #9F133A 100%)',
        color: '#FFFFFF',
        border: '1.5px solid #FEACEC',
        borderRight: isRtl ? '1.5px solid #FEACEC' : 'none',
        borderLeft: isRtl ? 'none' : '1.5px solid #FEACEC',
        borderRadius: borderRadiusSide,
        boxShadow: isRtl
          ? '2px 0 10px rgba(110, 9, 38, 0.32)'
          : '-2px 0 10px rgba(110, 9, 38, 0.32)',
        padding: isExpanded ? '9px 5px' : '7px 3px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: isExpanded ? 1 : 0.86
      }
    },
    h(
      'span',
      {
        style: {
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          fontSize: isExpanded ? '10px' : '8.5px',
          fontWeight: 800,
          letterSpacing: isExpanded ? '0.07em' : '0.05em',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          transition: 'font-size 0.22s ease'
        }
      },
      isExpanded ? displayLabel : baseText
    )
  );
}
