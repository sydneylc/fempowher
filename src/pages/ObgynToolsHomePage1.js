/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState, useMemo, useEffect } from 'https://esm.sh/react@18.3.1';
import { renderSubpageBackButton } from './PregnancyHomePage.js?v=429';
import ObgynTool3DViewer from '../components/ObgynTool3DViewer.js?v=537';
import {
  ClinicianBetweenLegsView,
  SideAnatomyCrossSectionView
} from '../components/ObgynToolAnatomyViews.js?v=537';
import {
  MY_VAGINA_STORAGE_KEY,
  loadSavedMyVaginaState,
  getResolvedMyVaginaConfig
} from '../data/myVaginaSvgData.js?v=501';

const h = React.createElement;

const SPECULUM_SIZE_VARIANTS = [
  {
    id: 'pederson',
    name: 'Pederson',
    tag: 'Flat & narrow',
    desc: 'Features flat, narrow blades. Helpful for someone with a narrower vaginal canal, which is completely normal, or when pelvic floor muscles feel tense.'
  },
  {
    id: 'long_pederson',
    name: 'Long Pederson',
    tag: 'Narrow & longer',
    desc: 'Features the same flat, narrow blades as a standard Pederson, with extra length to reach a deeper vaginal canal or higher cervix, which is completely normal.'
  },
  {
    id: 'graves',
    name: 'Graves',
    tag: 'Wider & curved',
    desc: 'Features wider, curved blades. Helpful for someone with a larger or wider vaginal canal, which is completely normal, or when a broader view of the cervix is needed.'
  },
  {
    id: 'huffman',
    name: 'Huffman / Pediatric',
    tag: 'Extra-narrow & short',
    desc: 'Features extra-narrow, shorter blades. Helpful for someone with a smaller vaginal opening or narrower canal, which is completely normal, as well as adolescent or pediatric exams.'
  }
];

