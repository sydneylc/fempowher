/**
 * FemPowHer
 * Copyright (c) 2026 FemPowHer / Sydney Losikoff Carey. All Rights Reserved.
 *
 * Proprietary and confidential. Unauthorized copying, cloning, redistribution,
 * modification, or reuse of this code or the FemPowHer name without prior
 * written permission is strictly prohibited.
 */

// Auto-generated Global Abortion Law (Wikipedia 6 Grounds Chart + WHO Global Abortion Policies Database) & Gapless Realistic World Map Dataset
// Watershed-traced from media_1795399855717_45730ec0.jpg (1024x598) and coastline-locked state grids from media_1795399871183_d294983c.jpg

export const ABORTION_MAP_CANVAS_WIDTH = 1024;
export const ABORTION_MAP_CANVAS_HEIGHT = 598;

export const WIKIPEDIA_ABORTION_GROUNDS_COLUMNS = [
  {
    "key": "riskToLife",
    "titleKey": "wikiGroundRiskToLife",
    "defaultTitle": "Risk to Life",
    "subKey": "wikiGroundRiskToLifeSub",
    "defaultSub": "Allowed to save the pregnant woman's life"
  },
  {
    "key": "riskToHealth",
    "titleKey": "wikiGroundRiskToHealth",
    "defaultTitle": "Risk to Health",
    "subKey": "wikiGroundRiskToHealthSub",
    "defaultSub": "Allowed to protect physical or mental health"
  },
  {
    "key": "rape",
    "titleKey": "wikiGroundRape",
    "defaultTitle": "Rape / Sexual Assault",
    "subKey": "wikiGroundRapeSub",
    "defaultSub": "Allowed when pregnancy results from rape"
  },
  {
    "key": "fetalImpairment",
    "titleKey": "wikiGroundFetalImpairment",
    "defaultTitle": "Fetal Impairment",
    "subKey": "wikiGroundFetalImpairmentSub",
    "defaultSub": "Allowed for severe or fatal fetal conditions"
  },
  {
    "key": "economicOrSocial",
    "titleKey": "wikiGroundEconomicOrSocial",
    "defaultTitle": "Economic or Social",
    "subKey": "wikiGroundEconomicOrSocialSub",
    "defaultSub": "Allowed for financial, family, or social distress"
  },
  {
    "key": "onRequest",
    "titleKey": "wikiGroundOnRequest",
    "defaultTitle": "On Request",
    "subKey": "wikiGroundOnRequestSub",
    "defaultSub": "Allowed on the woman's own request (with gestational limit)"
  }
];

export const ABORTION_LEGAL_COLUMNS = [
  "Reproductive Health Act",
  "General Medical Health Act",
  "Constitution",
  "Criminal / Penal Code",
  "Civil Code",
  "Ministerial Order / Decree",
  "Case Law",
  "Health Regulation / Clinical Guidelines",
  "EML / Registered List",
  "Medical Ethics Code",
  "Document Relating to Funding",
  "Abortion Specific Law",
  "Law on Medical Practitioners",
  "Law on Health Care Services",
  "Other"
];

export const ABORTION_ACCESS_LEVELS = [
  {
    "level": 1,
    "colorHex": "#1B9E4B",
    "borderHex": "#0F5E2C",
    "shortLabel": "Level 1: Full Decriminalized Care",
    "defaultTitle": "Level 1: Fully Decriminalized & Standard Healthcare",
    "defaultDescription": "Maternal autonomy care is decriminalized and treated as standard healthcare on request with broad protection and no early federal gestational cutoffs (for example, Canada and Colombia)."
  },
  {
    "level": 2,
    "colorHex": "#34B865",
    "borderHex": "#1E7A40",
    "shortLabel": "Level 2: On Request (20 to 24 Wks)",
    "defaultTitle": "Level 2: Broad Access on Request (Up to 20 to 24 Weeks)",
    "defaultDescription": "Maternal autonomy care is legal on a woman's request or broad social grounds through the first 20 to 24 weeks of pregnancy (for example, the Netherlands, Australia, New Zealand, Singapore, Sweden, Iceland, and the United Kingdom)."
  },
  {
    "level": 3,
    "colorHex": "#74D65C",
    "borderHex": "#3E8E2C",
    "shortLabel": "Level 3: On Request (1st Trimester)",
    "defaultTitle": "Level 3: Legal on Request in First Trimester (10 to 16 Weeks)",
    "defaultDescription": "Maternal autonomy care is legal on a woman's request during the first trimester (typically 12 to 14 weeks) and permitted later for health, life, or specific exceptions (for example, Argentina, France, Spain, South Africa, Uruguay, Mexico, Germany, Italy, Tunisia, Nepal, Thailand, and Kazakhstan)."
  },
  {
    "level": 4,
    "colorHex": "#B8E655",
    "borderHex": "#688E19",
    "shortLabel": "Level 4: Broad / State-by-State",
    "defaultTitle": "Level 4: Broad Socio-Economic Grounds or State-by-State Access",
    "defaultDescription": "Maternal autonomy care is available either on broad socio-economic and health grounds or varies strongly by state or sub-region (for example, the United States, Finland, Cyprus, Bosnia and Herzegovina, and Barbados)."
  },
  {
    "level": 5,
    "colorHex": "#FCD34D",
    "borderHex": "#B45309",
    "shortLabel": "Level 5: Broad Medical & Social Grounds",
    "defaultTitle": "Level 5: Broad Medical & Social Grounds with Provider Approval",
    "defaultDescription": "Maternal autonomy care is permitted across broad health, economic, contraceptive-failure, or humanitarian categories up to 20 to 24 weeks, subject to doctor authorization and gestational rules (for example, India, Zambia, Japan, and Fiji)."
  },
  {
    "level": 6,
    "colorHex": "#F59E0B",
    "borderHex": "#92400E",
    "shortLabel": "Level 6: Physical & Mental Health Grounds",
    "defaultTitle": "Level 6: Allowed Under Specific Physical & Mental Health Circumstances",
    "defaultDescription": "Maternal autonomy care is permitted when pregnancy risks the woman's life, physical or mental health, or results from rape, incest, or severe fetal condition (for example, Ghana, Rwanda, Ethiopia, Botswana, Namibia, and Israel)."
  },
  {
    "level": 7,
    "colorHex": "#F97316",
    "borderHex": "#9A3412",
    "shortLabel": "Level 7: Restricted (Life, Health, Rape)",
    "defaultTitle": "Level 7: Restricted (Allowed for Life, Health, Rape, or Fetal Risk)",
    "defaultDescription": "Maternal autonomy care is generally restricted by law, with exceptions for risk to life or health, rape, or severe fetal abnormalities (for example, Brazil, Chile, Bolivia, Ecuador, Peru, Kenya, Morocco, Algeria, Pakistan, Malaysia, and Indonesia)."
  },
  {
    "level": 8,
    "colorHex": "#EF4444",
    "borderHex": "#991B1B",
    "shortLabel": "Level 8: Strict (Life Threat / Criminal Act)",
    "defaultTitle": "Level 8: Strict with Narrow Allowances (Life Threat or Rape Only)",
    "defaultDescription": "Maternal autonomy care is heavily restricted, permitted primarily only when the pregnancy threatens the woman's life or health or results from a criminal act such as rape or incest (for example, Poland, Panama, Mali, Niger, Sudan, and Iran)."
  },
  {
    "level": 9,
    "colorHex": "#C81E32",
    "borderHex": "#7F1D1D",
    "shortLabel": "Level 9: Very Strict (To Save Life Only)",
    "defaultTitle": "Level 9: Very Strict (Permitted Strictly Only to Save Life)",
    "defaultDescription": "Maternal autonomy care is prohibited except when strictly indispensable to save the life of the pregnant woman (for example, Nigeria, Uganda, Tanzania, Malawi, Afghanistan, Egypt, Lebanon, Yemen, Myanmar, Sri Lanka, Guatemala, Paraguay, and Venezuela)."
  },
  {
    "level": 10,
    "colorHex": "#991B1B",
    "borderHex": "#450A0A",
    "shortLabel": "Level 10: Total Ban / Criminalized",
    "defaultTitle": "Level 10: Total Ban & Criminalized Under All Circumstances",
    "defaultDescription": "Maternal autonomy care is prohibited and criminalized under all circumstances with no explicit legal exceptions for health, rape, or saving life (for example, El Salvador, Nicaragua, the Philippines, Honduras, Dominican Republic, Haiti, Andorra, Malta, Madagascar, and Senegal)."
  }
];

