/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// ============================================================================
// Layer 1: Vetted Global & Rural Hospital / OBGYN / Safe-Haven Discovery
// Strict safety rules:
//   1. Never query generic amenity=clinic / healthcare=clinic / healthcare=centre
//      from OpenStreetMap (those include cosmetic medspas, Botox/laser studios,
//      body-sculpting shops, chiropractors, dental/eye offices, IV bars, etc.).
//   2. Only query real hospitals, birthing centers, midwives, OB/GYN specialties,
//      rural health posts, and women's safe shelters.
//   3. Enforce BOTH a strict negative blocklist (cosmetic/medspa/single-specialty
//      non-OBGYN) AND a positive hospital/maternity/shelter name/tag allowlist.
//   4. NEVER fabricate unverified claims (no invented "24/7", "Maternal/Obstetric
//      Triage", or "Inpatient/Outpatient" bullets). Only display facts actually
//      present in the OpenStreetMap tags, plus an honest "call ahead to confirm"
//      notice.
// ============================================================================

const overpassCache = new Map();

const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter'
];

const SAFE_HAVEN_REGEX =
  /shelter|safe haven|safe house|refugio|refuge|women's center|women center|woman center|maison des femmes|casa da mulher|casa de la mujer|casa abrigo|dar-ul-aman|dar ul aman|dar el-diafa|دار الأمان|دارالامان|پناہ|دستک|مركز إيواء|مركز استماع|خانه امن|بهزیستی|اورژانس اجتماعی|خانه خورشید|wassila|ciddef|crisis|sanctuary|sakhi|one stop|bharosa|aparajita|snehitha|swadhar|garima greh|wfs|frauenhaus|kvinnojour|krisesenter|centro de emergencia mujer|hifazot|gbv|domestic violence|violences femmes|baahi-koob|mirabel|panah|dastak|mahila|reabilitatsiya|реабилитац|himoya|rahmdillik|反家暴|庇护|庇護|妇女维权|婦女維權|妇联|和諧之家|風雨蘭/i;

const OBGYN_RURAL_REGEX =
  /gynaec|gynec|obstet|matern|midwife|partera|parteira|sage-femme|hebamme|dhatri|women'?s\s*(hosp|health|clinic|care|center|centre|medical)|femme|mujer|mulher|frauenklinik|birth|natal|perinatal|перинатал|tug'ruq|tug‘ruq|tugruq|туғруқ|тугрук|роддом|родильн|таваллудхона|zayeshgah|زایشگاه|بیمارستان زنان|جامع بانوان|زنان و زایمان|مامایی|زیږنتون|نسایی ولادی|ملالی|رابعه بلخی|آشیانه صحی|زچگی|زنانہ ہسپتال|لیڈی ڈفرن|لیڈی ولنگڈن|لیڈی ریڈنگ|کوہی گوٹھ|аёллар|ayollar|женск|mère-enfant|mere-enfant|مستشفى الولادة|مستشفى النساء|نساء وتوليد|الأم والطفل|fistula|mother|mère|madre|mãe|onalik|оналик|maichin|mahila|chikitsalaya|zanana|prasuti|matru|cloudnine|motherhood|apollo cradle|la femme|fernandez|dufferin|willingdon|aitchison|kasturba|妇幼保健|妇产|妇女儿童|妇婴|产科|妇科|婦幼|婦產|doğumevi|kadın\s*doğum/i;

const RURAL_CLINIC_REGEX =
  /health post|posto de saúde|puesto de salud|centro de salud|centre de santé|dispensaire|dispensary|puskesmas|polindes|posyandu|\bbhu\b|basic health unit|\brhc\b|rural health|\bchc\b|community health|sub-centre|sub center|subcentre|arogya mandir|primary health|\bphc\b|\buphc\b|\baphc\b|prathmik|samudayik|प्राथमिक|सामुदायिक|sadar hospital|taluka hospital|tehsil hospital|block hospital|aushadhalaya|upazila health|feldsher|фельдшер|фап|\bfap\b|qvp|қвп|ttb|ттб|tibbiyot|тиббиёт|shifoxona|шифохона|poliklinika|поликлиника|ambulatorio|амбулатор|\beph\b|\behs\b|\bchu\b|polyclinique|مستوصف|وحدة صحية|خانه بهداشت|درمانگاه|مرکز بهداشت|بهداشت|卫生院|卫生室|社区卫生|zahanati|kituo cha afya/i;

