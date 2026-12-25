/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// Public Domain Natural Earth (CC0) Vector Atlas Loader & Robinson Projection Engine
// Fetches official TopoJSON/GeoJSON boundaries for World Countries (50m), US States (10m),
// Canada Provinces, and Australia States in the browser and projects them onto the 1024x598 Robinson SVG canvas.

import { feature } from 'https://esm.sh/topojson-client@3.1.0';
import { geoPath } from 'https://esm.sh/d3-geo@3.1.1';
import { geoRobinson } from 'https://esm.sh/d3-geo-projection@4.0.0';

const CANVAS_W = 1024;
const CANVAS_H = 598;

// Official Robinson projection matching Wikipedia's BlankMap-World-Subdivisions.svg
const robinsonProjection = geoRobinson()
  .scale(164)
  .translate([CANVAS_W / 2 - 12, CANVAS_H / 2 + 24]);

const pathGenerator = geoPath(robinsonProjection);

// ISO 3166-1 numeric code & Natural Earth name mapping to our WHO / Wikipedia country names
const ISO_NUM_TO_WHO_NAME = {
  '004': 'Afghanistan',
  '008': 'Albania',
  '012': 'Algeria',
  '020': 'Andorra',
  '024': 'Angola',
  '028': 'Antigua and Barbuda',
  '032': 'Argentina',
  '051': 'Armenia',
  '036': 'Australia',
  '040': 'Austria',
  '031': 'Azerbaijan',
  '044': 'Bahamas',
  '048': 'Bahrain',
  '050': 'Bangladesh',
  '052': 'Barbados',
  '112': 'Belarus',
  '056': 'Belgium',
  '084': 'Belize',
  '204': 'Benin',
  '064': 'Bhutan',
  '068': 'Bolivia (Plurinational State of)',
  '070': 'Bosnia and Herzegovina',
  '072': 'Botswana',
  '076': 'Brazil',
  '096': 'Brunei Darussalam',
  '100': 'Bulgaria',
  '854': 'Burkina Faso',
  '108': 'Burundi',
  '132': 'Cabo Verde',
  '116': 'Cambodia',
  '120': 'Cameroon',
  '124': 'Canada',
  '140': 'Central African Republic',
  '148': 'Chad',
  '152': 'Chile',
  '156': 'China',
  '170': 'Colombia',
  '174': 'Comoros',
  '178': 'Congo',
  '180': 'Democratic Republic of the Congo',
  '184': 'Cook Islands',
  '188': 'Costa Rica',
  '384': "Côte d'Ivoire",
  '191': 'Croatia',
  '192': 'Cuba',
  '196': 'Cyprus',
  '203': 'Czechia',
  '208': 'Denmark',
  '304': 'Denmark', // Greenland
  '262': 'Djibouti',
  '212': 'Dominica',
  '214': 'Dominican Republic',
  '218': 'Ecuador',
  '818': 'Egypt',
  '222': 'El Salvador',
  '226': 'Equatorial Guinea',
  '232': 'Eritrea',
  '233': 'Estonia',
  '748': 'Eswatini',
  '231': 'Ethiopia',
  '242': 'Fiji',
  '246': 'Finland',
  '250': 'France',
  '266': 'Gabon',
  '270': 'Gambia',
  '268': 'Georgia',
  '276': 'Germany',
  '288': 'Ghana',
  '300': 'Greece',
  '308': 'Grenada',
  '320': 'Guatemala',
  '324': 'Guinea',
  '624': 'Guinea-Bissau',
  '328': 'Guyana',
  '332': 'Haiti',
  '340': 'Honduras',
  '348': 'Hungary',
  '352': 'Iceland',
  '356': 'India',
  '360': 'Indonesia',
  '364': 'Iran (Islamic Republic of)',
  '368': 'Iraq',
  '372': 'Ireland',
  '376': 'Israel',
  '380': 'Italy',
  '388': 'Jamaica',
  '392': 'Japan',
  '400': 'Jordan',
  '398': 'Kazakhstan',
  '404': 'Kenya',
  '296': 'Kiribati',
  '408': "Democratic People's Republic of Korea",
  '410': 'Republic of Korea',
  '414': 'Kuwait',
  '417': 'Kyrgyzstan',
  '418': "Lao People's Democratic Republic",
  '428': 'Latvia',
  '422': 'Lebanon',
  '426': 'Lesotho',
  '430': 'Liberia',
  '434': 'Libya',
  '440': 'Lithuania',
  '442': 'Luxembourg',
  '450': 'Madagascar',
  '454': 'Malawi',
  '458': 'Malaysia',
  '462': 'Maldives',
  '466': 'Mali',
  '470': 'Malta',
  '584': 'Marshall Islands',
  '478': 'Mauritania',
  '480': 'Mauritius',
  '484': 'Mexico',
  '583': 'Micronesia (Federated States of)',
  '492': 'Monaco',
  '496': 'Mongolia',
  '499': 'Montenegro',
  '504': 'Morocco',
  '732': 'Morocco', // Western Sahara
  '508': 'Mozambique',
  '104': 'Myanmar',
  '516': 'Namibia',
  '520': 'Naoero',
  '524': 'Nepal',
  '528': 'Netherlands',
  '554': 'New Zealand',
  '558': 'Nicaragua',
  '562': 'Niger',
  '566': 'Nigeria',
  '570': 'Niue',
  '807': 'North Macedonia',
  '578': 'Norway',
  '512': 'Oman',
  '586': 'Pakistan',
  '585': 'Palau',
  '591': 'Panama',
  '598': 'Papua New Guinea',
  '600': 'Paraguay',
  '604': 'Peru',
  '608': 'Philippines',
  '616': 'Poland',
  '620': 'Portugal',
  '634': 'Qatar',
  '498': 'Republic of Moldova',
  '642': 'Romania',
  '643': 'Russian Federation',
  '646': 'Rwanda',
  '659': 'Saint Kitts and Nevis',
  '662': 'Saint Lucia',
  '670': 'Saint Vincent and the Grenadines',
  '882': 'Samoa',
  '674': 'San Marino',
  '678': 'Sao Tome and Principe',
  '682': 'Saudi Arabia',
  '686': 'Senegal',
  '688': 'Serbia',
  '690': 'Seychelles',
  '694': 'Sierra Leone',
  '702': 'Singapore',
  '703': 'Slovakia',
  '705': 'Slovenia',
  '090': 'Solomon Islands',
  '706': 'Somalia',
  '710': 'South Africa',
  '728': 'South Sudan',
  '724': 'Spain',
  '144': 'Sri Lanka',
  '729': 'Sudan',
  '740': 'Suriname',
  '752': 'Sweden',
  '756': 'Switzerland',
  '760': 'Syrian Arab Republic',
  '762': 'Tajikistan',
  '834': 'United Republic of Tanzania',
  '764': 'Thailand',
  '626': 'Timor-Leste',
  '768': 'Togo',
  '776': 'Tonga',
  '780': 'Trinidad and Tobago',
  '788': 'Tunisia',
  '792': 'Türkiye',
  '795': 'Turkmenistan',
  '798': 'Tuvalu',
  '800': 'Uganda',
  '804': 'Ukraine',
  '784': 'United Arab Emirates',
  '826': 'United Kingdom of Great Britain and Northern Ireland',
  '840': 'United States of America',
  '858': 'Uruguay',
  '860': 'Uzbekistan',
  '548': 'Vanuatu',
  '862': 'Venezuela (Bolivarian Republic of)',
  '704': 'Viet Nam',
  '887': 'Yemen',
  '894': 'Zambia',
  '716': 'Zimbabwe'
};