export const ABORTION_MAP_COUNTRIES = [
  {
    "name": "Afghanistan",
    "shortName": "Afghanistan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited except when strictly necessary to save the pregnant woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 619.6,
    "cy": 205.7,
    "area": 685
  },
  {
    "name": "Albania",
    "shortName": "Albania",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 484.2,
    "cy": 177.3,
    "area": 31
  },
  {
    "name": "Algeria",
    "shortName": "Algeria",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted when necessary to save the woman's life or preserve her physiological and mental balance.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 427.1,
    "cy": 226.3,
    "area": 2438
  },
  {
    "name": "Andorra",
    "shortName": "Andorra",
    "whoRegion": "European Region",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited under all circumstances in the Penal Code.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 415.1,
    "cy": 173.0,
    "area": 18
  },
  {
    "name": "Angola",
    "shortName": "Angola",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save life or health, in cases of rape, or fetal non-viability.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 474.0,
    "cy": 372.9,
    "area": 1166
  },
  {
    "name": "Antigua and Barbuda",
    "shortName": "Antigua & Barbuda",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 213.1,
    "cy": 264.6,
    "area": 18
  },
  {
    "name": "Argentina",
    "shortName": "Argentina",
    "whoRegion": "Region of the Americas",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 14 weeks of gestation (and later under specific exceptions such as rape or risk to life or health).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 14 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 14 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 223.7,
    "cy": 454.2,
    "area": 2960
  },
  {
    "name": "Armenia",
    "shortName": "Armenia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 542.3,
    "cy": 184.1,
    "area": 18
  },
  {
    "name": "Australia",
    "shortName": "Australia",
    "whoRegion": "Western Pacific Region",
    "level": 2,
    "summary": "Maternal autonomy care is decriminalized and available on request across all states and territories (typically up to 22 to 24 weeks, and later with medical approval).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (16 to 24 wks by state)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [
      {
        "name": "Australian Capital Territory",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "New South Wales",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Northern Territory",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "Yes",
          "Other": "Yes"
        }
      },
      {
        "name": "Queensland",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "South Australia",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "Yes",
          "Other": "Yes"
        }
      },
      {
        "name": "Tasmania",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "Yes",
          "Other": "Yes"
        }
      },
      {
        "name": "Victoria",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "Yes",
          "Other": "Yes"
        }
      },
      {
        "name": "Western Australia",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      }
    ],
    "hasPolygon": true,
    "cx": 836.6,
    "cy": 420.7,
    "area": 7562
  },
  {
    "name": "Austria",
    "shortName": "Austria",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request during the first 3 months (12 to 16 weeks) of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "Yes",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 463.0,
    "cy": 155.7,
    "area": 96
  },
  {
    "name": "Azerbaijan",
    "shortName": "Azerbaijan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 561.0,
    "cy": 181.7,
    "area": 84
  },
  {
    "name": "Bahamas",
    "shortName": "Bahamas",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve the life or physical and mental health of the woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 176.2,
    "cy": 237.6,
    "area": 18
  },
  {
    "name": "Bahrain",
    "shortName": "Bahrain",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted on medical and health grounds with specialist approval.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 570.9,
    "cy": 235.7,
    "area": 18
  },
  {
    "name": "Bangladesh",
    "shortName": "Bangladesh",
    "whoRegion": "South-East Asia Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted under the Penal Code only to save the woman's life, though Menstrual Regulation (MR) is provided as an official family planning service up to 10 to 12 weeks.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 700.3,
    "cy": 241.2,
    "area": 113
  },
  {
    "name": "Barbados",
    "shortName": "Barbados",
    "whoRegion": "Region of the Americas",
    "level": 4,
    "summary": "Maternal autonomy care is permitted on broad health, physical, mental, and socio-economic grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 221.2,
    "cy": 279.7,
    "area": 18
  },
  {
    "name": "Belarus",
    "shortName": "Belarus",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 499.0,
    "cy": 135.3,
    "area": 257
  },
  {
    "name": "Belgium",
    "shortName": "Belgium",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks after conception (14 weeks LMP).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Belize",
    "shortName": "Belize",
    "whoRegion": "Region of the Americas",
    "level": 4,
    "summary": "Maternal autonomy care is permitted on medical, health, fetal, and socio-economic grounds with physician approval.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 138.2,
    "cy": 265.0,
    "area": 18
  },
  {
    "name": "Benin",
    "shortName": "Benin",
    "whoRegion": "African Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy when pregnancy causes material, educational, professional, or moral distress.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 425.2,
    "cy": 292.6,
    "area": 109
  },
  {
    "name": "Bhutan",
    "shortName": "Bhutan",
    "whoRegion": "South-East Asia Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the woman's life, when pregnancy results from rape or incest, or when the woman is of unsound mind.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 699.3,
    "cy": 228.6,
    "area": 39
  },
  {
    "name": "Bolivia (Plurinational State of)",
    "shortName": "Bolivia",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted when pregnancy results from rape or incest, or to protect the life or health of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 213.3,
    "cy": 388.8,
    "area": 1049
  },
  {
    "name": "Bosnia and Herzegovina",
    "shortName": "Bosnia & Herz.",
    "whoRegion": "European Region",
    "level": 4,
    "summary": "Maternal autonomy care is legal on request up to 10 weeks of pregnancy in both entities.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [
      {
        "name": "Federation of Bosnia and Herzegovina",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "Yes",
          "Other": "No"
        }
      },
      {
        "name": "Republika Srpska",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "Yes",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      }
    ],
    "hasPolygon": false,
    "cx": 467.9,
    "cy": 171.4,
    "area": 18
  },
  {
    "name": "Botswana",
    "shortName": "Botswana",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted within the first 16 weeks in cases of rape, incest, risk to life or physical/mental health, or severe fetal abnormality.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 493.2,
    "cy": 408.5,
    "area": 567
  },
  {
    "name": "Brazil",
    "shortName": "Brazil",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is generally illegal, except in cases of rape, risk to the pregnant person's life, or severe fetal abnormalities (such as anencephaly).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Anencephaly only)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 249.4,
    "cy": 366.7,
    "area": 8126
  },
  {
    "name": "Brunei Darussalam",
    "shortName": "Brunei",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited except in good faith for the purpose of saving the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 769.3,
    "cy": 306.6,
    "area": 18
  },
  {
    "name": "Bulgaria",
    "shortName": "Bulgaria",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 494.2,
    "cy": 173.3,
    "area": 134
  },
  {
    "name": "Burkina Faso",
    "shortName": "Burkina Faso",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to save life, preserve health, or in cases of rape, incest, or severe fetal condition.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 412.4,
    "cy": 283.2,
    "area": 264
  },
  {
    "name": "Burundi",
    "shortName": "Burundi",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited except for therapeutic necessity to save life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Cabo Verde",
    "shortName": "Cabo Verde",
    "whoRegion": "African Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 339.0,
    "cy": 271.7,
    "area": 18
  },
  {
    "name": "Cambodia",
    "shortName": "Cambodia",
    "whoRegion": "Western Pacific Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Cameroon",
    "shortName": "Cameroon",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted when necessary to save the woman's life or in cases of pregnancy resulting from rape.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 458.5,
    "cy": 308.1,
    "area": 445
  },
  {
    "name": "Canada",
    "shortName": "Canada",
    "whoRegion": "Region of the Americas",
    "level": 1,
    "summary": "Maternal autonomy care is decriminalized and regulated as standard healthcare with no gestational limits under federal law.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (No federal limit)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [
      {
        "name": "Alberta",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "Yes",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "British Columbia",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Manitoba",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "New Brunswick",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "Yes",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Newfoundland and Labrador",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "Yes",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Northwest Territories",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "Yes",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Nova Scotia",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Nunavut",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Ontario",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Prince Edward Island",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Quebec",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "Yes",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Saskatchewan",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Yukon",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      }
    ],
    "hasPolygon": true,
    "cx": 158.0,
    "cy": 122.7,
    "area": 10647
  },
  {
    "name": "Central African Republic",
    "shortName": "Central African Rep.",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to save life or health, in cases of rape or incest, or for minors in distress.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 483.4,
    "cy": 304.0,
    "area": 565
  },
  {
    "name": "Chad",
    "shortName": "Chad",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to save life, preserve health, or in cases of rape, incest, or fetal impairment.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 477.6,
    "cy": 272.3,
    "area": 1212
  },
  {
    "name": "Chile",
    "shortName": "Chile",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted only on three grounds: risk to the woman's life, lethal fetal abnormality, or rape (up to 12 weeks, or 14 weeks for girls under 14).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 12 to 14 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Lethal fetal impairment)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 202.8,
    "cy": 435.3,
    "area": 446
  },
  {
    "name": "China",
    "shortName": "China",
    "whoRegion": "Western Pacific Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request as part of reproductive health services (non-medical sex-selective procedures are prohibited).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [
      {
        "name": "Hong Kong Special Administrative region (China)",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "Yes",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      }
    ],
    "hasPolygon": true,
    "cx": 729.8,
    "cy": 196.7,
    "area": 10239
  },
  {
    "name": "Colombia",
    "shortName": "Colombia",
    "whoRegion": "Region of the Americas",
    "level": 1,
    "summary": "Maternal autonomy care is decriminalized on request up to 24 weeks of pregnancy, and permitted later for health, life, or fetal conditions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 183.6,
    "cy": 314.0,
    "area": 1043
  },
  {
    "name": "Comoros",
    "shortName": "Comoros",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted for serious medical reasons certified by physicians to protect life or health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 546.8,
    "cy": 378.0,
    "area": 18
  },
  {
    "name": "Congo",
    "shortName": "Congo",
    "whoRegion": "African Region",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited under the Penal Code with no explicit statutory exceptions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 467.4,
    "cy": 330.7,
    "area": 323
  },
  {
    "name": "Cook Islands",
    "shortName": "Cook Islands",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve the woman's life or physical/mental health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 843.7,
    "cy": 415.3,
    "area": 18
  },
  {
    "name": "Costa Rica",
    "shortName": "Costa Rica",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted only when necessary to preserve the life or health of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 149.5,
    "cy": 291.9,
    "area": 41
  },
  {
    "name": "Croatia",
    "shortName": "Croatia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 10 weeks after conception.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 472.5,
    "cy": 168.1,
    "area": 55
  },
  {
    "name": "Cuba",
    "shortName": "Cuba",
    "whoRegion": "Region of the Americas",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request in the public health system during the first trimester.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Cyprus",
    "shortName": "Cyprus",
    "whoRegion": "European Region",
    "level": 4,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy (and up to 19 weeks in cases of rape).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 512.0,
    "cy": 200.0,
    "area": 18
  },
  {
    "name": "Czechia",
    "shortName": "Czechia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 464.4,
    "cy": 148.4,
    "area": 97
  },
  {
    "name": "C\u00f4te d'Ivoire",
    "shortName": "C\u00f4te d'Ivoire",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the life of the pregnant woman or in cases of rape.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 399.8,
    "cy": 300.5,
    "area": 308
  },
  {
    "name": "Democratic People's Republic of Korea",
    "shortName": "North Korea",
    "whoRegion": "South-East Asia Region",
    "level": 3,
    "summary": "Maternal autonomy care is permitted on request and medical grounds in state health facilities.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 795.6,
    "cy": 182.6,
    "area": 129
  },
  {
    "name": "Democratic Republic of the Congo",
    "shortName": "DR Congo",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Under the Maputo Protocol implementation, maternal autonomy care is permitted in cases of sexual assault, rape, incest, and when pregnancy endangers mental or physical health or life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 493.9,
    "cy": 337.9,
    "area": 2262
  },
  {
    "name": "Denmark",
    "shortName": "Denmark",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy (expanding to 18 weeks), and later with regional permit.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 337.4,
    "cy": 70.8,
    "area": 3786
  },
  {
    "name": "Djibouti",
    "shortName": "Djibouti",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted for therapeutic medical necessity to protect the woman's life or health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 543.9,
    "cy": 284.0,
    "area": 18
  },
  {
    "name": "Dominica",
    "shortName": "Dominica",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 214.7,
    "cy": 270.1,
    "area": 18
  },
  {
    "name": "Dominican Republic",
    "shortName": "Dominican Rep.",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited under all circumstances in the Penal Code with no explicit exceptions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 194.8,
    "cy": 259.9,
    "area": 32
  },
  {
    "name": "Ecuador",
    "shortName": "Ecuador",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted when the woman's life or health is in danger, or in cases of rape.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 166.8,
    "cy": 333.1,
    "area": 223
  },
  {
    "name": "Egypt",
    "shortName": "Egypt",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited under the Penal Code except when necessary under medical ethics to save the pregnant woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 511.0,
    "cy": 232.1,
    "area": 988
  },
  {
    "name": "El Salvador",
    "shortName": "El Salvador",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited under all circumstances, including to save a pregnant person's life, with severe criminal penalties.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 137.8,
    "cy": 277.7,
    "area": 18
  },
  {
    "name": "Equatorial Guinea",
    "shortName": "Eq. Guinea",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save life or health with medical authorization.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 445.0,
    "cy": 322.1,
    "area": 18
  },
  {
    "name": "Eritrea",
    "shortName": "Eritrea",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to save life, preserve physical or mental health, or in cases of rape or incest.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 538.9,
    "cy": 271.0,
    "area": 78
  },
  {
    "name": "Estonia",
    "shortName": "Estonia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 11 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 491.8,
    "cy": 117.9,
    "area": 46
  },
  {
    "name": "Eswatini",
    "shortName": "Eswatini",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted under the Constitution on medical or therapeutic grounds including risk to life, physical/mental health, rape, incest, or severe fetal defect.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "Yes",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 507.1,
    "cy": 426.8,
    "area": 18
  },
  {
    "name": "Ethiopia",
    "shortName": "Ethiopia",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted in cases of rape, incest, risk to life or health, fetal impairment, or if the pregnant person is a minor or has a disability.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 544.5,
    "cy": 296.8,
    "area": 1104
  },
  {
    "name": "Fiji",
    "shortName": "Fiji",
    "whoRegion": "Western Pacific Region",
    "level": 5,
    "summary": "Maternal autonomy care is permitted to preserve physical or mental health, in cases of rape/incest, fetal impairment, and socio-economic factors.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 865.8,
    "cy": 393.9,
    "area": 18
  },
  {
    "name": "Finland",
    "shortName": "Finland",
    "whoRegion": "European Region",
    "level": 4,
    "summary": "Maternal autonomy care is available on request up to 12 weeks of pregnancy (following the 2023 reform) and up to 20 to 24 weeks on medical or social grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 490.1,
    "cy": 99.6,
    "area": 490
  },
  {
    "name": "France",
    "shortName": "France",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is constitutionally protected and available on request up to 14 weeks of pregnancy (16 weeks LMP).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 16 weeks LMP)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 16 weeks LMP)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 428.4,
    "cy": 159.6,
    "area": 621
  },
  {
    "name": "Gabon",
    "shortName": "Gabon",
    "whoRegion": "African Region",
    "level": 8,
    "summary": "Maternal autonomy care is permitted only when the woman's life is gravely endangered or in cases of rape, incest, or severe fetal distress.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Narrow exception)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Gambia",
    "shortName": "Gambia",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the life or protect the health of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 363.2,
    "cy": 278.5,
    "area": 18
  },
  {
    "name": "Georgia",
    "shortName": "Georgia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "Yes",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 525.5,
    "cy": 161.8,
    "area": 44
  },
  {
    "name": "Germany",
    "shortName": "Germany",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is available on request during the first 12 weeks after conception following mandatory counseling.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 450.6,
    "cy": 143.5,
    "area": 466
  },
  {
    "name": "Ghana",
    "shortName": "Ghana",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted when pregnancy risks the woman's life, physical or mental health, or results from rape, incest, or severe fetal abnormality.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 413.9,
    "cy": 299.2,
    "area": 222
  },
  {
    "name": "Greece",
    "shortName": "Greece",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 486.0,
    "cy": 184.0,
    "area": 105
  },
  {
    "name": "Grenada",
    "shortName": "Grenada",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the woman's life or preserve health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 213.5,
    "cy": 284.0,
    "area": 18
  },
  {
    "name": "Guatemala",
    "shortName": "Guatemala",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 131.6,
    "cy": 271.5,
    "area": 103
  },
  {
    "name": "Guinea",
    "shortName": "Guinea",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to preserve life and health, in cases of rape or incest, or severe fetal abnormality.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 382.9,
    "cy": 290.1,
    "area": 231
  },
  {
    "name": "Guinea-Bissau",
    "shortName": "Guinea-Bissau",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Guyana",
    "shortName": "Guyana",
    "whoRegion": "Region of the Americas",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 8 weeks of pregnancy, and up to 16 weeks on broad grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 229.1,
    "cy": 310.7,
    "area": 190
  },
  {
    "name": "Haiti",
    "shortName": "Haiti",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited under the Penal Code with no explicit statutory exceptions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 188.9,
    "cy": 260.2,
    "area": 18
  },
  {
    "name": "Honduras",
    "shortName": "Honduras",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Maternal autonomy care is constitutionally and criminally prohibited under all circumstances with no exceptions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 142.9,
    "cy": 274.3,
    "area": 103
  },
  {
    "name": "Hungary",
    "shortName": "Hungary",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy with counseling requirements.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Iceland",
    "shortName": "Iceland",
    "whoRegion": "European Region",
    "level": 2,
    "summary": "Maternal autonomy care is available on request up to 22 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 380.6,
    "cy": 97.2,
    "area": 104
  },
  {
    "name": "India",
    "shortName": "India",
    "whoRegion": "South-East Asia Region",
    "level": 5,
    "summary": "Maternal autonomy care is permitted up to 20 weeks on broad grounds (and up to 24 weeks for specific categories), though subject to medical approval and gestational rules.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (Up to 20 to 24 weeks)"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks+)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 20 weeks, incl. contraceptive failure)"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited (Requires medical grounds)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 664.1,
    "cy": 246.3,
    "area": 2832
  },
  {
    "name": "Indonesia",
    "shortName": "Indonesia",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted for medical emergencies threatening life and in cases of rape (up to 14 weeks under recent Health Law updates).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 14 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe genetic defect)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 783.4,
    "cy": 329.0,
    "area": 472
  },
  {
    "name": "Iran (Islamic Republic of)",
    "shortName": "Iran",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 8,
    "summary": "Maternal autonomy care is heavily restricted, permitted only to save the pregnant woman's life or for specific severe fetal conditions before 4 months with formal approval.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Up to 19 weeks with panel approval)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 585.5,
    "cy": 210.2,
    "area": 1720
  },
  {
    "name": "Iraq",
    "shortName": "Iraq",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited except for strict medical necessity to save life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 552.6,
    "cy": 208.1,
    "area": 465
  },
  {
    "name": "Ireland",
    "shortName": "Ireland",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy, and later for serious risks to life or health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 400.7,
    "cy": 136.4,
    "area": 64
  },
  {
    "name": "Israel",
    "shortName": "Israel",
    "whoRegion": "European Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted with hospital committee approval on health, age, non-marital, rape/incest, or fetal grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 519.4,
    "cy": 214.2,
    "area": 18
  },
  {
    "name": "Italy",
    "shortName": "Italy",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request during the first 90 days (12.8 weeks) of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 454.6,
    "cy": 168.9,
    "area": 267
  },
  {
    "name": "Jamaica",
    "shortName": "Jamaica",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care remains restricted under the Offences Against the Person Act, permitted under common law to preserve life and physical/mental health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 174.6,
    "cy": 262.6,
    "area": 18
  },
  {
    "name": "Japan",
    "shortName": "Japan",
    "whoRegion": "Western Pacific Region",
    "level": 5,
    "summary": "Maternal autonomy care is permitted up to 22 weeks on physical health, economic, or rape grounds under the Maternal Health Protection Act.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Covered under maternal health/economic grounds"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 835.1,
    "cy": 195.3,
    "area": 235
  },
  {
    "name": "Jordan",
    "shortName": "Jordan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the woman's life or protect her health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 532.2,
    "cy": 214.6,
    "area": 103
  },
  {
    "name": "Kazakhstan",
    "shortName": "Kazakhstan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy, and up to 22 weeks on social grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 611.8,
    "cy": 154.1,
    "area": 3242
  },
  {
    "name": "Kenya",
    "shortName": "Kenya",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Under the Constitution, maternal autonomy care is not permitted unless, in the opinion of a trained health professional, there is need for emergency treatment, or the life or health of the mother is in danger.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Under health/court rulings)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 539.5,
    "cy": 326.0,
    "area": 538
  },
  {
    "name": "Kiribati",
    "shortName": "Kiribati",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 868.3,
    "cy": 328.0,
    "area": 18
  },
  {
    "name": "Kuwait",
    "shortName": "Kuwait",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the woman's life, protect against grave health harm, or for severe untreatable fetal malformation.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 559.5,
    "cy": 223.0,
    "area": 18
  },
  {
    "name": "Kyrgyzstan",
    "shortName": "Kyrgyzstan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 640.1,
    "cy": 177.5,
    "area": 232
  },
  {
    "name": "Lao People's Democratic Republic",
    "shortName": "Laos",
    "whoRegion": "Western Pacific Region",
    "level": 8,
    "summary": "Maternal autonomy care is restricted to saving the woman's life or specific medical indications.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Narrow exception)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Latvia",
    "shortName": "Latvia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 490.4,
    "cy": 123.8,
    "area": 87
  },
  {
    "name": "Lebanon",
    "shortName": "Lebanon",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited except when strictly necessary to save the pregnant woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 521.0,
    "cy": 205.5,
    "area": 18
  },
  {
    "name": "Lesotho",
    "shortName": "Lesotho",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve life or health, in cases of rape or incest, or severe fetal impairment.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 505.8,
    "cy": 435.5,
    "area": 24
  },
  {
    "name": "Liberia",
    "shortName": "Liberia",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve physical or mental health, in cases of rape/incest, or fetal impairment.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 387.7,
    "cy": 304.7,
    "area": 72
  },
  {
    "name": "Libya",
    "shortName": "Libya",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 474.9,
    "cy": 230.4,
    "area": 1649
  },
  {
    "name": "Lithuania",
    "shortName": "Lithuania",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 487.1,
    "cy": 129.1,
    "area": 91
  },
  {
    "name": "Luxembourg",
    "shortName": "Luxembourg",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks after conception (14 weeks LMP).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 433.5,
    "cy": 150.0,
    "area": 18
  },
  {
    "name": "Madagascar",
    "shortName": "Madagascar",
    "whoRegion": "African Region",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited under all circumstances with no explicit statutory exceptions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 565.3,
    "cy": 399.0,
    "area": 523
  },
  {
    "name": "Malawi",
    "shortName": "Malawi",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 527.4,
    "cy": 376.2,
    "area": 104
  },
  {
    "name": "Malaysia",
    "shortName": "Malaysia",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted if a registered medical practitioner judges in good faith that continuing the pregnancy risks the woman's life or physical/mental health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 745.6,
    "cy": 313.9,
    "area": 106
  },
  {
    "name": "Maldives",
    "shortName": "Maldives",
    "whoRegion": "South-East Asia Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the mother's life, for certain severe fetal defects, or in cases of rape/incest within 120 days.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 639.2,
    "cy": 314.6,
    "area": 18
  },
  {
    "name": "Mali",
    "shortName": "Mali",
    "whoRegion": "African Region",
    "level": 8,
    "summary": "Maternal autonomy care is permitted only to save the pregnant woman's life or when pregnancy results from rape or incest.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 407.1,
    "cy": 265.1,
    "area": 1237
  },
  {
    "name": "Malta",
    "shortName": "Malta",
    "whoRegion": "European Region",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited except under narrow 2023 life-saving medical intervention rules when the woman's life is at immediate risk.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Strictly only immediate life risk since 2023)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 453.5,
    "cy": 194.0,
    "area": 18
  },
  {
    "name": "Marshall Islands",
    "shortName": "Marshall Islands",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 865.8,
    "cy": 296.3,
    "area": 18
  },
  {
    "name": "Mauritania",
    "shortName": "Mauritania",
    "whoRegion": "African Region",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited under the Penal Code except narrow therapeutic necessity to save life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 385.7,
    "cy": 254.6,
    "area": 1007
  },
  {
    "name": "Mauritius",
    "shortName": "Mauritius",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save life, preserve physical/mental health, in cases of rape/incest, or for girls under 18.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 579.5,
    "cy": 407.3,
    "area": 18
  },
  {
    "name": "Mexico",
    "shortName": "Mexico",
    "whoRegion": "Region of the Americas",
    "level": 3,
    "summary": "Maternal autonomy care has been decriminalized at the federal level by the Supreme Court and is available on request in the first trimester (12 weeks) across the majority of Mexican states.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (All states)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Most states)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (In many states)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (12 wks in majority of states)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [
      {
        "name": "Aguascalientes",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Baja California",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Baja California Sur",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Campeche",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Chiapas",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Chihuahua",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Coahuila",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Colima",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Durango",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Guanajuato",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Guerrero",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Hidalgo",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Jalisco",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Mexico City",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Mexico State",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Michoac\u00e1n",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Morelos",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Nayarit",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Nuevo Le\u00f3n",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Oaxaca",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Puebla",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Quer\u00e9taro",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Quintana Roo",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "San Luis Potos\u00ed",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Sinaloa",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Sonora",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Tabasco",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Tamaulipas",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Tlaxcala",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Veracruz",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Yucat\u00e1n",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Zacatecas",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "Yes",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      }
    ],
    "hasPolygon": true,
    "cx": 100.6,
    "cy": 242.5,
    "area": 1751
  },
  {
    "name": "Micronesia (Federated States of)",
    "shortName": "Micronesia",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is restricted to saving the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 851.9,
    "cy": 306.6,
    "area": 18
  },
  {
    "name": "Monaco",
    "shortName": "Monaco",
    "whoRegion": "European Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the woman's life, in cases of rape, or severe fetal affection.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 435.5,
    "cy": 167.8,
    "area": 18
  },
  {
    "name": "Mongolia",
    "shortName": "Mongolia",
    "whoRegion": "Western Pacific Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request during the first 12 weeks (3 months) of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 714.5,
    "cy": 158.9,
    "area": 1836
  },
  {
    "name": "Montenegro",
    "shortName": "Montenegro",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 10 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 472.8,
    "cy": 174.6,
    "area": 18
  },
  {
    "name": "Morocco",
    "shortName": "Morocco",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted when necessary to safeguard the woman's health or life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 400.2,
    "cy": 212.0,
    "area": 393
  },
  {
    "name": "Mozambique",
    "shortName": "Mozambique",
    "whoRegion": "African Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy (16 weeks in cases of rape).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 531.2,
    "cy": 390.1,
    "area": 729
  },
  {
    "name": "Myanmar",
    "shortName": "Myanmar",
    "whoRegion": "South-East Asia Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only in good faith to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 720.8,
    "cy": 249.1,
    "area": 614
  },
  {
    "name": "Namibia",
    "shortName": "Namibia",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to save life, preserve physical or mental health, or in cases of rape, incest, or severe fetal abnormality.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 472.3,
    "cy": 408.4,
    "area": 792
  },
  {
    "name": "Naoero",
    "shortName": "Naoero",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve the life or physical and mental health of the woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 862.5,
    "cy": 330.4,
    "area": 18
  },
  {
    "name": "Nepal",
    "shortName": "Nepal",
    "whoRegion": "South-East Asia Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy (and up to 28 weeks in cases of rape or risk to life/health).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 678.0,
    "cy": 225.3,
    "area": 136
  },
  {
    "name": "Netherlands",
    "shortName": "Netherlands",
    "whoRegion": "European Region",
    "level": 2,
    "summary": "Maternal autonomy care is available on request through the first 24 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 437.5,
    "cy": 139.8,
    "area": 32
  },
  {
    "name": "New Zealand",
    "shortName": "New Zealand",
    "whoRegion": "Western Pacific Region",
    "level": 2,
    "summary": "Maternal autonomy care is decriminalized and available on request up to 20 weeks of pregnancy, and later with clinical consultation.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 20 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 943.1,
    "cy": 468.9,
    "area": 87
  },
  {
    "name": "Nicaragua",
    "shortName": "Nicaragua",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Maternal autonomy care is banned in all circumstances with no exceptions for health, life, or rape.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 147.7,
    "cy": 281.1,
    "area": 111
  },
  {
    "name": "Niger",
    "shortName": "Niger",
    "whoRegion": "African Region",
    "level": 8,
    "summary": "Maternal autonomy care is permitted only when the woman's life or health is threatened or in cases of fetal non-viability.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 448.3,
    "cy": 264.8,
    "area": 1153
  },
  {
    "name": "Nigeria",
    "shortName": "Nigeria",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman (governed by the Criminal Code in Southern Nigeria and Penal Code in Northern Nigeria).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [
      {
        "name": "Northern Nigeria",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Southern Nigeria",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      }
    ],
    "hasPolygon": true,
    "cx": 443.8,
    "cy": 293.3,
    "area": 867
  },
  {
    "name": "Niue",
    "shortName": "Niue",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve the woman's life or physical/mental health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 870.7,
    "cy": 409.7,
    "area": 18
  },
  {
    "name": "North Macedonia",
    "shortName": "North Macedonia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 480.1,
    "cy": 176.2,
    "area": 18
  },
  {
    "name": "Norway",
    "shortName": "Norway",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy (and through tribunal review up to 18 to 22 weeks).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 448.3,
    "cy": 108.4,
    "area": 282
  },
  {
    "name": "Oman",
    "shortName": "Oman",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted only to save the pregnant woman's life or for fatal fetal conditions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 594.9,
    "cy": 253.7,
    "area": 254
  },
  {
    "name": "Pakistan",
    "shortName": "Pakistan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted before organs are formed to save the woman's life or provide necessary treatment (Isqat-i-Haml).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (Necessary treatment early in pregnancy)"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 632.5,
    "cy": 220.0,
    "area": 901
  },
  {
    "name": "Palau",
    "shortName": "Palau",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 813.5,
    "cy": 301.9,
    "area": 18
  },
  {
    "name": "Panama",
    "shortName": "Panama",
    "whoRegion": "Region of the Americas",
    "level": 8,
    "summary": "Maternal autonomy care is permitted only to save the woman's life, in cases of rape (within the first 2 months), or serious fetal causes.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 8 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 158.1,
    "cy": 297.5,
    "area": 29
  },
  {
    "name": "Papua New Guinea",
    "shortName": "Papua New Guinea",
    "whoRegion": "Western Pacific Region",
    "level": 8,
    "summary": "Maternal autonomy care is heavily restricted under criminal law, permitted only to preserve the mother's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Narrow exception)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 878.5,
    "cy": 351.4,
    "area": 352
  },
  {
    "name": "Paraguay",
    "shortName": "Paraguay",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 235.6,
    "cy": 412.1,
    "area": 393
  },
  {
    "name": "Peru",
    "shortName": "Peru",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Therapeutic maternal autonomy care is permitted up to 22 weeks when the only way to save the life of the pregnant woman or avoid serious and permanent damage to her health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 180.5,
    "cy": 361.3,
    "area": 1200
  },
  {
    "name": "Philippines",
    "shortName": "Philippines",
    "whoRegion": "Western Pacific Region",
    "level": 10,
    "summary": "Maternal autonomy care is criminalized under all circumstances, with no explicit legal exceptions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 818.2,
    "cy": 300.8,
    "area": 66
  },
  {
    "name": "Poland",
    "shortName": "Poland",
    "whoRegion": "European Region",
    "level": 8,
    "summary": "Maternal autonomy care is heavily restricted, permitted primarily when the pregnancy threatens the pregnant person's life or health or results from a criminal act such as rape or incest.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited (Struck down in 2020)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 475.6,
    "cy": 140.3,
    "area": 393
  },
  {
    "name": "Portugal",
    "shortName": "Portugal",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 10 weeks of pregnancy, and up to 16 to 24 weeks for specific grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 396.6,
    "cy": 183.9,
    "area": 82
  },
  {
    "name": "Qatar",
    "shortName": "Qatar",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the woman's life or in cases of severe untreatable fetal impairment.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 574.2,
    "cy": 238.0,
    "area": 18
  },
  {
    "name": "Republic of Korea",
    "shortName": "South Korea",
    "whoRegion": "Western Pacific Region",
    "level": 3,
    "summary": "Maternal autonomy care was decriminalized by the Constitutional Court (2019 ruling took effect 2021), removing criminal penalties in early pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Republic of Moldova",
    "shortName": "Moldova",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 502.6,
    "cy": 157.6,
    "area": 38
  },
  {
    "name": "Romania",
    "shortName": "Romania",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 14 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 492.6,
    "cy": 162.1,
    "area": 287
  },
  {
    "name": "Russian Federation",
    "shortName": "Russia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy, up to 22 weeks in cases of rape, and at any stage for medical necessity.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 672.3,
    "cy": 110.6,
    "area": 23245
  },
  {
    "name": "Rwanda",
    "shortName": "Rwanda",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted in cases of rape, forced marriage, incest, severe fetal condition, or risk to the pregnant person's life or health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 447.0,
    "cy": 252.7,
    "area": 18
  },
  {
    "name": "Saint Kitts and Nevis",
    "shortName": "St. Kitts & Nevis",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve life and health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 210.6,
    "cy": 263.0,
    "area": 18
  },
  {
    "name": "Saint Lucia",
    "shortName": "Saint Lucia",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve the woman's life or physical/mental health, or in cases of rape or incest.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 216.3,
    "cy": 275.7,
    "area": 18
  },
  {
    "name": "Saint Vincent and the Grenadines",
    "shortName": "St. Vincent",
    "whoRegion": "Region of the Americas",
    "level": 4,
    "summary": "Maternal autonomy care is permitted on physical, mental, and socio-economic grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 215.1,
    "cy": 279.7,
    "area": 18
  },
  {
    "name": "Samoa",
    "shortName": "Samoa",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve the woman's life or physical/mental health (up to 20 weeks).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 871.5,
    "cy": 383.5,
    "area": 18
  },
  {
    "name": "San Marino",
    "shortName": "San Marino",
    "whoRegion": "European Region",
    "level": 4,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy following the 2021 referendum.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 450.7,
    "cy": 166.7,
    "area": 18
  },
  {
    "name": "Sao Tome and Principe",
    "shortName": "Sao Tome",
    "whoRegion": "African Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 437.2,
    "cy": 328.8,
    "area": 18
  },
  {
    "name": "Saudi Arabia",
    "shortName": "Saudi Arabia",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the woman's life or protect against grave damage to health with medical committee approval.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 558.0,
    "cy": 240.6,
    "area": 1956
  },
  {
    "name": "Senegal",
    "shortName": "Senegal",
    "whoRegion": "African Region",
    "level": 10,
    "summary": "Maternal autonomy care is prohibited in the Penal Code (with narrow medical ethics provision only when three physicians certify it is the sole way to save the woman's life).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": false,
        "detail": "Prohibited (Total Ban)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 372.4,
    "cy": 275.0,
    "area": 182
  },
  {
    "name": "Serbia",
    "shortName": "Serbia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 10 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 480.8,
    "cy": 169.4,
    "area": 122
  },
  {
    "name": "Seychelles",
    "shortName": "Seychelles",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to preserve physical or mental health, in cases of rape/incest, or severe fetal impairment.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 573.0,
    "cy": 341.5,
    "area": 18
  },
  {
    "name": "Sierra Leone",
    "shortName": "Sierra Leone",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care remains restricted under colonial-era law to saving the woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 380.2,
    "cy": 296.6,
    "area": 55
  },
  {
    "name": "Singapore",
    "shortName": "Singapore",
    "whoRegion": "Western Pacific Region",
    "level": 2,
    "summary": "Maternal autonomy care is available on request up to 24 weeks of pregnancy (and later to save the pregnant woman's life).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 739.8,
    "cy": 319.7,
    "area": 18
  },
  {
    "name": "Slovakia",
    "shortName": "Slovakia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 476.4,
    "cy": 157.6,
    "area": 114
  },
  {
    "name": "Slovenia",
    "shortName": "Slovenia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 10 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 458.0,
    "cy": 163.5,
    "area": 18
  },
  {
    "name": "Solomon Islands",
    "shortName": "Solomon Islands",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 864.2,
    "cy": 359.8,
    "area": 18
  },
  {
    "name": "Somalia",
    "shortName": "Somalia",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only in cases of necessity to save the pregnant woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 564.9,
    "cy": 306.4,
    "area": 546
  },
  {
    "name": "South Africa",
    "shortName": "South Africa",
    "whoRegion": "African Region",
    "level": 3,
    "summary": "Maternal autonomy care is available on request up to 12 weeks of pregnancy, and up to 20 weeks for physical/mental health, socio-economic reasons, rape, or fetal conditions.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (Up to 20 weeks)"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 20 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 20 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 496.5,
    "cy": 433.3,
    "area": 1237
  },
  {
    "name": "South Sudan",
    "shortName": "South Sudan",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "Yes",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 507.5,
    "cy": 301.9,
    "area": 18
  },
  {
    "name": "Spain",
    "shortName": "Spain",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is available on request up to 14 weeks of pregnancy, and up to 22 weeks for health or fetal risks.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks+)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks)"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 14 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Up to 22 weeks+)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 14 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 14 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 410.0,
    "cy": 182.2,
    "area": 524
  },
  {
    "name": "Sri Lanka",
    "shortName": "Sri Lanka",
    "whoRegion": "South-East Asia Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only in good faith to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 676.6,
    "cy": 301.3,
    "area": 43
  },
  {
    "name": "Sudan",
    "shortName": "Sudan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 8,
    "summary": "Maternal autonomy care is permitted only to save the pregnant woman's life or in cases of rape (within 90 days) or if the fetus has died in the womb.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 90 days)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 513.5,
    "cy": 277.8,
    "area": 2440
  },
  {
    "name": "Suriname",
    "shortName": "Suriname",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited under the Penal Code except under medical necessity to save the woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 238.8,
    "cy": 313.0,
    "area": 125
  },
  {
    "name": "Sweden",
    "shortName": "Sweden",
    "whoRegion": "European Region",
    "level": 2,
    "summary": "Maternal autonomy care is available on request up to 18 weeks of pregnancy, and later with National Board of Health approval.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 18 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 18 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 466.3,
    "cy": 104.5,
    "area": 644
  },
  {
    "name": "Switzerland",
    "shortName": "Switzerland",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy across all cantons.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [
      {
        "name": "Aargau",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Appenzell Ausserrhoden",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Appenzell Innerrhoden",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Basel-Landschaft",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Basel-Stadt",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Bern",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Fribourg",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "Yes",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Geneva",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Glarus",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Graub\u00fcnden",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Jura",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Lucerne",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Neuch\u00e2tel",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Nidwalden",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Obwalden",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Schaffhausen",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Schwyz",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Solothurn",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "St. Gallen",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Thurgau",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Ticino",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Uri",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Valais",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Vaud",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Zug",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Zurich",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      }
    ],
    "hasPolygon": true,
    "cx": 445.8,
    "cy": 158.4,
    "area": 53
  },
  {
    "name": "Syrian Arab Republic",
    "shortName": "Syria",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is prohibited except to save the pregnant woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 536.3,
    "cy": 201.0,
    "area": 208
  },
  {
    "name": "Tajikistan",
    "shortName": "Tajikistan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 632.4,
    "cy": 188.7,
    "area": 154
  },
  {
    "name": "Thailand",
    "shortName": "Thailand",
    "whoRegion": "South-East Asia Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy, and up to 20 weeks with counseling.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 739.0,
    "cy": 268.8,
    "area": 448
  },
  {
    "name": "Timor-Leste",
    "shortName": "Timor-Leste",
    "whoRegion": "South-East Asia Region",
    "level": 8,
    "summary": "Maternal autonomy care is permitted only when necessary to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Narrow exception)"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 795.5,
    "cy": 351.0,
    "area": 18
  },
  {
    "name": "Togo",
    "shortName": "Togo",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Maternal autonomy care is permitted to save life or health, in cases of rape or incest, or severe fetal impairment.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 421.2,
    "cy": 297.8,
    "area": 44
  },
  {
    "name": "Tonga",
    "shortName": "Tonga",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 869.1,
    "cy": 405.0,
    "area": 18
  },
  {
    "name": "Trinidad and Tobago",
    "shortName": "Trinidad & Tobago",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to preserve the life as well as physical and mental health of the woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 214.7,
    "cy": 289.6,
    "area": 18
  },
  {
    "name": "Tunisia",
    "shortName": "Tunisia",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request during the first 3 months (12 weeks) of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 448.1,
    "cy": 203.8,
    "area": 137
  },
  {
    "name": "Turkmenistan",
    "shortName": "Turkmenistan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 5 weeks of pregnancy and on broad grounds up to 12 weeks.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 596.8,
    "cy": 186.3,
    "area": 510
  },
  {
    "name": "Tuvalu",
    "shortName": "Tuvalu",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 869.1,
    "cy": 370.1,
    "area": 18
  },
  {
    "name": "T\u00fcrkiye",
    "shortName": "T\u00fcrkiye",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 10 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 525.6,
    "cy": 186.7,
    "area": 821
  },
  {
    "name": "Uganda",
    "shortName": "Uganda",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care is heavily restricted under the Penal Code, permitted strictly to save the pregnant woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 522.0,
    "cy": 322.6,
    "area": 198
  },
  {
    "name": "Ukraine",
    "shortName": "Ukraine",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy, and up to 22 weeks on medical and social grounds.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "Yes",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 509.8,
    "cy": 150.6,
    "area": 712
  },
  {
    "name": "United Arab Emirates",
    "shortName": "UAE",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted to save the pregnant woman's life, for severe fetal malformation, or under recent decrees for specific emergencies.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "Yes",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 588.5,
    "cy": 242.0,
    "area": 62
  },
  {
    "name": "United Kingdom of Great Britain and Northern Ireland",
    "shortName": "United Kingdom",
    "whoRegion": "European Region",
    "level": 2,
    "summary": "Maternal autonomy care is permitted up to 24 weeks on broad health and socio-economic grounds in England, Scotland, and Wales, and on request up to 12 weeks in Northern Ireland.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Under health/social grounds)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (No limit)"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 24 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Broad 24 wks (12 wks on request in N. Ireland)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "No",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [
      {
        "name": "England",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "Yes",
          "Case Law": "Yes",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Northern Ireland",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "No",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Scotland",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "Yes",
          "Case Law": "Yes",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Wales",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "Yes",
          "Case Law": "Yes",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "Yes",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "Yes"
        }
      },
      {
        "name": "Guernsey",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "Yes",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Isle of Man",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "Yes",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      },
      {
        "name": "Jersey",
        "flags": {
          "Reproductive Health Act": "No",
          "General Medical Health Act": "No",
          "Constitution": "No",
          "Criminal / Penal Code": "No",
          "Civil Code": "No",
          "Ministerial Order / Decree": "No",
          "Case Law": "No",
          "Health Regulation / Clinical Guidelines": "No",
          "EML / Registered List": "No",
          "Medical Ethics Code": "No",
          "Document Relating to Funding": "No",
          "Abortion Specific Law": "Yes",
          "Law on Medical Practitioners": "No",
          "Law on Health Care Services": "No",
          "Other": "No"
        }
      }
    ],
    "hasPolygon": true,
    "cx": 416.2,
    "cy": 134.0,
    "area": 233
  },
  {
    "name": "United Republic of Tanzania",
    "shortName": "Tanzania",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 529.7,
    "cy": 351.6,
    "area": 874
  },
  {
    "name": "United States of America",
    "shortName": "United States",
    "whoRegion": "Region of the Americas",
    "level": 4,
    "summary": "Maternal autonomy access is regulated state-by-state following the 2022 Supreme Court ruling: protected on request in many states (such as Massachusetts, California, and New York), while restricted or banned in others.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (All states)"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Varies by state"
      },
      "rape": {
        "permitted": true,
        "detail": "Varies by state"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Varies by state"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Varies by state"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Varies by state (Legal in most states)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "No",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 125.4,
    "cy": 185.9,
    "area": 8642
  },
  {
    "name": "Uruguay",
    "shortName": "Uruguay",
    "whoRegion": "Region of the Americas",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy (14 weeks in cases of rape), and later for health or fetal risks.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (Up to 14 weeks)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "Yes",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "Yes",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 248.6,
    "cy": 447.3,
    "area": 186
  },
  {
    "name": "Uzbekistan",
    "shortName": "Uzbekistan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 12 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 603.9,
    "cy": 176.5,
    "area": 475
  },
  {
    "name": "Vanuatu",
    "shortName": "Vanuatu",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted for good medical reasons to preserve the woman's life and health.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": false,
    "cx": 865.8,
    "cy": 381.2,
    "area": 18
  },
  {
    "name": "Venezuela (Bolivarian Republic of)",
    "shortName": "Venezuela",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only when indispensable to save the life of the pregnant woman.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "Yes",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 206.8,
    "cy": 302.2,
    "area": 865
  },
  {
    "name": "Viet Nam",
    "shortName": "Viet Nam",
    "whoRegion": "Western Pacific Region",
    "level": 3,
    "summary": "Maternal autonomy care is legal on request up to 22 weeks of pregnancy.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": true,
        "detail": "Permitted (Up to 12 weeks)"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "Yes",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "Yes"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 752.2,
    "cy": 281.9,
    "area": 185
  },
  {
    "name": "Yemen",
    "shortName": "Yemen",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Maternal autonomy care is permitted strictly only to save the pregnant woman's life.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted (Only to save life)"
      },
      "riskToHealth": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "rape": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "fetalImpairment": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "Yes",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "Yes",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "No",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "No",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 569.4,
    "cy": 270.1,
    "area": 412
  },
  {
    "name": "Zambia",
    "shortName": "Zambia",
    "whoRegion": "African Region",
    "level": 5,
    "summary": "Maternal autonomy care is permitted on broad health, mental health, and socio-economic grounds (requiring signatures of physicians where available).",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted"
      },
      "economicOrSocial": {
        "permitted": true,
        "detail": "Permitted"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "No",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 506.4,
    "cy": 377.1,
    "area": 746
  },
  {
    "name": "Zimbabwe",
    "shortName": "Zimbabwe",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Maternal autonomy care is permitted only when pregnancy threatens life or permanent physical health, in cases of rape/incest, or severe fetal impairment.",
    "wikipediaGrounds": {
      "riskToLife": {
        "permitted": true,
        "detail": "Permitted"
      },
      "riskToHealth": {
        "permitted": true,
        "detail": "Permitted"
      },
      "rape": {
        "permitted": true,
        "detail": "Permitted (In most cases)"
      },
      "fetalImpairment": {
        "permitted": true,
        "detail": "Permitted (Severe cases)"
      },
      "economicOrSocial": {
        "permitted": false,
        "detail": "Prohibited"
      },
      "onRequest": {
        "permitted": false,
        "detail": "Prohibited"
      }
    },
    "flags": {
      "Reproductive Health Act": "No",
      "General Medical Health Act": "No",
      "Constitution": "No",
      "Criminal / Penal Code": "Yes",
      "Civil Code": "No",
      "Ministerial Order / Decree": "No",
      "Case Law": "Yes",
      "Health Regulation / Clinical Guidelines": "Yes",
      "EML / Registered List": "Yes",
      "Medical Ethics Code": "No",
      "Document Relating to Funding": "No",
      "Abortion Specific Law": "Yes",
      "Law on Medical Practitioners": "No",
      "Law on Health Care Services": "No",
      "Other": "No"
    },
    "subRegions": [],
    "hasPolygon": true,
    "cx": 512.9,
    "cy": 397.1,
    "area": 375
  }
];

