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
  // 'expanded' = compact Quick Exit! + Not now attached at bottom
  // 'slinked'  = auto-tucked smaller tab peeking out after idle
  // 'sliver'   = ultra-slim sliver after user clicks "Not now"
  const [dockState, setDockState] = useState('expanded');
  const [isHovered, setIsHovered] = useState(false);
  const dismissedByNotNowRef = useRef(false);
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

  // Auto-slink away after 5.5s of no interaction
  const scheduleAutoSlink = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setDockState(dismissedByNotNowRef.current ? 'sliver' : 'slinked');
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
  const isSliver = !isExpanded && dockState === 'sliver';

  const handleMouseEnter = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (dismissedByNotNowRef.current) {
      setDockState('sliver');
    } else {
      scheduleAutoSlink();
    }
  };

  const handleNotNowClick = (e) => {
    e.stopPropagation();
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    dismissedByNotNowRef.current = true;
    setIsHovered(false);
    setDockState('sliver');
  };

  const handleMainClick = (e) => {
    // If collapsed (e.g., on touch screens without hover), first tap pops it out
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
    'div',
    {
      id: 'QuickExitBtn1',
      className: 'fpw-quick-exit-dock select-none',
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      style: {
        position: 'fixed',
        top: '50%',
        transform: 'translateY(-50%)',
        right: isRtl ? 'auto' : 0,
        left: isRtl ? 0 : 'auto',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        overflow: 'hidden',
        borderRadius: borderRadiusSide,
        border: '1.5px solid #FEACEC',
        borderRight: isRtl ? '1.5px solid #FEACEC' : 'none',
        borderLeft: isRtl ? 'none' : '1.5px solid #FEACEC',
        boxShadow: isRtl
          ? '2px 0 10px rgba(110, 9, 38, 0.32)'
          : '-2px 0 10px rgba(110, 9, 38, 0.32)',
        transition: 'all 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: isSliver ? 0.72 : isExpanded ? 1 : 0.88
      }
    },
    // Main Quick Exit! button (or slim peeking tab / sliver when tucked away)
    h(
      'button',
      {
        type: 'button',
        className: 'fpw-quick-exit-btn cursor-pointer',
        onClick: handleMainClick,
        'aria-label': 'Quick Exit - leave this site immediately',
        title: isExpanded
          ? 'Quick Exit! (click or press Esc twice)'
          : 'Hover to open Quick Exit',
        style: {
          background: 'linear-gradient(180deg, #6E0926 0%, #9F133A 100%)',
          color: '#FFFFFF',
          border: 'none',
          padding: isSliver ? '22px 4px' : isExpanded ? '9px 5px' : '7px 3px',
          minWidth: isSliver ? '8px' : 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.24s cubic-bezier(0.22, 1, 0.36, 1)'
        }
      },
      !isSliver &&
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
    ),
    // Attached small "Not now" button at the bottom when popped out
    isExpanded &&
      h(
        'button',
        {
          type: 'button',
          className: 'fpw-quick-exit-notnow cursor-pointer',
          onClick: handleNotNowClick,
          'aria-label': 'Hide Quick Exit into a small side sliver for now',
          title: 'Tuck Quick Exit away to a small sliver (hover to bring back)',
          style: {
            background: '#FFF0FA',
            color: '#9F133A',
            border: 'none',
            borderTop: '1px solid #FEACEC',
            padding: '5px 3px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.16s ease'
          }
        },
        h(
          'span',
          {
            style: {
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              fontSize: '8px',
              fontWeight: 800,
              letterSpacing: '0.04em',
              lineHeight: 1,
              whiteSpace: 'nowrap'
            }
          },
          'Not now'
        )
      )
  );
}