// Strictly reject cosmetic medspas, body sculpting, aesthetics, retail pharmacies,
// dental/eye/vet/chiro/rehab/psychiatric/single-specialty non-OBGYN businesses, toilets, and streets.
const FORBIDDEN_NAME_REGEX =
  /no\s*restroom|restroom|toilet|toilets|latrine|lavatory|urinal|\bwc\b|bathroom|washroom|public\s*convenience|choo\b|vyoo\b|sculpt|med\s*spa|medspa|\bspa\b|aesthet|esthet|cosmetic|botox|filler|botulinum|injectable|laser|lipo|coolsculpt|contouring|rejuvenat|anti-?aging|\bslim\b|slimming|weight\s*loss|hair\s*transplant|hair\s*restor|plastic\s*surg|dermatol|skin\s*(care|clinic|center|centre|med|laser)|beauty|salon|barber|coiffure|hairdresser|nail\s*bar|brow\s*bar|lash\s*bar|waxing|facial|tanning|tattoo|cryo|iv\s*drip|iv\s*therap|hydration\s*(bar|lounge|clinic)|wellness\s*(bar|lounge|studio|spa)|vein\s*(clinic|center|centre|care|institut)|boutique|tailor|fashion|pharmacy|chemist|apotheke|farmacia|pharmacie|duka\s*la\s*dawa|drug\s*store|med\s*store|medical\s*store|minuteclinic|\bcvs\b|walgreens|walmart\s*health|veterinar|animal\s*(clinic|hosp)|pet\s*(clinic|hosp)|livestock|agrovet|dental|dentist|orthodont|endodont|periodont|oral\s*surg|diş\s*hast|optician|optical|optometr|ophthalm|eye\s*(glass|clinic|care|center|centre|hosp|institut|assoc|spec)|lasik|vision\s*(center|centre|care|clinic)|göz\s*hast|ögon|oftalmol|\bent\b\s*(clinic|center|hosp)|ear[,\s]+nose|physiotherap|physical\s*therap|chiropract|acupunct|massage|osteopath|podiatr|foot\s*(care|clinic|ankle)|hearing\s*(aid|center|clinic)|audiolog|speech\s*therap|sleep\s*(center|clinic|lab)|allergy\s*(clinic|center)|orthop(a|e)d(ic)?\s*(clinic|hosp|center|institut)|spine\s*(clinic|center|institut)|sports\s*med|rehab(ilitation)?\s*(hosp|center|centre|clinic)|dialysis|blood\s*bank|plasma\s*(center|donation)|x-?ray|radiolog|imaging\s*(center|centre)|mri\s*(center|scan)|scan\s*cent|patholog|\blab\b|laboratory|quest\s*diag|labcorp|psychiatr|mental\s*health\s*(hosp|clinic)|behavioral\s*health|addiction|detox|hospice|palliative|geriatr|nursing\s*home|assisted\s*living|senior\s*living|cardiol(ogy)?\s*(hosp|center|institut)|heart\s*(hosp|institut)|kalp\s*(ve|hast)|gastroenterol|chest\s*hosp|diseases\s*of\s*the\s*chest|\btb\b\s*hosp|göğüs\s*hast|pulmon|urolog|prostate|nephrol|rheumat|revmatisme|neurolog(y|ical)?\s*(hosp|institut)|neurosurg|burn\s*hosp|leprosy|tuberculosis|cancer\s*(hosp|institut|center|centre)|oncolog(y|ical)?\s*(hosp|institut|center|centre)|infectious\s*disease|cholera|diarrh(o|e)a|hand\s*surg|microsurg|el\s*ve\s*mikrocerrahi|bus\s*stop|daladala|boda\s*stage|parking|car\s*wash|fuel|petrol|gas\s*station|hotel|motel|guest\s*house|hostel|lodge|restaurant|cafe|coffee|bakery|canteen|cafeteria|kitchen|laundry|\bbar\b|\bpub\b|nightclub|supermarket|grocery|butcher|hardware|funeral|morgue|mortuary|cemetery|graveyard|prison|police\s*post|admin\s*block|administration|reception|cashier|billing|accounts|security\s*gate|main\s*gate|guard\s*house|generator|incinerator|store\s*room/i;

const FORBIDDEN_SPECIALTY_REGEX =
  /^(dermatology|plastic_surgery|cosmetic|aesthetic|dental|orthodontics|ophthalmology|optometry|orthopaedics|orthopedics|psychiatry|podiatry|chiropractic|physiotherapy|radiology|urology|cardiology|gastroenterology|oncology|otolaryngology|pulmonology|neurology|allergy|pathology|dialysis|rheumatology|geriatrics|palliative|rehabilitation|acupuncture|osteopathy|veterinary)$/i;