export const ABORTION_MAP_SVG_POLYGONS = [
  {
    "id": 0,
    "country": "Russian Federation",
    "d": "M643,61L651,61L652,62L655,62L656,63L663,63L664,64L670,64L670,68L669,70L670,71L673,71L674,72L689,72L690,73L699,73L700,72L707,73L708,72L711,72L714,74L716,74L718,75L721,78L735,78L736,77L740,77L744,75L748,75L750,74L751,75L755,75L756,76L760,76L761,77L767,77L768,78L772,78L773,79L786,79L787,80L792,80L796,83L815,83L817,84L818,83L827,82L828,83L832,83L833,84L842,84L843,85L849,85L850,86L853,86L856,88L860,88L861,89L863,89L864,90L867,90L871,92L874,92L875,93L879,93L882,96L881,98L879,97L875,97L872,95L864,95L863,96L863,101L869,104L868,105L866,105L864,106L861,110L859,111L852,111L851,112L848,112L846,111L845,112L844,114L844,118L846,120L852,122L853,124L853,126L855,128L855,139L854,140L850,138L847,134L846,134L839,127L837,126L837,120L839,117L839,112L840,111L840,109L837,106L836,106L833,109L829,107L826,107L825,106L823,107L821,107L819,110L820,112L820,114L818,115L815,115L814,114L794,114L792,115L789,118L789,121L786,127L787,128L787,131L790,134L793,134L794,135L795,134L800,134L804,136L807,136L809,137L812,141L812,144L811,145L815,149L815,160L812,164L812,168L810,172L808,172L807,171L804,171L802,173L802,170L799,167L799,165L802,165L804,163L804,162L803,161L803,156L800,153L797,155L792,155L788,151L784,149L780,149L778,148L771,141L771,140L769,138L765,136L762,136L761,135L753,135L751,137L753,139L753,147L751,149L749,148L748,149L746,147L739,147L737,149L732,149L731,150L728,150L722,147L720,147L719,146L716,146L715,145L713,145L712,146L709,146L705,144L702,141L698,141L697,140L695,140L692,143L694,146L694,148L692,147L687,147L684,145L679,145L678,144L674,146L671,149L669,150L667,150L666,151L663,148L661,149L657,146L656,146L654,144L647,144L646,143L645,144L643,144L639,140L638,140L638,139L636,137L635,137L632,134L630,134L628,132L626,134L624,135L622,135L620,133L618,133L617,132L616,133L612,129L609,129L608,128L605,130L602,130L598,132L593,132L592,133L589,133L587,135L589,137L588,139L588,141L592,144L591,145L586,145L583,143L581,143L580,144L578,144L576,145L575,144L572,144L566,141L564,142L562,141L557,145L557,147L556,148L554,146L553,147L552,149L553,150L553,153L555,155L557,155L560,158L560,161L557,164L556,166L556,168L558,170L559,173L563,177L562,178L560,178L558,176L556,177L556,176L554,174L552,173L548,173L545,171L541,171L540,172L534,167L530,165L528,165L531,161L530,160L531,158L531,156L532,156L534,154L534,150L530,147L527,147L526,146L521,146L521,145L519,143L518,143L515,139L512,139L510,140L509,137L511,135L506,130L506,129L504,127L500,127L496,122L496,115L498,113L497,111L504,104L501,101L501,100L498,96L499,94L497,92L497,89L494,86L495,84L495,82L497,82L498,81L500,83L504,85L513,85L519,88L521,88L522,90L521,92L513,92L511,94L511,97L513,99L517,99L520,97L522,97L526,95L529,92L530,92L531,91L532,86L534,87L536,91L540,91L543,88L548,88L549,87L553,87L554,86L556,86L558,87L559,86L568,85L569,84L572,84L573,83L575,84L581,84L582,83L582,76L584,74L587,74L588,75L590,75L592,78L596,76L604,76L606,75L608,73L608,72L612,72L613,71L615,71L619,68L622,67L624,65L630,65L631,64L639,64L643,61Z",
    "cx": 672.3,
    "cy": 110.6,
    "area": 23245,
    "isPrimary": true
  },
  {
    "id": 1,
    "country": "Canada",
    "d": "M210,77L213,77L215,78L214,81L216,85L222,91L222,93L220,94L217,94L213,98L208,98L196,104L192,104L190,106L187,107L185,109L185,110L182,111L180,114L180,121L182,123L185,123L189,125L193,129L200,129L200,133L198,137L199,139L199,141L202,144L203,144L206,141L208,140L209,138L209,134L210,134L215,129L217,129L219,128L224,123L224,117L225,115L226,115L229,111L229,109L231,106L236,106L237,107L242,108L245,113L245,116L249,120L257,116L260,120L260,124L259,126L262,129L263,129L263,130L269,136L269,138L266,144L264,144L261,142L257,145L255,145L254,146L237,146L234,149L228,152L222,158L222,159L219,163L217,164L215,164L214,165L205,165L201,167L199,169L193,169L189,174L186,174L183,176L181,174L181,173L183,171L186,170L191,165L191,163L187,160L186,160L184,159L182,159L182,155L178,151L172,151L170,152L167,156L161,152L158,152L156,150L88,150L87,151L80,150L79,151L76,151L71,145L71,144L72,143L72,136L73,135L73,130L75,130L78,127L76,124L76,122L77,121L77,116L75,114L71,116L69,116L67,114L67,112L66,111L74,104L75,104L79,100L80,100L85,95L86,95L90,91L91,91L100,83L102,84L106,84L107,85L111,85L112,84L117,84L118,83L125,83L126,82L132,82L133,83L139,83L140,84L143,84L145,83L149,85L152,85L159,89L163,89L167,87L170,87L173,85L179,85L180,86L182,86L186,89L193,89L197,85L199,87L201,87L202,86L207,87L208,86L208,82L207,81L210,77Z",
    "cx": 158.0,
    "cy": 122.7,
    "area": 10647,
    "isPrimary": true
  },
  {
    "id": 2,
    "country": "China",
    "d": "M753,136L761,136L762,137L765,137L769,139L770,141L778,149L780,150L784,150L788,152L792,156L797,156L800,154L802,156L802,161L803,163L802,164L799,164L798,165L798,167L801,170L801,173L800,173L797,176L795,177L793,177L788,182L788,183L785,183L783,185L782,185L782,184L779,181L776,181L774,182L771,185L771,187L772,189L776,193L783,193L782,195L782,197L780,201L782,202L782,203L785,205L785,206L788,209L788,211L792,215L792,217L793,218L793,227L790,233L789,238L782,244L780,245L778,245L772,248L769,248L766,252L764,250L762,250L761,249L756,250L752,245L748,243L746,245L743,245L737,250L735,250L733,249L730,246L729,243L726,240L725,241L724,240L724,237L726,235L726,230L725,228L722,225L720,226L718,225L718,224L716,222L711,222L709,223L705,227L705,228L704,228L702,226L700,226L699,225L698,225L695,228L691,228L688,226L685,226L684,225L682,225L679,222L671,218L669,219L664,215L661,214L660,211L662,209L660,207L660,205L655,200L653,200L651,198L650,198L647,194L645,194L644,193L645,191L644,189L642,187L640,187L639,185L642,182L645,182L647,180L652,178L654,176L654,174L655,173L655,169L652,166L654,165L656,165L658,163L657,162L657,158L660,158L661,159L663,159L664,158L664,154L667,151L668,151L671,154L673,155L676,155L680,159L681,161L681,163L683,165L690,165L695,168L697,168L703,174L710,174L711,175L713,174L716,174L720,176L724,176L727,178L729,178L731,176L733,176L734,175L740,175L745,170L745,169L743,167L744,165L745,166L748,166L750,164L753,164L756,160L759,160L761,158L756,154L755,155L753,155L752,154L748,154L748,150L749,149L751,150L754,147L754,139L752,137L753,136Z",
    "cx": 729.8,
    "cy": 196.7,
    "area": 10239,
    "isPrimary": true
  },
  {
    "id": 3,
    "country": "United States of America",
    "d": "M80,151L83,151L84,152L87,152L88,151L156,151L158,153L161,153L163,154L165,156L166,156L168,159L170,160L173,160L173,163L174,164L179,161L180,162L179,163L179,168L181,170L182,170L182,171L180,173L180,175L183,177L186,175L189,175L192,172L193,170L199,170L201,168L205,166L214,166L215,165L217,165L221,162L221,161L224,157L226,157L228,158L228,160L227,162L229,164L226,166L224,166L216,170L214,172L213,175L211,177L209,177L208,178L205,178L203,179L200,182L200,183L198,184L191,192L191,196L190,198L187,201L181,204L180,206L178,207L176,207L169,214L168,216L168,225L169,226L169,228L170,230L169,231L169,233L167,234L165,233L164,231L164,224L161,218L158,219L154,217L148,217L147,218L145,218L142,221L141,220L130,220L129,219L126,223L122,223L115,230L115,234L111,232L111,228L109,225L109,222L107,220L104,220L102,222L99,222L97,220L97,217L92,212L89,212L86,214L78,214L68,209L64,209L62,210L62,207L58,203L57,203L55,200L55,195L56,194L55,192L56,191L55,190L55,187L54,186L54,184L56,180L58,178L60,173L64,170L65,167L68,164L68,162L69,160L71,159L71,157L72,156L72,152L79,152L80,151Z",
    "cx": 125.4,
    "cy": 185.9,
    "area": 8642,
    "isPrimary": true
  },
  {
    "id": 4,
    "country": "Brazil",
    "d": "M224,310L226,311L226,317L225,319L226,321L229,324L230,324L232,322L234,322L236,320L238,321L241,319L242,320L243,319L245,319L247,321L248,321L250,319L252,314L254,316L254,319L255,320L255,324L261,331L270,333L272,335L274,336L276,336L280,339L282,339L283,340L291,340L300,347L302,347L305,350L305,358L303,361L302,366L300,366L298,368L298,370L294,375L294,378L293,379L293,383L294,384L294,390L293,391L292,398L290,401L290,404L288,408L286,410L282,410L278,412L276,414L273,414L271,415L269,417L266,423L266,426L267,427L267,431L266,432L266,434L262,438L262,439L258,444L258,447L257,447L254,443L251,442L249,440L248,440L244,437L244,435L245,433L248,430L248,428L250,426L250,422L249,421L250,419L250,416L248,414L246,414L243,410L237,407L237,404L235,400L235,399L237,397L237,394L234,391L234,389L232,387L229,387L227,385L227,381L226,379L224,377L221,377L219,375L212,372L211,370L211,368L210,367L210,365L208,363L206,363L203,366L197,369L195,367L194,367L194,365L192,363L189,364L185,362L185,360L182,355L184,352L184,349L185,347L188,345L190,345L193,342L194,340L194,337L196,333L194,330L194,326L195,325L194,323L195,322L200,322L202,321L202,322L205,325L207,325L208,326L214,320L212,316L212,314L214,314L216,315L219,313L221,313L224,310Z",
    "cx": 249.4,
    "cy": 366.7,
    "area": 8126,
    "isPrimary": true
  },
  {
    "id": 5,
    "country": "Australia",
    "d": "M872,371L874,375L874,378L878,382L879,384L879,394L881,398L885,401L885,404L887,408L890,411L891,413L891,415L894,418L894,429L892,431L891,433L891,435L888,441L884,445L884,446L882,447L880,447L879,448L878,451L877,451L871,458L869,463L865,465L862,465L861,466L859,466L858,467L855,467L854,466L851,466L850,467L847,467L846,466L845,467L843,467L841,466L840,464L840,458L839,457L839,455L836,452L831,452L830,450L830,448L828,446L828,445L824,442L814,442L813,443L809,443L808,444L806,444L804,446L801,446L793,450L790,450L784,450L778,453L776,455L773,455L771,452L772,449L775,446L775,433L773,430L773,421L774,420L774,416L776,414L776,412L782,406L784,406L785,405L790,404L794,401L799,401L804,397L806,392L808,390L811,389L813,387L813,386L818,381L820,380L822,380L826,383L827,383L829,382L832,379L832,377L834,375L835,375L839,372L850,372L852,373L851,376L849,378L849,382L856,390L863,393L868,385L868,380L869,379L870,374L872,371Z",
    "cx": 836.6,
    "cy": 420.7,
    "area": 7562,
    "isPrimary": true
  },
  {
    "id": 6,
    "country": "Denmark",
    "d": "M368,46L382,46L384,48L387,48L388,49L391,49L392,50L399,51L398,53L393,53L392,54L390,54L388,56L387,58L387,60L384,64L383,69L380,69L379,70L377,70L374,73L373,75L374,78L372,80L371,80L366,84L363,84L362,85L358,85L357,86L350,86L347,89L337,94L333,94L332,95L327,95L325,96L324,97L324,99L319,104L319,105L315,108L315,109L313,111L310,111L308,110L305,107L303,107L301,105L301,103L300,102L300,90L302,88L304,88L306,86L307,84L307,81L310,78L305,75L304,73L305,72L305,68L302,64L300,63L293,63L292,62L291,63L290,62L288,62L286,63L283,61L283,59L284,58L293,58L295,57L298,54L301,54L303,53L305,50L309,52L313,52L314,51L319,51L320,50L325,50L326,49L340,49L341,48L351,48L352,47L367,47L368,46Z",
    "cx": 337.4,
    "cy": 70.8,
    "area": 3786,
    "isPrimary": true
  },
  {
    "id": 7,
    "country": "Kazakhstan",
    "d": "M608,129L609,130L612,130L616,134L617,133L618,134L620,134L622,136L624,136L628,133L630,135L632,135L635,138L636,138L637,140L639,141L643,145L645,145L646,144L647,145L654,145L656,147L657,147L661,150L663,149L665,151L665,152L663,154L663,158L661,158L660,157L657,157L656,158L656,162L657,163L651,166L654,169L654,173L653,174L650,172L639,172L638,171L636,171L634,173L630,173L626,177L626,178L621,180L618,178L616,178L616,177L614,175L614,173L611,170L609,169L608,170L600,170L598,168L595,165L591,163L587,163L586,164L584,164L582,166L582,169L583,170L584,177L583,177L581,175L579,176L578,175L576,175L569,169L569,167L573,163L574,161L570,158L564,158L561,160L561,158L557,154L555,154L554,153L554,150L553,149L554,147L556,149L558,147L558,145L562,142L563,143L566,142L567,143L569,143L572,145L575,145L576,146L578,145L580,145L581,144L583,144L586,146L591,146L593,144L589,141L589,139L590,137L588,135L589,134L592,134L593,133L598,133L602,131L605,131L608,129Z",
    "cx": 611.8,
    "cy": 154.1,
    "area": 3242,
    "isPrimary": true
  },
  {
    "id": 8,
    "country": "Argentina",
    "d": "M211,408L213,409L215,409L216,410L218,409L222,409L228,415L230,415L234,418L239,420L239,422L237,425L240,428L245,428L247,427L247,430L244,433L243,435L243,438L241,440L241,445L242,446L241,451L245,455L246,455L246,458L248,461L248,465L245,467L242,467L241,468L239,467L236,470L235,472L235,475L229,478L231,480L231,482L232,483L232,488L228,493L228,496L233,500L234,502L233,504L233,505L230,509L230,511L231,513L234,516L227,516L226,515L224,515L224,514L221,511L219,511L217,509L217,506L219,504L218,503L218,496L216,493L216,490L214,488L213,485L209,482L210,480L210,476L208,472L209,467L207,464L207,460L208,459L207,454L208,453L208,450L205,446L205,444L204,443L204,439L205,438L204,436L204,432L205,431L205,428L206,427L206,422L205,421L205,418L209,414L209,412L208,411L211,408Z",
    "cx": 223.7,
    "cy": 454.2,
    "area": 2960,
    "isPrimary": true
  },
  {
    "id": 9,
    "country": "India",
    "d": "M652,201L655,201L659,205L659,207L661,209L659,211L660,214L668,219L668,220L666,222L670,226L676,229L683,229L686,232L689,232L690,233L693,232L695,236L695,241L696,242L696,245L697,246L697,248L695,248L691,252L691,253L689,255L688,255L687,257L682,261L681,264L679,265L673,272L673,283L672,284L672,290L668,294L668,295L667,297L665,297L664,296L664,294L661,289L660,284L657,281L656,276L654,274L654,272L653,271L652,266L649,260L649,254L646,251L640,251L640,250L637,247L637,245L634,242L633,242L633,241L639,241L641,239L640,236L637,233L636,231L636,229L637,227L641,227L647,219L647,217L648,216L648,213L649,211L646,208L645,206L645,203L650,203L652,201Z",
    "cx": 664.1,
    "cy": 246.3,
    "area": 2832,
    "isPrimary": true
  },
  {
    "id": 10,
    "country": "Algeria",
    "d": "M432,195L445,195L444,196L445,198L445,201L442,204L442,206L449,216L449,218L448,220L449,221L449,226L450,227L449,228L449,232L448,234L450,236L450,237L456,242L456,243L452,245L449,248L446,249L437,257L435,257L431,260L429,259L429,257L428,256L424,254L418,248L417,248L414,245L413,245L410,242L409,242L406,239L402,237L398,233L397,233L394,230L393,230L391,228L391,227L392,225L395,222L399,220L402,220L404,218L404,217L407,216L408,214L409,214L411,212L414,212L416,210L415,209L415,204L414,203L415,201L423,197L425,197L426,196L431,196L432,195Z",
    "cx": 427.1,
    "cy": 226.3,
    "area": 2438,
    "isPrimary": true
  },
  {
    "id": 11,
    "country": "Sudan",
    "d": "M529,245L530,245L533,248L534,250L534,255L538,263L538,265L535,268L535,270L534,271L534,275L535,276L533,279L533,281L532,283L529,286L529,288L527,290L527,292L526,293L526,297L524,299L529,304L532,310L531,311L529,311L525,314L519,314L517,315L513,311L508,312L505,309L505,307L503,305L503,304L501,303L500,301L496,297L494,296L494,292L491,289L491,286L489,282L489,277L490,276L490,274L494,270L494,258L493,257L496,256L498,254L497,253L497,250L498,249L516,249L517,248L519,249L525,249L527,248L529,246L529,245Z",
    "cx": 513.5,
    "cy": 277.8,
    "area": 2440,
    "isPrimary": true
  },
  {
    "id": 12,
    "country": "Democratic Republic of the Congo",
    "d": "M499,309L504,309L508,313L513,312L517,316L517,322L513,327L513,335L512,336L512,338L513,339L513,344L512,345L512,348L513,349L513,352L515,354L516,357L514,358L512,358L509,361L509,373L508,373L505,370L503,371L501,371L493,367L492,368L490,368L489,367L489,364L488,363L488,361L488,356L486,354L484,354L482,353L479,356L477,356L475,357L473,355L472,353L472,351L470,349L458,349L458,346L460,345L462,345L463,344L466,345L470,341L470,336L473,333L473,332L476,328L476,321L478,318L477,315L478,314L478,312L479,310L482,310L486,313L489,313L491,311L495,311L499,309Z",
    "cx": 493.9,
    "cy": 337.9,
    "area": 2262,
    "isPrimary": true
  },
  {
    "id": 13,
    "country": "Saudi Arabia",
    "d": "M540,211L544,213L546,215L547,215L558,223L562,223L565,221L567,223L569,228L577,235L577,236L581,241L581,243L583,245L586,245L590,247L591,246L593,248L592,255L585,258L583,260L582,259L576,259L572,261L568,265L568,266L566,265L563,265L562,264L560,264L559,265L557,264L554,267L554,268L553,263L548,258L548,257L544,254L542,250L542,247L541,245L538,242L535,235L532,232L531,229L529,227L528,227L527,225L526,225L526,223L527,222L530,222L532,221L535,218L535,216L534,215L535,214L537,214L540,211Z",
    "cx": 558.0,
    "cy": 240.6,
    "area": 1956,
    "isPrimary": true
  },
  {
    "id": 14,
    "country": "United States of America",
    "d": "M67,79L76,79L77,80L81,80L82,81L89,81L90,82L99,83L97,85L96,85L91,90L90,90L86,94L85,94L80,99L79,99L75,103L74,103L70,107L69,107L65,111L66,113L64,112L61,112L60,111L54,111L53,110L48,110L47,111L44,111L40,114L34,114L33,113L31,114L29,114L24,116L22,118L20,118L19,119L16,119L15,120L11,117L9,117L7,116L5,114L6,112L6,110L8,108L10,108L11,107L14,107L16,105L18,105L22,103L25,103L26,102L26,100L24,98L23,98L22,96L25,94L35,94L38,91L38,87L40,85L46,85L47,84L52,83L58,80L66,80L67,79Z",
    "cx": 52.9,
    "cy": 97.4,
    "area": 1937,
    "isPrimary": false
  },
  {
    "id": 15,
    "country": "Mongolia",
    "d": "M695,141L697,141L698,142L702,142L705,145L709,147L712,147L713,146L715,146L716,147L719,147L720,148L722,148L728,151L731,151L732,150L737,150L739,148L746,148L747,149L747,154L748,155L752,155L753,156L755,156L756,155L758,157L759,157L760,158L759,159L756,159L753,163L750,163L748,165L745,165L744,164L742,166L744,170L740,174L735,174L733,175L731,175L729,177L727,177L724,175L720,175L716,173L713,173L712,174L710,173L703,173L697,167L695,167L690,164L683,164L682,163L682,161L681,159L676,154L673,154L669,151L671,150L674,147L678,145L679,146L684,146L687,148L692,148L694,149L695,148L695,146L693,143L695,141Z",
    "cx": 714.5,
    "cy": 158.9,
    "area": 1836,
    "isPrimary": true
  },
  {
    "id": 16,
    "country": "Mexico",
    "d": "M71,212L73,212L78,215L86,215L89,213L92,213L96,217L96,220L99,223L102,223L104,221L107,221L108,222L108,225L110,228L110,232L112,234L114,234L115,235L112,241L112,254L114,258L117,261L119,262L129,262L131,261L134,258L135,256L134,255L135,253L137,252L143,252L143,254L142,256L142,259L140,261L140,262L137,264L135,263L133,264L132,263L130,265L131,270L128,270L125,273L125,274L123,272L123,271L120,269L117,269L116,270L111,270L108,268L106,268L100,265L98,263L97,263L95,261L91,259L88,256L88,247L85,241L78,233L78,228L74,224L73,222L74,220L74,218L73,216L70,213L71,212Z",
    "cx": 100.6,
    "cy": 242.5,
    "area": 1751,
    "isPrimary": true
  },
  {
    "id": 17,
    "country": "Iran (Islamic Republic of)",
    "d": "M552,185L554,185L555,186L556,185L558,186L563,185L563,187L565,189L565,191L567,192L570,195L572,196L574,196L575,197L578,197L580,196L586,190L591,190L594,192L597,192L599,194L602,195L605,198L605,200L604,201L604,203L603,205L604,206L604,210L605,212L608,215L608,217L607,219L609,221L609,223L612,226L613,226L613,228L615,230L615,231L613,231L611,233L611,236L608,236L607,235L603,235L595,230L592,230L590,231L589,230L584,229L582,227L581,227L580,225L576,222L576,220L574,218L569,218L567,219L567,216L566,215L566,213L558,206L558,203L560,201L560,200L556,196L556,195L554,193L553,193L553,190L552,189L552,185Z",
    "cx": 585.5,
    "cy": 210.2,
    "area": 1720,
    "isPrimary": true
  },
  {
    "id": 18,
    "country": "Libya",
    "d": "M455,209L459,211L463,211L467,214L468,214L470,216L472,217L476,217L477,218L479,218L480,217L481,212L483,212L484,211L489,211L490,212L492,212L496,214L495,215L496,217L495,218L495,220L496,221L496,241L497,242L497,249L496,250L496,253L497,254L494,256L492,256L469,243L468,243L465,246L464,245L462,245L460,243L457,243L457,242L454,239L453,239L449,234L450,232L450,228L451,227L450,226L450,221L449,220L450,218L450,214L452,212L453,212L455,210L455,209Z",
    "cx": 474.9,
    "cy": 230.4,
    "area": 1649,
    "isPrimary": true
  },
  {
    "id": 19,
    "country": "South Africa",
    "d": "M510,408L514,410L517,410L517,413L518,414L518,422L516,424L516,425L519,427L519,429L515,433L514,436L511,439L511,440L507,443L506,446L499,450L493,450L492,451L486,451L485,452L479,452L477,451L476,448L476,443L473,437L473,435L472,434L472,431L473,431L475,433L479,433L481,431L481,421L482,419L483,420L483,425L484,426L486,426L490,422L490,421L492,420L495,422L498,422L500,420L500,418L501,418L503,416L503,414L504,414L510,408Z",
    "cx": 496.5,
    "cy": 433.3,
    "area": 1237,
    "isPrimary": true
  },
  {
    "id": 20,
    "country": "Chad",
    "d": "M468,244L484,252L486,254L491,256L493,258L493,270L489,274L489,276L488,277L488,282L489,283L490,288L489,288L485,292L484,294L482,295L480,295L478,297L477,299L474,299L473,300L468,300L468,298L464,294L468,291L465,285L465,282L461,278L462,277L462,275L463,273L468,267L468,256L469,254L466,248L466,246L468,244Z",
    "cx": 477.6,
    "cy": 272.3,
    "area": 1212,
    "isPrimary": true
  },
  {
    "id": 21,
    "country": "Mali",
    "d": "M400,237L406,240L409,243L410,243L413,246L414,246L417,249L418,249L424,255L428,257L428,259L431,261L431,269L429,272L423,272L419,274L418,273L415,273L413,274L407,279L406,279L403,282L403,284L401,286L400,288L400,290L399,291L398,290L395,290L393,291L391,289L391,286L388,283L387,284L382,284L381,283L382,281L380,279L380,274L381,272L383,273L385,273L386,272L400,272L401,271L401,266L400,265L400,255L399,254L399,238L400,237Z",
    "cx": 407.1,
    "cy": 265.1,
    "area": 1237,
    "isPrimary": true
  },
  {
    "id": 22,
    "country": "Peru",
    "d": "M178,329L184,337L191,337L193,338L193,340L192,342L190,344L188,344L184,347L183,349L183,352L181,355L185,363L189,365L192,364L193,365L193,367L195,368L199,372L199,374L198,375L198,386L199,387L199,389L197,393L196,394L196,393L191,388L187,386L185,386L183,385L177,379L176,377L176,375L174,373L172,368L170,366L169,363L167,361L166,359L166,357L164,355L164,354L161,351L160,351L160,349L159,348L159,345L160,343L161,343L164,346L166,344L167,341L169,339L172,338L175,335L178,329Z",
    "cx": 180.5,
    "cy": 361.3,
    "area": 1200,
    "isPrimary": true
  },
  {
    "id": 23,
    "country": "Angola",
    "d": "M458,350L470,350L471,351L471,353L472,355L475,358L477,357L479,357L482,354L484,355L486,355L487,356L487,363L488,364L488,367L490,369L492,369L493,368L495,369L493,375L489,375L488,376L488,382L487,383L487,386L491,391L491,392L489,393L484,393L483,392L478,392L477,391L462,391L461,390L456,390L457,388L457,385L458,384L458,380L460,376L462,374L462,372L463,371L463,367L462,366L462,360L461,359L461,353L458,350Z",
    "cx": 474.0,
    "cy": 372.9,
    "area": 1166,
    "isPrimary": true
  },
  {
    "id": 24,
    "country": "Niger",
    "d": "M455,244L460,244L462,246L464,246L468,254L467,256L467,267L462,273L461,275L461,277L458,280L456,280L455,279L451,279L449,281L446,281L443,279L442,280L440,280L436,277L434,278L433,278L431,280L429,285L427,283L426,284L424,282L423,282L420,278L419,275L423,273L429,273L432,269L432,260L435,258L437,258L442,253L443,253L446,250L449,249L455,244Z",
    "cx": 448.3,
    "cy": 264.8,
    "area": 1153,
    "isPrimary": true
  },
  {
    "id": 25,
    "country": "Ethiopia",
    "d": "M545,274L547,276L548,276L555,283L553,286L555,292L559,296L563,298L565,298L566,299L568,299L570,300L569,302L563,308L562,310L558,310L556,312L554,312L552,314L548,312L547,313L543,315L542,314L540,314L538,313L536,311L533,311L533,309L531,307L530,304L525,299L527,297L527,293L528,292L528,290L530,288L530,286L533,283L535,277L537,277L539,275L542,276L545,274Z",
    "cx": 544.5,
    "cy": 296.8,
    "area": 1104,
    "isPrimary": true
  },
  {
    "id": 26,
    "country": "Bolivia (Plurinational State of)",
    "d": "M206,364L208,364L209,365L210,370L212,373L219,376L221,378L224,378L226,381L226,385L229,388L232,388L233,389L233,391L236,394L236,397L234,399L231,397L229,398L226,398L222,402L222,408L218,408L216,409L215,408L213,408L211,407L208,410L206,410L205,409L205,406L202,402L203,401L203,399L201,397L201,395L199,393L199,390L200,389L200,387L199,386L199,375L200,374L200,372L198,370L200,368L203,367L206,364Z",
    "cx": 213.3,
    "cy": 388.8,
    "area": 1049,
    "isPrimary": true
  },
  {
    "id": 27,
    "country": "Colombia",
    "d": "M186,287L187,287L187,288L185,290L185,292L184,293L186,297L186,301L188,303L194,303L194,304L196,306L201,306L201,308L200,309L200,312L202,315L201,317L202,320L200,321L195,321L193,323L194,324L193,326L193,330L195,333L194,334L194,336L193,337L191,336L189,336L184,336L178,328L177,329L174,326L169,326L166,323L166,321L169,319L170,317L170,315L171,314L171,303L169,300L170,298L171,297L173,297L175,298L176,297L176,294L177,292L178,292L180,290L180,289L182,288L185,288L186,287Z",
    "cx": 183.6,
    "cy": 314.0,
    "area": 1043,
    "isPrimary": true
  },
  {
    "id": 28,
    "country": "Mauritania",
    "d": "M392,231L394,231L400,236L398,238L398,254L399,255L399,265L400,266L400,271L386,271L385,272L383,272L381,271L379,274L378,273L372,267L369,267L368,268L367,267L368,266L368,256L367,255L367,251L376,251L378,249L378,244L380,244L381,243L381,237L382,235L383,234L390,234L392,232L392,231Z",
    "cx": 385.7,
    "cy": 254.6,
    "area": 1007,
    "isPrimary": true
  },
  {
    "id": 29,
    "country": "Egypt",
    "d": "M496,215L503,215L504,216L512,216L513,215L516,215L517,216L524,216L525,215L526,216L526,220L527,221L525,223L525,225L522,228L522,231L526,235L526,238L529,241L529,244L528,246L526,247L525,248L519,248L518,247L516,248L498,248L498,242L497,241L497,221L496,220L496,218L497,217L496,215Z",
    "cx": 511.0,
    "cy": 232.1,
    "area": 988,
    "isPrimary": true
  },
  {
    "id": 30,
    "country": "Nigeria",
    "d": "M436,278L440,281L442,281L443,280L446,282L449,282L451,280L455,280L456,281L458,281L460,279L461,279L464,282L464,285L465,286L464,286L461,289L460,291L460,293L457,297L455,303L454,304L452,303L449,303L447,305L445,311L438,311L432,304L427,304L427,296L430,291L430,284L432,280L436,278Z",
    "cx": 443.8,
    "cy": 293.3,
    "area": 867,
    "isPrimary": true
  },
  {
    "id": 31,
    "country": "Pakistan",
    "d": "M638,194L644,194L645,195L647,195L648,197L652,200L650,202L645,202L644,203L644,206L645,208L648,211L647,213L647,216L646,217L646,219L641,225L641,226L637,226L635,229L635,231L636,233L639,236L640,239L639,240L633,240L632,241L627,236L626,235L622,235L621,236L612,236L612,233L613,232L615,232L616,230L614,228L614,226L612,225L610,223L610,222L617,222L618,221L622,221L624,219L623,216L624,215L626,215L630,213L632,211L632,209L634,207L633,206L636,203L636,198L635,197L638,194Z",
    "cx": 632.5,
    "cy": 220.0,
    "area": 901,
    "isPrimary": true
  },
  {
    "id": 32,
    "country": "United Republic of Tanzania",
    "d": "M528,332L531,335L537,338L538,340L542,344L543,344L543,346L542,347L542,351L543,352L543,363L545,365L545,367L546,368L543,368L539,370L531,370L530,369L529,368L529,365L526,362L524,363L522,361L521,361L517,358L517,356L514,352L514,349L513,348L513,345L514,344L514,341L515,340L514,339L515,337L515,334L518,333L518,334L520,336L522,336L523,337L525,336L528,333L528,332Z",
    "cx": 529.7,
    "cy": 351.6,
    "area": 874,
    "isPrimary": true
  },
  {
    "id": 33,
    "country": "Venezuela (Bolivarian Republic of)",
    "d": "M188,286L190,288L191,287L194,287L195,288L199,288L207,292L212,292L213,291L220,291L223,293L223,297L226,299L224,301L224,303L222,305L222,308L223,310L221,312L219,312L216,314L214,313L212,313L211,314L211,316L213,320L208,325L207,324L205,324L203,322L203,319L202,318L203,315L201,312L201,309L202,308L202,306L201,305L196,305L194,302L188,302L187,301L187,297L185,293L186,292L186,290L188,288L188,286Z",
    "cx": 206.8,
    "cy": 302.2,
    "area": 865,
    "isPrimary": true
  },
  {
    "id": 34,
    "country": "T\u00fcrkiye",
    "d": "M519,177L526,177L528,179L530,180L532,180L533,181L537,181L541,179L543,177L544,178L547,178L549,182L551,184L552,184L551,185L551,189L552,190L552,192L549,192L546,194L544,194L543,193L541,194L535,194L534,195L532,194L528,197L527,195L522,195L521,196L518,196L514,194L505,194L501,191L501,188L500,187L500,184L499,183L499,181L500,180L505,180L506,181L508,180L515,180L519,177Z",
    "cx": 525.6,
    "cy": 186.7,
    "area": 821,
    "isPrimary": true
  },
  {
    "id": 35,
    "country": "Namibia",
    "d": "M456,391L461,391L462,392L477,392L478,393L483,393L484,394L486,394L485,395L485,403L484,404L484,407L481,409L481,420L480,422L480,431L479,432L475,432L473,430L471,431L469,430L469,428L465,421L465,415L464,414L464,406L461,403L461,401L459,399L457,395L457,393L456,391Z",
    "cx": 472.3,
    "cy": 408.4,
    "area": 792,
    "isPrimary": true
  },
  {
    "id": 36,
    "country": "Zambia",
    "d": "M515,358L516,358L518,360L522,362L525,366L524,368L524,373L523,374L523,378L518,381L516,381L512,385L511,385L509,387L509,388L508,388L505,391L505,392L503,393L501,393L499,394L497,392L495,392L494,393L492,393L492,392L492,391L488,386L488,383L489,382L489,376L493,376L496,370L498,370L501,372L503,372L505,371L508,374L509,374L510,373L510,361L512,359L514,359L515,358Z",
    "cx": 506.4,
    "cy": 377.1,
    "area": 746,
    "isPrimary": true
  },
  {
    "id": 37,
    "country": "Canada",
    "d": "M233,71L236,71L237,72L250,72L251,73L256,72L261,77L263,78L266,78L269,81L269,83L268,85L272,89L274,89L275,90L275,93L270,96L266,91L264,91L261,94L261,95L264,99L264,101L261,103L260,103L257,106L256,106L255,105L253,105L251,104L250,102L246,98L243,98L244,96L247,96L255,89L255,88L249,82L247,81L237,81L236,82L234,81L232,81L231,82L229,82L228,81L228,80L225,77L225,76L227,76L229,74L229,73L233,71Z",
    "cx": 253.8,
    "cy": 86.1,
    "area": 792,
    "isPrimary": false
  },
  {
    "id": 38,
    "country": "Mozambique",
    "d": "M543,369L546,369L546,383L544,387L542,389L537,391L534,394L533,394L530,397L530,398L528,399L528,408L529,409L529,415L528,415L526,418L524,418L522,419L520,421L520,423L519,422L519,414L518,413L518,410L517,409L518,408L523,402L523,399L522,398L523,396L523,390L519,386L516,386L514,385L514,384L516,382L518,382L523,379L525,381L527,381L528,382L527,384L527,387L529,389L532,386L532,381L529,376L529,374L528,372L530,370L531,371L539,371L543,369Z",
    "cx": 531.2,
    "cy": 390.1,
    "area": 729,
    "isPrimary": true
  },
  {
    "id": 39,
    "country": "Ukraine",
    "d": "M509,140L510,141L512,140L515,140L516,142L518,144L519,144L521,147L526,147L527,148L530,148L533,150L533,154L530,156L530,158L528,158L527,159L524,159L520,162L522,164L522,165L520,165L518,164L514,160L512,159L510,159L509,160L507,161L507,159L505,157L505,156L501,153L499,154L494,154L493,155L491,154L485,154L484,153L485,152L485,150L489,145L488,142L490,142L491,141L496,141L500,143L506,143L509,140Z",
    "cx": 509.8,
    "cy": 150.6,
    "area": 712,
    "isPrimary": true
  },
  {
    "id": 40,
    "country": "Afghanistan",
    "d": "M631,189L633,190L634,193L636,195L634,197L635,198L635,203L632,206L633,207L631,209L631,211L626,214L624,214L622,216L623,218L622,220L618,220L617,221L610,221L608,219L609,217L609,215L606,212L605,210L605,206L604,205L606,199L607,200L609,200L613,198L615,196L614,194L618,192L620,193L624,193L626,194L628,193L631,189Z",
    "cx": 619.6,
    "cy": 205.7,
    "area": 685,
    "isPrimary": true
  },
  {
    "id": 41,
    "country": "France",
    "d": "M431,144L431,145L436,149L437,148L438,149L439,148L442,151L443,151L443,156L442,156L439,160L441,162L440,167L442,169L440,169L439,170L432,170L430,174L426,174L425,173L423,172L422,173L420,173L416,171L416,170L419,166L419,161L416,158L415,156L411,154L417,151L422,151L423,150L425,150L428,146L427,145L430,145L431,144Z",
    "cx": 428.4,
    "cy": 159.6,
    "area": 621,
    "isPrimary": true
  },
  {
    "id": 42,
    "country": "Sweden",
    "d": "M475,83L476,83L479,86L481,87L483,91L483,95L480,95L477,98L476,98L474,100L474,101L468,104L468,110L470,112L470,115L468,117L468,118L465,122L465,126L462,126L461,127L457,127L458,124L457,122L454,119L454,116L457,112L456,111L457,109L456,108L456,105L455,104L456,102L460,99L462,95L462,92L464,90L464,89L467,86L469,86L471,84L474,84L475,83Z",
    "cx": 466.3,
    "cy": 104.5,
    "area": 644,
    "isPrimary": true
  },
  {
    "id": 43,
    "country": "Myanmar",
    "d": "M722,226L725,230L725,235L723,237L723,240L725,242L726,241L728,243L729,246L733,250L736,251L734,254L732,254L727,258L727,261L726,262L729,266L729,267L728,268L725,268L723,268L719,270L718,268L718,265L717,264L717,262L715,258L711,254L711,252L709,250L709,247L711,244L711,242L712,242L715,238L715,235L716,234L715,232L722,226Z",
    "cx": 720.8,
    "cy": 249.1,
    "area": 614,
    "isPrimary": true
  },
  {
    "id": 44,
    "country": "Botswana",
    "d": "M490,393L492,394L497,393L499,395L500,398L509,408L504,413L502,414L502,416L499,418L499,420L498,421L495,421L492,419L491,420L490,420L489,422L486,425L484,425L484,420L482,418L482,409L483,409L485,407L485,404L486,403L486,395L490,393Z",
    "cx": 493.2,
    "cy": 408.5,
    "area": 567,
    "isPrimary": true
  },
  {
    "id": 45,
    "country": "Madagascar",
    "d": "M574,376L575,376L577,380L577,383L575,385L575,394L574,396L571,399L571,402L570,403L570,405L568,407L568,409L567,410L567,414L564,417L563,419L559,419L558,418L557,418L555,414L556,407L558,403L558,392L560,388L563,388L565,386L569,384L571,382L574,376Z",
    "cx": 565.3,
    "cy": 399.0,
    "area": 523,
    "isPrimary": true
  },
  {
    "id": 46,
    "country": "Central African Republic",
    "d": "M489,289L490,289L493,292L493,296L495,298L496,298L501,304L502,304L504,308L499,308L495,310L491,310L489,312L486,312L482,309L479,309L477,312L477,314L476,315L475,314L473,314L470,317L470,318L468,316L467,313L465,311L465,306L467,304L467,302L468,301L473,301L474,300L477,300L480,296L482,296L484,295L489,289Z",
    "cx": 483.4,
    "cy": 304.0,
    "area": 565,
    "isPrimary": true
  },
  {
    "id": 47,
    "country": "Kenya",
    "d": "M532,311L533,312L536,312L538,314L540,315L542,315L543,316L544,316L548,313L551,315L551,316L549,318L549,331L551,333L549,335L548,335L546,338L546,340L543,343L542,343L537,337L534,336L528,331L528,328L527,327L530,324L531,322L531,320L529,317L529,315L528,313L532,311Z",
    "cx": 539.5,
    "cy": 326.0,
    "area": 538,
    "isPrimary": true
  },
  {
    "id": 48,
    "country": "Spain",
    "d": "M400,171L405,171L406,172L414,172L415,171L420,174L422,174L423,173L426,175L430,175L429,175L426,178L423,179L419,183L419,185L417,188L417,190L414,193L414,194L410,194L409,195L402,195L398,193L398,191L399,190L399,187L400,186L399,184L401,182L401,179L402,178L400,176L397,176L396,175L396,173L400,171Z",
    "cx": 410.0,
    "cy": 182.2,
    "area": 524,
    "isPrimary": true
  },
  {
    "id": 49,
    "country": "Somalia",
    "d": "M577,287L578,287L580,289L579,290L579,295L574,305L574,307L572,308L572,309L570,311L570,312L568,314L566,318L562,320L558,324L557,324L555,328L551,332L550,331L550,318L551,317L554,313L556,313L558,311L562,311L564,309L564,308L570,302L571,300L568,298L566,298L565,297L563,297L559,295L556,292L555,290L555,288L557,288L559,289L560,291L565,291L568,289L570,289L571,288L576,288L577,287Z",
    "cx": 564.9,
    "cy": 306.4,
    "area": 546,
    "isPrimary": true
  },
  {
    "id": 50,
    "country": "Turkmenistan",
    "d": "M590,174L593,174L595,175L598,179L602,179L603,181L608,186L609,186L611,188L615,190L618,190L617,192L613,194L614,196L609,199L607,199L604,196L602,194L599,193L597,191L594,191L591,189L586,189L583,192L582,191L582,189L579,184L579,179L580,178L580,176L586,179L590,174Z",
    "cx": 596.8,
    "cy": 186.3,
    "area": 510,
    "isPrimary": true
  },
  {
    "id": 51,
    "country": "Finland",
    "d": "M492,80L494,82L494,84L493,86L496,89L496,92L498,94L497,96L500,100L500,101L503,104L496,111L491,111L490,113L488,114L484,112L482,112L480,111L478,107L480,103L481,102L483,102L486,99L487,97L485,95L484,95L484,91L481,86L483,85L485,86L488,82L492,80Z",
    "cx": 490.1,
    "cy": 99.6,
    "area": 490,
    "isPrimary": true
  },
  {
    "id": 52,
    "country": "Indonesia",
    "d": "M789,313L794,313L794,317L796,321L796,323L795,324L795,327L791,332L791,334L790,335L790,339L788,341L786,341L783,339L777,339L774,339L773,338L772,336L772,334L768,328L768,325L769,323L772,323L775,325L776,325L778,323L781,323L783,324L787,320L789,316L789,313Z",
    "cx": 783.4,
    "cy": 329.0,
    "area": 472,
    "isPrimary": true
  },
  {
    "id": 53,
    "country": "Iraq",
    "d": "M549,193L552,193L554,194L555,196L559,200L559,201L557,203L557,206L565,213L565,215L566,216L566,220L562,222L558,222L556,221L553,218L552,218L550,216L546,214L544,212L541,211L538,208L539,206L542,205L544,203L545,201L545,199L544,198L545,195L549,193Z",
    "cx": 552.6,
    "cy": 208.1,
    "area": 465,
    "isPrimary": true
  },
  {
    "id": 54,
    "country": "Uzbekistan",
    "d": "M587,164L591,164L595,166L600,171L608,171L609,170L613,173L613,175L616,179L618,179L621,181L623,180L625,180L626,182L625,182L621,186L623,188L623,192L621,192L620,192L618,189L615,189L611,187L609,185L608,185L602,178L598,178L598,177L595,174L593,173L590,173L587,176L586,178L585,177L585,174L584,173L583,166L587,164Z",
    "cx": 603.9,
    "cy": 176.5,
    "area": 475,
    "isPrimary": true
  },
  {
    "id": 55,
    "country": "Germany",
    "d": "M448,130L449,131L452,131L453,132L455,131L457,131L461,135L461,138L462,139L462,142L463,143L463,144L460,144L456,147L456,149L460,152L459,152L457,154L457,155L454,157L452,157L448,155L444,155L444,151L442,150L439,147L440,146L438,144L439,141L440,141L442,139L441,138L441,136L444,136L446,135L447,134L447,131L448,130Z",
    "cx": 450.6,
    "cy": 143.5,
    "area": 466,
    "isPrimary": true
  },
  {
    "id": 56,
    "country": "Yemen",
    "d": "M576,260L582,260L586,267L585,267L580,273L578,273L575,275L572,275L563,280L560,280L559,281L559,282L557,282L556,281L557,280L557,276L555,273L555,270L554,269L555,267L557,265L558,266L560,265L562,265L563,266L566,266L568,267L569,265L572,262L576,260Z",
    "cx": 569.4,
    "cy": 270.1,
    "area": 412,
    "isPrimary": true
  },
  {
    "id": 57,
    "country": "Cameroon",
    "d": "M464,287L466,288L466,290L467,291L463,294L467,298L467,301L466,302L466,304L464,306L464,311L466,313L467,316L470,319L469,321L467,320L465,320L464,319L462,319L461,320L459,319L457,319L456,319L453,322L451,322L450,321L450,318L449,317L449,315L446,311L446,310L449,304L452,304L454,305L456,303L457,301L457,299L460,295L462,289L464,287Z",
    "cx": 458.5,
    "cy": 308.1,
    "area": 445,
    "isPrimary": true
  },
  {
    "id": 58,
    "country": "Morocco",
    "d": "M401,201L411,201L413,202L414,204L414,209L415,210L414,211L411,211L409,213L408,213L407,215L404,216L402,219L399,219L394,222L391,225L390,227L383,227L383,226L388,222L389,220L389,218L390,217L390,215L393,209L396,208L397,206L400,204L400,202L401,201Z",
    "cx": 400.2,
    "cy": 212.0,
    "area": 393,
    "isPrimary": true
  },
  {
    "id": 59,
    "country": "Zimbabwe",
    "d": "M513,385L516,387L519,387L522,390L522,396L521,397L522,399L522,402L516,409L514,409L513,408L511,408L509,407L501,398L500,396L501,394L503,394L505,393L506,391L508,389L509,389L511,386L513,385Z",
    "cx": 512.9,
    "cy": 397.1,
    "area": 375,
    "isPrimary": true
  },
  {
    "id": 60,
    "country": "Thailand",
    "d": "M732,255L734,255L737,258L738,258L738,262L740,264L744,262L746,262L749,264L750,266L750,268L753,272L753,274L752,276L751,275L747,275L744,278L744,279L743,281L742,280L738,280L735,284L733,282L733,279L730,275L730,269L729,268L730,266L727,262L728,261L728,258L732,255Z",
    "cx": 739.0,
    "cy": 268.8,
    "area": 448,
    "isPrimary": true
  },
  {
    "id": 61,
    "country": "Poland",
    "d": "M479,131L484,132L486,134L487,134L486,135L487,136L487,138L486,139L488,141L487,142L488,145L486,147L484,151L482,149L479,149L478,150L477,149L474,149L471,146L468,146L464,144L463,142L463,139L462,138L462,136L467,133L475,133L479,131Z",
    "cx": 475.6,
    "cy": 140.3,
    "area": 393,
    "isPrimary": true
  },
  {
    "id": 62,
    "country": "Chile",
    "d": "M198,393L200,395L200,397L202,399L202,401L201,402L204,406L204,409L208,412L208,414L204,418L204,421L205,422L205,427L204,428L204,431L203,432L203,436L204,437L203,439L203,443L204,444L204,446L207,450L207,453L206,454L206,456L207,457L207,459L206,460L206,464L208,467L208,469L207,470L207,472L209,476L209,480L208,480L205,478L205,474L204,473L204,471L202,467L202,444L201,443L201,439L200,438L200,418L199,417L199,400L197,396L197,394L198,393Z",
    "cx": 202.8,
    "cy": 435.3,
    "area": 446,
    "isPrimary": true
  },
  {
    "id": 63,
    "country": "Paraguay",
    "d": "M230,398L233,399L235,401L235,403L236,404L236,407L238,409L243,411L246,415L248,415L249,416L249,419L248,420L249,422L249,425L245,427L242,427L240,427L238,425L240,422L240,420L239,419L234,417L230,414L228,414L223,409L223,402L226,399L229,399L230,398Z",
    "cx": 235.6,
    "cy": 412.1,
    "area": 393,
    "isPrimary": true
  },
  {
    "id": 64,
    "country": "Indonesia",
    "d": "M726,310L729,310L732,313L733,313L738,318L739,320L743,320L748,324L748,328L751,331L751,333L752,335L755,337L755,340L756,341L756,345L756,347L752,347L748,343L748,342L745,339L744,336L742,335L740,330L737,327L736,325L736,322L732,318L732,317L726,312L726,310Z",
    "cx": 743.7,
    "cy": 329.9,
    "area": 352,
    "isPrimary": false
  },
  {
    "id": 65,
    "country": "Papua New Guinea",
    "d": "M870,339L872,340L874,340L875,341L878,341L881,344L882,344L888,351L889,351L889,356L890,358L893,361L894,361L895,363L894,364L891,364L887,361L886,358L883,356L879,356L877,357L874,360L869,360L868,359L869,358L869,352L870,351L870,339Z",
    "cx": 878.5,
    "cy": 351.4,
    "area": 352,
    "isPrimary": true
  },
  {
    "id": 66,
    "country": "Canada",
    "d": "M172,72L175,72L177,74L187,74L188,73L191,73L191,79L192,81L190,83L184,83L182,85L180,85L179,84L173,84L170,86L167,86L165,84L161,84L160,83L159,81L160,79L159,76L160,75L162,75L163,74L167,74L168,73L171,73L172,72Z",
    "cx": 176.5,
    "cy": 78.7,
    "area": 376,
    "isPrimary": false
  },
  {
    "id": 67,
    "country": "Canada",
    "d": "M271,48L284,48L285,49L287,49L288,48L303,48L305,49L304,50L297,50L293,52L289,52L288,53L286,53L282,55L278,55L276,56L274,56L273,57L270,56L268,58L260,62L258,62L254,64L252,63L248,63L247,62L247,60L249,58L251,57L252,58L258,58L260,56L261,54L261,52L263,50L265,50L266,49L270,49L271,48Z",
    "cx": 274.1,
    "cy": 53.2,
    "area": 386,
    "isPrimary": false
  },
  {
    "id": 68,
    "country": "C\u00f4te d'Ivoire",
    "d": "M394,291L398,291L399,292L401,291L403,293L408,293L409,295L409,299L407,302L407,307L408,309L405,309L399,309L398,310L395,310L394,311L394,307L392,305L391,305L391,302L390,301L392,299L392,297L393,296L393,294L392,293L394,291Z",
    "cx": 399.8,
    "cy": 300.5,
    "area": 308,
    "isPrimary": true
  },
  {
    "id": 69,
    "country": "Norway",
    "d": "M460,91L461,91L461,95L459,99L457,100L454,104L455,105L455,108L456,109L455,111L456,112L455,114L453,116L448,116L446,118L443,118L440,117L439,115L439,112L438,111L439,108L441,106L451,102L455,98L455,97L459,94L460,91Z",
    "cx": 448.3,
    "cy": 108.4,
    "area": 282,
    "isPrimary": true
  },
  {
    "id": 70,
    "country": "Papua New Guinea",
    "d": "M862,335L865,337L868,337L869,338L869,351L868,352L868,358L866,357L864,357L862,358L861,357L861,355L863,353L862,351L862,350L858,345L856,345L853,343L850,343L849,342L847,342L845,341L844,339L845,337L848,337L850,339L854,339L856,337L858,336L861,336L862,335Z",
    "cx": 861.2,
    "cy": 344.3,
    "area": 298,
    "isPrimary": false
  },
  {
    "id": 71,
    "country": "Congo",
    "d": "M473,315L475,315L477,317L477,318L475,321L475,328L472,332L472,333L469,336L469,341L466,344L463,343L457,346L455,342L456,340L456,337L458,335L460,337L463,337L465,335L465,331L463,329L464,324L462,322L461,322L461,321L462,320L464,320L465,321L467,321L469,322L471,319L471,317L473,315Z",
    "cx": 467.4,
    "cy": 330.7,
    "area": 323,
    "isPrimary": true
  },
  {
    "id": 72,
    "country": "Romania",
    "d": "M486,155L491,155L492,156L494,155L498,155L501,158L501,161L503,163L504,163L505,165L503,168L503,170L501,169L500,168L497,168L496,169L487,169L487,168L480,162L486,155Z",
    "cx": 492.6,
    "cy": 162.1,
    "area": 287,
    "isPrimary": true
  },
  {
    "id": 73,
    "country": "Oman",
    "d": "M594,239L595,239L596,242L598,244L601,244L603,246L603,251L601,255L599,257L599,258L593,264L588,266L586,266L584,262L584,260L593,255L594,248L592,246L592,244L594,241L594,239Z",
    "cx": 594.9,
    "cy": 253.7,
    "area": 254,
    "isPrimary": true
  },
  {
    "id": 74,
    "country": "Belarus",
    "d": "M498,127L500,128L504,128L505,130L510,135L508,137L509,139L506,142L500,142L498,141L496,140L491,140L489,141L487,139L488,138L488,136L487,135L488,134L490,134L495,129L495,128L497,128L498,127Z",
    "cx": 499.0,
    "cy": 135.3,
    "area": 257,
    "isPrimary": true
  },
  {
    "id": 75,
    "country": "Burkina Faso",
    "d": "M415,274L418,274L418,276L419,278L421,280L421,281L425,284L425,285L419,289L416,287L415,288L410,288L408,290L408,292L403,292L401,290L401,288L404,284L404,282L410,277L411,277L415,274Z",
    "cx": 412.4,
    "cy": 283.2,
    "area": 264,
    "isPrimary": true
  },
  {
    "id": 76,
    "country": "Morocco",
    "d": "M382,227L383,228L390,228L392,230L390,233L383,233L381,235L380,237L380,243L378,243L377,244L377,248L376,250L367,250L367,248L368,247L369,242L371,241L374,238L374,235L376,233L376,232L380,228L382,227Z",
    "cx": 377.5,
    "cy": 238.6,
    "area": 247,
    "isPrimary": false
  },
  {
    "id": 77,
    "country": "India",
    "d": "M711,223L716,223L717,225L720,227L714,232L715,234L714,235L714,238L713,240L710,242L710,244L709,246L708,246L706,243L705,242L705,241L707,239L706,237L704,236L700,236L697,233L695,233L696,232L700,232L702,231L704,229L705,229L706,227L709,224L711,223Z",
    "cx": 709.4,
    "cy": 232.1,
    "area": 260,
    "isPrimary": false
  },
  {
    "id": 78,
    "country": "Congo",
    "d": "M456,320L459,320L460,322L463,324L462,329L464,331L464,335L463,336L460,336L458,334L455,337L455,340L454,341L448,334L448,331L449,330L449,324L450,323L453,323L456,320Z",
    "cx": 455.9,
    "cy": 330.1,
    "area": 243,
    "isPrimary": false
  },
  {
    "id": 79,
    "country": "Italy",
    "d": "M455,157L458,160L462,162L461,163L458,163L457,164L457,169L458,171L463,176L466,177L471,181L471,183L469,184L465,182L463,179L460,178L457,175L455,175L453,171L448,167L444,167L443,168L441,167L442,162L444,161L447,162L455,157Z",
    "cx": 454.6,
    "cy": 168.9,
    "area": 267,
    "isPrimary": true
  },
  {
    "id": 80,
    "country": "Ecuador",
    "d": "M165,324L166,324L169,327L174,327L176,329L176,332L174,334L174,335L172,337L169,338L166,341L166,342L164,345L161,342L160,342L161,340L161,337L160,336L160,331L161,330L161,328L162,328L165,324Z",
    "cx": 166.8,
    "cy": 333.1,
    "area": 223,
    "isPrimary": true
  },
  {
    "id": 81,
    "country": "Ghana",
    "d": "M416,288L419,290L418,291L419,292L418,293L419,294L419,298L420,299L419,300L419,303L421,305L420,306L417,306L414,309L411,309L409,309L408,307L408,302L410,299L409,290L410,289L415,289L416,288Z",
    "cx": 413.9,
    "cy": 299.2,
    "area": 222,
    "isPrimary": true
  },
  {
    "id": 82,
    "country": "United Kingdom of Great Britain and Northern Ireland",
    "d": "M411,120L414,120L415,121L416,123L416,125L417,126L417,128L420,134L422,136L422,137L425,141L425,143L423,144L419,144L417,145L415,144L412,144L411,142L415,134L415,132L413,130L411,129L408,129L409,127L409,122L411,120Z",
    "cx": 416.2,
    "cy": 134.0,
    "area": 233,
    "isPrimary": true
  },
  {
    "id": 83,
    "country": "Guinea",
    "d": "M373,283L377,283L378,284L381,284L382,285L387,285L388,284L390,286L390,289L392,291L391,293L392,294L392,296L391,297L391,299L389,301L388,301L388,299L386,297L385,298L384,297L384,294L381,291L379,291L376,295L376,293L370,287L373,283Z",
    "cx": 382.9,
    "cy": 290.1,
    "area": 231,
    "isPrimary": true
  },
  {
    "id": 84,
    "country": "Kyrgyzstan",
    "d": "M636,172L638,172L639,173L650,173L653,175L652,177L647,179L645,181L642,181L638,185L633,185L631,183L630,183L632,181L631,180L629,180L627,178L627,177L630,174L634,174L636,172Z",
    "cx": 640.1,
    "cy": 177.5,
    "area": 232,
    "isPrimary": true
  },
  {
    "id": 85,
    "country": "Uganda",
    "d": "M526,314L528,315L528,317L530,320L530,322L529,324L527,326L522,327L519,330L519,332L517,332L515,333L514,334L514,327L518,322L518,316L519,315L525,315L526,314Z",
    "cx": 522.0,
    "cy": 322.6,
    "area": 198,
    "isPrimary": true
  },
  {
    "id": 86,
    "country": "Japan",
    "d": "M836,180L838,181L839,183L839,186L841,189L841,193L842,194L842,199L840,201L836,201L832,205L831,204L824,204L820,206L819,205L820,202L822,201L824,201L828,199L832,195L833,193L835,193L837,191L837,189L835,185L835,181L836,180Z",
    "cx": 835.1,
    "cy": 195.3,
    "area": 235,
    "isPrimary": true
  },
  {
    "id": 87,
    "country": "Syrian Arab Republic",
    "d": "M542,194L544,195L543,197L544,199L544,201L543,203L539,205L533,210L529,210L528,209L528,206L529,205L529,203L528,202L529,199L528,198L532,195L534,196L535,195L541,195L542,194Z",
    "cx": 536.3,
    "cy": 201.0,
    "area": 208,
    "isPrimary": true
  },
  {
    "id": 88,
    "country": "Uruguay",
    "d": "M244,438L248,441L249,441L251,443L254,444L257,448L254,454L251,453L249,453L247,455L245,454L242,451L242,449L243,448L243,446L242,445L242,440L244,438Z",
    "cx": 248.6,
    "cy": 447.3,
    "area": 186,
    "isPrimary": true
  },
  {
    "id": 89,
    "country": "Guyana",
    "d": "M227,299L229,300L231,304L235,307L234,308L234,310L232,312L232,314L234,316L234,318L235,320L231,322L229,323L227,321L226,319L227,317L227,311L223,308L223,305L225,303L225,301L227,299Z",
    "cx": 229.1,
    "cy": 310.7,
    "area": 190,
    "isPrimary": true
  },
  {
    "id": 90,
    "country": "Viet Nam",
    "d": "M747,276L751,276L752,277L753,276L754,277L756,276L759,276L760,278L760,283L757,286L752,290L750,290L749,288L747,287L746,284L744,282L745,280L745,278L747,276Z",
    "cx": 752.2,
    "cy": 281.9,
    "area": 185,
    "isPrimary": true
  },
  {
    "id": 91,
    "country": "Viet Nam",
    "d": "M740,248L741,250L744,253L747,253L749,255L747,257L747,258L750,261L752,261L754,263L754,264L760,270L760,274L759,275L756,275L755,276L753,275L754,274L754,272L751,268L751,266L750,264L746,261L744,261L740,263L739,262L739,258L735,255L736,252L740,248Z",
    "cx": 745.8,
    "cy": 260.5,
    "area": 236,
    "isPrimary": false
  },
  {
    "id": 92,
    "country": "Senegal",
    "d": "M367,268L368,269L369,268L372,268L379,275L379,279L381,281L381,282L380,283L378,283L376,282L372,282L370,279L368,280L366,280L365,279L365,272L367,268Z",
    "cx": 372.4,
    "cy": 275.0,
    "area": 182,
    "isPrimary": true
  },
  {
    "id": 93,
    "country": "Tunisia",
    "d": "M448,194L449,194L451,196L451,201L450,202L450,205L451,207L454,209L454,210L452,211L449,214L449,215L449,214L443,206L443,204L446,201L446,198L445,196L448,194Z",
    "cx": 448.1,
    "cy": 203.8,
    "area": 137,
    "isPrimary": true
  },
  {
    "id": 94,
    "country": "Suriname",
    "d": "M236,307L238,308L245,308L243,310L243,313L244,314L244,318L243,318L242,319L241,318L238,320L237,320L235,318L235,316L233,314L233,312L235,310L235,308L236,307Z",
    "cx": 238.8,
    "cy": 313.0,
    "area": 125,
    "isPrimary": true
  },
  {
    "id": 95,
    "country": "Viet Nam",
    "d": "M748,244L752,246L753,248L756,251L753,254L752,256L752,260L750,260L749,259L748,257L750,255L747,252L744,252L741,248L743,246L746,246L748,244Z",
    "cx": 749.0,
    "cy": 250.6,
    "area": 130,
    "isPrimary": false
  },
  {
    "id": 96,
    "country": "Bulgaria",
    "d": "M497,169L500,169L502,171L501,176L497,179L494,179L492,177L491,177L489,177L487,175L487,170L496,170L497,169Z",
    "cx": 494.2,
    "cy": 173.3,
    "area": 134,
    "isPrimary": true
  },
  {
    "id": 97,
    "country": "Tajikistan",
    "d": "M625,183L629,183L633,186L638,186L640,188L642,188L644,191L643,193L638,193L636,194L634,190L631,188L628,191L628,192L625,193L624,192L624,188L622,186L625,183Z",
    "cx": 632.4,
    "cy": 188.7,
    "area": 154,
    "isPrimary": true
  },
  {
    "id": 98,
    "country": "Canada",
    "d": "M233,150L235,150L237,152L239,152L239,155L238,157L236,158L236,159L239,162L237,164L235,164L234,165L231,163L229,163L228,162L229,160L229,158L225,156L228,153L229,153L233,150Z",
    "cx": 232.8,
    "cy": 157.2,
    "area": 149,
    "isPrimary": false
  },
  {
    "id": 99,
    "country": "Democratic People's Republic of Korea",
    "d": "M800,174L801,174L801,180L799,182L799,187L800,189L799,190L795,190L794,190L794,188L793,186L790,183L789,183L789,182L793,178L795,178L797,177L800,174Z",
    "cx": 795.6,
    "cy": 182.6,
    "area": 129,
    "isPrimary": true
  },
  {
    "id": 100,
    "country": "Nepal",
    "d": "M670,219L679,223L682,226L684,226L685,227L688,227L691,229L693,229L694,231L692,231L691,232L689,231L686,231L683,228L676,228L670,225L667,222L670,219Z",
    "cx": 678.0,
    "cy": 225.3,
    "area": 136,
    "isPrimary": true
  },
  {
    "id": 101,
    "country": "Iceland",
    "d": "M371,94L377,94L378,95L382,95L383,94L388,94L389,95L389,97L388,98L385,98L381,100L374,100L373,99L373,97L371,95L370,95L371,94Z",
    "cx": 380.6,
    "cy": 97.2,
    "area": 104,
    "isPrimary": true
  },
  {
    "id": 102,
    "country": "Bangladesh",
    "d": "M695,234L697,234L700,237L704,237L706,238L706,239L704,241L704,242L706,244L706,246L705,247L704,246L702,247L698,247L697,245L697,242L696,241L696,236L695,234Z",
    "cx": 700.3,
    "cy": 241.2,
    "area": 113,
    "isPrimary": true
  },
  {
    "id": 103,
    "country": "Viet Nam",
    "d": "M761,271L763,273L763,276L765,280L765,285L764,287L763,287L757,293L754,294L753,294L752,291L754,289L755,289L761,283L761,278L760,277L760,275L761,274L761,271Z",
    "cx": 760.5,
    "cy": 284.3,
    "area": 124,
    "isPrimary": false
  },
  {
    "id": 104,
    "country": "Nicaragua",
    "d": "M152,274L152,279L151,280L151,283L150,284L150,289L146,287L145,285L142,282L140,281L143,278L145,278L148,275L151,275L152,274Z",
    "cx": 147.7,
    "cy": 281.1,
    "area": 111,
    "isPrimary": true
  },
  {
    "id": 105,
    "country": "Canada",
    "d": "M159,69L160,70L162,69L163,70L169,70L170,71L174,71L172,71L171,72L168,72L167,73L163,73L162,74L160,74L158,76L157,75L153,75L150,77L148,76L148,74L149,73L151,72L154,72L159,69Z",
    "cx": 158.5,
    "cy": 72.4,
    "area": 111,
    "isPrimary": false
  },
  {
    "id": 106,
    "country": "Serbia",
    "d": "M476,162L479,162L484,167L486,168L486,174L483,174L482,175L481,176L479,174L477,176L475,173L475,172L478,169L476,166L476,162Z",
    "cx": 480.8,
    "cy": 169.4,
    "area": 122,
    "isPrimary": true
  },
  {
    "id": 107,
    "country": "Slovakia",
    "d": "M478,153L481,153L485,155L480,161L476,161L474,162L468,159L469,157L469,155L470,154L472,156L474,156L478,153Z",
    "cx": 476.4,
    "cy": 157.6,
    "area": 114,
    "isPrimary": true
  },
  {
    "id": 108,
    "country": "Benin",
    "d": "M427,284L429,286L429,291L426,296L426,304L424,304L423,303L423,293L420,289L424,287L427,284Z",
    "cx": 425.2,
    "cy": 292.6,
    "area": 109,
    "isPrimary": true
  },
  {
    "id": 109,
    "country": "Malaysia",
    "d": "M742,306L744,306L748,312L748,314L750,318L750,323L749,323L748,323L746,320L745,321L744,320L744,316L740,308L742,306Z",
    "cx": 745.6,
    "cy": 313.9,
    "area": 106,
    "isPrimary": true
  },
  {
    "id": 110,
    "country": "Canada",
    "d": "M264,145L269,150L270,150L271,152L271,154L270,156L268,157L267,156L266,157L266,156L264,155L257,155L257,154L262,149L264,148L264,145Z",
    "cx": 264.3,
    "cy": 152.7,
    "area": 101,
    "isPrimary": false
  },
  {
    "id": 111,
    "country": "Czechia",
    "d": "M460,145L465,145L468,147L471,147L473,149L473,150L469,152L468,151L464,151L463,152L461,152L458,149L457,149L457,147L460,145Z",
    "cx": 464.4,
    "cy": 148.4,
    "area": 97,
    "isPrimary": true
  },
  {
    "id": 112,
    "country": "Japan",
    "d": "M801,189L802,189L806,193L808,197L808,200L806,202L805,202L801,197L801,194L799,191L801,189Z",
    "cx": 804.2,
    "cy": 196.1,
    "area": 78,
    "isPrimary": false
  },
  {
    "id": 113,
    "country": "Malaysia",
    "d": "M785,311L786,311L788,313L788,316L786,320L783,323L781,322L778,322L777,323L775,324L773,323L773,322L777,320L781,316L782,316L784,314L784,312L785,311Z",
    "cx": 782.0,
    "cy": 318.7,
    "area": 100,
    "isPrimary": false
  },
  {
    "id": 114,
    "country": "Malawi",
    "d": "M526,363L528,365L528,368L529,369L527,373L531,381L531,386L529,388L528,387L528,384L529,382L527,380L525,380L524,379L524,374L525,373L525,368L526,367L525,364L526,363Z",
    "cx": 527.4,
    "cy": 376.2,
    "area": 104,
    "isPrimary": true
  },
  {
    "id": 115,
    "country": "New Zealand",
    "d": "M944,460L946,460L946,463L948,465L949,465L949,467L948,469L947,470L945,470L942,474L941,475L938,475L938,472L943,467L943,465L944,464L944,460Z",
    "cx": 943.1,
    "cy": 468.9,
    "area": 87,
    "isPrimary": true
  },
  {
    "id": 116,
    "country": "Greece",
    "d": "M488,178L492,178L493,179L492,179L489,182L489,188L490,190L488,191L485,191L484,190L484,188L482,186L481,186L480,184L483,181L484,181L488,178Z",
    "cx": 486.0,
    "cy": 184.0,
    "area": 105,
    "isPrimary": true
  },
  {
    "id": 117,
    "country": "Jordan",
    "d": "M537,208L539,210L539,211L537,213L535,213L533,215L534,216L534,218L530,221L528,221L527,220L527,216L526,215L527,212L528,211L533,211L537,208Z",
    "cx": 532.2,
    "cy": 214.6,
    "area": 103,
    "isPrimary": true
  },
  {
    "id": 118,
    "country": "Honduras",
    "d": "M138,270L140,272L151,272L153,273L151,274L148,274L145,277L143,277L140,280L139,280L135,277L135,274L138,271L138,270Z",
    "cx": 142.9,
    "cy": 274.3,
    "area": 103,
    "isPrimary": true
  },
  {
    "id": 119,
    "country": "Austria",
    "d": "M464,152L468,152L469,154L468,155L468,157L467,159L465,161L462,161L458,159L456,157L459,153L463,153L464,152Z",
    "cx": 463.0,
    "cy": 155.7,
    "area": 96,
    "isPrimary": true
  },
  {
    "id": 120,
    "country": "Lithuania",
    "d": "M480,126L490,126L494,128L494,129L492,131L490,133L486,133L484,131L482,131L480,130L480,126Z",
    "cx": 487.1,
    "cy": 129.1,
    "area": 91,
    "isPrimary": true
  },
  {
    "id": 121,
    "country": "Portugal",
    "d": "M396,176L397,177L400,177L401,178L400,179L400,182L398,184L399,186L398,187L398,190L397,192L397,193L394,191L394,186L395,185L395,180L396,179L396,176Z",
    "cx": 396.6,
    "cy": 183.9,
    "area": 82,
    "isPrimary": true
  },
  {
    "id": 122,
    "country": "Guatemala",
    "d": "M132,264L133,265L135,264L136,265L138,265L137,266L137,271L134,274L134,277L132,278L128,276L126,274L126,273L128,271L131,271L132,270L132,268L131,267L131,265L132,264Z",
    "cx": 131.6,
    "cy": 271.5,
    "area": 103,
    "isPrimary": true
  },
  {
    "id": 123,
    "country": "Indonesia",
    "d": "M759,352L766,352L768,354L770,354L771,353L777,353L778,354L780,354L782,355L783,356L783,357L782,357L781,358L775,358L774,357L770,357L768,356L767,354L760,354L759,352Z",
    "cx": 770.8,
    "cy": 354.8,
    "area": 97,
    "isPrimary": false
  },
  {
    "id": 124,
    "country": "Canada",
    "d": "M232,82L234,82L235,83L233,87L231,89L231,90L229,91L225,91L223,92L223,90L228,86L228,84L229,83L231,83L232,82Z",
    "cx": 228.8,
    "cy": 87.6,
    "area": 70,
    "isPrimary": false
  },
  {
    "id": 125,
    "country": "New Zealand",
    "d": "M928,477L929,477L930,479L928,480L927,482L924,483L921,487L917,487L915,488L914,487L915,486L916,486L919,483L920,483L923,480L926,479L928,477Z",
    "cx": 923.0,
    "cy": 482.5,
    "area": 69,
    "isPrimary": false
  },
  {
    "id": 126,
    "country": "New Zealand",
    "d": "M912,487L914,488L914,489L912,491L909,492L906,495L902,495L900,495L900,494L902,492L903,492L908,488L911,488L912,487Z",
    "cx": 907.1,
    "cy": 491.5,
    "area": 67,
    "isPrimary": false
  },
  {
    "id": 127,
    "country": "Azerbaijan",
    "d": "M558,177L560,179L562,179L564,178L566,182L566,187L565,188L564,186L563,184L561,184L560,185L558,185L557,184L557,183L555,181L555,178L557,178L558,177Z",
    "cx": 561.0,
    "cy": 181.7,
    "area": 84,
    "isPrimary": true
  },
  {
    "id": 128,
    "country": "Eritrea",
    "d": "M539,265L542,268L542,270L545,273L542,275L539,274L537,276L535,275L535,271L536,270L536,268L539,265Z",
    "cx": 538.9,
    "cy": 271.0,
    "area": 78,
    "isPrimary": true
  },
  {
    "id": 129,
    "country": "Liberia",
    "d": "M386,298L387,299L387,301L388,302L390,302L390,305L393,307L393,311L392,310L391,310L387,306L385,306L384,304L382,303L382,302L386,298Z",
    "cx": 387.7,
    "cy": 304.7,
    "area": 72,
    "isPrimary": true
  },
  {
    "id": 130,
    "country": "Chile",
    "d": "M210,484L212,485L213,488L215,490L215,493L217,496L217,503L218,504L217,505L216,505L213,499L213,496L212,495L212,489L211,488L211,486L210,484Z",
    "cx": 214.0,
    "cy": 494.8,
    "area": 81,
    "isPrimary": false
  },
  {
    "id": 131,
    "country": "Guyana",
    "d": "M245,309L247,309L251,312L251,315L249,319L247,320L245,318L245,314L244,313L244,310L245,309Z",
    "cx": 247.5,
    "cy": 313.8,
    "area": 69,
    "isPrimary": false
  },
  {
    "id": 132,
    "country": "Latvia",
    "d": "M487,120L490,120L493,122L495,122L497,124L498,126L497,127L493,127L491,126L490,125L480,125L481,123L483,123L487,120Z",
    "cx": 490.4,
    "cy": 123.8,
    "area": 87,
    "isPrimary": true
  },
  {
    "id": 133,
    "country": "Australia",
    "d": "M849,477L854,477L855,478L850,483L849,483L847,485L845,482L846,479L849,477Z",
    "cx": 849.0,
    "cy": 480.5,
    "area": 56,
    "isPrimary": false
  },
  {
    "id": 134,
    "country": "Japan",
    "d": "M832,168L837,168L838,169L840,169L841,171L840,173L838,174L836,175L834,175L833,176L831,175L830,174L830,172L832,168Z",
    "cx": 835.6,
    "cy": 171.2,
    "area": 75,
    "isPrimary": false
  },
  {
    "id": 135,
    "country": "Ireland",
    "d": "M404,131L405,132L405,137L402,139L400,139L398,140L397,138L397,135L400,132L403,132L404,131Z",
    "cx": 400.7,
    "cy": 136.4,
    "area": 64,
    "isPrimary": true
  },
  {
    "id": 136,
    "country": "Philippines",
    "d": "M816,296L819,296L821,298L821,302L819,304L819,305L818,305L817,306L816,305L816,303L812,300L814,298L815,298L816,296Z",
    "cx": 818.2,
    "cy": 300.8,
    "area": 66,
    "isPrimary": true
  },
  {
    "id": 137,
    "country": "Philippines",
    "d": "M791,305L794,305L795,307L798,309L798,311L797,311L795,313L794,312L788,312L787,311L789,310L791,305Z",
    "cx": 792.8,
    "cy": 309.1,
    "area": 65,
    "isPrimary": false
  },
  {
    "id": 138,
    "country": "Finland",
    "d": "M480,80L491,80L488,81L486,83L485,85L483,84L482,85L479,85L476,82L478,82L480,80Z",
    "cx": 483.4,
    "cy": 81.8,
    "area": 60,
    "isPrimary": false
  },
  {
    "id": 139,
    "country": "Sierra Leone",
    "d": "M379,292L381,292L383,294L383,297L384,299L382,301L381,302L381,301L377,297L377,295L379,292Z",
    "cx": 380.2,
    "cy": 296.6,
    "area": 55,
    "isPrimary": true
  },
  {
    "id": 140,
    "country": "Azerbaijan",
    "d": "M541,172L545,172L548,174L552,174L555,176L554,178L550,178L549,179L547,177L544,177L541,173L541,172Z",
    "cx": 547.8,
    "cy": 175.3,
    "area": 68,
    "isPrimary": false
  },
  {
    "id": 141,
    "country": "United States of America",
    "d": "M74,115L76,116L76,121L75,122L75,124L77,127L75,129L73,129L73,124L69,117L71,117L74,115Z",
    "cx": 73.9,
    "cy": 121.4,
    "area": 72,
    "isPrimary": false
  },
  {
    "id": 142,
    "country": "Canada",
    "d": "M206,71L212,71L209,77L204,77L202,75L206,71Z",
    "cx": 207.3,
    "cy": 73.4,
    "area": 53,
    "isPrimary": false
  },
  {
    "id": 143,
    "country": "Philippines",
    "d": "M801,263L802,263L804,265L804,269L803,270L803,273L802,275L800,274L800,264L801,263Z",
    "cx": 801.7,
    "cy": 268.5,
    "area": 52,
    "isPrimary": false
  },
  {
    "id": 144,
    "country": "United Arab Emirates",
    "d": "M592,237L594,238L590,246L589,245L584,244L582,243L582,241L588,241L590,240L592,238L592,237Z",
    "cx": 588.5,
    "cy": 242.0,
    "area": 62,
    "isPrimary": true
  },
  {
    "id": 145,
    "country": "Canada",
    "d": "M249,52L254,52L254,53L252,54L250,57L248,58L246,57L243,57L241,56L241,54L245,54L249,52Z",
    "cx": 246.8,
    "cy": 54.6,
    "area": 60,
    "isPrimary": false
  },
  {
    "id": 146,
    "country": "Croatia",
    "d": "M469,165L475,165L477,169L476,170L474,172L470,170L467,167L469,165Z",
    "cx": 472.5,
    "cy": 168.1,
    "area": 55,
    "isPrimary": true
  },
  {
    "id": 147,
    "country": "Mexico",
    "d": "M64,210L68,210L70,211L70,212L68,213L65,216L65,220L66,221L66,223L65,224L64,223L64,216L63,215L63,211L64,210Z",
    "cx": 65.4,
    "cy": 214.5,
    "area": 57,
    "isPrimary": false
  },
  {
    "id": 148,
    "country": "Indonesia",
    "d": "M803,332L807,332L809,333L809,336L808,336L804,340L805,341L803,343L802,343L801,341L801,336L803,332Z",
    "cx": 803.9,
    "cy": 336.0,
    "area": 69,
    "isPrimary": false
  },
  {
    "id": 149,
    "country": "Sri Lanka",
    "d": "M675,296L676,296L679,300L679,305L678,305L677,306L675,304L675,300L674,299L675,298L675,296Z",
    "cx": 676.6,
    "cy": 301.3,
    "area": 43,
    "isPrimary": true
  },
  {
    "id": 150,
    "country": "Switzerland",
    "d": "M444,156L448,156L452,158L447,161L445,160L443,161L441,161L440,160L441,158L444,156Z",
    "cx": 445.8,
    "cy": 158.4,
    "area": 53,
    "isPrimary": true
  },
  {
    "id": 151,
    "country": "Mexico",
    "d": "M66,224L68,225L70,229L70,233L71,234L70,236L70,235L66,231L65,229L65,226L66,224Z",
    "cx": 67.7,
    "cy": 228.8,
    "area": 48,
    "isPrimary": false
  },
  {
    "id": 152,
    "country": "Slovakia",
    "d": "M474,150L477,150L478,151L479,150L482,150L484,152L483,153L480,152L478,152L476,154L474,155L472,155L470,153L474,150Z",
    "cx": 476.1,
    "cy": 152.1,
    "area": 52,
    "isPrimary": false
  },
  {
    "id": 153,
    "country": "Uruguay",
    "d": "M220,512L221,512L224,516L226,516L227,517L234,517L232,519L227,519L226,520L224,520L220,512Z",
    "cx": 225.5,
    "cy": 516.9,
    "area": 51,
    "isPrimary": false
  },
  {
    "id": 154,
    "country": "Estonia",
    "d": "M489,114L490,114L492,116L495,116L495,121L494,121L490,119L488,119L488,115L489,114Z",
    "cx": 491.8,
    "cy": 117.9,
    "area": 46,
    "isPrimary": true
  },
  {
    "id": 155,
    "country": "Togo",
    "d": "M420,290L422,293L422,303L423,304L423,305L422,305L420,303L420,300L421,299L420,298L420,294L419,293L420,292L419,291L420,290Z",
    "cx": 421.2,
    "cy": 297.8,
    "area": 44,
    "isPrimary": true
  },
  {
    "id": 156,
    "country": "Canada",
    "d": "M221,94L222,94L223,96L223,98L222,99L217,99L216,100L213,99L217,95L220,95L221,94Z",
    "cx": 218.9,
    "cy": 97.5,
    "area": 47,
    "isPrimary": false
  },
  {
    "id": 157,
    "country": "Georgia",
    "d": "M528,159L529,159L530,161L528,163L528,164L527,165L523,165L523,164L521,162L524,160L527,160L528,159Z",
    "cx": 525.5,
    "cy": 161.8,
    "area": 44,
    "isPrimary": true
  },
  {
    "id": 158,
    "country": "Malaysia",
    "d": "M734,292L739,300L739,304L738,303L736,302L736,300L734,297L734,292Z",
    "cx": 736.0,
    "cy": 298.4,
    "area": 39,
    "isPrimary": false
  },
  {
    "id": 159,
    "country": "Indonesia",
    "d": "M842,332L846,332L847,333L847,336L846,336L844,337L842,335L841,335L840,334L842,332Z",
    "cx": 844.4,
    "cy": 333.6,
    "area": 33,
    "isPrimary": false
  },
  {
    "id": 160,
    "country": "Canada",
    "d": "M182,62L185,64L190,65L191,67L188,67L181,67L180,66L182,65L181,63L182,62Z",
    "cx": 185.9,
    "cy": 65.5,
    "area": 43,
    "isPrimary": false
  },
  {
    "id": 161,
    "country": "Croatia",
    "d": "M467,160L473,163L475,163L475,164L471,164L469,164L467,166L465,166L464,165L464,163L467,160Z",
    "cx": 468.7,
    "cy": 163.3,
    "area": 47,
    "isPrimary": false
  },
  {
    "id": 162,
    "country": "Albania",
    "d": "M483,175L486,175L488,177L485,179L483,180L481,178L481,177L483,175Z",
    "cx": 484.2,
    "cy": 177.3,
    "area": 31,
    "isPrimary": true
  },
  {
    "id": 163,
    "country": "Bhutan",
    "d": "M698,226L700,227L702,227L703,228L702,230L699,231L696,231L694,229L695,229L698,226Z",
    "cx": 699.3,
    "cy": 228.6,
    "area": 39,
    "isPrimary": true
  },
  {
    "id": 164,
    "country": "Costa Rica",
    "d": "M146,288L151,290L151,291L154,294L153,296L152,296L147,292L146,290L146,288Z",
    "cx": 149.5,
    "cy": 291.9,
    "area": 41,
    "isPrimary": true
  },
  {
    "id": 165,
    "country": "Canada",
    "d": "M242,63L247,63L248,64L252,64L254,65L253,66L251,66L250,67L243,67L242,66L239,66L242,63Z",
    "cx": 247.1,
    "cy": 66.3,
    "area": 56,
    "isPrimary": false
  },
  {
    "id": 166,
    "country": "Denmark",
    "d": "M448,124L449,124L449,127L447,129L447,130L446,130L446,126L448,124Z",
    "cx": 447.5,
    "cy": 126.2,
    "area": 20,
    "isPrimary": false
  },
  {
    "id": 167,
    "country": "Azerbaijan",
    "d": "M550,179L554,179L554,181L556,183L556,184L555,185L551,183L549,180L550,179Z",
    "cx": 552.3,
    "cy": 181.4,
    "area": 33,
    "isPrimary": false
  },
  {
    "id": 168,
    "country": "Republic of Moldova",
    "d": "M500,154L503,155L506,159L506,161L505,162L503,162L502,161L502,158L499,155L500,154Z",
    "cx": 502.6,
    "cy": 157.6,
    "area": 38,
    "isPrimary": true
  },
  {
    "id": 169,
    "country": "Panama",
    "d": "M155,295L158,297L161,296L162,297L161,299L160,299L157,299L153,297L155,295Z",
    "cx": 158.1,
    "cy": 297.5,
    "area": 29,
    "isPrimary": true
  },
  {
    "id": 170,
    "country": "Indonesia",
    "d": "M808,337L809,337L809,339L810,340L810,344L808,345L806,343L805,343L806,341L805,340L808,337Z",
    "cx": 808.3,
    "cy": 341.1,
    "area": 38,
    "isPrimary": false
  },
  {
    "id": 171,
    "country": "Netherlands",
    "d": "M438,137L440,137L441,139L439,140L437,143L436,142L433,142L433,141L434,141L438,137Z",
    "cx": 437.5,
    "cy": 139.8,
    "area": 32,
    "isPrimary": true
  },
  {
    "id": 172,
    "country": "Albania",
    "d": "M479,175L480,176L480,178L482,180L482,181L480,183L480,181L478,179L478,176L479,175Z",
    "cx": 479.8,
    "cy": 179.1,
    "area": 24,
    "isPrimary": false
  },
  {
    "id": 173,
    "country": "Dominican Republic",
    "d": "M191,258L196,258L198,260L196,261L193,261L191,262L190,261L191,258Z",
    "cx": 194.8,
    "cy": 259.9,
    "area": 32,
    "isPrimary": true
  },
  {
    "id": 174,
    "country": "Canada",
    "d": "M223,68L225,68L225,70L226,72L224,73L222,73L218,73L218,72L219,72L223,68Z",
    "cx": 222.0,
    "cy": 71.5,
    "area": 35,
    "isPrimary": false
  },
  {
    "id": 175,
    "country": "Netherlands",
    "d": "M432,143L436,143L439,146L438,148L437,147L436,148L434,146L433,146L432,145L432,143Z",
    "cx": 435.4,
    "cy": 145.2,
    "area": 31,
    "isPrimary": false
  },
  {
    "id": 176,
    "country": "Lesotho",
    "d": "M506,433L508,434L508,436L505,438L504,438L503,436L506,433Z",
    "cx": 505.8,
    "cy": 435.5,
    "area": 24,
    "isPrimary": true
  }
];