const NAME_FALLBACK_TO_WHO = {
  'United States of America': 'United States of America',
  'United States': 'United States of America',
  'Russia': 'Russian Federation',
  'Bolivia': 'Bolivia (Plurinational State of)',
  'Venezuela': 'Venezuela (Bolivarian Republic of)',
  'Iran': 'Iran (Islamic Republic of)',
  'Tanzania': 'United Republic of Tanzania',
  'Dem. Rep. Congo': 'Democratic Republic of the Congo',
  'Democratic Republic of the Congo': 'Democratic Republic of the Congo',
  'Congo': 'Congo',
  'Central African Rep.': 'Central African Republic',
  'S. Sudan': 'South Sudan',
  'South Sudan': 'South Sudan',
  'Côte d\'Ivoire': "Côte d'Ivoire",
  'Ivory Coast': "Côte d'Ivoire",
  'Eq. Guinea': 'Equatorial Guinea',
  'eSwatini': 'Eswatini',
  'Swaziland': 'Eswatini',
  'Gambia': 'Gambia',
  'The Gambia': 'Gambia',
  'Laos': "Lao People's Democratic Republic",
  'Vietnam': 'Viet Nam',
  'Viet Nam': 'Viet Nam',
  'North Korea': "Democratic People's Republic of Korea",
  'South Korea': 'Republic of Korea',
  'Moldova': 'Republic of Moldova',
  'Syria': 'Syrian Arab Republic',
  'United Kingdom': 'United Kingdom of Great Britain and Northern Ireland',
  'Czechia': 'Czechia',
  'Czech Republic': 'Czechia',
  'Bosnia and Herz.': 'Bosnia and Herzegovina',
  'Macedonia': 'North Macedonia',
  'North Macedonia': 'North Macedonia',
  'Dominican Rep.': 'Dominican Republic',
  'Brunei': 'Brunei Darussalam',
  'Timor-Leste': 'Timor-Leste',
  'East Timor': 'Timor-Leste',
  'Solomon Is.': 'Solomon Islands',
  'Turkey': 'Türkiye',
  'Türkiye': 'Türkiye',
  'Greenland': 'Denmark',
  'Taiwan': 'China',
  'Somaliland': 'Somalia',
  'Kosovo': 'Serbia',
  'N. Cyprus': 'Cyprus'
};

