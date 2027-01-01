/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

import React, { useState } from 'https://esm.sh/react@18.3.1';
import { getRegionalEmergencyNumberForClinic as defaultGetRegionalEmergency } from '../data/emergencyHotlinesByArea.js?v=472';

const h = React.createElement;

const PREGNANT_WOMAN_SVG_PATH =
  'M36.33 2.91 L37.59 2.86 L39.43 3.31 L40.71 4.01 L41.86 5.27 L42.99 7.42 L43.87 10.27 L44.33 12.99 L44.43 15.28 L44.36 15.42 L44.24 15.37 L43.69 13.73 L43.34 12.99 L41.43 11.40 L40.44 9.21 L39.56 8.01 L38.74 7.19 L38.01 6.82 L35.20 6.12 L33.87 5.37 L33.82 4.67 L34.03 4.11 L34.76 3.42 Z M33.83 6.22 L34.12 6.44 L34.49 8.15 L35.04 9.57 L35.73 10.74 L36.17 11.29 L36.62 11.60 L37.62 11.81 L37.48 12.38 L36.88 12.87 L36.15 13.35 L35.90 13.31 L34.75 12.05 L33.87 10.52 L33.48 9.15 L33.49 7.62 Z M35.04 6.88 L37.24 7.37 L38.12 7.69 L38.63 8.06 L38.74 8.28 L38.61 8.91 L38.10 10.27 L37.37 10.96 L36.88 10.90 L36.44 10.47 L35.48 8.69 L35.04 7.38 Z M39.31 9.18 L39.49 9.17 L39.93 9.83 L40.99 12.05 L42.57 13.21 L42.99 13.88 L44.53 19.14 L44.76 20.77 L44.75 21.73 L42.52 24.11 L38.96 27.44 L36.04 29.02 L35.62 29.14 L35.16 28.94 L32.61 27.44 L31.90 26.73 L31.20 25.56 L30.88 24.47 L30.88 22.54 L31.20 21.44 L31.79 20.39 L32.77 19.40 L34.11 18.65 L35.27 18.28 L35.84 17.75 L35.98 17.39 L35.02 16.82 L34.71 16.36 L34.71 15.97 L35.29 15.02 L35.84 14.47 L37.42 13.42 L38.17 12.75 L38.41 12.00 L38.32 11.26 L39.02 10.08 Z M40.66 15.49 L40.33 15.67 L40.28 16.16 L41.46 19.91 L41.64 21.04 L37.42 26.46 L35.84 26.52 L34.11 26.87 L33.82 27.23 L34.20 27.60 L35.62 27.29 L37.75 27.22 L40.55 23.77 L42.34 21.30 L42.45 20.90 L41.79 18.38 L41.02 15.97 Z';

const renderMaroonPregnantIcon = (heightPx = 17) =>
  h(
    'svg',
    {
      viewBox: '30.5 2.5 14.8 27.0',
      width: Math.round(heightPx * 0.56 * 10) / 10,
      height: heightPx,
      style: {
        display: 'inline-block',
        flexShrink: 0,
        overflow: 'visible',
        marginInlineStart: '6px',
        verticalAlign: 'text-bottom'
      },
      'aria-hidden': 'true'
    },
    h('path', { d: PREGNANT_WOMAN_SVG_PATH, fill: '#9F133A', fillRule: 'evenodd' })
  );

const NATION_MATCH_ALIASES = {
  'UNITED STATES OF AMERICA': ['usa', 'united states'],
  'UNITED KINGDOM': ['united kingdom', 'uk', 'england', 'scotland', 'wales', 'northern ireland'],
  'UNITED ARAB EMIRATES': ['united arab emirates', 'uae', 'dubai', 'abu dhabi', 'sharjah'],
  'DEMOCRATIC REPUBLIC OF THE CONGO': ['democratic republic of the congo', 'dr congo', 'kinshasa', 'goma', 'bukavu'],
  'CONGO (REPUBLIC OF THE CONGO)': ['republic of the congo', 'brazzaville', 'pointe-noire'],
  'CÔTE D’IVOIRE (IVORY COAST)': ['côte d’ivoire', 'ivory coast', 'abidjan'],
  'TURKEY (TÜRKIYE)': ['turkey', 'türkiye'],
  'MYANMAR (BURMA)': ['myanmar', 'burma'],
  'ESWATINI (SWAZILAND)': ['eswatini', 'swaziland'],
  'CABO VERDE (CAPE VERDE)': ['cabo verde', 'cape verde'],
  'CZECHIA (CZECH REPUBLIC)': ['czechia', 'czech republic']
};