export const WIKIPEDIA_US_STATES_DATA = [
  {
    "code": "AK",
    "name": "Alaska",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 0,
    "gridY": 0
  },
  {
    "code": "CO",
    "name": "Colorado",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 3,
    "gridY": 3
  },
  {
    "code": "DC",
    "name": "Washington, D.C.",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 9,
    "gridY": 4
  },
  {
    "code": "MD",
    "name": "Maryland",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "Protected throughout pregnancy",
    "gridX": 9,
    "gridY": 3
  },
  {
    "code": "MI",
    "name": "Michigan",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "No statutory gestational limit",
    "gridX": 7,
    "gridY": 2
  },
  {
    "code": "MN",
    "name": "Minnesota",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 5,
    "gridY": 1
  },
  {
    "code": "NJ",
    "name": "New Jersey",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 10,
    "gridY": 2
  },
  {
    "code": "NM",
    "name": "New Mexico",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 3,
    "gridY": 4
  },
  {
    "code": "OR",
    "name": "Oregon",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 1,
    "gridY": 2
  },
  {
    "code": "VT",
    "name": "Vermont",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "No gestational limit",
    "gridX": 10,
    "gridY": 0
  },
  {
    "code": "CA",
    "name": "California",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 1,
    "gridY": 3
  },
  {
    "code": "CT",
    "name": "Connecticut",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 11,
    "gridY": 2
  },
  {
    "code": "DE",
    "name": "Delaware",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 10,
    "gridY": 3
  },
  {
    "code": "HI",
    "name": "Hawaii",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 0,
    "gridY": 6
  },
  {
    "code": "IL",
    "name": "Illinois",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 6,
    "gridY": 2
  },
  {
    "code": "ME",
    "name": "Maine",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability ( and later when medically necessary)",
    "gridX": 11,
    "gridY": 0
  },
  {
    "code": "MA",
    "name": "Massachusetts",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 11,
    "gridY": 1
  },
  {
    "code": "MT",
    "name": "Montana",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 3,
    "gridY": 1
  },
  {
    "code": "NV",
    "name": "Nevada",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 2,
    "gridY": 3
  },
  {
    "code": "NH",
    "name": "New Hampshire",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 10,
    "gridY": 1
  },
  {
    "code": "NY",
    "name": "New York",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP (or fetal viability)",
    "gridX": 9,
    "gridY": 1
  },
  {
    "code": "OH",
    "name": "Ohio",
    "level": 2,
    "status": "Legal before fetal viability (Constitutional right)",
    "gestationalLimit": "Fetal viability (~22 to 24 weeks)",
    "gridX": 8,
    "gridY": 2
  },
  {
    "code": "PA",
    "name": "Pennsylvania",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 9,
    "gridY": 2
  },
  {
    "code": "RI",
    "name": "Rhode Island",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 11,
    "gridY": 3
  },
  {
    "code": "VA",
    "name": "Virginia",
    "level": 2,
    "status": "Legal through second trimester (~26 weeks)",
    "gestationalLimit": "End of second trimester",
    "gridX": 8,
    "gridY": 4
  },
  {
    "code": "WA",
    "name": "Washington",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 1,
    "gridY": 1
  },
  {
    "code": "AZ",
    "name": "Arizona",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 2,
    "gridY": 4
  },
  {
    "code": "MO",
    "name": "Missouri",
    "level": 2,
    "status": "Legal before fetal viability (Constitutional amendment)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 6,
    "gridY": 3
  },
  {
    "code": "WY",
    "name": "Wyoming",
    "level": 2,
    "status": "Legal before fetal viability (Bans blocked by court)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 3,
    "gridY": 2
  },
  {
    "code": "KS",
    "name": "Kansas",
    "level": 3,
    "status": "Legal through 22nd week LMP (5 months)",
    "gestationalLimit": "22 weeks LMP",
    "gridX": 4,
    "gridY": 3
  },
  {
    "code": "WI",
    "name": "Wisconsin",
    "level": 3,
    "status": "Legal through 22nd week LMP (5 months)",
    "gestationalLimit": "22 weeks LMP",
    "gridX": 6,
    "gridY": 1
  },
  {
    "code": "UT",
    "name": "Utah",
    "level": 3,
    "status": "Legal through 18th week LMP",
    "gestationalLimit": "18 weeks LMP",
    "gridX": 2,
    "gridY": 2
  },
  {
    "code": "NE",
    "name": "Nebraska",
    "level": 4,
    "status": "Legal through 12th week LMP",
    "gestationalLimit": "12 weeks LMP",
    "gridX": 4,
    "gridY": 2
  },
  {
    "code": "NC",
    "name": "North Carolina",
    "level": 4,
    "status": "Legal through 12th week LMP",
    "gestationalLimit": "12 weeks LMP",
    "gridX": 8,
    "gridY": 5
  },
  {
    "code": "FL",
    "name": "Florida",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 9,
    "gridY": 7
  },
  {
    "code": "GA",
    "name": "Georgia",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 8,
    "gridY": 6
  },
  {
    "code": "IA",
    "name": "Iowa",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 5,
    "gridY": 2
  },
  {
    "code": "SC",
    "name": "South Carolina",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 9,
    "gridY": 5
  },
  {
    "code": "ND",
    "name": "North Dakota",
    "level": 8,
    "status": "Heavily restricted / 6-week and life/health exceptions under court review",
    "gestationalLimit": "6 weeks LMP / Restricted",
    "gridX": 4,
    "gridY": 1
  },
  {
    "code": "AL",
    "name": "Alabama",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/grave health exception)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 6
  },
  {
    "code": "AR",
    "name": "Arkansas",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 5,
    "gridY": 5
  },
  {
    "code": "ID",
    "name": "Idaho",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/rape exceptions)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 2,
    "gridY": 1
  },
  {
    "code": "IN",
    "name": "Indiana",
    "level": 9,
    "status": "Illegal (Near-total ban with limited life, health, rape, or lethal fetal exceptions)",
    "gestationalLimit": "Banned (narrow exceptions)",
    "gridX": 7,
    "gridY": 3
  },
  {
    "code": "KY",
    "name": "Kentucky",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 4
  },
  {
    "code": "LA",
    "name": "Louisiana",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/medically futile exceptions)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 5,
    "gridY": 6
  },
  {
    "code": "MS",
    "name": "Mississippi",
    "level": 10,
    "status": "Illegal (Total ban except to save life or reported rape)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 6,
    "gridY": 6
  },
  {
    "code": "OK",
    "name": "Oklahoma",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 4
  },
  {
    "code": "SD",
    "name": "South Dakota",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 0
  },
  {
    "code": "TN",
    "name": "Tennessee",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 5
  },
  {
    "code": "TX",
    "name": "Texas",
    "level": 10,
    "status": "Illegal (Total ban except narrow life-saving medical emergency)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 5
  },
  {
    "code": "WV",
    "name": "West Virginia",
    "level": 9,
    "status": "Illegal (Near-total ban with narrow medical emergency and early rape exceptions)",
    "gestationalLimit": "Banned (narrow exceptions)",
    "gridX": 8,
    "gridY": 3
  }
];