// US FIPS 2-digit code to 2-letter State Code
const FIPS_TO_US_STATE_CODE = {
  '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA',
  '08': 'CO', '09': 'CT', '10': 'DE', '11': 'DC', '12': 'FL',
  '13': 'GA', '15': 'HI', '16': 'ID', '17': 'IL', '18': 'IN',
  '19': 'IA', '20': 'KS', '21': 'KY', '22': 'LA', '23': 'ME',
  '24': 'MD', '25': 'MA', '26': 'MI', '27': 'MN', '28': 'MS',
  '29': 'MO', '30': 'MT', '31': 'NE', '32': 'NV', '33': 'NH',
  '34': 'NJ', '35': 'NM', '36': 'NY', '37': 'NC', '38': 'ND',
  '39': 'OH', '40': 'OK', '41': 'OR', '42': 'PA', '44': 'RI',
  '45': 'SC', '46': 'SD', '47': 'TN', '48': 'TX', '49': 'UT',
  '50': 'VT', '51': 'VA', '53': 'WA', '54': 'WV', '55': 'WI',
  '56': 'WY'
};

// Canada Province Name to 2-letter Code
const CA_NAME_TO_CODE = {
  'British Columbia': 'BC',
  'Alberta': 'AB',
  'Saskatchewan': 'SK',
  'Manitoba': 'MB',
  'Ontario': 'ON',
  'Quebec': 'QC',
  'Québec': 'QC',
  'New Brunswick': 'NB',
  'Nova Scotia': 'NS',
  'Prince Edward Island': 'PE',
  'Newfoundland and Labrador': 'NL',
  'Yukon': 'YT',
  'Yukon Territory': 'YT',
  'Northwest Territories': 'NT',
  'Nunavut': 'NU'
};

// Australia State Name to Code
const AU_NAME_TO_CODE = {
  'Western Australia': 'WA',
  'Northern Territory': 'NT',
  'South Australia': 'SA',
  'Queensland': 'QLD',
  'New South Wales': 'NSW',
  'Victoria': 'VIC',
  'Tasmania': 'TAS',
  'Australian Capital Territory': 'ACT'
};

let cachedVectorAtlas = null;
let pendingPromise = null;