// 16-step bleeding ombré progression from FemPowHer Light Pink (#FEACEC) -> Raspberry (#CF366C) -> Crimson (#9F133A) -> Dark Crimson (#6E0926),
// which restarts every 16 nations.
const OMBRE_16_STOPS = [
  '#FEACEC', // 1 - Lightest FemPowHer Pink
  '#F89CE1', // 2
  '#F28CD6', // 3
  '#EC7CCB', // 4
  '#E56CC0', // 5
  '#DF5CB4', // 6
  '#D84CA8', // 7
  '#CF366C', // 8 - Core FemPowHer Raspberry
  '#C52F62', // 9
  '#BC2858', // 10
  '#B2214E', // 11
  '#A81A44', // 12
  '#9F133A', // 13 - Core FemPowHer Crimson
  '#8F1033', // 14
  '#7F0C2C', // 15
  '#6E0926'  // 16 - Deep Dark Crimson
];

// Complete alphabetical list of all nations on Earth
export const ALL_NATIONS_ON_EARTH = [
  'AFGHANISTAN',
  'ALBANIA',
  'ALGERIA',
  'ANDORRA',
  'ANGOLA',
  'ANTIGUA AND BARBUDA',
  'ARGENTINA',
  'ARMENIA',
  'AUSTRALIA',
  'AUSTRIA',
  'AZERBAIJAN',
  'BAHAMAS',
  'BAHRAIN',
  'BANGLADESH',
  'BARBADOS',
  'BELARUS',
  'BELGIUM',
  'BELIZE',
  'BENIN',
  'BHUTAN',
  'BOLIVIA',
  'BOSNIA AND HERZEGOVINA',
  'BOTSWANA',
  'BRAZIL',
  'BRUNEI',
  'BULGARIA',
  'BURKINA FASO',
  'BURUNDI',
  'CABO VERDE',
  'CAMBODIA',
  'CAMEROON',
  'CANADA',
  'CENTRAL AFRICAN REPUBLIC',
  'CHAD',
  'CHILE',
  'CHINA',
  'COLOMBIA',
  'COMOROS',
  'CONGO (REPUBLIC OF THE CONGO)',
  'COSTA RICA',
  'CÔTE D’IVOIRE (IVORY COAST)',
  'CROATIA',
  'CUBA',
  'CYPRUS',
  'CZECHIA (CZECH REPUBLIC)',
  'DEMOCRATIC REPUBLIC OF THE CONGO',
  'DENMARK',
  'DJIBOUTI',
  'DOMINICA',
  'DOMINICAN REPUBLIC',
  'ECUADOR',
  'EGYPT',
  'EL SALVADOR',
  'EQUATORIAL GUINEA',
  'ERITREA',
  'ESTONIA',
  'ESWATINI',
  'ETHIOPIA',
  'FIJI',
  'FINLAND',
  'FRANCE',
  'GABON',
  'GAMBIA',
  'GEORGIA',
  'GERMANY',
  'GHANA',
  'GREECE',
  'GREENLAND',
  'GRENADA',
  'GUATEMALA',
  'GUINEA',
  'GUINEA-BISSAU',
  'GUYANA',
  'HAITI',
  'HONDURAS',
  'HONG KONG',
  'HUNGARY',
  'ICELAND',
  'INDIA',
  'INDONESIA',
  'IRAN',
  'IRAQ',
  'IRELAND',
  'ISRAEL',
  'ITALY',
  'JAMAICA',
  'JAPAN',
  'JORDAN',
  'KAZAKHSTAN',
  'KENYA',
  'KIRIBATI',
  'KOSOVO',
  'KUWAIT',
  'KYRGYZSTAN',
  'LAOS',
  'LATVIA',
  'LEBANON',
  'LESOTHO',
  'LIBERIA',
  'LIBYA',
  'LIECHTENSTEIN',
  'LITHUANIA',
  'LUXEMBOURG',
  'MADAGASCAR',
  'MALAWI',
  'MALAYSIA',
  'MALDIVES',
  'MALI',
  'MALTA',
  'MARSHALL ISLANDS',
  'MAURITANIA',
  'MAURITIUS',
  'MEXICO',
  'MICRONESIA',
  'MOLDOVA',
  'MONACO',
  'MONGOLIA',
  'MONTENEGRO',
  'MOROCCO',
  'MOZAMBIQUE',
  'MYANMAR (BURMA)',
  'NAMIBIA',
  'NAURU',
  'NEPAL',
  'NETHERLANDS',
  'NEW ZEALAND',
  'NICARAGUA',
  'NIGER',
  'NIGERIA',
  'NORTH KOREA',
  'NORTH MACEDONIA',
  'NORWAY',
  'OMAN',
  'PAKISTAN',
  'PALAU',
  'PALESTINE',
  'PANAMA',
  'PAPUA NEW GUINEA',
  'PARAGUAY',
  'PERU',
  'PHILIPPINES',
  'POLAND',
  'PORTUGAL',
  'QATAR',
  'ROMANIA',
  'RUSSIA',
  'RWANDA',
  'SAINT KITTS AND NEVIS',
  'SAINT LUCIA',
  'SAINT VINCENT AND THE GRENADINES',
  'SAMOA',
  'SAN MARINO',
  'SÃO TOMÉ AND PRÍNCIPE',
  'SAUDI ARABIA',
  'SENEGAL',
  'SERBIA',
  'SEYCHELLES',
  'SIERRA LEONE',
  'SINGAPORE',
  'SLOVAKIA',
  'SLOVENIA',
  'SOLOMON ISLANDS',
  'SOMALIA',
  'SOUTH AFRICA',
  'SOUTH KOREA',
  'SOUTH SUDAN',
  'SPAIN',
  'SRI LANKA',
  'SUDAN',
  'SURINAME',
  'SWEDEN',
  'SWITZERLAND',
  'SYRIA',
  'TAIWAN',
  'TAJIKISTAN',
  'TANZANIA',
  'THAILAND',
  'TIMOR-LESTE',
  'TOGO',
  'TONGA',
  'TRINIDAD AND TOBAGO',
  'TUNISIA',
  'TURKEY (TÜRKIYE)',
  'TURKMENISTAN',
  'TUVALU',
  'UGANDA',
  'UKRAINE',
  'UNITED ARAB EMIRATES',
  'UNITED KINGDOM',
  'UNITED STATES OF AMERICA',
  'URUGUAY',
  'UZBEKISTAN',
  'VANUATU',
  'VATICAN CITY',
  'VENEZUELA',
  'VIETNAM',
  'YEMEN',
  'ZAMBIA',
  'ZIMBABWE'
];