export const WIKIPEDIA_CANADA_PROVINCES_DATA = [
  {
    "code": "BC",
    "name": "British Columbia",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks and 6 days (~25 weeks)",
    "gestationalLimit": "First 25 weeks (Legal at all stages)",
    "gridX": 1,
    "gridY": 2
  },
  {
    "code": "ON",
    "name": "Ontario",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks",
    "gestationalLimit": "First 24 weeks (Legal at all stages)",
    "gridX": 5,
    "gridY": 2
  },
  {
    "code": "QC",
    "name": "Quebec",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks (and later in specialized centers)",
    "gestationalLimit": "First 24 weeks (Legal at all stages)",
    "gridX": 6,
    "gridY": 2
  },
  {
    "code": "AB",
    "name": "Alberta",
    "level": 2,
    "status": "Legal at all stages; available on request up to 20 weeks",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 2,
    "gridY": 2
  },
  {
    "code": "NT",
    "name": "Northwest Territories",
    "level": 2,
    "status": "Legal at all stages; available up to 19 to 20 weeks",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 2,
    "gridY": 1
  },
  {
    "code": "NU",
    "name": "Nunavut",
    "level": 2,
    "status": "Legal at all stages; available up to 19 to 20 weeks (and via regional referral)",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 4,
    "gridY": 1
  },
  {
    "code": "SK",
    "name": "Saskatchewan",
    "level": 2,
    "status": "Legal at all stages; available up to 19 weeks in province",
    "gestationalLimit": "First 19 weeks (Legal at all stages)",
    "gridX": 3,
    "gridY": 2
  },
  {
    "code": "MB",
    "name": "Manitoba",
    "level": 3,
    "status": "Legal at all stages; available up to 16 weeks in province (later by referral)",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 4,
    "gridY": 2
  },
  {
    "code": "NB",
    "name": "New Brunswick",
    "level": 3,
    "status": "Legal at all stages; available up to 16 weeks in province",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 7,
    "gridY": 2
  },
  {
    "code": "NS",
    "name": "Nova Scotia",
    "level": 3,
    "status": "Legal at all stages; available up to 16 weeks in province",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 8,
    "gridY": 2
  },
  {
    "code": "NL",
    "name": "Newfoundland and Labrador",
    "level": 3,
    "status": "Legal at all stages; available up to 15 to 16 weeks in province",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 8,
    "gridY": 1
  },
  {
    "code": "YT",
    "name": "Yukon",
    "level": 3,
    "status": "Legal at all stages; available up to 13 weeks locally (and up to 25 weeks in BC)",
    "gestationalLimit": "First 13 weeks locally",
    "gridX": 1,
    "gridY": 1
  },
  {
    "code": "PE",
    "name": "Prince Edward Island",
    "level": 3,
    "status": "Legal at all stages; available up to 12 weeks locally (and later via regional partner clinics)",
    "gestationalLimit": "First 12 weeks locally",
    "gridX": 8,
    "gridY": 3
  }
];