function renderSpeculumSizeWidgetIcon(sizeId) {
  if (sizeId === 'pederson') {
    return h(
      'svg',
      { viewBox: '0 0 44 44', className: 'w-9 h-9 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      h('path', { d: 'M7 15.5 L28 21.5 L27 24.5 L8 18.2 C6.5 17.7, 6.2 16.2, 7 15.5 Z', fill: '#94A3B8', stroke: '#2B2235', strokeWidth: '1.4', strokeLinejoin: 'round' }),
      h('path', { d: 'M24 23 L24.5 36.5 C24.6 38, 26.8 38, 27 36.5 L27 23 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.4', strokeLinejoin: 'round' }),
      h('path', { d: 'M29.5 17.5 C33 18.5, 33 23, 30.5 26 L30.8 38 C30.8 40, 28 40, 27.8 38 L27.6 26 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.4', strokeLinejoin: 'round' }),
      h('path', { d: 'M7.5 11.2 C7 10, 9 9.2, 11.5 10 L30 16.2 L28.5 19.6 L9.5 13.4 C8 12.9, 7.7 12, 7.5 11.2 Z', fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: '1.5', strokeLinejoin: 'round' }),
      h('line', { x1: '29.5', y1: '27', x2: '37', y2: '31.5', stroke: '#2B2235', strokeWidth: '1.7', strokeLinecap: 'round' }),
      h('circle', { cx: '33.2', cy: '29.2', r: '2.1', fill: '#CBD5E1', stroke: '#2B2235', strokeWidth: '1.2' })
    );
  }
  if (sizeId === 'long_pederson') {
    return h(
      'svg',
      { viewBox: '0 0 44 44', className: 'w-9 h-9 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      h('path', { d: 'M3.5 14 L30 22 L29 24.8 L4.5 16.6 C3.2 16.1, 2.9 14.8, 3.5 14 Z', fill: '#94A3B8', stroke: '#2B2235', strokeWidth: '1.35', strokeLinejoin: 'round' }),
      h('path', { d: 'M26 23.2 L26.5 36.5 C26.6 38, 28.6 38, 28.8 36.5 L28.8 23.2 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.35', strokeLinejoin: 'round' }),
      h('path', { d: 'M31 18 C34.2 18.8, 34.2 23, 32 26 L32.2 38 C32.2 40, 29.6 40, 29.5 38 L29.3 26 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.35', strokeLinejoin: 'round' }),
      h('path', { d: 'M4 9.8 C3.6 8.6, 5.4 7.8, 8 8.7 L31.6 16.6 L30.2 19.8 L6 11.9 C4.6 11.4, 4.2 10.6, 4 9.8 Z', fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: '1.45', strokeLinejoin: 'round' }),
      h('line', { x1: '31', y1: '27', x2: '38.2', y2: '31.5', stroke: '#2B2235', strokeWidth: '1.65', strokeLinecap: 'round' }),
      h('circle', { cx: '34.6', cy: '29.2', r: '2.0', fill: '#CBD5E1', stroke: '#2B2235', strokeWidth: '1.2' })
    );
  }
  if (sizeId === 'graves') {
    return h(
      'svg',
      { viewBox: '0 0 44 44', className: 'w-9 h-9 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      h('path', { d: 'M6 17.5 C5 15, 8.5 12.8, 13.5 14.2 L29 21.5 L25.5 27.5 L10 21 C7 19.8, 6.4 18.8, 6 17.5 Z', fill: '#94A3B8', stroke: '#2B2235', strokeWidth: '1.4', strokeLinejoin: 'round' }),
      h('path', { d: 'M22 25 L23 36.8 C23.2 38.4, 25.6 38.4, 25.8 36.6 L25.5 25.5 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.4', strokeLinejoin: 'round' }),
      h('path', { d: 'M28.5 15.5 C34 16.5, 34.5 22, 31 27 L31.4 39 C31.4 41.2, 28 41.4, 27.8 39 L27.6 27.5 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.4', strokeLinejoin: 'round' }),
      h('path', { d: 'M7 10.2 C6 7.4, 10.5 5.4, 15.8 7.6 L30.8 15 C32.5 16.2, 31.8 20.6, 28.5 22.8 L25.5 24 C23.5 21.8, 21 19, 17 17.2 L9.6 13.5 C7.8 12.6, 7.4 11.4, 7 10.2 Z', fill: '#D8DEE6', stroke: '#2B2235', strokeWidth: '1.5', strokeLinejoin: 'round' }),
      h('line', { x1: '29.5', y1: '28', x2: '37.5', y2: '33', stroke: '#2B2235', strokeWidth: '1.7', strokeLinecap: 'round' }),
      h('circle', { cx: '33.6', cy: '30.5', r: '2.2', fill: '#CBD5E1', stroke: '#2B2235', strokeWidth: '1.2' })
    );
  }
  return h(
    'svg',
    { viewBox: '0 0 44 44', className: 'w-9 h-9 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
    h('path', { d: 'M14 17 L28 21.5 L27.3 23.8 L14.5 19.2 C13.3 18.8, 13.2 17.5, 14 17 Z', fill: '#94A3B8', stroke: '#2B2235', strokeWidth: '1.3', strokeLinejoin: 'round' }),
    h('path', { d: 'M24.2 22.5 L24.8 35.2 C25 36.6, 27 36.6, 27.2 35.2 L27 22.8 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.3', strokeLinejoin: 'round' }),
    h('path', { d: 'M29.2 18.2 C32.2 19, 32.2 23, 30 25.5 L30.2 36.8 C30.2 38.6, 27.8 38.6, 27.6 36.8 L27.5 25.5 Z', fill: '#B8C0CC', stroke: '#2B2235', strokeWidth: '1.3', strokeLinejoin: 'round' }),
    h('path', { d: 'M14.5 13.5 C14 12.4, 15.5 11.8, 17.5 12.4 L29.6 16.8 L28.5 19.4 L16 15.2 C14.8 14.8, 14.6 14.2, 14.5 13.5 Z', fill: '#F1F5F9', stroke: '#2B2235', strokeWidth: '1.4', strokeLinejoin: 'round' }),
    h('line', { x1: '29.2', y1: '26.6', x2: '35.8', y2: '30.5', stroke: '#2B2235', strokeWidth: '1.6', strokeLinecap: 'round' }),
    h('circle', { cx: '32.6', cy: '28.5', r: '1.9', fill: '#CBD5E1', stroke: '#2B2235', strokeWidth: '1.2' })
  );
}

const OBGYN_TOOLS_CATALOG = [
  {
    id: 'speculum',
    name: 'Speculum',
    procedureTag: 'Exams & Procedures',
    subtitle: 'Opens the vaginal canal to view the cervix.',
    details:
      'A hinged metal or plastic instrument placed into the vaginal opening and opened to hold the vaginal walls apart so your clinician can clearly see your cervix. You may feel cool pressure or fullness while it is in place. You can always ask for a smaller size or warming gel.'
  },
  {
    id: 'tenaculum',
    name: 'Tenaculum',
    procedureTag: 'Exams & Procedures',
    subtitle: 'Holds and straightens the cervix.',
    details:
      'A slender stainless-steel grasping instrument with fine curved tips that holds the outer lip of the cervix steady and straightens the cervical canal during exams or procedures. Many people feel a sharp pinch or cramp while it is in place.'
  },
  {
    id: 'uterine_sound',
    name: 'Uterine Sound',
    procedureTag: 'Exams & Procedures',
    subtitle: 'Measures uterus depth.',
    details:
      'A thin, flexible rod marked in centimeters that passes through the cervix to measure the depth and direction of the uterine cavity. Measuring often causes a brief, deep menstrual-like cramp.'
  },
  {
    id: 'insertion_tube',
    name: 'IUD Insertion Tube',
    procedureTag: 'IUD Insertion',
    subtitle: 'Thin applicator that carries the folded IUD inside.',
    details:
      'A narrow plastic tube holding the IUD with its arms folded flat so it fits through the cervix. Once positioned inside your uterus, the clinician slides the handle to release the IUD so its arms open into a T-shape, then withdraws the tube.'
  },
  {
    id: 'iud_device',
    name: 'IUD Device',
    procedureTag: 'IUD Insertion',
    subtitle: 'Small T-shaped device placed in the uterus.',
    details:
      'A flexible T-shaped device about 1.25 inches long that prevents pregnancy for 3 to 10+ years depending on the type. Hormonal IUDs release local progestin; non-hormonal copper IUDs use copper ions to stop sperm from reaching an egg. Two soft strings remain near your cervix for future removal.'
  },
  {
    id: 'medical_scissors',
    name: 'Medical Scissors',
    procedureTag: 'IUD Insertion',
    subtitle: 'Trims the IUD strings to about 3 cm below the cervix.',
    details:
      'Long, thin surgical scissors used after the applicator tube is removed to trim the two thin IUD strings to roughly 3 cm (about 1 inch) below your cervix. The strings stay tucked inside the upper vagina, and you do not feel the scissors trimming them.'
  }
];

function renderObgynToolIcon(toolId) {
  if (toolId === 'speculum') {
    return h(
      'svg',
      { viewBox: '0 0 48 48', className: 'w-9 h-9 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      h('path', {
        d: 'M7.5 16.5 C6.5 14.5, 9.5 12.8, 13.5 14 L30 22.5 L26.5 27.5 L11 19.5 C8.5 18.2, 8 17.4, 7.5 16.5 Z',
        fill: '#94A3B8',
        stroke: '#2B2235',
        strokeWidth: '1.6',
        strokeLinejoin: 'round'
      }),
      h('path', {
        d: 'M21 25.5 L22.2 38.5 C22.5 40.2, 24.8 40.2, 25 38.2 L24.6 26.5 Z',
        fill: '#B8C0CC',
        stroke: '#2B2235',
        strokeWidth: '1.6',
        strokeLinejoin: 'round'
      }),
      h('path', {
        d: 'M28.5 17 C33.5 17.5, 34 22.5, 30.8 27.5 L31.2 41.5 C31.2 44.2, 27.5 44.5, 27.2 41.5 L27 29.2 L24 25.5 C26.8 24, 28.5 21, 28.5 17 Z',
        fill: '#B8C0CC',
        stroke: '#2B2235',
        strokeWidth: '1.6',
        strokeLinejoin: 'round'
      }),
      h('path', {
        d: 'M9 10.5 C8 8.4, 11.2 6.8, 15.2 8.2 L30.8 16.2 C32.6 17.2, 32.2 21.5, 29.2 23.6 L26.4 25.4 C24.8 23.6, 22.8 20.8, 19.8 19 L11.4 13.4 C9.8 12.4, 9.4 11.4, 9 10.5 Z',
        fill: '#D8DEE6',
        stroke: '#2B2235',
        strokeWidth: '1.7',
        strokeLinejoin: 'round'
      }),
      h('path', {
        d: 'M12.5 9.8 L26.2 16.8',
        stroke: '#FFFFFF',
        strokeWidth: '1.3',
        strokeLinecap: 'round',
        strokeOpacity: '0.85'
      }),
      h('circle', { cx: '24.6', cy: '25', r: '1.5', fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: '1.3' }),
      h('circle', { cx: '29.2', cy: '20.5', r: '1.3', fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: '1.2' }),
      h('line', { x1: '29.5', y1: '29.5', x2: '39.5', y2: '35.2', stroke: '#2B2235', strokeWidth: '2.0', strokeLinecap: 'round' }),
      h('ellipse', { cx: '34.5', cy: '32.3', rx: '2.0', ry: '3.6', transform: 'rotate(28 34.5 32.3)', fill: '#CBD5E1', stroke: '#2B2235', strokeWidth: '1.5' }),
      h('circle', { cx: '28.8', cy: '29.6', r: '1.8', fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: '1.3' })
    );
  }
  if (toolId === 'tenaculum') {
    // Sleek Schroeder single-tooth tenaculum forceps: flush flat box-lock (NO circle),
    // slender upper prongs turning sharply inward into opposing single-tooth tips,
    // serrated ratchet catch, and outward surgical finger rings
    return h(
      'svg',
      { viewBox: '0 0 48 48', className: 'w-9 h-9 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      // Left upper prong with crisp tight ~90-degree rounded bend straight inward into a tapered single-tooth point
      h('path', {
        d: 'M22.7 16.5 L18.8 4.8 Q18.4 3.0 20.4 3.3 L23.0 4.0',
        stroke: '#2B2235',
        strokeWidth: '1.55',
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }),
      // Right upper prong with opposing crisp tight ~90-degree rounded bend straight inward into a tapered single-tooth point
      h('path', {
        d: 'M25.3 16.5 L29.2 4.8 Q29.6 3.0 27.6 3.3 L25.0 4.0',
        stroke: '#2B2235',
        strokeWidth: '1.55',
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }),
      // Flush flat rectangular box-lock joint (zero circle!)
      h('path', {
        d: 'M22.2 16.2 L25.8 15.2 L25.8 21.4 L22.2 22.4 Z',
        fill: '#E2E8F0',
        stroke: '#2B2235',
        strokeWidth: '1.35',
        strokeLinejoin: 'round'
      }),
      // Slender tapering lower shanks flaring toward ratchet & rings
      h('path', {
        d: 'M22.6 22.1 L17.6 38.2 C17.3 39.2, 16.4 39.7, 15.2 39.5',
        stroke: '#475569',
        strokeWidth: '1.65',
        strokeLinecap: 'round'
      }),
      h('path', {
        d: 'M25.4 21.3 L30.4 38.2 C30.7 39.2, 31.6 39.7, 32.8 39.5',
        stroke: '#475569',
        strokeWidth: '1.65',
        strokeLinecap: 'round'
      }),
      // Interlocking serrated ratchet catch between shanks
      h('path', {
        d: 'M18.3 37.6 L23.2 37.9 L23.2 39.1 L18.0 38.9 Z',
        fill: '#CBD5E1',
        stroke: '#2B2235',
        strokeWidth: '1.05',
        strokeLinejoin: 'round'
      }),
      h('path', {
        d: 'M29.7 37.8 L24.6 38.0 L24.6 39.2 L29.9 39.0 Z',
        fill: '#E2E8F0',
        stroke: '#2B2235',
        strokeWidth: '1.05',
        strokeLinejoin: 'round'
      }),
      h('line', { x1: '20.0', y1: '37.7', x2: '20.0', y2: '39.0', stroke: '#2B2235', strokeWidth: '0.85' }),
      h('line', { x1: '21.6', y1: '37.8', x2: '21.6', y2: '39.0', stroke: '#2B2235', strokeWidth: '0.85' }),
      // Outward surgical finger rings
      h('ellipse', { cx: '13.2', cy: '41.4', rx: '4.1', ry: '3.6', stroke: '#2B2235', strokeWidth: '1.7', fill: '#FFFFFF' }),
      h('ellipse', { cx: '34.8', cy: '41.4', rx: '4.1', ry: '3.6', stroke: '#2B2235', strokeWidth: '1.7', fill: '#FFFFFF' })
    );
  }
  if (toolId === 'uterine_sound') {
    return h(
      'svg',
      { viewBox: '0 0 40 40', className: 'w-8 h-8 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      h('rect', { x: '18.2', y: '5', width: '3.6', height: '24', rx: '1.8', fill: '#F8FAFC', stroke: '#2B2235', strokeWidth: '1.5' }),
      h('rect', { x: '16.5', y: '25.5', width: '7', height: '10.5', rx: '2.8', fill: '#FFFFFF', stroke: '#2B2235', strokeWidth: '1.6' }),
      h('line', { x1: '18.5', y1: '10', x2: '21.5', y2: '10', stroke: '#475569', strokeWidth: '1.1' }),
      h('line', { x1: '18.5', y1: '14', x2: '21.5', y2: '14', stroke: '#475569', strokeWidth: '1.1' }),
      h('line', { x1: '18.5', y1: '18', x2: '21.5', y2: '18', stroke: '#475569', strokeWidth: '1.1' }),
      h('line', { x1: '18.5', y1: '22', x2: '21.5', y2: '22', stroke: '#475569', strokeWidth: '1.1' }),
      h('circle', { cx: '20', cy: '5.2', r: '2.2', fill: '#FFFFFF', stroke: '#2B2235', strokeWidth: '1.4' })
    );
  }
  if (toolId === 'insertion_tube') {
    return h(
      'svg',
      { viewBox: '0 0 40 40', className: 'w-8 h-8 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      h('rect', { x: '17.2', y: '5', width: '5.6', height: '20', rx: '2.2', fill: '#E0F2FE', stroke: '#0369A1', strokeWidth: '1.6' }),
      h('rect', { x: '13.5', y: '14', width: '13', height: '3.6', rx: '1.4', fill: '#0284C7', stroke: '#1E3A8A', strokeWidth: '1.2' }),
      h('rect', { x: '14.2', y: '23.5', width: '11.6', height: '12.5', rx: '3.8', fill: '#FEF9C3', stroke: '#2B2235', strokeWidth: '1.6' }),
      h('rect', { x: '17.2', y: '26.5', width: '5.6', height: '6.2', rx: '2', fill: '#0284C7', stroke: '#1E3A8A', strokeWidth: '1.2' })
    );
  }
  if (toolId === 'iud_device') {
    return h(
      'svg',
      { viewBox: '0 0 40 40', className: 'w-8 h-8 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      // Soft curved rounded T-arms with cute teardrop bulb tips
      h('path', {
        d: 'M20 12 C19.5 8.5, 13.5 8.2, 8.2 11.4 M20 12 C20.5 8.5, 26.5 8.2, 31.8 11.4',
        stroke: '#2B2235',
        strokeWidth: '3.2',
        strokeLinecap: 'round'
      }),
      h('path', {
        d: 'M20 12 C19.5 8.5, 13.5 8.2, 8.2 11.4 M20 12 C20.5 8.5, 26.5 8.2, 31.8 11.4',
        stroke: '#FFFDF8',
        strokeWidth: '1.8',
        strokeLinecap: 'round'
      }),
      h('ellipse', { cx: '7.6', cy: '11.8', rx: '2.1', ry: '1.35', transform: 'rotate(-24 7.6 11.8)', fill: '#FFFDF8', stroke: '#2B2235', strokeWidth: '1.2' }),
      h('ellipse', { cx: '32.4', cy: '11.8', rx: '2.1', ry: '1.35', transform: 'rotate(24 32.4 11.8)', fill: '#FFFDF8', stroke: '#2B2235', strokeWidth: '1.2' }),
      // Rounded pearl-cream vertical stem sleeve
      h('rect', { x: '17.8', y: '11.8', width: '4.4', height: '16.8', rx: '2.2', fill: '#F6F0E4', stroke: '#2B2235', strokeWidth: '1.35' }),
      // Cute rounded eyelet
      h('circle', { cx: '20', cy: '30.5', r: '2.0', fill: '#FFFDF8', stroke: '#2B2235', strokeWidth: '1.3' }),
      // Delicate soft curved strings
      h('path', { d: 'M19.3 32.5 Q18.2 35.5 19.6 38.2', stroke: '#5C88B8', strokeWidth: '1.1', strokeLinecap: 'round' }),
      h('path', { d: 'M20.7 32.5 Q22.0 35.5 21.0 38.2', stroke: '#5C88B8', strokeWidth: '1.1', strokeLinecap: 'round' })
    );
  }
  // Long Curved OB/GYN String Scissors icon (long slender shanks + outward oval rings + short gently curved blunt blades)
  return h(
    'svg',
    { viewBox: '0 0 44 40', className: 'w-8 h-8 shrink-0', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
    // Upper gently curved blade -> long slender upper shank -> outward upper oval ring
    h('path', { d: 'M4.5 16.5 Q10.5 19.8 15.5 20.4 L35.5 17.0', stroke: '#475569', strokeWidth: '1.7', strokeLinecap: 'round' }),
    // Lower gently curved blade -> long slender lower shank -> outward lower oval ring
    h('path', { d: 'M4.0 20.4 Q10.5 21.8 15.5 20.4 L35.0 25.2', stroke: '#2B2235', strokeWidth: '1.7', strokeLinecap: 'round' }),
    // Flush tiny pivot screw
    h('circle', { cx: '15.5', cy: '20.4', r: '1.35', fill: '#E2E8F0', stroke: '#2B2235', strokeWidth: '1.0' }),
    // Outward oval surgical finger rings
    h('ellipse', { cx: '38.2', cy: '14.6', rx: '3.2', ry: '2.5', stroke: '#475569', strokeWidth: '1.5' }),
    h('ellipse', { cx: '37.8', cy: '27.6', rx: '3.2', ry: '2.5', stroke: '#2B2235', strokeWidth: '1.5' })
  );
}

export default function ObgynToolsHomePage1({ onBack, lang = 'en', t = {} }) {
  const [expandedToolId, setExpandedToolId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [speculumSize, setSpeculumSize] = useState('graves');
  const [iudVariant, setIudVariant] = useState('hormonal');
  const [isSpeculumTypesPinned, setIsSpeculumTypesPinned] = useState(false);
  const [isSpeculumTypesHovered, setIsSpeculumTypesHovered] = useState(false);
  const [bladeOpen3D, setBladeOpen3D] = useState(0.55);
  const [animProgress, setAnimProgress] = useState(0.78);
  const [isPlaying, setIsPlaying] = useState(false);
  const isSpeculumTypesOpen = isSpeculumTypesPinned || isSpeculumTypesHovered;

  // Live synced My Vagina avatar settings (matches Up Close widget in My Body!)
  const [savedVaginaState, setSavedVaginaState] = useState(() => loadSavedMyVaginaState());

  useEffect(() => {
    const syncVagina = () => setSavedVaginaState(loadSavedMyVaginaState());
    const onStorage = (ev) => {
      if (!ev || !ev.key || ev.key === MY_VAGINA_STORAGE_KEY) syncVagina();
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', syncVagina);
    syncVagina();
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', syncVagina);
    };
  }, []);

  const vaginaConfig = useMemo(() => getResolvedMyVaginaConfig(savedVaginaState), [savedVaginaState]);

  // Smooth synced playback loop for Clinician's View + Side Anatomy View
  useEffect(() => {
    if (!isPlaying) return undefined;
    let rafId = null;
    let lastTs = performance.now();
    let holdTimer = 0;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      setAnimProgress((prev) => {
        if (prev >= 1) {
          holdTimer += dt;
          if (holdTimer >= 1.15) {
            holdTimer = 0;
            return 0;
          }
          return 1;
        }
        return Math.min(1, prev + dt * 0.32);
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return OBGYN_TOOLS_CATALOG;
    return OBGYN_TOOLS_CATALOG.filter((tool) =>
      `${tool.name} ${tool.subtitle} ${tool.details} ${tool.procedureTag}`.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const activeTool = useMemo(
    () => OBGYN_TOOLS_CATALOG.find((tool) => tool.id === expandedToolId) || null,
    [expandedToolId]
  );

  const handleSelectTool = (toolId) => {
    setExpandedToolId((prev) => {
      const next = prev === toolId ? null : toolId;
      if (next) {
        setAnimProgress(0.82);
        setIsPlaying(false);
      }
      return next;
    });
  };

  return h(
    'div',
    {
      id: 'ObgynToolsHomePage1',
      className: 'min-h-full w-full flex-1 bg-white flex flex-col p-4 sm:p-6 overflow-x-hidden'
    },
    h(
      'div',
      { className: 'max-w-7xl w-full mx-auto flex flex-col flex-1 gap-4' },
      // Top Header Bar: Back button + Page Title
      h(
        'div',
        { className: 'relative flex flex-col sm:flex-row items-center justify-center min-h-[48px] pb-3 border-b-2 border-[#FEACEC]' },
        h(
          'div',
          { className: 'w-full sm:w-auto sm:absolute sm:left-0 sm:top-0 z-20' },
          renderSubpageBackButton(onBack, t, lang)
        ),
        h(
          'h1',
          {
            className: 'text-xl sm:text-3xl font-black text-center tracking-tight px-2 sm:px-28 mt-1 sm:mt-0',
            style: { color: '#9F133A' }
          },
          'OBGYN Tools'
        )
      ),

      // Main Layout: Slim Tools Bubble on the LEFT + Split 3-Panel Visual Workspace on the RIGHT
      h(
        'div',
        { className: 'flex-1 flex flex-col md:flex-row items-start gap-4 pt-1' },
        // Left-Side Slim Bubble Listing All OB/GYN Procedure Tools + Search Bar in Top-Right
        h(
          'div',
          {
            id: 'ObgynToolsLeftBubble1',
            className: 'w-full md:w-[278px] lg:w-[300px] xl:w-[316px] shrink-0 rounded-3xl border-2 border-[#2B2235] bg-white p-3.5 shadow-sm space-y-2.5'
          },
          // Bubble Header Row: Title on Left + Search Bar in Top-Right
          h(
            'div',
            { className: 'border-b-2 border-[#2B2235] pb-2.5 flex items-center justify-between gap-2' },
            h(
              'div',
              { className: 'min-w-0' },
              h(
                'h2',
                { className: 'text-sm font-black text-[#2B2235] leading-tight whitespace-nowrap' },
                'All OB/GYN Tools'
              ),
              h(
                'p',
                { className: 'text-[9.5px] font-bold text-[#6E5D78] leading-tight mt-0.5' },
                'Tap any tool to explore in 3D.'
              )
            ),
            h(
              'div',
              { className: 'relative w-[124px] sm:w-[132px] shrink-0' },
              h(
                'svg',
                {
                  viewBox: '0 0 20 20',
                  className: 'w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-[#9F133A] pointer-events-none',
                  fill: 'none',
                  stroke: 'currentColor',
                  strokeWidth: '2.2'
                },
                h('circle', { cx: '8.5', cy: '8.5', r: '5.5' }),
                h('line', { x1: '12.8', y1: '12.8', x2: '17', y2: '17', strokeLinecap: 'round' })
              ),
              h('input', {
                type: 'text',
                id: 'ObgynToolsSearchInput1',
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value),
                placeholder: 'Search...',
                'aria-label': 'Search OBGYN tools',
                className: 'w-full pl-6 pr-5 py-1 rounded-full border border-[#CF366C] bg-[#FFFBFD] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FEACEC] text-[11px] font-bold text-[#2B2235] placeholder:text-[#9A85A5]'
              }),
              searchQuery &&
                h(
                  'button',
                  {
                    type: 'button',
                    onClick: () => setSearchQuery(''),
                    className: 'absolute right-1.5 top-1/2 -translate-y-1/2 text-[11px] font-black text-[#9F133A] hover:opacity-75 cursor-pointer leading-none px-0.5',
                    title: 'Clear search'
                  },
                  '×'
                )
            )
          ),

          // Scrollable Tool Cards List
          h(
            'div',
            { className: 'flex flex-col gap-1.5 max-h-[580px] overflow-y-auto pr-0.5' },
            filteredTools.length === 0
              ? h(
                  'div',
                  { className: 'py-6 px-3 text-center text-xs font-bold text-[#6E5D78]' },
                  'No matching tools found.'
                )
              : filteredTools.map((tool) => {
                  const isOpen = expandedToolId === tool.id;
                  return h(
                    'div',
                    {
                      key: tool.id,
                      className: `w-full rounded-2xl border-2 p-2 transition ${
                        isOpen
                          ? 'border-[#D81159] bg-[#FFF0F6] shadow-xs'
                          : 'border-[#E5DCE8] bg-white hover:bg-[#FFF9FC] hover:border-[#CF366C]'
                      }`
                    },
                    h(
                      'button',
                      {
                        type: 'button',
                        onClick: () => handleSelectTool(tool.id),
                        className: 'w-full text-left flex items-center gap-2 cursor-pointer'
                      },
                      h(
                        'div',
                        { className: 'w-10 h-10 rounded-xl border border-[#F3C8DA] bg-[#FFFBFD] flex items-center justify-center shrink-0' },
                        renderObgynToolIcon(tool.id)
                      ),
                      h(
                        'div',
                        { className: 'min-w-0 flex-1' },
                        h(
                          'div',
                          { className: 'flex items-center justify-between gap-1' },
                          h('span', { className: 'text-xs font-extrabold text-[#2B2235] leading-tight truncate' }, tool.name),
                          h('span', { className: 'text-[11px] font-black text-[#9F133A] shrink-0' }, isOpen ? '▾' : '▸')
                        ),
                        h('p', { className: 'text-[10px] font-semibold text-[#6E5D78] leading-snug mt-0.5' }, tool.subtitle)
                      )
                    ),
                    isOpen &&
                      h(
                        'div',
                        { className: 'mt-2 pt-1.5 border-t border-[#F3C8DA] space-y-2' },
                        h(
                          'div',
                          { className: 'text-[10.5px] font-bold text-[#4A3B52] leading-relaxed' },
                          tool.details
                        ),
                        tool.id === 'speculum' &&
                          h(
                            'div',
                            {
                              id: 'SpeculumTypesDropdownWrap1',
                              className: 'pt-1.5 border-t border-[#F3C8DA]/80',
                              onMouseEnter: () => setIsSpeculumTypesHovered(true),
                              onMouseLeave: () => setIsSpeculumTypesHovered(false)
                            },
                            h(
                              'button',
                              {
                                type: 'button',
                                id: 'SpeculumTypesDropdownBtn1',
                                onClick: () => setIsSpeculumTypesPinned((prev) => !prev),
                                'aria-expanded': isSpeculumTypesOpen,
                                className: `w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border transition cursor-pointer ${
                                  isSpeculumTypesOpen
                                    ? 'border-[#D81159] bg-[#FFF7FA] text-[#9F133A]'
                                    : 'border-[#F3C8DA] bg-white text-[#9F133A] hover:border-[#CF366C] hover:bg-[#FFFBFD]'
                                }`
                              },
                              h(
                                'span',
                                { className: 'text-[10px] font-black tracking-wide text-left' },
                                'Different Common Speculum Types'
                              ),
                              h(
                                'span',
                                { className: 'text-[11px] font-black shrink-0' },
                                isSpeculumTypesOpen ? '▾' : '▸'
                              )
                            ),
                            isSpeculumTypesOpen &&
                              h(
                                'div',
                                { className: 'mt-1.5 space-y-1.5' },
                                SPECULUM_SIZE_VARIANTS.map((sz) => {
                                  const isSelSize = speculumSize === sz.id;
                                  return h(
                                    'button',
                                    {
                                      key: sz.id,
                                      type: 'button',
                                      onClick: () => setSpeculumSize(sz.id),
                                      className: `w-full text-left rounded-xl border p-2 flex items-start gap-2 transition cursor-pointer ${
                                        isSelSize
                                          ? 'border-[#D81159] bg-[#FFF7FA] ring-1 ring-[#FEACEC]'
                                          : 'border-[#F3C8DA] bg-white hover:bg-[#FFFBFD]'
                                      }`
                                    },
                                    h(
                                      'div',
                                      { className: 'w-10 h-10 rounded-lg border border-[#E5DCE8] bg-[#FFFBFD] flex items-center justify-center shrink-0' },
                                      renderSpeculumSizeWidgetIcon(sz.id)
                                    ),
                                    h(
                                      'div',
                                      { className: 'min-w-0 flex-1' },
                                      h(
                                        'div',
                                        { className: 'flex flex-wrap items-center gap-1' },
                                        h('span', { className: 'text-[10.5px] font-black text-[#2B2235]' }, sz.name),
                                        h(
                                          'span',
                                          {
                                            className: `px-1.5 py-0.2 rounded-full text-[8.5px] font-extrabold border ${
                                              isSelSize
                                                ? 'bg-[#9F133A] text-white border-[#9F133A]'
                                                : 'bg-[#FFF0F6] text-[#9F133A] border-[#FEACEC]'
                                            }`
                                          },
                                          sz.tag
                                        )
                                      ),
                                      h(
                                        'p',
                                        { className: 'text-[9.5px] font-semibold text-[#52465C] leading-snug mt-0.5' },
                                        sz.desc
                                      )
                                    )
                                  );
                                })
                              )
                          )
                      )
                  );
                })
          ),
          h(
            'div',
            { className: 'pt-0.5 text-center text-[9.5px] font-bold text-[#8A5A70]' },
            'More OB/GYN procedure tools coming soon.'
          )
        ),

        // Right Interactive Stage:
        // When a tool is selected -> Top-Left 360° 3D Tool Widget + Top-Right Clinician's View,
        // Horizontal Divider Line, and Bottom Full-Width Side Anatomy View!
        h(
          'div',
          { id: 'ObgynToolsRightStage1', className: 'flex-1 w-full min-w-0' },
          !activeTool
            ? h(
                'div',
                { className: 'w-full min-h-[420px] rounded-3xl border-2 border-dashed border-[#F3C8DA] bg-[#FFFBFD] flex flex-col items-center justify-center text-center p-8 gap-2' },
                h(
                  'div',
                  { className: 'w-12 h-12 rounded-2xl border-2 border-[#CF366C] bg-white flex items-center justify-center text-xl shadow-xs' },
                  '🔎'
                ),
                h(
                  'h3',
                  { className: 'text-base sm:text-lg font-black text-[#9F133A]' },
                  'Select a Tool to Explore'
                ),
                h(
                  'p',
                  { className: 'text-xs font-bold text-[#6E5D78] max-w-md leading-relaxed' },
                  'Tap Speculum or any OB/GYN tool on the left to open its 360° rotatable 3D view, the between-the-legs Clinician\'s View (matched to your My Vagina avatar), and the labeled Side Anatomy View.'
                )
              )
            : h(
                'div',
                { className: 'w-full flex flex-col gap-4' },
                // TOP HALF: 360° 3D Tool Widget (Left) + Clinician's View (Right)
                h(
                  'div',
                  { className: 'grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch' },
                  h(
                    'div',
                    { className: 'sm:col-span-5 flex flex-col' },
                    h(ObgynTool3DViewer, {
                      toolId: activeTool.id,
                      toolName: activeTool.name,
                      speculumSize,
                      onChangeSpeculumSize: setSpeculumSize,
                      bladeOpen: bladeOpen3D,
                      onChangeBladeOpen: setBladeOpen3D,
                      iudVariant,
                      onChangeIudVariant: setIudVariant
                    })
                  ),
                  h(
                    'div',
                    { className: 'sm:col-span-7 flex flex-col' },
                    h(ClinicianBetweenLegsView, {
                      toolId: activeTool.id,
                      speculumSize,
                      iudVariant,
                      vaginaConfig,
                      progress: animProgress,
                      isPlaying,
                      onTogglePlay: () => {
                        setIsPlaying((prev) => {
                          if (!prev && animProgress >= 0.99) setAnimProgress(0);
                          return !prev;
                        });
                      },
                      onChangeProgress: (val) => {
                        setIsPlaying(false);
                        setAnimProgress(val);
                      }
                    })
                  )
                ),

                // Clean Horizontal Split Line separating Top Half & Bottom Half (matching Sydney's sketch!)
                h('hr', { className: 'border-t-2 border-[#2B2235] my-0.5 rounded-full' }),

                // BOTTOM HALF: Full-Width Labeled Side Anatomy View (with Play & Insert/Open dial!)
                h(SideAnatomyCrossSectionView, {
                  toolId: activeTool.id,
                  speculumSize,
                  iudVariant,
                  vaginaConfig,
                  progress: animProgress,
                  isPlaying,
                  onTogglePlay: () => {
                    setIsPlaying((prev) => {
                      if (!prev && animProgress >= 0.99) setAnimProgress(0);
                      return !prev;
                    });
                  },
                  onChangeProgress: (val) => {
                    setIsPlaying(false);
                    setAnimProgress(val);
                  }
                })
              )
        )
      )
    )
  );
}