// ============================================================================
// DatabasePage1 — Full Database Directory List Page
// ============================================================================
export default function DatabasePage1({
  titleText,
  allCenters = [],
  enrichedAddressById = {},
  enrichedPhoneById = {},
  extractContactLines,
  extractOpenHours,
  getRegionalEmergencyNumberForClinic
}) {
  const [openSection, setOpenSection] = useState({});

  const toggleSection = (key) => {
    setOpenSection((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getCentersForNation = (nation, kind) => {
    const aliases = NATION_MATCH_ALIASES[nation] || [nation.toLowerCase()];
    return allCenters.filter((c) => {
      const cType = String(c.type || '').trim().toLowerCase();
      if (kind === 'safe-haven') {
        if (cType !== 'safe-haven') return false;
      } else if (kind === 'clinic') {
        if (cType !== 'clinic') return false;
      } else {
        if (cType === 'safe-haven' || cType === 'clinic') return false;
      }
      const reg = `${c.regionDistrict || ''} ${c.address?.en || ''}`.toLowerCase();
      return aliases.some((al) => reg.includes(al));
    });
  };

  const renderFacilityCard = (clinic) => {
    const contactLines = extractContactLines ? extractContactLines(clinic) : [];
    const hasPhoneLine = contactLines.some((l) => l.label === 'Phone');
    const resolveEmerg = getRegionalEmergencyNumberForClinic || defaultGetRegionalEmergency;
    const regEmergNum = resolveEmerg(clinic);
    const firstEmergDial = String(regEmergNum).split('/')[0].trim();
    const openHoursText = extractOpenHours ? extractOpenHours(clinic) : clinic.openHours || '';
    const exactAddr = enrichedAddressById[clinic.id] || clinic.address?.en || clinic.regionDistrict || '';
    return h(
      'div',
      {
        key: clinic.id,
        className: 'w-full bg-white rounded-2xl p-4 sm:p-5 border-2 shadow-sm transition',
        style: { borderColor: '#FEACEC' }
      },
      h(
        'h4',
        {
          className: 'text-base sm:text-lg font-bold text-center',
          style: { color: '#9F133A' }
        },
        clinic.name?.en,
        clinic.type !== 'safe-haven' && Boolean(clinic.offersObgyn) && renderMaroonPregnantIcon(17)
      ),
      h(
        'div',
        {
          className: 'grid grid-cols-2 gap-4 items-start mt-3 pt-3 border-t',
          style: { borderColor: '#FEACEC' }
        },
        h(
          'div',
          { className: 'text-left space-y-1 pr-2' },
          h(
            'div',
            {
              className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
              style: { color: '#9F133A' }
            },
            'Contact'
          ),
          !hasPhoneLine &&
            h(
              'div',
              { className: 'space-y-0.5' },
              h(
                'div',
                { className: 'text-xs sm:text-sm font-bold', style: { color: '#7A1634' } },
                'No Phone Number Listed'
              ),
              h(
                'div',
                { className: 'text-xs sm:text-sm font-bold', style: { color: '#CF366C' } },
                "Region's Emergency Number: ",
                h(
                  'a',
                  {
                    href: `tel:${firstEmergDial}`,
                    className: 'underline font-extrabold hover:opacity-80',
                    style: { color: '#E30B52' }
                  },
                  regEmergNum
                )
              )
            ),
          contactLines.map((line, idx) =>
            h(
              'div',
              { key: idx, className: 'text-xs sm:text-sm font-bold break-words', style: { color: '#CF366C' } },
              line.href
                ? h(
                    'a',
                    {
                      href: line.href,
                      target: line.label === 'Website' ? '_blank' : undefined,
                      rel: line.label === 'Website' ? 'noopener noreferrer' : undefined,
                      className: 'underline hover:opacity-80',
                      style: { color: '#CF366C' }
                    },
                    line.value
                  )
                : line.value
            )
          )
        ),
        h(
          'div',
          { className: 'text-right space-y-1 pl-2' },
          h(
            'div',
            {
              className: 'text-xs sm:text-sm font-bold uppercase tracking-wider',
              style: { color: '#9F133A' }
            },
            'Address'
          ),
          h(
            'div',
            { className: 'text-xs sm:text-sm font-bold break-words', style: { color: '#CF366C' } },
            exactAddr
          )
        )
      ),
      openHoursText &&
        h(
          'div',
          {
            className: 'mt-3 pt-2 border-t text-center text-xs sm:text-sm font-bold',
            style: { borderColor: '#FEACEC', color: '#9F133A' }
          },
          openHoursText
        )
    );
  };

  return h(
    'div',
    {
      id: 'DatabasePage1',
      className: 'flex-1 w-full bg-white flex flex-col items-center justify-start pt-10 pb-24 px-6 sm:px-14 overflow-y-auto select-none'
    },
    // Centered Title in Darker Red Color Theme
    h(
      'h1',
      {
        className: 'text-2xl sm:text-4xl font-bold text-center tracking-tight mb-16',
        style: { color: '#6E0926' }
      },
      titleText || 'Full Database Directory List'
    ),

    // Vertical Notion-style list of all nations on Earth with ~1 inch (96px) vertical spacing
    // and 16-nation bleeding ombré color cycle
    h(
      'div',
      {
        className: 'w-full max-w-4xl flex flex-col items-start',
        style: { rowGap: '96px' }
      },
      ALL_NATIONS_ON_EARTH.map((nation, idx) => {
        const stepIdx = idx % 16;
        const nextStepIdx = Math.min(15, stepIdx + 1);
        const startColor = OMBRE_16_STOPS[stepIdx];
        const endColor = OMBRE_16_STOPS[nextStepIdx];

        // Opposite direction of the 16-ombré color cycle for the Hospitals & Safe Havens subheadings
        const revStepIdx = 15 - stepIdx;
        const revNextStepIdx = Math.max(0, revStepIdx - 1);
        const revStartColor = OMBRE_16_STOPS[revStepIdx];
        const revEndColor = OMBRE_16_STOPS[revNextStepIdx];

        const subHeadingStyle = {
          color: revStartColor,
          backgroundImage: `linear-gradient(180deg, ${revStartColor} 0%, ${revEndColor} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textDecoration: 'underline',
          textDecorationColor: revStartColor,
          textDecorationThickness: '2.5px',
          textUnderlineOffset: '5px',
          cursor: 'pointer'
        };

        const hospKey = `${nation}-hosp`;
        const clinicKey = `${nation}-clinic`;
        const safeKey = `${nation}-safe`;
        const isHospOpen = !!openSection[hospKey];
        const isClinicOpen = !!openSection[clinicKey];
        const isSafeOpen = !!openSection[safeKey];
        const nationClinics = getCentersForNation(nation, 'clinic');

        return h(
          'div',
          {
            key: nation,
            className: 'w-full flex flex-col items-start space-y-5'
          },
          h(
            'h2',
            {
              className: 'text-2xl sm:text-3xl font-extrabold tracking-wide leading-tight',
              style: {
                color: startColor,
                backgroundImage: `linear-gradient(180deg, ${startColor} 0%, ${endColor} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }
            },
            nation
          ),
          h(
            'div',
            {
              className: 'w-full flex flex-col items-start space-y-4 pl-1 sm:pl-2'
            },
            h(
              'h3',
              {
                onClick: () => toggleSection(hospKey),
                className: 'text-lg sm:text-xl font-bold tracking-wide underline',
                style: subHeadingStyle
              },
              'Hospitals'
            ),
            isHospOpen &&
              h(
                'div',
                { className: 'w-full space-y-3 py-2' },
                getCentersForNation(nation, 'hospital').map(renderFacilityCard)
              ),
            nationClinics.length > 0 &&
              h(
                'h3',
                {
                  onClick: () => toggleSection(clinicKey),
                  className: 'text-lg sm:text-xl font-bold tracking-wide underline',
                  style: subHeadingStyle
                },
                'Clinics & Healthcare Centers'
              ),
            nationClinics.length > 0 &&
              isClinicOpen &&
              h(
                'div',
                { className: 'w-full space-y-3 py-2' },
                nationClinics.map(renderFacilityCard)
              ),
            h(
              'h3',
              {
                onClick: () => toggleSection(safeKey),
                className: 'text-lg sm:text-xl font-bold tracking-wide underline',
                style: subHeadingStyle
              },
              'Safe Havens'
            ),
            isSafeOpen &&
              h(
                'div',
                { className: 'w-full space-y-3 py-2' },
                getCentersForNation(nation, 'safe-haven').map(renderFacilityCard)
              )
          )
        );
      })
    ),

    // Bottom Section: "Thank You to These Data Bases"
    h(
      'div',
      {
        className: 'w-full max-w-4xl mt-28 pt-12 border-t-2 flex flex-col items-center space-y-8',
        style: { borderColor: '#CF366C' }
      },
      h(
        'h2',
        {
          className: 'text-2xl sm:text-3xl font-bold text-center tracking-tight',
          style: { color: '#6E0926' }
        },
        'Thank You to These Data Bases'
      ),
      h(
        'div',
        { className: 'w-full space-y-6' },
        [
          {
            name: 'Türkiye Ministry of Health (saglik.gov.tr) & Mother-Friendly Hospitals (Anne Dostu Hastaneler)',
            url: 'https://www.saglik.gov.tr/',
            description:
              'Türkiye’s Ministry of Health (T.C. Sağlık Bakanlığı, https://www.saglik.gov.tr and https://hsgm.saglik.gov.tr) public hospital network and Mother-Friendly Hospital (Anne Dostu Hastane) directory, combined with OpenStreetMap hospital location records across all 81 provinces, provide State Hospitals (Devlet Hastaneleri), City Hospitals (Şehir Hastaneleri), Training & Research Hospitals, University Hospitals, dedicated Women & Maternity Hospitals (Kadın Doğum Hastaneleri), and licensed private hospitals with listed addresses and contact numbers.'
          },
          {
            name: 'Bangladesh DGHS National Health Facility Registry, Government LGED & UN/WHO Cox’s Bazar Health Facility Registry (HDX)',
            url: 'https://data.humdata.org/dataset/health-facility-registry',
            description:
              'Bangladesh’s Directorate General of Health Services (DGHS, https://hrm.dghs.gov.bd/facility-registry and https://dashboard.dghs.gov.bd), the Local Government Engineering Department (LGED) national health facility GIS layer on HDX (https://data.humdata.org/dataset/bangladesh-health-facilities-by-lged), Bangladesh Healthsites (https://data.humdata.org/dataset/bangladesh-healthsites), and the UN/WHO Health Sector Cox’s Bazar Health Facility Registry (https://data.humdata.org/dataset/health-facility-registry) enabled FemPowHer to map Medical College Hospitals, District/Sadar Hospitals, Mother & Child Welfare Centres (MCWCs), Upazila Health Complexes (UHCs), and 24/7 Rohingya camp SRH and birthing facilities across all 64 districts of Bangladesh.'
          },
          {
            name: 'Italy Ministry of Health Open Data Portal (dati.salute.gov.it) & AGENAS PNE (pne.agenas.it)',
            url: 'https://www.dati.salute.gov.it/',
            description:
              'Italy’s Ministry of Health Open Data Portal (https://www.dati.salute.gov.it, HSP11/HSP12/HSP13 Posti letto per stabilimento ospedaliero e disciplina) publishes the official national registry of public SSN hospitals, university hospitals, IRCCS institutes, and accredited private Case di Cura across all 21 regions and autonomous provinces, filtered for Obstetrics & Gynecology (Discipline 37), Neonatology (62), and NICU (73), alongside perinatal quality data from AGENAS PNE (https://pne.agenas.it).'
          },
          {
            name: 'Greece Ministry of Health (moh.gov.gr) & EOPYY National Contact Point (eu-healthcare.eopyy.gov.gr)',
            url: 'https://eu-healthcare.eopyy.gov.gr/',
            description:
              'Greece’s Ministry of Health (https://www.moh.gov.gr) and the National Organization for the Provision of Health Services (EOPYY, https://healthservices.eopyy.gov.gr and https://eu-healthcare.eopyy.gov.gr) maintain the official directories of public ESY hospitals with Obstetrics & Gynecology (Μαιευτική - Γυναικολογία) clinics across all 7 Regional Health Authorities (ΥΠΕ), Aegean and Ionian islands, and Crete, alongside major licensed private maternity hospitals.'
          },
          {
            name: 'Bulgaria Ministry of Health, NHIS (НЗИС), IAMN & NHIF (НЗОК): Public Hospital Register',
            url: 'https://opendata.his.bg/hospitals',
            description:
              'Bulgaria’s National Health Information System (NHIS / НЗИС) Open Data Portal (https://opendata.his.bg/hospitals and https://opendata.his.bg/lzibph), the Ministry of Health (https://www.mh.government.bg), the Executive Agency for Medical Supervision (IAMN, https://iamn.bg), and the National Health Insurance Fund (NHIF, https://www.nhif.bg) publish the official licensed inpatient hospital registry filtered for Obstetrics & Gynecology (specialty 1001) and Neonatology (1037) across Bulgaria.'
          },
          {
            name: 'Sweden National Board of Health and Welfare (Socialstyrelsen), 1177.se & Swedish Pregnancy Register (Graviditetsregistret)',
            url: 'https://www.socialstyrelsen.se/statistik-och-data/register/medicinska-fodelseregistret/',
            description:
              'Sweden’s National Board of Health and Welfare (Socialstyrelsen Medical Birth Register), the national 1177.se healthcare directory (https://www.1177.se/barn--gravid/forlossning/), and the Swedish Pregnancy Register (https://www.graviditetsregistret.se) provide official listings, street addresses, and published phone numbers for all 45 active delivery wards (Förlossningskliniker) and specialist women’s clinics across Sweden’s 21 regions.'
          },
          {
            name: 'Portugal Ministry of Health (SNS Transparency Portal), ERS & Maternidades Abertas',
            url: 'https://transparencia.sns.gov.pt/explore/dataset/partos-e-cesarianas/information/',
            description:
              'Portugal’s Serviço Nacional de Saúde (SNS) Transparency Portal publishes the official Partos e Cesarianas hospital birthing dataset across mainland Unidades Locais de Saúde (ULS), complemented by regional health services in Madeira (SESARAM) and the Azores (SRS), the Entidade Reguladora da Saúde (https://www.ers.pt) licensed hospital registry for private maternity hospitals, and https://maternidadesabertas.pt.'
          },
          {
            name: 'French Ministry of Health (DREES) & ANS FINESS: Liste des Maternités de France',
            url: 'https://data.gouv.fr/datasets/la-liste-des-maternites-de-france-de-2000-a-2024',
            description:
              'The French Ministry of Health Directorate for Research, Studies, Evaluation and Statistics (DREES) and the National Digital Health Agency (ANS FINESS) publish the official registry of certified maternity hospitals across Metropolitan France and French overseas territories, including Type 1, 2A, 2B, and 3 maternity levels, published street addresses, phone numbers, and geolocation.'
          },
          {
            name: 'German Federal Ministry of Health (BMG): Bundes-Klinik-Atlas',
            url: 'https://bundes-klinik-atlas.de',
            description:
              'The German Federal Ministry of Health (Bundesministerium für Gesundheit) maintains the official Bundes-Klinik-Atlas hospital transparency directory, providing nationwide listings, addresses, phone numbers, coordinates, and official clinical department designations for Obstetrics & Gynecology (Frauenheilkunde und Geburtshilfe) across Germany.'
          },
          {
            name: 'Spanish Ministry of Health: REGCESS & Catálogo Nacional de Hospitales (CNH)',
            url: 'https://www.sanidad.gob.es/estadEstudios/sistInfSanit/centrosServicios/centrosAPUrgExtraH_cnh/Hospitales/home.htm',
            description:
              'Spain’s Ministry of Health publishes the Registro General de Centros, Servicios y Establecimientos Sanitarios (REGCESS) and the Catálogo Nacional de Hospitales (CNH), providing official hospital addresses, direct phone numbers, and authorized care units including Obstetrics (U.25), Gynecology (U.26), Midwifery (U.3), and Neonatal Intensive Care (U.23) across Spain, geocoded with Spain’s National Geographic Institute (IGN CartoCiudad).'
          },
          {
            name: 'UK Care Quality Commission (CQC), Public Health Scotland (NHS) & NHS Wales',
            url: 'https://www.cqc.org.uk/about-us/transparency/using-cqc-data',
            description:
              'The UK Care Quality Commission (CQC) HSCA Active Locations open dataset identifies acute hospitals and birth centres in England regulated for Maternity and Midwifery Services, paired with Public Health Scotland (https://www.opendata.nhs.scot) and NHS Wales hospital directories for maternity coverage across England, Scotland, and Wales.'
          },
          {
            name: 'U.S. Centers for Medicare & Medicaid Services (CMS): Birthing-Friendly Hospitals & Hospital General Information',
            url: 'https://data.cms.gov/provider-data/birthing-friendly-hospitals-and-health-systems',
            description:
              'The U.S. Centers for Medicare & Medicaid Services (CMS) Provider Data Catalog publishes the official nationwide directory of Birthing-Friendly designated hospitals and health systems across all 50 states, D.C., and Puerto Rico, along with published street addresses, phone numbers, and Emergency Department status.'
          },
          {
            name: 'Alabama Hospital Association (AlaHA): Hospital Directory',
            url: 'https://www.alaha.org/hospital-directory/',
            description:
              'The Alabama Hospital Association maintains the official statewide directory of Alabama hospitals, street addresses, phone numbers, and clinical service programs including Obstetrics, Birthing / LDRP Rooms, Neonatal Intensive Care, and Emergency Departments.'
          },
          {
            name: 'NO MORE Global Directory: FGM Resources & Gender-Based Violence Support',
            url: 'https://nomoredirectory.org/fgm/',
            description:
              'The NO MORE Global Directory compiles international support foundations, counseling centers, specialized medical clinics, and helplines for women and girls affected by female genital mutilation (FGM), domestic violence, and sexual assault. Their FGM Resources catalog powers FemPowHer’s initial FGM listings in the Global Helplines Directory.'
          },
          {
            name: 'Lila.help — Global Directory of Helplines & Women’s Shelters',
            url: 'https://lila.help',
            description:
              'Lila.help is an international directory of domestic abuse, sexual violence, and crisis support services created in partnership with the Global Network of Women’s Shelters (GNWS). Their global catalog of local helplines and safe houses helped make FemPowHer’s worldwide Safe Haven directory possible across nearly 200 nations.'
          },
          {
            name: 'Mapa do Acolhimento & Mapa do Aborto Legal — Women’s Protection & Reproductive Health Directories (Brazil)',
            url: 'https://www.mapadoacolhimento.org/en/servicos-publicos/',
            description:
              'Mapa do Acolhimento and Artigo 19’s Mapa do Aborto Legal (https://mapaabortolegal.org) are Brazilian public-service mapping platforms connecting women experiencing gender-based violence with specialized public protection and healthcare. Their public services guides made it possible for FemPowHer to map Centros de Referência da Mulher (CRAMs/CEAMs), Casas da Mulher Brasileira, women’s shelters, and reproductive care referral hospitals across Brazil.'
          },
          {
            name: 'Programa Nacional Aurora / Warmi Ñan (MIMP) — Centros Emergencia Mujer Directory (Peru)',
            url: 'https://www.gob.pe/aurora',
            description:
              'Peru’s Ministry of Women and Vulnerable Populations (MIMP) maintains the national directory of Centros Emergencia Mujer (CEM) and Hogares de Refugio Temporal across all 24 departments and Callao. Their public directory enabled FemPowHer to map 24/7 police-station emergency centers, temporary women’s shelters, and regional maternal protection services throughout Peru.'
          },
          {
            name: 'SernamEG — Directorio de Centros de las Mujeres & Casas de Acogida (Chile)',
            url: 'https://www.sernameg.gob.cl',
            description:
              'Chile’s Servicio Nacional de la Mujer y la Equidad de Género coordinates Centros de las Mujeres and Casas de Acogida across all 16 Chilean regions, providing essential regional shelter and psychosocial support data for FemPowHer.'
          },
          {
            name: 'Línea 144 & Mapa Federal del Cuidado — Centros de Atención & Hogares de Protección (Argentina)',
            url: 'https://www.argentina.gob.ar/generos/linea-144',
            description:
              'Argentina’s national gender-based violence response network and Mapa Federal del Cuidado map Centros Integrales de la Mujer, Hogares de Protección Integral, and public maternity and reproductive health referral hospitals across Argentine provinces.'
          },
          {
            name: 'LegalApp, Casas de Igualdad & Profamilia — Women’s Justice & Reproductive Health Directories (Colombia)',
            url: 'https://profamilia.org.co/ubicaciones/',
            description:
              'Colombia’s Ministry of Justice directory (https://www.legalapp.gov.co), Bogotá’s Secretaría Distrital de la Mujer (https://www.sdmujer.gov.co), and Profamilia’s national clinic network provided published addresses and contact details for Comisarías de Familia, Casas Refugio, and reproductive health clinics across Colombia.'
          },
          {
            name: 'Centros de Justicia para las Mujeres (CONAVIM) & Red Nacional de Refugios (Mexico)',
            url: 'https://rednacionalderefugios.org.mx',
            description:
              'Mexico’s national registry of Centros de Justicia para las Mujeres (https://www.gob.mx/conavim), the Red Nacional de Refugios, and CDMX’s public reproductive health network (https://ile.salud.cdmx.gob.mx) enabled FemPowHer to map multidisciplinary women’s justice centers, shelters, and maternity clinics across Mexico.'
          },
          {
            name: 'Inmujeres (Uruguay), Centros Violeta (Ecuador), SLIM / Casa de la Mujer (Bolivia), Ciudad Mujer & R4V Latin America',
            url: 'https://www.r4v.info/es/node/382',
            description:
              'National women’s protection directories from Inmujeres Uruguay (https://www.gub.uy/ministerio-desarrollo-social/inmujeres), Ecuador’s Centros Violeta & Red de Casas de Acogida (https://casasdeacogidaecuador.org), Bolivia’s Casa de la Mujer (https://www.casadelamujer.org.bo), Paraguay’s Ciudad Mujer (https://www.mujer.gov.py), Central America’s INAMU / Ciudad Mujer / CAIMUS networks, and the R4V Regional Humanitarian Service Map made comprehensive Latin American shelter and maternal hospital coverage possible.'
          },
          {
            name: 'Ministry of Health & Family Welfare (MoHFW / NHSRC): LaQshya Certified Maternity Facilities & National Hospital Directory (India)',
            url: 'https://qps.nhsrcindia.org/laqshya/quality-Certification-Status',
            description:
              'Official Government of India Ministry of Health & Family Welfare (MoHFW) and NHSRC LaQshya certification records for Labour Rooms and Maternity Operation Theatres, combined with the MoHFW National Hospital Directory (data.gov.in) and HDX rooftop coordinates across all 36 Indian states and union territories.'
          },
          {
            name: 'Ministry of Women & Child Development (MWCD): Sakhi One Stop Centre Directory (India)',
            url: 'https://wcd.gov.in/women/one-stop-centre-header',
            description:
              'Official Government of India Ministry of Women & Child Development directory of functional Sakhi One Stop Centres (Women’s Safe Havens), providing integrated medical, shelter, police, legal, and counseling contacts across Indian states and union territories.'
          },
          {
            name: 'Parivar Seva Sanstha (Stree Clinics), FPA India, FRHS India & Janani (India Women’s Reproductive Health Clinics)',
            url: 'https://streeclinic.com',
            description:
              'Official clinic directories from Parivar Seva Sanstha (https://streeclinic.com), Family Planning Association of India (https://fpaindia.org), Foundation for Reproductive Health Services India (https://frhsindia.org), and Janani Surya Clinics (https://janani.org), providing verified women’s OB/GYN, contraception, family planning, and reproductive health clinic addresses and direct phone lines across India.'
          },
          {
            name: 'Planned Parenthood Federation of America (Health Center Directory)',
            url: 'https://www.plannedparenthood.org/health-center',
            description:
              'Official public health center locator providing active U.S. Planned Parenthood clinic addresses, direct phone numbers, operating hours, and reproductive health service listings across 47 states and Washington, D.C.'
          },
          {
            name: 'OpenStreetMap (OSM): Global Base Map Tiles',
            url: 'https://www.openstreetmap.org',
            description:
              'OpenStreetMap is a community-built, open-source map of the world providing base cartography (roads, cities, waterways, and borders) for FemPowHer’s interactive world map.'
          }
        ].map((db) =>
          h(
            'div',
            {
              key: db.url,
              className: 'w-full rounded-2xl border-2 p-5 sm:p-6 bg-white shadow-sm space-y-2',
              style: { borderColor: '#CF366C' }
            },
            h(
              'a',
              {
                href: db.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'text-lg sm:text-xl font-bold underline block hover:opacity-80',
                style: { color: '#9F133A' }
              },
              db.name
            ),
            h(
              'p',
              {
                className: 'text-xs sm:text-sm leading-relaxed font-semibold',
                style: { color: '#6E0926' }
              },
              db.description
            ),
            h(
              'a',
              {
                href: db.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'text-xs font-bold underline inline-block pt-1 hover:opacity-80',
                style: { color: '#CF366C' }
              },
              db.url
            )
          )
        )
      )
    ),

    // Bottom Section: "Map Citations"
    h(
      'div',
      {
        id: 'DatabaseMapCitationsSection1',
        className: 'w-full max-w-4xl mt-16 pt-12 border-t-2 flex flex-col items-center space-y-6',
        style: { borderColor: '#CF366C' }
      },
      h(
        'h2',
        {
          className: 'text-2xl sm:text-3xl font-bold text-center tracking-tight',
          style: { color: '#6E0926' }
        },
        'Map Citations'
      ),
      h(
        'div',
        { className: 'w-full space-y-4' },
        [
          {
            name: 'SimpleMaps.com: India States & Union Territories SVG Map',
            url: 'https://simplemaps.com/svg/country/in',
            description:
              'Base vector map of India’s states and union territories used in FemPowHer’s Being A Woman In India interactive stories map. Provided by SimpleMaps.com (Free for Commercial Use).'
          },
          {
            name: 'Wikimedia Commons: Blank US Map (states only).svg (by Heitordp)',
            url: 'https://commons.wikimedia.org/wiki/File:Blank_US_Map_(states_only).svg',
            description:
              'Base vector map of the 50 U.S. states and Washington, D.C. (Albers projection) used in FemPowHer’s Being A Woman In USA and USA Specialized Maternal Autonomy Map pages. Dedicated to the public domain under Creative Commons CC0 1.0.'
          }
        ].map((cit) =>
          h(
            'div',
            {
              key: cit.url,
              className: 'w-full rounded-2xl border-2 p-5 sm:p-6 bg-white shadow-sm space-y-2',
              style: { borderColor: '#CF366C' }
            },
            h(
              'a',
              {
                href: cit.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'text-lg sm:text-xl font-bold underline block hover:opacity-80',
                style: { color: '#9F133A' }
              },
              cit.name
            ),
            h(
              'p',
              {
                className: 'text-xs sm:text-sm leading-relaxed font-semibold',
                style: { color: '#6E0926' }
              },
              cit.description
            ),
            h(
              'a',
              {
                href: cit.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'text-xs font-bold underline inline-block pt-1 hover:opacity-80',
                style: { color: '#CF366C' }
              },
              cit.url
            )
          )
        )
      ),

      // FemPowHer Proprietary Copyright Notice (All Rights Reserved)
      h(
        'div',
        {
          className: 'mt-8 pt-6 border-t-2 text-center space-y-2',
          style: { borderColor: '#FCE4F4' }
        },
        h(
          'div',
          {
            className: 'text-sm sm:text-base font-extrabold',
            style: { color: '#9F133A' }
          },
          '© 2026 FemPowHer / Sydney Losikoff Carey · All Rights Reserved'
        ),
        h(
          'p',
          {
            className: 'text-xs sm:text-sm leading-relaxed font-semibold max-w-2xl mx-auto',
            style: { color: '#6E0926' }
          },
          'FemPowHer and its original educational content are proprietary to FemPowHer / Sydney Losikoff Carey and may not be copied, cloned, redistributed, or reused without prior written permission. Credited third-party open data, map layers, photos, and research sources remain under their respective licenses.'
        )
      )
    )
  );
}