export const WIKIPEDIA_AUSTRALIA_STATES_DATA = [
  {
    "code": "ACT",
    "name": "Australian Capital Territory",
    "level": 1,
    "status": "Legal at any stage if provided by a medical doctor (Free for ACT residents)",
    "gestationalLimit": "No gestational limit (Legal at any stage)",
    "gridX": 4,
    "gridY": 3
  },
  {
    "code": "VIC",
    "name": "Victoria",
    "level": 2,
    "status": "Available on request for the first 24 weeks (5.5 months); beyond 24 weeks with two doctors' approval",
    "gestationalLimit": "First 24 weeks (5.5 months)",
    "gridX": 3,
    "gridY": 4
  },
  {
    "code": "NT",
    "name": "Northern Territory",
    "level": 2,
    "status": "Available on request for the first 24 weeks (5.5 months); beyond 24 weeks with two doctors' approval",
    "gestationalLimit": "First 24 weeks (5.5 months)",
    "gridX": 2,
    "gridY": 1
  },
  {
    "code": "WA",
    "name": "Western Australia",
    "level": 2,
    "status": "Available on request for the first 23 weeks (5.5 months); beyond 23 weeks with two doctors' approval",
    "gestationalLimit": "First 23 weeks (5.5 months)",
    "gridX": 1,
    "gridY": 2
  },
  {
    "code": "SA",
    "name": "South Australia",
    "level": 2,
    "status": "Available on request for the first 22 weeks and 6 days (~23 weeks); later with two doctors' approval",
    "gestationalLimit": "First 23 weeks (5.5 months)",
    "gridX": 2,
    "gridY": 3
  },
  {
    "code": "NSW",
    "name": "New South Wales",
    "level": 2,
    "status": "Available on request for the first 22 weeks (5 months); beyond 22 weeks with two doctors' approval",
    "gestationalLimit": "First 22 weeks (5 months)",
    "gridX": 4,
    "gridY": 2
  },
  {
    "code": "QLD",
    "name": "Queensland",
    "level": 2,
    "status": "Available on request for the first 22 weeks (5 months); beyond 22 weeks with two doctors' approval",
    "gestationalLimit": "First 22 weeks (5 months)",
    "gridX": 4,
    "gridY": 1
  },
  {
    "code": "TAS",
    "name": "Tasmania",
    "level": 3,
    "status": "Available on request for the first 16 weeks (4 months); beyond 16 weeks with two doctors' approval",
    "gestationalLimit": "First 16 weeks (4 months)",
    "gridX": 3,
    "gridY": 5
  }
];