export async function loadNaturalEarthVectorAtlas({
  usStatesMeta = [],
  canadaProvincesMeta = [],
  australiaStatesMeta = []
}) {
  if (cachedVectorAtlas) return cachedVectorAtlas;
  if (pendingPromise) return pendingPromise;

  const usByCode = {};
  usStatesMeta.forEach((s) => { usByCode[s.code] = s; });
  const caByCode = {};
  canadaProvincesMeta.forEach((p) => { caByCode[p.code] = p; });
  const auByCode = {};
  australiaStatesMeta.forEach((s) => { auByCode[s.code] = s; });

  pendingPromise = (async () => {
    try {
      // 1. Fetch World Countries (50m resolution Natural Earth TopoJSON) & US 50 States (10m resolution US Atlas TopoJSON)
      // plus Canada Provinces & Australia States GeoJSON from public domain repositories
      const [worldRes, usRes, caRes, auRes] = await Promise.all([
        fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json'),
        fetch('https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json'),
        fetch('https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/canada.geojson').catch(() => null),
        fetch('https://raw.githubusercontent.com/rowanhogan/australian-states/master/states.geojson').catch(() => null)
      ]);

      if (!worldRes.ok || !usRes.ok) {
        throw new Error('Vector atlas network fetch returned non-200');
      }

      const worldTopo = await worldRes.json();
      const usTopo = await usRes.json();

      // Convert World Countries TopoJSON -> SVG Paths in Robinson Projection
      const worldGeo = feature(worldTopo, worldTopo.objects.countries);
      const worldPolygons = [];
      const countryLabelCentroids = {};

      worldGeo.features.forEach((feat, idx) => {
        const rawId = String(feat.id || '').padStart(3, '0');
        const rawName = (feat.properties && feat.properties.name) || '';
        // Skip Antarctica
        if (rawId === '010' || rawName === 'Antarctica') return;

        const whoName =
          ISO_NUM_TO_WHO_NAME[rawId] ||
          NAME_FALLBACK_TO_WHO[rawName] ||
          rawName;

        const d = pathGenerator(feat);
        if (!d) return;

        const centroid = pathGenerator.centroid(feat);
        const area = pathGenerator.area(feat) || 25;
        const cx = Number.isFinite(centroid[0]) ? Number(centroid[0].toFixed(1)) : 500;
        const cy = Number.isFinite(centroid[1]) ? Number(centroid[1].toFixed(1)) : 300;

        if (!countryLabelCentroids[whoName] || area > countryLabelCentroids[whoName].area) {
          countryLabelCentroids[whoName] = { cx, cy, area: Math.round(area) };
        }

        worldPolygons.push({
          id: `ne-world-${idx}`,
          country: whoName,
          d,
          cx,
          cy,
          area: Math.round(area)
        });
      });

      // Convert US 50 States TopoJSON -> SVG Paths in exact same Robinson Projection
      const usGeo = feature(usTopo, usTopo.objects.states);
      const usStatePolygons = [];

      usGeo.features.forEach((feat) => {
        const fips = String(feat.id || '').padStart(2, '0');
        const code = FIPS_TO_US_STATE_CODE[fips];
        const meta = code ? usByCode[code] : null;
        if (!meta) return;

        const d = pathGenerator(feat);
        if (!d) return;

        const centroid = pathGenerator.centroid(feat);
        const area = pathGenerator.area(feat) || 20;
        const cx = Number.isFinite(centroid[0]) ? Number(centroid[0].toFixed(1)) : 150;
        const cy = Number.isFinite(centroid[1]) ? Number(centroid[1].toFixed(1)) : 190;

        usStatePolygons.push({
          ...meta,
          d,
          cx,
          cy,
          area: Math.round(area)
        });
      });

      // Convert Canada Provinces GeoJSON -> SVG Paths in exact same Robinson Projection
      const caProvincePolygons = [];
      if (caRes && caRes.ok) {
        const caGeo = await caRes.json();
        (caGeo.features || []).forEach((feat) => {
          const pName = (feat.properties && feat.properties.name) || '';
          const code = CA_NAME_TO_CODE[pName];
          const meta = code ? caByCode[code] : null;
          if (!meta) return;
          const d = pathGenerator(feat);
          if (!d) return;
          const centroid = pathGenerator.centroid(feat);
          const area = pathGenerator.area(feat) || 25;
          caProvincePolygons.push({
            ...meta,
            d,
            cx: Number.isFinite(centroid[0]) ? Number(centroid[0].toFixed(1)) : 160,
            cy: Number.isFinite(centroid[1]) ? Number(centroid[1].toFixed(1)) : 120,
            area: Math.round(area)
          });
        });
      }

      // Convert Australia States GeoJSON -> SVG Paths in exact same Robinson Projection
      const auStatePolygons = [];
      if (auRes && auRes.ok) {
        const auGeo = await auRes.json();
        (auGeo.features || []).forEach((feat) => {
          const sName = (feat.properties && feat.properties.STATE_NAME) || '';
          const code = AU_NAME_TO_CODE[sName];
          const meta = code ? auByCode[code] : null;
          if (!meta) return;
          const d = pathGenerator(feat);
          if (!d) return;
          const centroid = pathGenerator.centroid(feat);
          const area = pathGenerator.area(feat) || 25;
          auStatePolygons.push({
            ...meta,
            d,
            cx: Number.isFinite(centroid[0]) ? Number(centroid[0].toFixed(1)) : 835,
            cy: Number.isFinite(centroid[1]) ? Number(centroid[1].toFixed(1)) : 420,
            area: Math.round(area)
          });
        });
      }

      cachedVectorAtlas = {
        worldPolygons,
        usStatePolygons,
        caProvincePolygons,
        auStatePolygons,
        countryLabelCentroids
      };
      return cachedVectorAtlas;
    } catch (err) {
      pendingPromise = null;
      return null;
    }
  })();

  return pendingPromise;
}

// ============================================================================
// UseWikiStateMap1:
// Reusable identifier strictly for the Wikipedia-style SVG vector map geometry insert
// (the Public Domain Natural Earth Robinson projection vector country & state/province
// <path> polygons themselves, independent of any abortion-map colors, keys, or UI styling).
// ============================================================================
export const UseWikiStateMap1 = {
  id: 'UseWikiStateMap1',
  canvasWidth: CANVAS_W,
  canvasHeight: CANVAS_H,
  projection: robinsonProjection,
  pathGenerator,
  loadVectorAtlas: loadNaturalEarthVectorAtlas
};

export default UseWikiStateMap1;