const BARE_GENERIC_NAME_REGEX =
  /^(\s*(private|public|local|community|city|town|district|regional|general|medical|health|rural|urban|national|government|govt|new|old|main|central|st\.?|saint)?\s*(clinic|clinics|hospital|hospitals|dispensary|dispensaries|health\s*cent(er|re)|health\s*post|medical\s*cent(er|re)|medical\s*clinic|maternity|maternity\s*clinic|maternity\s*ward|maternity\s*block|labor\s*ward|labour\s*ward|delivery\s*room|doctor|doctors|doctor's\s*office|physician|health|cent(er|re)|posto\s*de\s*saúde|puesto\s*de\s*salud|centro\s*de\s*salud|centre\s*de\s*santé|klinik|klinika|zahanati|hospitali|kituo\s*cha\s*afya|polyclinic|polyclinique|dispensaire|ambulatorio|ward|wing|unit|branch|department|block|building|room|opd|ipd|ctc|rch|vct|tb\s*clinic|anc|mch|outpatient|inpatient|emergency\s*room|triage|no\s*name|unnamed|unknown|null|undefined|n\/a)(\s+[0-9a-z]{1,3})?\s*)$/i;

// Positive allowlist: a live OSM pin MUST match a genuine hospital, medical center,
// health post, maternity/OBGYN center, or women's shelter keyword (not a random brand like "SculptMe").
const MEDICAL_OR_SHELTER_KEYWORD_REGEX =
  /hospital|hospitali|hôpital|hopital|hastane|krankenhaus|klinikum|ospedale|sjukhus|sykehus|ziekenhuis|sairaala|szpital|nemocnice|kórház|bolnitsa|больниц|роддом|перинатал|مستشفى|بیمارستان|زایشگاه|ہسپتال|अस्पताल|医院|醫院|medical\s*cent(er|re)|health\s*cent(er|re)|health\s*post|infirmary|matern|obstet|gynec|gynaec|midwife|birthing|dispensary|dispensaire|zahanati|kituo\s*cha\s*afya|\bchc\b|\bphc\b|\brhc\b|\bbhu\b|\bchu\b|\bchr\b|\bchrr\b|\bchrd\b|csref|cscom|\bcsi\b|csme|\beph\b|\behs\b|\bdhq\b|\brsud\b|puskesmas|polyclinic|polyclinique|poliklinika|sanatorio|ambulatorio|shifoxona|shelter|safe\s*haven|safe\s*house|safe\s*space|refuge|refugio|abrigo|accueil|écoute|ecoute|women'?s\s*(health|center|centre|clinic|hosp)|femme|mulher|mujer|frauenhaus|kvinnojour|krisesenter|sakhi|one\s*stop|vonjy|unhcr|unfpa|unicef|red\s*cross|croix-rouge|crescent|\bmsf\b|\birc\b|wlac|tamwa|kivulini|wildaf|fida|marie\s*stopes|planned\s*parenthood|ccbrt|aga\s*khan|muhimbili|kcmc|bugando/i;

const STREET_ONLY_SUFFIX_REGEX =
  /\b(street|road|avenue|boulevard|lane|drive|highway|freeway|expressway|way|close|crescent|court|place|square|allee|allée|rue|avenida|calle|estrada|rua|barabara|mtaa|st|rd|ave|blvd)\.?$/i;

const FORBIDDEN_AMENITIES = new Set([
  'toilets',
  'pharmacy',
  'veterinary',
  'dentist',
  'bench',
  'waste_basket',
  'waste_disposal',
  'recycling',
  'drinking_water',
  'parking',
  'fuel',
  'bus_station',
  'taxi',
  'restaurant',
  'cafe',
  'bar',
  'pub',
  'fast_food',
  'bank',
  'atm',
  'bureau_de_change',
  'marketplace',
  'place_of_worship',
  'school',
  'kindergarten',
  'college',
  'university',
  'police',
  'prison',
  'fire_station',
  'post_office',
  'townhall',
  'courthouse'
]);

export function isInvalidFacilityName(nameStr) {
  const n = String(nameStr || '').trim();
  if (!n || n.length < 4) return true;
  if (FORBIDDEN_NAME_REGEX.test(n) && !OBGYN_RURAL_REGEX.test(n) && !SAFE_HAVEN_REGEX.test(n)) {
    return true;
  }
  if (BARE_GENERIC_NAME_REGEX.test(n)) return true;
  if (STREET_ONLY_SUFFIX_REGEX.test(n) && !MEDICAL_OR_SHELTER_KEYWORD_REGEX.test(n)) {
    return true;
  }
  if (/^[0-9+\-\s.,/()]+$/.test(n) || /^[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,5}/i.test(n)) {
    return true;
  }
  return false;
}

function resolveProperFacilityName(rawCandidate, tags = {}) {
  const candidates = [
    tags['name:en'],
    tags.name,
    tags.official_name,
    tags.alt_name,
    tags.short_name,
    rawCandidate,
    tags.operator,
    tags.brand
  ]
    .map((x) => String(x || '').trim())
    .filter(Boolean);

  const joinedAll = candidates.join(' ');
  if (FORBIDDEN_NAME_REGEX.test(joinedAll) && !OBGYN_RURAL_REGEX.test(joinedAll) && !SAFE_HAVEN_REGEX.test(joinedAll)) {
    return null;
  }

  // Require an authentic, non-generic, non-forbidden proper facility name
  for (const cand of candidates) {
    if (!isInvalidFacilityName(cand) && cand.length >= 6) {
      return cand;
    }
  }

  return null;
}

function hasOnlyForbiddenSpecialities(specialityStr) {
  const raw = String(specialityStr || '').trim();
  if (!raw) return false;
  const parts = raw
    .split(/[;,]/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (parts.length === 0) return false;
  // Allow if general/emergency/gynaecology/obstetrics/maternity/midwifery is listed
  if (parts.some((p) => /general|emergency|gynaec|gynec|obstet|matern|midwi|women/i.test(p))) {
    return false;
  }
  return parts.every((p) => FORBIDDEN_SPECIALTY_REGEX.test(p));
}

function isValidMedicalOrShelterElement(tags = {}, osmClass = '', osmType = '') {
  if (!tags || typeof tags !== 'object') return false;
  if (tags.amenity && FORBIDDEN_AMENITIES.has(String(tags.amenity).toLowerCase())) {
    return false;
  }
  // Reject shops, beauty/spa/leisure/tourism nodes outright
  if (tags.shop || tags.beauty || tags.leisure || tags.tourism || tags.highway) {
    return false;
  }
  if (
    tags.healthcare &&
    /^(pharmacy|dentist|optometrist|physiotherapist|psychotherapist|veterinary|laboratory|blood_donation|sample_collection|audiologist|podiatrist|speech_therapist|occupational_therapist|alternative|rehabilitation|hospice|clinic|centre|center|doctor)$/i.test(
      String(tags.healthcare).trim()
    ) &&
    !/gynaec|gynec|obstet|matern|women/i.test(String(tags['healthcare:speciality'] || ''))
  ) {
    return false;
  }
  if (hasOnlyForbiddenSpecialities(tags['healthcare:speciality'])) {
    return false;
  }
  if (
    osmClass &&
    /^(highway|place|boundary|shop|leisure|tourism|landuse|natural|railway|waterway|man_made)$/i.test(osmClass)
  ) {
    return false;
  }
  if (
    osmType &&
    /^(toilets|pharmacy|veterinary|dentist|residential|secondary|primary|tertiary|trunk|service|unclassified|footway|path|track|bus_stop|parking)$/i.test(
      osmType
    )
  ) {
    return false;
  }

  const isExplicitHospital =
    /^hospital$/i.test(String(tags.amenity || '')) || /^hospital$/i.test(String(tags.healthcare || ''));
  const isExplicitObgyn =
    /^(birthing_center|midwife)$/i.test(String(tags.amenity || '')) ||
    /^(birthing_center|midwife)$/i.test(String(tags.healthcare || '')) ||
    /gynaec|gynec|obstet|matern|women/i.test(String(tags['healthcare:speciality'] || ''));
  const isExplicitRuralPost =
    /^health_post$/i.test(String(tags.amenity || '')) || /^health_post$/i.test(String(tags.healthcare || ''));
  const isExplicitWomenShelter =
    (/^(shelter|women)$/i.test(String(tags.social_facility || '')) &&
      /woman|women|girl|victim|abuse|gbv|mother/i.test(
        `${tags['social_facility:for'] || ''} ${tags.name || ''} ${tags.description || ''}`
      )) ||
    /woman|women|girl|victim|abuse|gbv/i.test(String(tags['community_centre:for'] || ''));

  if (!isExplicitHospital && !isExplicitObgyn && !isExplicitRuralPost && !isExplicitWomenShelter) {
    return false;
  }

  const combinedText = `${tags.name || ''} ${tags['name:en'] || ''} ${tags.description || ''} ${tags.note || ''} ${tags.website || ''} ${tags['contact:website'] || ''}`;
  if (FORBIDDEN_NAME_REGEX.test(combinedText) && !OBGYN_RURAL_REGEX.test(combinedText) && !SAFE_HAVEN_REGEX.test(combinedText)) {
    return false;
  }
  return true;
}

function classifyFacility(rawName, tags = {}) {
  const combined = `${rawName} ${tags['healthcare:speciality'] || ''} ${tags.description || ''} ${tags.operator || ''}`;
  const isSafeHaven =
    tags.social_facility === 'shelter' ||
    tags.social_facility === 'women' ||
    (tags['social_facility:for'] && /woman|women|girl|victim|abuse|gbv|mother/i.test(tags['social_facility:for'])) ||
    (tags['community_centre:for'] && /woman|women|girl|victim|abuse|gbv/i.test(tags['community_centre:for'])) ||
    SAFE_HAVEN_REGEX.test(combined);

  if (isSafeHaven) return 'safe-haven';

  const isExplicitHospitalTag =
    /^hospital$/i.test(String(tags.amenity || '')) || /^hospital$/i.test(String(tags.healthcare || ''));

  const isObgyn =
    tags.healthcare === 'midwife' ||
    tags.healthcare === 'birthing_center' ||
    tags.amenity === 'birthing_center' ||
    /gynaec|gynec|obstet|matern/i.test(String(tags['healthcare:speciality'] || '')) ||
    OBGYN_RURAL_REGEX.test(combined);

  // Non-hospital OBGYN clinics, birthing centers, midwives, and rural health posts are classified as 'clinic'
  if (!isExplicitHospitalTag) {
    if (isObgyn || tags.amenity === 'health_post' || tags.healthcare === 'health_post' || RURAL_CLINIC_REGEX.test(rawName)) {
      return 'clinic';
    }
  }
  if (isObgyn) return 'obgyn';
  return 'hospital';
}

function cleanWardSuffix(str) {
  if (!str) return '';
  return String(str).replace(/\s+Ward\s+\d+$/i, '').trim();
}

function extractEmbeddedPhoneAndCleanName(rawName) {
  let cleanedName = String(rawName || '').trim();
  let extractedPhone = '';
  const match = cleanedName.match(
    /(?:[-–—•|,/(\s]*(?:tél\.?|tel\.?|téléphone|teléfono|telefono|phone|ph\.?|cel\.?|whatsapp|línea azul|teléfono verde)?\s*[:.]?\s*)((?:\+|00)?\d[\d\s\-().]{6,}\d)\)?\s*$/i
  );
  if (match && match[1]) {
    const digits = match[1].replace(/\D/g, '');
    if (digits.length >= 7) {
      extractedPhone = match[1].trim();
      const prefix = cleanedName.slice(0, match.index).replace(/[-–—•|,/\s(&]+$/, '').trim();
      if (prefix.length >= 3) {
        cleanedName = prefix;
      }
    }
  }
  return { cleanedName, extractedPhone };
}

function buildFacilityObject(id, cLat, cLng, rawName, tags = {}, regionLabel = 'Local Area') {
  const { cleanedName, extractedPhone } = extractEmbeddedPhoneAndCleanName(rawName);
  const properName = resolveProperFacilityName(cleanedName, tags);
  if (!properName || isInvalidFacilityName(properName)) {
    return null;
  }

  const facilityType = classifyFacility(properName, tags);
  const isSafeHaven = facilityType === 'safe-haven';
  const isClinic = facilityType === 'clinic';
  const isExplicitHealthPost =
    tags.amenity === 'health_post' || tags.healthcare === 'health_post';

  // Globally block unvetted live OpenStreetMap standalone clinics, solo midwife offices,
  // and private/holistic doctor practices (which frequently lack phones/hours or pull in
  // unverified practices worldwide). Only vetted directory clinics, real hospitals,
  // explicit rural health_post facilities, and women's safe shelters are shown.
  if (isClinic && !isExplicitHealthPost) {
    return null;
  }
  const isObgyn =
    facilityType === 'obgyn' ||
    tags.healthcare === 'midwife' ||
    tags.healthcare === 'birthing_center' ||
    tags.amenity === 'birthing_center' ||
    /gynaec|gynec|obstet|matern/i.test(String(tags['healthcare:speciality'] || '')) ||
    OBGYN_RURAL_REGEX.test(properName);
  const isRuralPost =
    tags.amenity === 'health_post' ||
    tags.healthcare === 'health_post' ||
    RURAL_CLINIC_REGEX.test(properName);

  // Positive allowlist check: reject mystery brand names (like "SculptMe") that contain
  // NO recognized hospital, medical center, health post, maternity/OBGYN, or shelter term
  // unless OSM explicitly tagged it as a birthing center / midwife / OBGYN specialty / women's shelter.
  const hasExplicitSpecialTag =
    tags.healthcare === 'midwife' ||
    tags.healthcare === 'birthing_center' ||
    tags.amenity === 'birthing_center' ||
    /gynaec|gynec|obstet|matern/i.test(String(tags['healthcare:speciality'] || '')) ||
    tags.social_facility === 'shelter' ||
    tags.social_facility === 'women';

  if (!hasExplicitSpecialTag && !MEDICAL_OR_SHELTER_KEYWORD_REGEX.test(properName)) {
    return null;
  }

  const directPhone =
    tags.phone ||
    tags['contact:phone'] ||
    tags.telephone ||
    tags['phone:1'] ||
    tags['contact:mobile'] ||
    tags['phone:mobile'] ||
    tags.emergency_phone ||
    extractedPhone ||
    '';

  const phone = directPhone || '';
  const email = tags.email || tags['contact:email'] || '';
  const website = tags.website || tags['contact:website'] || tags.url || '';
  const openHours =
    tags.opening_hours === '24/7'
      ? 'Open 24 hours'
      : tags.opening_hours
      ? tags.opening_hours
      : '';

  const houseAndStreet = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ').trim();
  const suburbPart = cleanWardSuffix(
    tags['addr:suburb'] || tags['addr:neighbourhood'] || tags['addr:quarter'] || tags['addr:village'] || tags['addr:hamlet'] || tags['addr:place'] || ''
  );
  const cityPart = cleanWardSuffix(tags['addr:city'] || tags['addr:town'] || tags['addr:municipality'] || tags['addr:district'] || '');
  const postcodePart = (tags['addr:postcode'] || '').trim();
  const rawCountry = (tags['addr:country'] || '').trim();
  let countryPart = rawCountry;
  if (/^[A-Za-z]{2}$/.test(rawCountry)) {
    try {
      const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
      countryPart = regionNames.of(rawCountry.toUpperCase()) || rawCountry;
    } catch (e) {
      countryPart = rawCountry === 'ZA' ? 'South Africa' : rawCountry === 'DE' ? 'Germany' : rawCountry;
    }
  }

  const rawParts = [houseAndStreet, suburbPart, cityPart, postcodePart, countryPart].filter(Boolean);
  const dedupedParts = [];
  for (const p of rawParts) {
    if (!dedupedParts.some((existing) => existing.toLowerCase() === p.toLowerCase())) {
      dedupedParts.push(p);
    }
  }

  const locality = cityPart || suburbPart || cleanWardSuffix(regionLabel);
  const addressText = dedupedParts.length > 0 ? dedupedParts.join(', ') : locality;

  // Strictly factual badge - NEVER invent "24/7" or "Emergency" unless OSM actually tags it!
  const hasVerifiedEmergency = String(tags.emergency || '').toLowerCase() === 'yes';
  const badgeEn = isSafeHaven
    ? 'Women’s Safe Haven'
    : isObgyn
    ? 'OB/GYN & Maternity Facility'
    : isRuralPost
    ? 'Health Center'
    : hasVerifiedEmergency
    ? 'Hospital & Emergency'
    : 'Hospital';

  // Clean user-facing service lines (no "Listed specialty:", no "Listed hours:", no "Live OpenStreetMap listing")
  const formatSpecialty = (rawSpec) => {
    const mapSpec = {
      gynaecology: 'Gynecology',
      gynecology: 'Gynecology',
      obstetrics: 'Obstetrics',
      maternity: 'Maternity',
      midwife: 'Midwifery',
      paediatrics: 'Pediatrics',
      pediatrics: 'Pediatrics',
      general: 'General Medicine',
      emergency: 'Emergency Care',
      women: 'Women’s Health'
    };
    return String(rawSpec || '')
      .split(/[;,]/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
      .map((s) => mapSpec[s] || s.replace(/_/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase()))
      .join(', ');
  };

  const verifiedServices = [];
  if (hasVerifiedEmergency) {
    verifiedServices.push('Emergency Department');
  }
  if (tags.opening_hours) {
    verifiedServices.push(`Hours: ${tags.opening_hours === '24/7' ? 'Open 24 hours' : tags.opening_hours}`);
  }
  if (tags['healthcare:speciality']) {
    const cleanSpec = formatSpecialty(tags['healthcare:speciality']);
    if (cleanSpec) {
      verifiedServices.push(`Specialty: ${cleanSpec}`);
    }
  }
  if (tags.operator && String(tags.operator).trim().toLowerCase() !== properName.toLowerCase()) {
    verifiedServices.push(`Operator: ${String(tags.operator).trim()}`);
  }
  if (tags.beds && /^\d+$/.test(String(tags.beds).trim())) {
    verifiedServices.push(`Beds: ${String(tags.beds).trim()}`);
  }
  verifiedServices.push(
    isSafeHaven
      ? 'Call ahead to confirm shelter availability and intake hours.'
      : 'Call ahead to confirm hours, emergency care, and OB/GYN or maternity services.'
  );

  return {
    id,
    regionDistrict: locality,
    type: facilityType,
    offersObgyn: isObgyn,
    lat: cLat,
    lng: cLng,
    name: {
      en: properName
    },
    categoryBadge: {
      en: badgeEn
    },
    phone,
    email,
    website,
    openHours,
    emergencyHotline: phone || '',
    address: {
      en: addressText
    },
    services: {
      en: verifiedServices
    },
    directionsText: {
      en: `Located at ${addressText}. Tap Get Directions for live route & distance.`
    }
  };
}

async function queryOverpassWithFailover(query) {
  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 11000);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: 'data=' + encodeURIComponent(query),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.elements)) {
          return data.elements;
        }
      }
    } catch (err) {
      // Try next mirror
    }
  }
  return [];
}