export const WIKIPEDIA_EUROPE_TERM_LIMITS_DATA = [
  {
    "code": "NL",
    "name": "Netherlands",
    "level": 2,
    "status": "Legal on request for the first 24 weeks",
    "gestationalLimit": "24 weeks"
  },
  {
    "code": "GB",
    "name": "Great Britain (England, Scotland, Wales)",
    "level": 2,
    "status": "Available through 24 weeks on broad health & socio-economic grounds",
    "gestationalLimit": "24 weeks"
  },
  {
    "code": "IS",
    "name": "Iceland",
    "level": 2,
    "status": "Legal on request for the first 22 weeks",
    "gestationalLimit": "22 weeks"
  },
  {
    "code": "SE",
    "name": "Sweden",
    "level": 2,
    "status": "Legal on request for the first 18 weeks (and up to 22 weeks with approval)",
    "gestationalLimit": "18 weeks"
  },
  {
    "code": "DK",
    "name": "Denmark",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (expanding to 18 weeks)",
    "gestationalLimit": "12 to 18 weeks"
  },
  {
    "code": "FR",
    "name": "France",
    "level": 3,
    "status": "Constitutional right; legal on request for the first 14 weeks (16 weeks LMP)",
    "gestationalLimit": "14 weeks (16 wks LMP)"
  },
  {
    "code": "ES",
    "name": "Spain",
    "level": 3,
    "status": "Legal on request for the first 14 weeks (and up to 22 weeks for health/fetal risk)",
    "gestationalLimit": "14 weeks"
  },
  {
    "code": "RO",
    "name": "Romania",
    "level": 3,
    "status": "Legal on request for the first 14 weeks",
    "gestationalLimit": "14 weeks"
  },
  {
    "code": "BE",
    "name": "Belgium",
    "level": 3,
    "status": "Legal on request for the first 12 weeks from conception (14 weeks LMP)",
    "gestationalLimit": "12 weeks (14 wks LMP)"
  },
  {
    "code": "DE",
    "name": "Germany",
    "level": 3,
    "status": "Legal on request for the first 12 weeks from conception (14 weeks LMP) with counseling",
    "gestationalLimit": "12 weeks (14 wks LMP)"
  },
  {
    "code": "LU",
    "name": "Luxembourg",
    "level": 3,
    "status": "Legal on request for the first 12 weeks from conception (14 weeks LMP)",
    "gestationalLimit": "12 weeks (14 wks LMP)"
  },
  {
    "code": "AT",
    "name": "Austria",
    "level": 3,
    "status": "Legal on request during the first 3 months (13 to 16 weeks LMP)",
    "gestationalLimit": "3 months (~13 to 16 wks)"
  },
  {
    "code": "IT",
    "name": "Italy",
    "level": 3,
    "status": "Legal on request during the first 90 days (~13 weeks LMP)",
    "gestationalLimit": "90 days (~13 weeks)"
  },
  {
    "code": "IE",
    "name": "Ireland",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "NO",
    "name": "Norway",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (expanding to 18 weeks)",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "FI",
    "name": "Finland",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (since 2023 reform) and up to 20 to 24 weeks on social/medical grounds",
    "gestationalLimit": "12 weeks (20-24 wks broad grounds)"
  },
  {
    "code": "CH",
    "name": "Switzerland",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "GR",
    "name": "Greece",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "CZ",
    "name": "Czechia",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "SK",
    "name": "Slovakia",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "HU",
    "name": "Hungary",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "BG",
    "name": "Bulgaria",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "AL",
    "name": "Albania",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "MK",
    "name": "North Macedonia",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "MD",
    "name": "Moldova",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (up to 22 weeks on broad social/medical grounds)",
    "gestationalLimit": "12 weeks (22 wks broad)"
  },
  {
    "code": "UA",
    "name": "Ukraine",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (up to 22 weeks on broad grounds)",
    "gestationalLimit": "12 weeks (22 wks broad)"
  },
  {
    "code": "BY",
    "name": "Belarus",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (up to 22 weeks on social grounds)",
    "gestationalLimit": "12 weeks (22 wks social)"
  },
  {
    "code": "RU",
    "name": "Russia",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (up to 22 weeks for rape)",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "LV",
    "name": "Latvia",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "LT",
    "name": "Lithuania",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "CY",
    "name": "Cyprus",
    "level": 3,
    "status": "Legal on request for the first 12 weeks (19 weeks for rape)",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "SM",
    "name": "San Marino",
    "level": 3,
    "status": "Legal on request for the first 12 weeks",
    "gestationalLimit": "12 weeks"
  },
  {
    "code": "EE",
    "name": "Estonia",
    "level": 3,
    "status": "Legal on request for the first 11 weeks (up to 21 weeks for medical/age reasons)",
    "gestationalLimit": "11 weeks"
  },
  {
    "code": "PT",
    "name": "Portugal",
    "level": 3,
    "status": "Legal on request for the first 10 weeks",
    "gestationalLimit": "10 weeks"
  },
  {
    "code": "SI",
    "name": "Slovenia",
    "level": 3,
    "status": "Legal on request for the first 10 weeks",
    "gestationalLimit": "10 weeks"
  },
  {
    "code": "HR",
    "name": "Croatia",
    "level": 3,
    "status": "Legal on request for the first 10 weeks from conception",
    "gestationalLimit": "10 weeks"
  },
  {
    "code": "BA",
    "name": "Bosnia and Herzegovina",
    "level": 3,
    "status": "Legal on request for the first 10 weeks",
    "gestationalLimit": "10 weeks"
  },
  {
    "code": "RS",
    "name": "Serbia",
    "level": 3,
    "status": "Legal on request for the first 10 weeks",
    "gestationalLimit": "10 weeks"
  },
  {
    "code": "ME",
    "name": "Montenegro",
    "level": 3,
    "status": "Legal on request for the first 10 weeks",
    "gestationalLimit": "10 weeks"
  },
  {
    "code": "TR",
    "name": "T\u00fcrkiye",
    "level": 3,
    "status": "Legal on request for the first 10 weeks",
    "gestationalLimit": "10 weeks"
  },
  {
    "code": "MC",
    "name": "Monaco",
    "level": 7,
    "status": "Restricted: Permitted only for risk to life/health, rape, or severe fetal abnormality",
    "gestationalLimit": "Restricted (Specific grounds)"
  },
  {
    "code": "PL",
    "name": "Poland",
    "level": 8,
    "status": "Heavily restricted: Permitted only for risk to life/health or pregnancy from rape/incest",
    "gestationalLimit": "Restricted (Life/Health/Rape)"
  },
  {
    "code": "MT",
    "name": "Malta",
    "level": 10,
    "status": "Illegal except strictly when the woman's life is at immediate risk",
    "gestationalLimit": "Prohibited (Life threat only)"
  },
  {
    "code": "AD",
    "name": "Andorra",
    "level": 10,
    "status": "Illegal under all circumstances",
    "gestationalLimit": "Prohibited (Total ban)"
  }
];

export const US_STATE_SVG_POLYGONS = [
  {
    "code": "AK",
    "name": "Alaska",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 0,
    "gridY": 0,
    "d": "M67,79L76,79L77,80L81,80L82,81L89,81L90,82L94,82L95,83L99,83L97,85L96,85L91,90L90,90L86,94L85,94L80,99L79,99L75,103L74,103L70,107L69,107L65,111L66,112L66,113L65,113L64,112L61,112L60,111L54,111L53,110L48,110L47,111L44,111L40,114L34,114L33,113L32,113L31,114L29,114L24,116L22,118L20,118L19,119L16,119L15,120L11,117L9,117L8,116L7,116L5,114L5,113L6,112L6,110L8,108L10,108L11,107L14,107L16,105L18,105L19,104L21,104L22,103L25,103L26,102L26,100L24,98L23,98L22,97L22,96L25,94L35,94L38,91L38,87L40,85L46,85L47,84L52,83L53,82L54,82L55,81L57,81L58,80L66,80L67,79Z",
    "cx": 51.7,
    "cy": 98.0,
    "area": 1937
  },
  {
    "code": "CO",
    "name": "Colorado",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 3,
    "gridY": 3,
    "d": "M103,183L105,183L106,184L114,184L115,185L124,185L124,191L123,192L123,197L122,197L116,197L115,196L106,196L105,195L101,195L101,192L102,191L102,186L103,185L103,183Z",
    "cx": 112.7,
    "cy": 190.3,
    "area": 293
  },
  {
    "code": "DC",
    "name": "Washington, D.C.",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 9,
    "gridY": 4,
    "d": "M204.1,187.2L208.1,187.2L208.1,190.8L204.1,190.8Z",
    "cx": 206.1,
    "cy": 189.0,
    "area": 16
  },
  {
    "code": "MD",
    "name": "Maryland",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "Protected throughout pregnancy",
    "gridX": 9,
    "gridY": 3,
    "d": "M204.4,185.8L208.4,185.8L208.4,189.4L204.4,189.4Z",
    "cx": 206.4,
    "cy": 187.6,
    "area": 16
  },
  {
    "code": "MI",
    "name": "Michigan",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "No statutory gestational limit",
    "gridX": 7,
    "gridY": 2,
    "d": "M175,163L176,164L179,165L179,168L181,170L182,170L182,171L180,173L180,175L181,176L182,176L183,177L186,175L188,175L189,176L189,178L186,181L184,181L183,181L182,182L173,182L172,181L172,177L171,176L171,175L172,174L172,171L174,168L174,164L175,163Z M166,162L168,162L169,163L169,164L167,166L167,168L166,169L165,168L163,168L162,167L161,167L161,166L162,165L163,165L166,162Z",
    "cx": 178.3,
    "cy": 174.8,
    "area": 252
  },
  {
    "code": "MN",
    "name": "Minnesota",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 5,
    "gridY": 1,
    "d": "M142,157L146,157L147,158L150,158L151,159L154,159L155,160L162,160L165,162L163,164L162,164L161,165L158,165L155,167L155,169L153,171L154,172L153,173L154,174L158,177L143,177L143,165L142,164L142,157Z",
    "cx": 150.4,
    "cy": 166.6,
    "area": 316
  },
  {
    "code": "NJ",
    "name": "New Jersey",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 10,
    "gridY": 2,
    "d": "M210.0,180.7L214.0,180.7L214.0,184.3L210.0,184.3Z",
    "cx": 212.0,
    "cy": 182.5,
    "area": 16
  },
  {
    "code": "NM",
    "name": "New Mexico",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 3,
    "gridY": 4,
    "d": "M101,196L105,196L106,197L115,197L116,198L119,198L119,202L118,203L118,213L114,213L113,212L106,212L105,213L105,215L100,215L99,216L98,215L98,209L99,208L99,203L100,202L100,197L101,196Z",
    "cx": 108.1,
    "cy": 205.3,
    "area": 355
  },
  {
    "code": "OR",
    "name": "Oregon",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 1,
    "gridY": 2,
    "d": "M68,162L78,162L79,163L83,163L84,164L84,165L81,169L81,171L80,172L79,175L77,175L76,174L72,174L71,173L67,173L66,172L63,172L62,171L63,171L64,170L65,167L68,164L68,162Z",
    "cx": 73.7,
    "cy": 168.0,
    "area": 215
  },
  {
    "code": "VT",
    "name": "Vermont",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "No gestational limit",
    "gridX": 10,
    "gridY": 0,
    "d": "M215,165L216,165L216,170L214,172L214,173L213,172L211,166L214,166L215,165Z",
    "cx": 213.9,
    "cy": 168.4,
    "area": 35
  },
  {
    "code": "CA",
    "name": "California",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 1,
    "gridY": 3,
    "d": "M61,172L62,172L63,173L66,173L67,174L69,174L68,175L68,177L66,180L66,184L72,190L72,191L75,194L75,195L79,199L79,200L80,201L77,205L78,206L76,206L75,207L75,209L72,209L62,209L62,207L58,203L57,203L55,200L55,195L56,194L56,193L55,192L56,191L55,190L55,187L54,186L54,184L55,183L56,180L58,178L58,177L61,172Z",
    "cx": 65.0,
    "cy": 193.3,
    "area": 609
  },
  {
    "code": "CT",
    "name": "Connecticut",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 11,
    "gridY": 2,
    "d": "M213.8,176.5L217.8,176.5L217.8,180.1L213.8,180.1Z",
    "cx": 215.8,
    "cy": 178.3,
    "area": 16
  },
  {
    "code": "DE",
    "name": "Delaware",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 10,
    "gridY": 3,
    "d": "M209.8,186.0L213.8,186.0L213.8,189.6L209.8,189.6Z",
    "cx": 211.8,
    "cy": 187.8,
    "area": 16
  },
  {
    "code": "HI",
    "name": "Hawaii",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 0,
    "gridY": 6,
    "d": "M36,254L41,252L46,255L43,259L37,258Z",
    "cx": 41.0,
    "cy": 256.0,
    "area": 30
  },
  {
    "code": "IL",
    "name": "Illinois",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 6,
    "gridY": 2,
    "d": "M161,181L171,181L170,182L170,189L171,190L171,193L170,194L170,196L169,197L166,197L166,196L163,194L163,192L159,189L159,187L160,186L160,185L161,185L163,183L163,182L162,181L161,181Z",
    "cx": 165.8,
    "cy": 188.3,
    "area": 159
  },
  {
    "code": "ME",
    "name": "Maine",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability ( and later when medically necessary)",
    "gridX": 11,
    "gridY": 0,
    "d": "M224,157L226,157L228,159L227,162L229,164L226,166L224,166L223,167L222,167L221,168L219,168L219,167L217,165L221,162L221,161L224,157Z",
    "cx": 223.5,
    "cy": 162.9,
    "area": 85
  },
  {
    "code": "MA",
    "name": "Massachusetts",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 11,
    "gridY": 1,
    "d": "M216.6,172.8L220.6,172.8L220.6,176.4L216.6,176.4Z",
    "cx": 218.6,
    "cy": 174.6,
    "area": 16
  },
  {
    "code": "MT",
    "name": "Montana",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 3,
    "gridY": 1,
    "d": "M90,152L93,152L94,153L100,153L101,154L107,154L108,155L115,155L116,156L122,156L122,160L121,161L121,166L120,167L120,170L120,171L115,171L114,170L106,170L105,169L100,169L99,170L99,171L98,170L94,170L91,165L91,164L92,163L92,161L89,157L89,156L90,155L90,152Z",
    "cx": 105.6,
    "cy": 161.8,
    "area": 520
  },
  {
    "code": "NV",
    "name": "Nevada",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 2,
    "gridY": 3,
    "d": "M70,174L71,174L72,175L76,175L77,176L82,176L83,177L87,177L87,180L86,181L86,184L85,185L85,187L84,188L84,191L83,192L83,194L82,195L80,195L79,196L79,198L76,195L76,194L73,191L73,190L67,184L67,180L68,179L68,178L69,177L69,175L70,174Z",
    "cx": 77.2,
    "cy": 184.0,
    "area": 326
  },
  {
    "code": "NH",
    "name": "New Hampshire",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 10,
    "gridY": 1,
    "d": "M217,166L219,169L218,169L217,170L217,166Z",
    "cx": 217.6,
    "cy": 168.1,
    "area": 9
  },
  {
    "code": "NY",
    "name": "New York",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP (or fetal viability)",
    "gridX": 9,
    "gridY": 1,
    "d": "M206,166L210,166L210,167L211,168L211,170L213,173L213,175L211,177L206,177L205,178L201,178L200,178L199,179L195,179L194,178L193,175L194,175L198,172L200,172L201,171L201,170L204,167L205,167L206,166Z",
    "cx": 204.0,
    "cy": 173.3,
    "area": 182
  },
  {
    "code": "OH",
    "name": "Ohio",
    "level": 2,
    "status": "Legal before fetal viability (Constitutional right)",
    "gestationalLimit": "Fetal viability (~22 to 24 weeks)",
    "gridX": 8,
    "gridY": 2,
    "d": "M191,178L192,178L192,183L193,184L193,186L192,187L191,190L190,190L189,191L184,191L183,190L181,190L181,189L180,188L180,183L182,183L183,182L186,182L189,179L190,179L191,178Z",
    "cx": 186.8,
    "cy": 185.4,
    "area": 136
  },
  {
    "code": "PA",
    "name": "Pennsylvania",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 9,
    "gridY": 2,
    "d": "M193,178L195,180L199,180L200,179L204,179L203,179L200,182L200,183L194,187L194,184L193,183L193,178Z",
    "cx": 196.9,
    "cy": 181.9,
    "area": 57
  },
  {
    "code": "RI",
    "name": "Rhode Island",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 11,
    "gridY": 3,
    "d": "M215.6,174.5L219.6,174.5L219.6,178.1L215.6,178.1Z",
    "cx": 217.6,
    "cy": 176.3,
    "area": 16
  },
  {
    "code": "VA",
    "name": "Virginia",
    "level": 2,
    "status": "Legal through second trimester (~26 weeks)",
    "gestationalLimit": "End of second trimester",
    "gridX": 8,
    "gridY": 4,
    "d": "M190,195L191,195L191,196L190,197L187,198L186,198L190,195Z",
    "cx": 188.8,
    "cy": 196.6,
    "area": 13
  },
  {
    "code": "WA",
    "name": "Washington",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 1,
    "gridY": 1,
    "d": "M80,151L83,151L84,152L87,152L87,154L84,159L84,161L83,162L79,162L78,161L75,161L69,161L69,160L70,160L71,159L71,157L72,156L72,152L79,152L80,151Z",
    "cx": 78.5,
    "cy": 156.5,
    "area": 163
  },
  {
    "code": "AZ",
    "name": "Arizona",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 2,
    "gridY": 4,
    "d": "M84,194L89,194L90,195L96,195L97,196L100,196L99,197L99,202L98,203L98,208L97,209L97,215L94,214L92,212L86,212L85,211L80,211L79,210L76,209L76,207L78,207L79,206L78,205L81,201L80,200L80,196L82,196L84,194Z",
    "cx": 88.9,
    "cy": 203.6,
    "area": 370
  },
  {
    "code": "MO",
    "name": "Missouri",
    "level": 2,
    "status": "Legal before fetal viability (Constitutional amendment)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 6,
    "gridY": 3,
    "d": "M146,187L157,187L158,188L158,189L161,192L162,192L162,194L164,196L165,196L166,199L165,200L164,200L163,199L156,199L155,200L149,200L149,192L146,188L146,187Z",
    "cx": 155.3,
    "cy": 193.8,
    "area": 198
  },
  {
    "code": "WY",
    "name": "Wyoming",
    "level": 2,
    "status": "Legal before fetal viability (Bans blocked by court)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 3,
    "gridY": 2,
    "d": "M100,170L105,170L106,171L114,171L115,172L120,172L120,173L119,174L119,178L118,179L118,184L117,184L115,184L114,183L106,183L105,182L97,182L97,180L98,179L98,177L99,176L99,172L100,171L100,170Z",
    "cx": 108.6,
    "cy": 176.9,
    "area": 276
  },
  {
    "code": "KS",
    "name": "Kansas",
    "level": 3,
    "status": "Legal through 22nd week LMP (5 months)",
    "gestationalLimit": "22 weeks LMP",
    "gridX": 4,
    "gridY": 3,
    "d": "M89,151L156,151L158,153L161,153L162,154L163,154L165,156L166,156L168,159L169,159L170,160L173,160L173,161L173,163L170,163L168,161L165,161L162,159L155,159L154,158L151,158L150,157L147,157L146,156L131,156L130,155L129,156L127,156L126,155L116,155L115,154L108,154L107,153L101,153L100,152L94,152L93,151L89,151Z M125,188L128,188L129,189L146,189L148,192L148,198L146,198L138,198L137,197L136,198L135,198L134,197L124,197L124,192L125,191L125,188Z M203,167L200,170L200,171L198,171L194,174L193,174L192,175L192,176L193,177L191,177L190,178L190,177L190,176L189,175L192,172L192,171L193,170L199,170L203,167Z",
    "cx": 138.1,
    "cy": 154.3,
    "area": 704
  },
  {
    "code": "WI",
    "name": "Wisconsin",
    "level": 3,
    "status": "Legal through 22nd week LMP (5 months)",
    "gestationalLimit": "22 weeks LMP",
    "gridX": 6,
    "gridY": 1,
    "d": "M158,166L160,166L160,167L161,168L162,168L163,169L165,169L166,170L163,173L163,175L164,176L168,176L171,173L171,174L170,175L170,176L171,177L171,179L171,180L160,180L159,179L159,177L156,174L155,174L154,173L155,172L154,171L156,169L156,167L157,167L158,166Z",
    "cx": 162.1,
    "cy": 174.0,
    "area": 154
  },
  {
    "code": "UT",
    "name": "Utah",
    "level": 3,
    "status": "Legal through 18th week LMP",
    "gestationalLimit": "18 weeks LMP",
    "gridX": 2,
    "gridY": 2,
    "d": "M88,178L93,178L94,179L97,179L96,180L96,182L97,183L102,183L102,185L101,186L101,191L100,192L100,195L99,195L97,195L96,194L90,194L89,193L84,193L84,192L85,191L85,188L86,187L86,185L87,184L87,181L88,180L88,178Z",
    "cx": 93.1,
    "cy": 187.0,
    "area": 243
  },
  {
    "code": "NE",
    "name": "Nebraska",
    "level": 4,
    "status": "Legal through 12th week LMP",
    "gestationalLimit": "12 weeks LMP",
    "gridX": 4,
    "gridY": 2,
    "d": "M119,179L133,179L134,180L140,180L141,181L142,181L144,184L144,186L145,187L145,188L143,188L129,188L128,187L125,187L125,185L124,184L119,184L119,179Z",
    "cx": 132.0,
    "cy": 183.4,
    "area": 215
  },
  {
    "code": "NC",
    "name": "North Carolina",
    "level": 4,
    "status": "Legal through 12th week LMP",
    "gestationalLimit": "12 weeks LMP",
    "gridX": 8,
    "gridY": 5,
    "d": "M198.4,198.2L202.4,198.2L202.4,201.8L198.4,201.8Z",
    "cx": 200.4,
    "cy": 200.0,
    "area": 16
  },
  {
    "code": "FL",
    "name": "Florida",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 9,
    "gridY": 7,
    "d": "M189.1,219.4L193.1,219.4L193.1,223.0L189.1,223.0Z",
    "cx": 191.1,
    "cy": 221.2,
    "area": 16
  },
  {
    "code": "GA",
    "name": "Georgia",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 8,
    "gridY": 6,
    "d": "M180,204L181,204L182,204L181,204L180,205L180,204Z",
    "cx": 180.8,
    "cy": 204.2,
    "area": 4
  },
  {
    "code": "IA",
    "name": "Iowa",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 5,
    "gridY": 2,
    "d": "M143,178L158,178L158,179L161,182L162,182L162,183L159,185L159,186L158,187L157,186L145,186L145,184L143,181L143,178Z",
    "cx": 151.9,
    "cy": 182.0,
    "area": 153
  },
  {
    "code": "SC",
    "name": "South Carolina",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 9,
    "gridY": 5,
    "d": "M194.1,204.1L198.1,204.1L198.1,207.7L194.1,207.7Z",
    "cx": 196.1,
    "cy": 205.9,
    "area": 16
  },
  {
    "code": "ND",
    "name": "North Dakota",
    "level": 8,
    "status": "Heavily restricted / 6-week and life/health exceptions under court review",
    "gestationalLimit": "6 weeks LMP / Restricted",
    "gridX": 4,
    "gridY": 1,
    "d": "M123,156L126,156L127,157L129,157L130,156L131,157L141,157L141,164L142,165L142,169L140,169L131,169L130,168L121,168L121,167L122,166L122,161L123,160L123,156Z",
    "cx": 131.8,
    "cy": 162.8,
    "area": 259
  },
  {
    "code": "AL",
    "name": "Alabama",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/grave health exception)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 6,
    "d": "M177,204L179,204L179,205L180,206L179,206L178,207L176,207L171,212L171,205L176,205L177,204Z",
    "cx": 174.3,
    "cy": 207.0,
    "area": 45
  },
  {
    "code": "AR",
    "name": "Arkansas",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 5,
    "gridY": 5,
    "d": "M156,200L163,200L164,201L165,201L164,204L160,209L161,210L160,211L156,211L151,211L151,210L150,209L149,209L149,201L155,201L156,200Z",
    "cx": 156.2,
    "cy": 205.2,
    "area": 163
  },
  {
    "code": "ID",
    "name": "Idaho",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/rape exceptions)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 2,
    "gridY": 1,
    "d": "M88,152L89,152L89,155L88,156L88,157L91,161L91,163L90,164L90,165L91,166L92,169L94,171L98,171L98,176L97,177L97,178L94,178L93,177L92,177L88,177L87,176L83,176L82,175L80,175L80,174L82,171L82,169L85,165L84,162L85,161L85,159L88,154L88,152Z",
    "cx": 88.8,
    "cy": 169.0,
    "area": 235
  },
  {
    "code": "IN",
    "name": "Indiana",
    "level": 9,
    "status": "Illegal (Near-total ban with limited life, health, rape, or lethal fetal exceptions)",
    "gestationalLimit": "Banned (narrow exceptions)",
    "gridX": 7,
    "gridY": 3,
    "d": "M171,182L172,182L173,183L179,183L179,188L180,189L180,191L179,191L177,194L176,193L173,195L172,194L171,195L171,194L172,193L172,190L171,189L171,182Z",
    "cx": 175.0,
    "cy": 188.2,
    "area": 106
  },
  {
    "code": "KY",
    "name": "Kentucky",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 4,
    "d": "M181,191L183,191L184,192L188,192L189,195L188,195L185,198L175,198L172,198L171,199L167,199L167,198L169,198L172,195L173,196L176,194L177,195L179,193L179,192L180,192L181,191Z",
    "cx": 179.5,
    "cy": 195.5,
    "area": 111
  },
  {
    "code": "LA",
    "name": "Louisiana",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/medically futile exceptions)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 5,
    "gridY": 6,
    "d": "M151,212L160,212L161,213L161,214L160,215L160,216L161,217L163,217L164,218L165,217L166,218L167,218L167,219L168,220L168,225L165,225L164,226L163,221L161,218L158,219L157,218L152,217L152,216L151,215L151,212Z",
    "cx": 160.0,
    "cy": 217.6,
    "area": 121
  },
  {
    "code": "MS",
    "name": "Mississippi",
    "level": 10,
    "status": "Illegal (Total ban except to save life or reported rape)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 6,
    "gridY": 6,
    "d": "M164,205L170,205L170,213L168,216L168,218L165,216L164,217L163,216L161,216L161,215L162,214L162,213L161,212L161,211L162,210L161,209L164,205Z",
    "cx": 165.8,
    "cy": 210.9,
    "area": 110
  },
  {
    "code": "OK",
    "name": "Oklahoma",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 4,
    "d": "M120,198L134,198L135,199L136,199L137,198L138,199L148,199L148,207L148,209L147,208L137,208L136,207L133,207L132,206L130,206L130,200L129,199L122,199L121,198L120,198Z",
    "cx": 138.0,
    "cy": 202.7,
    "area": 205
  },
  {
    "code": "SD",
    "name": "South Dakota",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 0,
    "d": "M121,169L130,169L131,170L142,170L142,180L141,180L140,179L134,179L133,178L120,178L120,174L121,173L121,169Z",
    "cx": 131.3,
    "cy": 174.1,
    "area": 224
  },
  {
    "code": "TN",
    "name": "Tennessee",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 5,
    "d": "M189,198L190,198L187,201L186,201L183,203L177,203L176,204L165,204L165,203L166,202L166,200L171,200L172,199L188,199L189,198Z",
    "cx": 176.2,
    "cy": 201.2,
    "area": 116
  },
  {
    "code": "TX",
    "name": "Texas",
    "level": 10,
    "status": "Illegal (Total ban except narrow life-saving medical emergency)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 5,
    "d": "M120,199L121,199L122,200L129,200L129,206L130,207L132,207L133,208L136,208L137,209L147,209L148,210L150,210L150,215L151,216L151,217L148,217L147,218L145,218L142,221L141,220L130,220L129,219L126,223L122,223L117,228L115,230L115,234L114,233L112,233L111,232L111,228L109,225L109,222L107,220L104,220L102,222L99,222L97,220L97,217L95,215L96,216L98,216L99,217L100,216L105,216L106,215L106,213L113,213L114,214L118,214L119,213L119,203L120,202L120,199Z M69,210L77,210L80,212L85,212L86,213L88,213L87,213L86,214L78,214L73,211L71,211L70,210L69,210Z M165,226L169,226L169,228L170,229L170,230L169,231L169,233L168,233L167,234L166,233L165,233L165,232L164,231L164,227L165,226Z",
    "cx": 124.1,
    "cy": 215.4,
    "area": 864
  },
  {
    "code": "WV",
    "name": "West Virginia",
    "level": 9,
    "status": "Illegal (Near-total ban with narrow medical emergency and early rape exceptions)",
    "gestationalLimit": "Banned (narrow exceptions)",
    "gridX": 8,
    "gridY": 3,
    "d": "M193,187L194,188L195,187L194,188L194,189L191,192L191,194L190,194L189,193L189,192L192,190L193,187Z",
    "cx": 191.7,
    "cy": 190.7,
    "area": 20
  }
];

export const CANADA_PROVINCE_SVG_POLYGONS = [
  {
    "code": "BC",
    "name": "British Columbia",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks and 6 days (~25 weeks)",
    "gestationalLimit": "First 25 weeks (Legal at all stages)",
    "gridX": 1,
    "gridY": 2,
    "d": "M77,108L78,108L79,109L81,109L84,111L87,111L88,112L91,112L92,113L95,113L96,114L101,114L102,115L103,114L105,116L111,116L112,117L113,117L113,119L112,120L112,125L111,126L111,133L110,134L110,138L109,139L109,145L112,148L113,148L113,149L114,150L99,150L88,150L87,151L84,151L83,150L80,150L79,151L76,151L71,145L71,144L72,143L72,136L73,135L73,130L75,130L78,127L76,124L76,122L77,121L77,116L75,114L74,114L71,116L69,116L67,114L67,112L66,111L67,111L68,112L70,112L73,109L76,109L77,108Z",
    "cx": 91.3,
    "cy": 131.1,
    "area": 1498
  },
  {
    "code": "ON",
    "name": "Ontario",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks",
    "gestationalLimit": "First 24 weeks (Legal at all stages)",
    "gridX": 5,
    "gridY": 2,
    "d": "M221,126L222,127L223,127L226,130L226,131L227,132L228,132L228,134L231,136L231,137L237,145L237,146L234,149L237,152L239,152L239,155L238,156L238,157L237,157L236,158L236,159L239,162L237,164L235,164L234,165L233,164L232,164L231,163L229,163L228,162L228,161L229,160L229,158L228,157L227,157L226,156L224,156L222,158L222,159L220,161L220,162L217,164L215,164L214,165L205,165L204,166L201,167L199,169L193,169L189,174L186,174L183,176L181,174L181,173L183,171L187,171L189,169L189,167L191,165L191,163L190,162L189,162L189,160L188,159L188,157L187,156L187,154L186,153L186,150L185,149L185,147L184,146L184,143L188,138L188,136L191,131L191,129L192,128L193,129L200,129L200,133L199,134L199,136L198,137L198,138L199,139L199,141L202,144L203,144L206,141L207,141L208,140L208,139L209,138L209,134L210,134L215,129L217,129L221,126Z M261,150L262,151L270,151L268,153L268,156L267,156L266,157L266,156L265,155L257,155L257,154L261,150Z M185,106L190,106L187,107L185,109L185,110L184,110L184,107L185,106Z",
    "cx": 209.7,
    "cy": 149.3,
    "area": 1746
  },
  {
    "code": "QC",
    "name": "Quebec",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks (and later in specialized centers)",
    "gestationalLimit": "First 24 weeks (Legal at all stages)",
    "gridX": 6,
    "gridY": 2,
    "d": "M231,106L236,106L237,107L242,108L245,113L245,116L249,120L252,119L256,116L257,116L259,118L259,119L260,120L260,124L259,125L259,126L262,129L263,129L263,130L269,136L269,138L268,139L268,141L267,142L267,143L264,145L269,150L270,150L262,150L262,149L263,149L264,148L264,144L261,142L257,145L255,145L254,146L238,146L238,145L236,143L236,142L234,140L234,139L232,137L232,136L230,134L229,134L229,132L228,131L227,131L227,130L223,126L222,126L222,125L224,123L224,117L225,116L225,115L226,115L229,111L229,109L231,106Z M239,73L243,73L244,74L245,74L245,81L237,81L234,84L234,85L231,89L231,90L230,90L229,91L224,91L222,93L222,95L223,96L223,98L222,99L217,99L216,100L215,100L212,98L208,98L207,99L207,98L203,94L203,93L201,91L201,88L202,87L203,87L204,86L205,87L207,87L208,86L208,83L209,82L213,82L214,81L215,82L216,85L222,91L228,86L228,84L229,83L229,82L228,81L231,82L236,77L237,77L238,76L239,73Z M253,91L254,92L255,92L259,96L259,98L258,99L253,100L252,101L252,104L251,104L250,103L250,102L246,98L243,98L243,97L244,96L247,96L251,92L252,92L253,91Z",
    "cx": 244.8,
    "cy": 128.6,
    "area": 1807
  },
  {
    "code": "AB",
    "name": "Alberta",
    "level": 2,
    "status": "Legal at all stages; available on request up to 20 weeks",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 2,
    "gridY": 2,
    "d": "M114,117L121,117L122,118L138,118L138,119L139,120L137,122L138,123L138,135L139,136L139,150L138,150L115,150L114,149L114,148L110,145L110,139L111,138L111,134L112,133L112,126L113,125L113,120L114,119L114,117Z",
    "cx": 125.1,
    "cy": 134.2,
    "area": 917
  },
  {
    "code": "NT",
    "name": "Northwest Territories",
    "level": 2,
    "status": "Legal at all stages; available up to 19 to 20 weeks",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 2,
    "gridY": 1,
    "d": "M100,83L101,83L102,84L106,84L107,85L111,85L112,84L117,84L118,83L120,83L126,88L127,88L131,92L132,92L133,93L136,93L139,96L147,96L148,97L154,97L154,100L155,101L155,104L156,105L156,110L157,111L157,116L148,116L147,117L122,117L121,116L112,116L111,115L105,115L104,114L104,112L103,111L102,111L101,110L98,110L98,107L97,106L97,104L96,103L95,103L95,95L92,91L92,90L100,83Z",
    "cx": 123.2,
    "cy": 101.9,
    "area": 1661
  },
  {
    "code": "NU",
    "name": "Nunavut",
    "level": 2,
    "status": "Legal at all stages; available up to 19 to 20 weeks (and via regional referral)",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 4,
    "gridY": 1,
    "d": "M159,69L160,70L161,69L162,69L163,70L169,70L170,71L174,71L177,74L187,74L188,73L191,73L191,79L192,80L192,81L190,83L184,83L182,85L182,86L186,89L193,89L197,85L199,87L201,87L202,86L203,86L202,86L200,88L200,91L202,93L202,94L206,98L206,99L205,99L201,102L199,102L196,104L192,104L191,105L185,105L183,107L183,111L182,111L181,112L173,112L172,113L168,113L167,114L164,114L163,115L159,115L158,115L158,111L157,110L157,105L156,104L156,101L155,100L155,97L154,96L148,96L147,95L139,95L136,92L133,92L132,91L131,91L127,87L126,87L123,84L122,84L121,83L125,83L126,82L132,82L133,83L139,83L140,84L143,84L144,83L145,83L146,84L148,84L149,85L152,85L159,89L163,89L164,88L166,88L167,87L167,86L165,84L161,84L160,83L160,82L159,81L160,78L157,75L153,75L150,77L149,77L148,76L148,74L149,73L150,73L151,72L154,72L159,69Z M271,48L284,48L285,49L287,49L288,48L303,48L304,49L305,49L304,50L297,50L296,51L294,51L293,52L289,52L288,53L286,53L285,54L283,54L282,55L277,55L276,56L274,56L273,57L270,56L268,58L267,58L260,62L258,62L257,63L255,63L253,66L251,66L250,67L243,67L242,66L239,66L242,63L246,63L247,62L247,60L248,59L246,57L243,57L242,56L241,56L241,54L245,54L246,53L248,53L249,52L254,52L254,53L251,55L251,57L252,58L258,58L260,56L260,55L261,54L261,52L263,50L265,50L266,49L270,49L271,48Z M233,71L236,71L237,72L250,72L251,73L256,72L261,77L262,77L263,78L266,78L266,79L263,79L262,78L261,79L258,79L256,77L255,76L253,76L251,74L246,74L243,72L239,72L238,73L237,76L236,76L231,81L230,81L229,80L228,80L225,77L225,76L227,76L229,74L229,73L230,73L233,71Z M206,71L212,71L210,74L210,76L211,77L213,77L214,78L215,78L215,79L213,81L212,81L209,81L208,82L207,81L209,79L209,78L208,77L204,77L202,75L206,71Z M182,62L185,64L190,65L191,66L191,67L188,67L181,67L180,66L181,66L182,65L182,64L181,63L182,62Z M223,68L225,68L225,70L226,71L226,72L225,72L224,73L222,73L218,73L218,72L219,72L223,68Z",
    "cx": 169.2,
    "cy": 91.5,
    "area": 2748
  },
  {
    "code": "SK",
    "name": "Saskatchewan",
    "level": 2,
    "status": "Legal at all stages; available up to 19 weeks in province",
    "gestationalLimit": "First 19 weeks (Legal at all stages)",
    "gridX": 3,
    "gridY": 2,
    "d": "M148,117L157,117L158,118L158,122L159,123L159,127L158,128L159,129L159,131L160,132L160,134L161,135L161,139L163,142L163,147L164,148L164,151L165,152L165,155L163,153L162,153L161,152L158,152L156,150L155,150L140,150L140,136L139,135L139,123L138,122L140,120L139,119L139,118L147,118L148,117Z",
    "cx": 150.5,
    "cy": 135.0,
    "area": 763
  },
  {
    "code": "MB",
    "name": "Manitoba",
    "level": 3,
    "status": "Legal at all stages; available up to 16 weeks in province (later by referral)",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 4,
    "gridY": 2,
    "d": "M173,113L181,113L180,114L180,121L182,123L185,123L186,124L189,125L191,127L191,128L190,129L190,131L187,136L187,138L183,143L183,146L184,147L184,149L185,150L185,153L186,154L186,156L187,157L187,159L188,160L188,161L187,160L182,159L182,155L178,151L172,151L171,152L170,152L167,156L166,155L166,152L165,151L165,148L164,147L164,142L162,139L162,135L161,134L161,132L160,131L160,129L159,128L160,127L160,123L159,122L159,118L158,117L158,116L163,116L164,115L167,115L168,114L172,114L173,113Z",
    "cx": 174.0,
    "cy": 133.6,
    "area": 1004
  },
  {
    "code": "NL",
    "name": "Newfoundland and Labrador",
    "level": 3,
    "status": "Legal at all stages; available up to 15 to 16 weeks in province",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 8,
    "gridY": 1,
    "d": "M246,75L251,75L253,77L255,77L258,80L261,80L262,79L263,80L266,80L267,79L269,81L269,83L268,84L268,85L272,89L274,89L275,90L275,93L270,96L266,91L264,91L261,94L261,95L262,96L264,99L264,101L263,102L260,103L257,106L256,106L255,105L253,105L253,101L258,100L260,98L260,96L255,91L254,91L255,88L249,82L246,81L246,75Z",
    "cx": 260.0,
    "cy": 88.2,
    "area": 410
  },
  {
    "code": "YT",
    "name": "Yukon",
    "level": 3,
    "status": "Legal at all stages; available up to 13 weeks locally (and up to 25 weeks in BC)",
    "gestationalLimit": "First 13 weeks locally",
    "gridX": 1,
    "gridY": 1,
    "d": "M90,91L91,91L94,95L94,103L95,104L96,104L96,106L97,107L97,110L98,111L101,111L102,112L103,112L103,113L102,114L101,113L96,113L95,112L92,112L91,111L88,111L87,110L84,110L83,109L82,109L81,108L79,108L78,107L77,107L76,108L73,108L70,111L68,111L67,110L69,108L70,108L74,104L75,104L79,100L80,100L90,91Z",
    "cx": 86.7,
    "cy": 104.0,
    "area": 353
  }
];

export const AUSTRALIA_STATE_SVG_POLYGONS = [
  {
    "code": "VIC",
    "name": "Victoria",
    "level": 2,
    "status": "Available on request for the first 24 weeks (5.5 months); beyond 24 weeks with two doctors' approval",
    "gestationalLimit": "First 24 weeks (5.5 months)",
    "gridX": 3,
    "gridY": 4,
    "d": "M856,450L857,451L862,452L867,457L868,457L869,456L871,456L872,457L873,456L871,458L869,463L864,465L862,465L861,466L859,466L858,467L855,467L851,463L851,462L853,462L856,459L856,450Z",
    "cx": 861.1,
    "cy": 459.5,
    "area": 215
  },
  {
    "code": "NT",
    "name": "Northern Territory",
    "level": 2,
    "status": "Available on request for the first 24 weeks (5.5 months); beyond 24 weeks with two doctors' approval",
    "gestationalLimit": "First 24 weeks (5.5 months)",
    "gridX": 2,
    "gridY": 1,
    "d": "M839,372L844,372L847,375L847,376L845,378L845,380L844,381L846,383L846,387L845,388L845,421L828,421L819,421L819,384L820,383L820,382L819,381L820,380L822,380L826,383L827,383L828,382L829,382L832,379L832,377L834,375L835,375L839,372Z",
    "cx": 832.8,
    "cy": 398.8,
    "area": 1218
  },
  {
    "code": "WA",
    "name": "Western Australia",
    "level": 2,
    "status": "Available on request for the first 23 weeks (5.5 months); beyond 23 weeks with two doctors' approval",
    "gestationalLimit": "First 23 weeks (5.5 months)",
    "gridX": 1,
    "gridY": 2,
    "d": "M818,381L819,382L819,383L818,384L818,442L814,442L813,443L809,443L808,444L806,444L804,446L801,446L800,447L799,447L798,448L796,448L793,450L784,450L781,452L778,453L776,455L773,455L771,452L772,449L775,446L775,433L773,430L773,421L774,420L774,416L776,414L776,412L782,406L784,406L785,405L790,404L794,401L799,401L801,399L802,399L804,397L806,392L808,390L811,389L813,387L813,386L818,381Z",
    "cx": 797.2,
    "cy": 422.9,
    "area": 2250
  },
  {
    "code": "SA",
    "name": "South Australia",
    "level": 2,
    "status": "Available on request for the first 22 weeks and 6 days (~23 weeks); later with two doctors' approval",
    "gestationalLimit": "First 23 weeks (5.5 months)",
    "gridX": 2,
    "gridY": 3,
    "d": "M819,422L855,422L855,453L855,459L853,461L850,461L850,460L844,455L843,455L843,454L842,453L840,455L839,455L835,451L834,451L834,449L831,445L828,445L824,442L819,442L819,422Z",
    "cx": 839.3,
    "cy": 437.4,
    "area": 1118
  },
  {
    "code": "NSW",
    "name": "New South Wales",
    "level": 2,
    "status": "Available on request for the first 22 weeks (5 months); beyond 22 weeks with two doctors' approval",
    "gestationalLimit": "First 22 weeks (5 months)",
    "gridX": 4,
    "gridY": 2,
    "d": "M894,427L894,429L892,431L892,432L891,433L891,435L890,436L888,441L884,445L884,446L883,446L882,447L880,447L879,448L878,451L877,451L874,454L874,455L873,455L872,456L871,455L869,455L868,456L867,456L862,451L857,450L856,449L856,445L856,430L880,430L882,428L885,428L887,430L889,430L890,429L890,428L893,428L894,427Z M842,454L842,455L843,456L844,456L847,459L848,459L849,460L850,463L853,466L851,466L850,467L847,467L846,466L845,467L843,467L842,466L841,466L841,465L840,464L840,458L839,457L839,456L840,456L842,454Z M872,371L873,372L873,374L874,375L874,378L878,382L878,383L879,384L879,394L880,395L879,394L878,394L877,393L877,391L875,388L874,383L869,378L869,377L870,376L870,374L872,371Z M845,372L850,372L851,373L852,373L851,376L849,378L849,382L850,383L851,384L851,385L850,384L847,383L845,381L846,380L846,378L848,376L848,375L845,372Z M828,446L831,446L833,449L833,451L834,452L835,452L831,452L831,451L830,450L830,448L828,446Z",
    "cx": 872.1,
    "cy": 440.1,
    "area": 1074
  },
  {
    "code": "QLD",
    "name": "Queensland",
    "level": 2,
    "status": "Available on request for the first 22 weeks (5 months); beyond 22 weeks with two doctors' approval",
    "gestationalLimit": "First 22 weeks (5 months)",
    "gridX": 4,
    "gridY": 1,
    "d": "M869,379L873,383L873,385L874,386L874,388L876,391L876,393L878,395L879,395L883,400L884,400L884,401L885,402L885,404L886,405L887,408L890,411L890,412L891,413L891,415L894,418L894,426L893,427L890,427L889,428L889,429L887,429L885,427L882,427L880,429L857,429L856,429L856,422L855,421L846,421L846,388L847,387L847,384L848,384L851,386L852,385L852,386L856,390L863,393L866,389L866,388L868,385L868,380L869,379Z",
    "cx": 867.4,
    "cy": 408.8,
    "area": 1686
  },
  {
    "code": "TAS",
    "name": "Tasmania",
    "level": 3,
    "status": "Available on request for the first 16 weeks (4 months); beyond 16 weeks with two doctors' approval",
    "gestationalLimit": "First 16 weeks (4 months)",
    "gridX": 3,
    "gridY": 5,
    "d": "M849,477L854,477L855,478L850,483L849,483L847,485L845,482L846,479L849,477Z",
    "cx": 849.4,
    "cy": 480.2,
    "area": 56
  }
];