// Parallel Nominatim rural fallback for remote districts where Overpass tags may be sparse
async function fetchNominatimRuralFallback(lat, lng, radiusKm = 45, regionLabel = 'Rural District') {
  const degLat = radiusKm / 111.0;
  const degLng = radiusKm / Math.max(25.0, 111.0 * Math.cos((lat * Math.PI) / 180));
  const left = (lng - degLng).toFixed(4);
  const top = (lat + degLat).toFixed(4);
  const right = (lng + degLng).toFixed(4);
  const bottom = (lat - degLat).toFixed(4);

  const searchTerms = ['maternity hospital', 'women hospital', 'women shelter'];
  if (lat >= 25.0 && lat <= 41.0 && lng >= 44.0 && lng <= 75.0) {
    searchTerms.push('زایشگاه', 'بیمارستان زنان');
  }
  const gathered = [];

  await Promise.all(
    searchTerms.map(async (term) => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&extratags=1&q=${encodeURIComponent(
          term
        )}&viewbox=${left},${top},${right},${bottom}&bounded=1&limit=15`;
        const res = await fetch(url);
        if (!res.ok) return;
        const items = await res.json();
        if (!Array.isArray(items)) return;
        for (const item of items) {
          const cLat = parseFloat(item.lat);
          const cLng = parseFloat(item.lon);
          if (isNaN(cLat) || isNaN(cLng)) continue;
          const osmClass = String(item.class || '').toLowerCase();
          const osmType = String(item.type || '').toLowerCase();
          const tags = item.extratags || {};
          if (!isValidMedicalOrShelterElement({ ...tags, name: item.display_name }, osmClass, osmType)) {
            continue;
          }
          const rawTitle = (item.display_name || '').split(',')[0].trim();
          if (!rawTitle || isInvalidFacilityName(rawTitle) || !MEDICAL_OR_SHELTER_KEYWORD_REGEX.test(rawTitle)) {
            continue;
          }
          const district = (item.display_name || '').split(',').slice(1, 3).join(',').trim() || regionLabel;
          const built = buildFacilityObject(
            `nom-${item.osm_type || 'n'}-${item.osm_id}`,
            cLat,
            cLng,
            rawTitle,
            tags,
            district
          );
          if (built) {
            gathered.push(built);
          }
        }
      } catch (e) {}
    })
  );

  return gathered;
}

// Countries where FemPowHer ALREADY has a complete, vetted national Ministry of Health
// hospital directory. Inside these bounding boxes, do NOT pull unvetted live OpenStreetMap
// hospital pins (which often have "Local District", missing phones, or unvetted clinics
// like "Famous Specialized Hospital" or "Being Mom").
function isInsideVettedNationalDirectory(lat, lng) {
  // Contiguous USA
  if (lat >= 24.4 && lat <= 49.4 && lng >= -125.0 && lng <= -66.9) return true;
  // UK & Ireland
  if (lat >= 49.8 && lat <= 60.9 && lng >= -10.8 && lng <= 1.8) return true;
  // France, Germany, Spain, Portugal, Italy, Sweden, Greece, Bulgaria
  if (lat >= 35.8 && lat <= 55.1 && lng >= -9.6 && lng <= 18.6) return true; // PT, ES, FR, DE, IT
  if (lat >= 55.2 && lat <= 69.1 && lng >= 10.9 && lng <= 24.2) return true; // SE
  if (lat >= 34.8 && lat <= 44.3 && lng >= 19.3 && lng <= 28.6) return true; // GR, BG
  // Türkiye
  if (lat >= 35.8 && lat <= 42.2 && lng >= 25.6 && lng <= 44.9) return true;
  // Bangladesh
  if (lat >= 20.5 && lat <= 26.7 && lng >= 88.0 && lng <= 92.8) return true;
  return false;
}

// Global Vetted-Only Safety Switch:
// Keep live OpenStreetMap Overpass auto-discovery OFF globally so 100% of pins
// on FemPowHer come strictly from our vetted Ministry of Health, UN, and manually
// audited directories (preventing unvetted clinics, TB/chest hospitals, or
// "Local District" stubs from ever appearing on the map).
const LIVE_OVERPASS_DISCOVERY_ENABLED = false;

export async function fetchLiveCentersNearPoint(lat, lng, radiusMeters = 45000, regionLabel = 'Local Area') {
  if (!LIVE_OVERPASS_DISCOVERY_ENABLED || isInsideVettedNationalDirectory(lat, lng)) {
    return [];
  }
  const cacheKey = `v474:${lat.toFixed(2)},${lng.toFixed(2)},${radiusMeters}`;
  if (overpassCache.has(cacheKey)) {
    return overpassCache.get(cacheKey);
  }

  // Globally query ONLY real hospitals, explicit rural health_post facilities, and
  // women's shelters. Never query generic clinics, solo doctor offices, midwives, or
  // standalone healthcare:speciality nodes (which pull unvetted private/holistic offices).
  const query = `
    [out:json][timeout:12];
    (
      nwr["amenity"~"^(hospital|health_post)$"](around:${radiusMeters},${lat},${lng});
      nwr["healthcare"~"^(hospital|health_post)$"](around:${radiusMeters},${lat},${lng});
      nwr["social_facility"~"^(shelter|women)$"]["social_facility:for"~"woman|women|girl|victim|abuse|gbv|mother"](around:${radiusMeters},${lat},${lng});
      nwr["community_centre:for"~"woman|women|girl|victim|abuse|gbv"](around:${radiusMeters},${lat},${lng});
    );
    out center 120;
  `;

  try {
    const [elements, nominatimFallback] = await Promise.all([
      queryOverpassWithFailover(query),
      fetchNominatimRuralFallback(lat, lng, Math.max(30, radiusMeters / 1000), regionLabel)
    ]);

    const results = [];
    const seenKeys = new Set();

    for (const el of elements) {
      const cLat = el.lat ?? el.center?.lat;
      const cLng = el.lon ?? el.center?.lon;
      if (typeof cLat !== 'number' || typeof cLng !== 'number') continue;

      const tags = el.tags || {};
      if (!isValidMedicalOrShelterElement(tags)) continue;

      const rawName = tags['name:en'] || tags.name || tags.official_name || tags.operator || '';
      const built = buildFacilityObject(`osm-${el.type}-${el.id}`, cLat, cLng, rawName, tags, regionLabel);
      if (!built) continue;

      const normKey = `${built.name.en.toLowerCase().slice(0, 24)}-${cLat.toFixed(2)}-${cLng.toFixed(2)}`;
      if (seenKeys.has(normKey)) continue;
      seenKeys.add(normKey);

      results.push(built);
    }

    for (const fb of nominatimFallback) {
      const normKey = `${fb.name.en.toLowerCase().slice(0, 24)}-${fb.lat.toFixed(2)}-${fb.lng.toFixed(2)}`;
      if (seenKeys.has(normKey)) continue;
      seenKeys.add(normKey);
      results.push(fb);
    }

    // If a remote rural area had very few mapped hospitals within radiusMeters,
    // automatically expand the search radius to 130 km so the user finds the nearest real hospital!
    if (results.length < 3 && radiusMeters < 120000) {
      const widerResults = await fetchLiveCentersNearPoint(lat, lng, 130000, regionLabel);
      overpassCache.set(cacheKey, widerResults);
      return widerResults;
    }

    overpassCache.set(cacheKey, results);
    return results;
  } catch (err) {
    return [];
  }
}
