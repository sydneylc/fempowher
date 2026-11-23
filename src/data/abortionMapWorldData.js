// Auto-generated Global Abortion Law (Wikipedia 6 Grounds Chart + WHO Global Abortion Policies Database) & Realistic World Map Dataset
// Traced from media_1795399855717_45730ec0.jpg (1024x598) and media_1795399871183_d294983c.jpg (US States)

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
    "defaultDescription": "Abortion is decriminalized and treated as standard healthcare on request with broad protection and no early federal gestational cutoffs (for example, Canada and Colombia)."
  },
  {
    "level": 2,
    "colorHex": "#34B865",
    "borderHex": "#1E7A40",
    "shortLabel": "Level 2: On Request (20 to 24 Wks)",
    "defaultTitle": "Level 2: Broad Access on Request (Up to 20 to 24 Weeks)",
    "defaultDescription": "Abortion is legal on a woman's request or broad social grounds through the first 20 to 24 weeks of pregnancy (for example, the Netherlands, Australia, New Zealand, Singapore, Sweden, Iceland, and the United Kingdom)."
  },
  {
    "level": 3,
    "colorHex": "#74D65C",
    "borderHex": "#3E8E2C",
    "shortLabel": "Level 3: On Request (1st Trimester)",
    "defaultTitle": "Level 3: Legal on Request in First Trimester (10 to 16 Weeks)",
    "defaultDescription": "Abortion is legal on a woman's request during the first trimester (typically 12 to 14 weeks) and permitted later for health, life, or specific exceptions (for example, Argentina, France, Spain, South Africa, Uruguay, Mexico, Germany, Italy, Tunisia, Nepal, Thailand, and Kazakhstan)."
  },
  {
    "level": 4,
    "colorHex": "#B8E655",
    "borderHex": "#688E19",
    "shortLabel": "Level 4: Broad / State-by-State",
    "defaultTitle": "Level 4: Broad Socio-Economic Grounds or State-by-State Access",
    "defaultDescription": "Abortion is available either on broad socio-economic and health grounds or varies strongly by state or sub-region (for example, the United States, Finland, Cyprus, Bosnia and Herzegovina, and Barbados)."
  },
  {
    "level": 5,
    "colorHex": "#FCD34D",
    "borderHex": "#B45309",
    "shortLabel": "Level 5: Broad Medical & Social Grounds",
    "defaultTitle": "Level 5: Broad Medical & Social Grounds with Provider Approval",
    "defaultDescription": "Abortion is permitted across broad health, economic, contraceptive-failure, or humanitarian categories up to 20 to 24 weeks, subject to doctor authorization and gestational rules (for example, India, Zambia, Japan, and Fiji)."
  },
  {
    "level": 6,
    "colorHex": "#F59E0B",
    "borderHex": "#92400E",
    "shortLabel": "Level 6: Physical & Mental Health Grounds",
    "defaultTitle": "Level 6: Allowed Under Specific Physical & Mental Health Circumstances",
    "defaultDescription": "Abortion is permitted when pregnancy risks the woman's life, physical or mental health, or results from rape, incest, or severe fetal condition (for example, Ghana, Rwanda, Ethiopia, Botswana, Namibia, and Israel)."
  },
  {
    "level": 7,
    "colorHex": "#F97316",
    "borderHex": "#9A3412",
    "shortLabel": "Level 7: Restricted (Life, Health, Rape)",
    "defaultTitle": "Level 7: Restricted (Allowed for Life, Health, Rape, or Fetal Risk)",
    "defaultDescription": "Abortion is generally restricted by law, with exceptions for risk to life or health, rape, or severe fetal abnormalities (for example, Brazil, Chile, Bolivia, Ecuador, Peru, Kenya, Morocco, Algeria, Pakistan, Malaysia, and Indonesia)."
  },
  {
    "level": 8,
    "colorHex": "#EF4444",
    "borderHex": "#991B1B",
    "shortLabel": "Level 8: Strict (Life Threat / Criminal Act)",
    "defaultTitle": "Level 8: Strict with Narrow Allowances (Life Threat or Rape Only)",
    "defaultDescription": "Abortion is heavily restricted, permitted primarily only when the pregnancy threatens the woman's life or health or results from a criminal act such as rape or incest (for example, Poland, Panama, Mali, Niger, Sudan, and Iran)."
  },
  {
    "level": 9,
    "colorHex": "#C81E32",
    "borderHex": "#7F1D1D",
    "shortLabel": "Level 9: Very Strict (To Save Life Only)",
    "defaultTitle": "Level 9: Very Strict (Permitted Strictly Only to Save Life)",
    "defaultDescription": "Abortion is prohibited except when strictly indispensable to save the life of the pregnant woman (for example, Nigeria, Uganda, Tanzania, Malawi, Afghanistan, Egypt, Lebanon, Yemen, Myanmar, Sri Lanka, Guatemala, Paraguay, and Venezuela)."
  },
  {
    "level": 10,
    "colorHex": "#991B1B",
    "borderHex": "#450A0A",
    "shortLabel": "Level 10: Total Ban / Criminalized",
    "defaultTitle": "Level 10: Total Ban & Criminalized Under All Circumstances",
    "defaultDescription": "Abortion is prohibited and criminalized under all circumstances with no explicit legal exceptions for health, rape, or saving life (for example, El Salvador, Nicaragua, the Philippines, Honduras, Dominican Republic, Haiti, Andorra, Malta, Madagascar, and Senegal)."
  }
];

export const ABORTION_MAP_COUNTRIES = [
  {
    "name": "Afghanistan",
    "shortName": "Afghanistan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is prohibited except when strictly necessary to save the pregnant woman's life.",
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
    "area": 569
  },
  {
    "name": "Albania",
    "shortName": "Albania",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "area": 17
  },
  {
    "name": "Algeria",
    "shortName": "Algeria",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Abortion is permitted when necessary to save the woman's life or preserve her physiological and mental balance.",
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
    "area": 2234
  },
  {
    "name": "Andorra",
    "shortName": "Andorra",
    "whoRegion": "European Region",
    "level": 10,
    "summary": "Abortion is prohibited under all circumstances in the Penal Code.",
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
    "summary": "Abortion is permitted to save life or health, in cases of rape, or fetal non-viability.",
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
    "cx": 473.9,
    "cy": 372.9,
    "area": 1029
  },
  {
    "name": "Antigua and Barbuda",
    "shortName": "Antigua & Barbuda",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "summary": "Abortion is legal on request up to 14 weeks of gestation (and later under specific exceptions such as rape or risk to life or health).",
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
    "area": 2659
  },
  {
    "name": "Armenia",
    "shortName": "Armenia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "summary": "Abortion is decriminalized and available on request across all states and territories (typically up to 22 to 24 weeks, and later with medical approval).",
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
    "cy": 420.6,
    "area": 7293
  },
  {
    "name": "Austria",
    "shortName": "Austria",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request during the first 3 months (12 to 16 weeks) of pregnancy.",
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
    "area": 54
  },
  {
    "name": "Azerbaijan",
    "shortName": "Azerbaijan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "cx": 561.1,
    "cy": 181.8,
    "area": 48
  },
  {
    "name": "Bahamas",
    "shortName": "Bahamas",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Abortion is permitted to preserve the life or physical and mental health of the woman.",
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
    "summary": "Abortion is permitted on medical and health grounds with specialist approval.",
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
    "summary": "Abortion is permitted under the Penal Code only to save the woman's life, though Menstrual Regulation (MR) is provided as an official family planning service up to 10 to 12 weeks.",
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
    "area": 74
  },
  {
    "name": "Barbados",
    "shortName": "Barbados",
    "whoRegion": "Region of the Americas",
    "level": 4,
    "summary": "Abortion is permitted on broad health, physical, mental, and socio-economic grounds.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "area": 203
  },
  {
    "name": "Belgium",
    "shortName": "Belgium",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks after conception (14 weeks LMP).",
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
    "summary": "Abortion is permitted on medical, health, fetal, and socio-economic grounds with physician approval.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy when pregnancy causes material, educational, professional, or moral distress.",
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
    "area": 67
  },
  {
    "name": "Bhutan",
    "shortName": "Bhutan",
    "whoRegion": "South-East Asia Region",
    "level": 7,
    "summary": "Abortion is permitted to save the woman's life, when pregnancy results from rape or incest, or when the woman is of unsound mind.",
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
    "cx": 699.1,
    "cy": 228.6,
    "area": 18
  },
  {
    "name": "Bolivia (Plurinational State of)",
    "shortName": "Bolivia",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Abortion is permitted when pregnancy results from rape or incest, or to protect the life or health of the pregnant woman.",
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
    "cx": 213.4,
    "cy": 388.8,
    "area": 913
  },
  {
    "name": "Bosnia and Herzegovina",
    "shortName": "Bosnia & Herz.",
    "whoRegion": "European Region",
    "level": 4,
    "summary": "Abortion is legal on request up to 10 weeks of pregnancy in both entities.",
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
    "summary": "Abortion is permitted within the first 16 weeks in cases of rape, incest, risk to life or physical/mental health, or severe fetal abnormality.",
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
    "cy": 408.6,
    "area": 483
  },
  {
    "name": "Brazil",
    "shortName": "Brazil",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Abortion is generally illegal, except in cases of rape, risk to the pregnant person's life, or severe fetal abnormalities (such as anencephaly).",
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
    "area": 7690
  },
  {
    "name": "Brunei Darussalam",
    "shortName": "Brunei",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Abortion is prohibited except in good faith for the purpose of saving the life of the pregnant woman.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "area": 83
  },
  {
    "name": "Burkina Faso",
    "shortName": "Burkina Faso",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted to save life, preserve health, or in cases of rape, incest, or severe fetal condition.",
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
    "area": 196
  },
  {
    "name": "Burundi",
    "shortName": "Burundi",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Abortion is prohibited except for therapeutic necessity to save life.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "summary": "Abortion is permitted when necessary to save the woman's life or in cases of pregnancy resulting from rape.",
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
    "area": 339
  },
  {
    "name": "Canada",
    "shortName": "Canada",
    "whoRegion": "Region of the Americas",
    "level": 1,
    "summary": "Abortion is decriminalized and regulated as standard healthcare with no gestational limits under federal law.",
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
    "cx": 157.9,
    "cy": 122.8,
    "area": 10001
  },
  {
    "name": "Central African Republic",
    "shortName": "Central African Rep.",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted to save life or health, in cases of rape or incest, or for minors in distress.",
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
    "area": 470
  },
  {
    "name": "Chad",
    "shortName": "Chad",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted to save life, preserve health, or in cases of rape, incest, or fetal impairment.",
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
    "area": 1070
  },
  {
    "name": "Chile",
    "shortName": "Chile",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Abortion is permitted only on three grounds: risk to the woman's life, lethal fetal abnormality, or rape (up to 12 weeks, or 14 weeks for girls under 14).",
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
    "cx": 202.9,
    "cy": 435.4,
    "area": 320
  },
  {
    "name": "China",
    "shortName": "China",
    "whoRegion": "Western Pacific Region",
    "level": 3,
    "summary": "Abortion is legal on request as part of reproductive health services (non-medical sex-selective abortion is prohibited).",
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
    "area": 9620
  },
  {
    "name": "Colombia",
    "shortName": "Colombia",
    "whoRegion": "Region of the Americas",
    "level": 1,
    "summary": "Abortion is decriminalized on request up to 24 weeks of pregnancy, and permitted later for health, life, or fetal conditions.",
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
    "cx": 183.7,
    "cy": 314.0,
    "area": 907
  },
  {
    "name": "Comoros",
    "shortName": "Comoros",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Abortion is permitted for serious medical reasons certified by physicians to protect life or health.",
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
    "summary": "Abortion is prohibited under the Penal Code with no explicit statutory exceptions.",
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
    "cy": 330.8,
    "area": 229
  },
  {
    "name": "Cook Islands",
    "shortName": "Cook Islands",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Abortion is permitted to preserve the woman's life or physical/mental health.",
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
    "summary": "Abortion is permitted only when necessary to preserve the life or health of the pregnant woman.",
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
    "cy": 292.0,
    "area": 17
  },
  {
    "name": "Croatia",
    "shortName": "Croatia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 10 weeks after conception.",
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
    "cx": 468.7,
    "cy": 163.3,
    "area": 18
  },
  {
    "name": "Cuba",
    "shortName": "Cuba",
    "whoRegion": "Region of the Americas",
    "level": 3,
    "summary": "Abortion is legal on request in the public health system during the first trimester.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy (and up to 19 weeks in cases of rape).",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "cx": 464.5,
    "cy": 148.5,
    "area": 65
  },
  {
    "name": "C\u00f4te d'Ivoire",
    "shortName": "C\u00f4te d'Ivoire",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Abortion is permitted to save the life of the pregnant woman or in cases of rape.",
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
    "cy": 300.6,
    "area": 238
  },
  {
    "name": "Democratic People's Republic of Korea",
    "shortName": "North Korea",
    "whoRegion": "South-East Asia Region",
    "level": 3,
    "summary": "Abortion is permitted on request and medical grounds in state health facilities.",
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
    "cx": 795.7,
    "cy": 182.5,
    "area": 82
  },
  {
    "name": "Democratic Republic of the Congo",
    "shortName": "DR Congo",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Under the Maputo Protocol implementation, abortion is permitted in cases of sexual assault, rape, incest, and when pregnancy endangers mental or physical health or life.",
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
    "area": 2000
  },
  {
    "name": "Denmark",
    "shortName": "Denmark",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy (expanding to 18 weeks), and later with regional permit.",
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
    "area": 3545
  },
  {
    "name": "Djibouti",
    "shortName": "Djibouti",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Abortion is permitted for therapeutic medical necessity to protect the woman's life or health.",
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
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "summary": "Abortion is prohibited under all circumstances in the Penal Code with no explicit exceptions.",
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
    "area": 13
  },
  {
    "name": "Ecuador",
    "shortName": "Ecuador",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Abortion is permitted when the woman's life or health is in danger, or in cases of rape.",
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
    "cx": 166.7,
    "cy": 333.1,
    "area": 175
  },
  {
    "name": "Egypt",
    "shortName": "Egypt",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is prohibited under the Penal Code except when necessary under medical ethics to save the pregnant woman's life.",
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
    "area": 863
  },
  {
    "name": "El Salvador",
    "shortName": "El Salvador",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Abortion is prohibited under all circumstances, including to save a pregnant person's life, with severe criminal penalties.",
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
    "summary": "Abortion is permitted to save life or health with medical authorization.",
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
    "summary": "Abortion is permitted to save life, preserve physical or mental health, or in cases of rape or incest.",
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
    "area": 47
  },
  {
    "name": "Estonia",
    "shortName": "Estonia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 11 weeks of pregnancy.",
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
    "area": 22
  },
  {
    "name": "Eswatini",
    "shortName": "Eswatini",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Abortion is permitted under the Constitution on medical or therapeutic grounds including risk to life, physical/mental health, rape, incest, or severe fetal defect.",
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
    "summary": "Abortion is permitted in cases of rape, incest, risk to life or health, fetal impairment, or if the pregnant person is a minor or has a disability.",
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
    "area": 946
  },
  {
    "name": "Fiji",
    "shortName": "Fiji",
    "whoRegion": "Western Pacific Region",
    "level": 5,
    "summary": "Abortion is permitted to preserve physical or mental health, in cases of rape/incest, fetal impairment, and socio-economic factors.",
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
    "summary": "Abortion is available on request up to 12 weeks of pregnancy (following the 2023 reform) and up to 20 to 24 weeks on medical or social grounds.",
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
    "area": 403
  },
  {
    "name": "France",
    "shortName": "France",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is constitutionally protected and available on request up to 14 weeks of pregnancy (16 weeks LMP).",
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
    "area": 519
  },
  {
    "name": "Gabon",
    "shortName": "Gabon",
    "whoRegion": "African Region",
    "level": 8,
    "summary": "Abortion is permitted only when the woman's life is gravely endangered or in cases of rape, incest, or severe fetal distress.",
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
    "summary": "Abortion is permitted to save the life or protect the health of the pregnant woman.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "area": 20
  },
  {
    "name": "Germany",
    "shortName": "Germany",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is available on request during the first 12 weeks after conception following mandatory counseling.",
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
    "area": 359
  },
  {
    "name": "Ghana",
    "shortName": "Ghana",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted when pregnancy risks the woman's life, physical or mental health, or results from rape, incest, or severe fetal abnormality.",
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
    "area": 170
  },
  {
    "name": "Greece",
    "shortName": "Greece",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "cy": 183.9,
    "area": 56
  },
  {
    "name": "Grenada",
    "shortName": "Grenada",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Abortion is permitted to save the woman's life or preserve health.",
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
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "cy": 271.4,
    "area": 54
  },
  {
    "name": "Guinea",
    "shortName": "Guinea",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted to preserve life and health, in cases of rape or incest, or severe fetal abnormality.",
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
    "area": 157
  },
  {
    "name": "Guinea-Bissau",
    "shortName": "Guinea-Bissau",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Abortion is permitted strictly to save the life of the pregnant woman.",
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
    "summary": "Abortion is legal on request up to 8 weeks of pregnancy, and up to 16 weeks on broad grounds.",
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
    "area": 132
  },
  {
    "name": "Haiti",
    "shortName": "Haiti",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Abortion is prohibited under the Penal Code with no explicit statutory exceptions.",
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
    "summary": "Abortion is constitutionally and criminally prohibited under all circumstances with no exceptions.",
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
    "area": 55
  },
  {
    "name": "Hungary",
    "shortName": "Hungary",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy with counseling requirements.",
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
    "summary": "Abortion is available on request up to 22 weeks of pregnancy.",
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
    "area": 76
  },
  {
    "name": "India",
    "shortName": "India",
    "whoRegion": "South-East Asia Region",
    "level": 5,
    "summary": "Abortion is permitted up to 20 weeks on broad grounds (and up to 24 weeks for specific categories), though subject to medical approval and gestational rules.",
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
    "area": 2602
  },
  {
    "name": "Indonesia",
    "shortName": "Indonesia",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Abortion is permitted for medical emergencies threatening life and in cases of rape (up to 14 weeks under recent Health Law updates).",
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
    "area": 394
  },
  {
    "name": "Iran (Islamic Republic of)",
    "shortName": "Iran",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 8,
    "summary": "Abortion is heavily restricted, permitted only to save the pregnant woman's life or for specific severe fetal conditions before 4 months with formal approval.",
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
    "cx": 585.4,
    "cy": 210.2,
    "area": 1537
  },
  {
    "name": "Iraq",
    "shortName": "Iraq",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is prohibited except for strict medical necessity to save life.",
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
    "area": 381
  },
  {
    "name": "Ireland",
    "shortName": "Ireland",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy, and later for serious risks to life or health.",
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
    "area": 41
  },
  {
    "name": "Israel",
    "shortName": "Israel",
    "whoRegion": "European Region",
    "level": 6,
    "summary": "Abortion is permitted with hospital committee approval on health, age, non-marital, rape/incest, or fetal grounds.",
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
    "summary": "Abortion is legal on request during the first 90 days (12.8 weeks) of pregnancy.",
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
    "area": 173
  },
  {
    "name": "Jamaica",
    "shortName": "Jamaica",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Abortion remains restricted under the Offences Against the Person Act, permitted under common law to preserve life and physical/mental health.",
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
    "summary": "Abortion is permitted up to 22 weeks on physical health, economic, or rape grounds under the Maternal Health Protection Act.",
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
    "area": 146
  },
  {
    "name": "Jordan",
    "shortName": "Jordan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Abortion is permitted to save the woman's life or protect her health.",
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
    "cx": 532.1,
    "cy": 214.8,
    "area": 56
  },
  {
    "name": "Kazakhstan",
    "shortName": "Kazakhstan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy, and up to 22 weeks on social grounds.",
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
    "area": 2927
  },
  {
    "name": "Kenya",
    "shortName": "Kenya",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Under the Constitution, abortion is not permitted unless, in the opinion of a trained health professional, there is need for emergency treatment, or the life or health of the mother is in danger.",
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
    "cy": 325.9,
    "area": 450
  },
  {
    "name": "Kiribati",
    "shortName": "Kiribati",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "summary": "Abortion is permitted to save the woman's life, protect against grave health harm, or for severe untreatable fetal malformation.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "area": 148
  },
  {
    "name": "Lao People's Democratic Republic",
    "shortName": "Laos",
    "whoRegion": "Western Pacific Region",
    "level": 8,
    "summary": "Abortion is restricted to saving the woman's life or specific medical indications.",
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
    "hasPolygon": true,
    "cx": 745.8,
    "cy": 260.4,
    "area": 129
  },
  {
    "name": "Latvia",
    "shortName": "Latvia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "cx": 490.3,
    "cy": 123.8,
    "area": 44
  },
  {
    "name": "Lebanon",
    "shortName": "Lebanon",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is prohibited except when strictly necessary to save the pregnant woman's life.",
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
    "summary": "Abortion is permitted to preserve life or health, in cases of rape or incest, or severe fetal impairment.",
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
    "area": 12
  },
  {
    "name": "Liberia",
    "shortName": "Liberia",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Abortion is permitted to preserve physical or mental health, in cases of rape/incest, or fetal impairment.",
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
    "area": 47
  },
  {
    "name": "Libya",
    "shortName": "Libya",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "area": 1496
  },
  {
    "name": "Lithuania",
    "shortName": "Lithuania",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "cx": 487.0,
    "cy": 129.2,
    "area": 56
  },
  {
    "name": "Luxembourg",
    "shortName": "Luxembourg",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks after conception (14 weeks LMP).",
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
    "summary": "Abortion is prohibited under all circumstances with no explicit statutory exceptions.",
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
    "cx": 565.4,
    "cy": 399.0,
    "area": 471
  },
  {
    "name": "Malawi",
    "shortName": "Malawi",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Abortion is permitted strictly to save the life of the pregnant woman.",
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
    "area": 58
  },
  {
    "name": "Malaysia",
    "shortName": "Malaysia",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Abortion is permitted if a registered medical practitioner judges in good faith that continuing the pregnancy risks the woman's life or physical/mental health.",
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
    "area": 67
  },
  {
    "name": "Maldives",
    "shortName": "Maldives",
    "whoRegion": "South-East Asia Region",
    "level": 7,
    "summary": "Abortion is permitted to save the mother's life, for certain severe fetal defects, or in cases of rape/incest within 120 days.",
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
    "summary": "Abortion is permitted only to save the pregnant woman's life or when pregnancy results from rape or incest.",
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
    "area": 1050
  },
  {
    "name": "Malta",
    "shortName": "Malta",
    "whoRegion": "European Region",
    "level": 10,
    "summary": "Abortion is prohibited except under narrow 2023 life-saving medical intervention rules when the woman's life is at immediate risk.",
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
    "summary": "Abortion is permitted strictly to save the life of the pregnant woman.",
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
    "summary": "Abortion is prohibited under the Penal Code except narrow therapeutic necessity to save life.",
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
    "area": 883
  },
  {
    "name": "Mauritius",
    "shortName": "Mauritius",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Abortion is permitted to save life, preserve physical/mental health, in cases of rape/incest, or for girls under 18.",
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
    "summary": "Abortion has been decriminalized at the federal level by the Supreme Court and is available on request in the first trimester (12 weeks) across the majority of Mexican states.",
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
    "cx": 99.9,
    "cy": 241.9,
    "area": 1590
  },
  {
    "name": "Micronesia (Federated States of)",
    "shortName": "Micronesia",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Abortion is restricted to saving the life of the pregnant woman.",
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
    "summary": "Abortion is permitted to save the woman's life, in cases of rape, or severe fetal affection.",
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
    "summary": "Abortion is legal on request during the first 12 weeks (3 months) of pregnancy.",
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
    "area": 1657
  },
  {
    "name": "Montenegro",
    "shortName": "Montenegro",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 10 weeks of pregnancy.",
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
    "summary": "Abortion is permitted when necessary to safeguard the woman's health or life.",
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
    "area": 322
  },
  {
    "name": "Mozambique",
    "shortName": "Mozambique",
    "whoRegion": "African Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy (16 weeks in cases of rape).",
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
    "area": 586
  },
  {
    "name": "Myanmar",
    "shortName": "Myanmar",
    "whoRegion": "South-East Asia Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only in good faith to save the life of the pregnant woman.",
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
    "area": 483
  },
  {
    "name": "Namibia",
    "shortName": "Namibia",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted to save life, preserve physical or mental health, or in cases of rape, incest, or severe fetal abnormality.",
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
    "area": 688
  },
  {
    "name": "Naoero",
    "shortName": "Naoero",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Abortion is permitted to preserve the life or physical and mental health of the woman.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy (and up to 28 weeks in cases of rape or risk to life/health).",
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
    "cx": 678.1,
    "cy": 225.3,
    "area": 83
  },
  {
    "name": "Netherlands",
    "shortName": "Netherlands",
    "whoRegion": "European Region",
    "level": 2,
    "summary": "Abortion is available on request through the first 24 weeks of pregnancy.",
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
    "cx": 437.8,
    "cy": 139.4,
    "area": 16
  },
  {
    "name": "New Zealand",
    "shortName": "New Zealand",
    "whoRegion": "Western Pacific Region",
    "level": 2,
    "summary": "Abortion is decriminalized and available on request up to 20 weeks of pregnancy, and later with clinical consultation.",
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
    "area": 56
  },
  {
    "name": "Nicaragua",
    "shortName": "Nicaragua",
    "whoRegion": "Region of the Americas",
    "level": 10,
    "summary": "Abortion is banned in all circumstances with no exceptions for health, life, or rape.",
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
    "area": 74
  },
  {
    "name": "Niger",
    "shortName": "Niger",
    "whoRegion": "African Region",
    "level": 8,
    "summary": "Abortion is permitted only when the woman's life or health is threatened or in cases of fetal non-viability.",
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
    "area": 1012
  },
  {
    "name": "Nigeria",
    "shortName": "Nigeria",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman (governed by the Criminal Code in Southern Nigeria and Penal Code in Northern Nigeria).",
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
    "area": 757
  },
  {
    "name": "Niue",
    "shortName": "Niue",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Abortion is permitted to preserve the woman's life or physical/mental health.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy (and through tribunal review up to 18 to 22 weeks).",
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
    "cx": 449.0,
    "cy": 107.4,
    "area": 248
  },
  {
    "name": "Oman",
    "shortName": "Oman",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is permitted only to save the pregnant woman's life or for fatal fetal conditions.",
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
    "cy": 253.8,
    "area": 207
  },
  {
    "name": "Pakistan",
    "shortName": "Pakistan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Abortion is permitted before organs are formed to save the woman's life or provide necessary treatment (Isqat-i-Haml).",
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
    "cy": 219.9,
    "area": 748
  },
  {
    "name": "Palau",
    "shortName": "Palau",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "summary": "Abortion is permitted only to save the woman's life, in cases of rape (within the first 2 months), or serious fetal causes.",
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
    "area": 14
  },
  {
    "name": "Papua New Guinea",
    "shortName": "Papua New Guinea",
    "whoRegion": "Western Pacific Region",
    "level": 8,
    "summary": "Abortion is heavily restricted under criminal law, permitted only to preserve the mother's life.",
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
    "area": 276
  },
  {
    "name": "Paraguay",
    "shortName": "Paraguay",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "cy": 412.2,
    "area": 310
  },
  {
    "name": "Peru",
    "shortName": "Peru",
    "whoRegion": "Region of the Americas",
    "level": 7,
    "summary": "Therapeutic abortion is permitted up to 22 weeks when the only way to save the life of the pregnant woman or avoid serious and permanent damage to her health.",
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
    "cx": 180.4,
    "cy": 361.3,
    "area": 1051
  },
  {
    "name": "Philippines",
    "shortName": "Philippines",
    "whoRegion": "Western Pacific Region",
    "level": 10,
    "summary": "Abortion is criminalized under all circumstances, with no explicit legal exceptions.",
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
    "area": 40
  },
  {
    "name": "Poland",
    "shortName": "Poland",
    "whoRegion": "European Region",
    "level": 8,
    "summary": "Abortion is heavily restricted, permitted primarily when the pregnancy threatens the pregnant person's life or health or results from a criminal act such as rape or incest.",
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
    "cy": 140.2,
    "area": 318
  },
  {
    "name": "Portugal",
    "shortName": "Portugal",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 10 weeks of pregnancy, and up to 16 to 24 weeks for specific grounds.",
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
    "area": 53
  },
  {
    "name": "Qatar",
    "shortName": "Qatar",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Abortion is permitted to save the woman's life or in cases of severe untreatable fetal impairment.",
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
    "summary": "Abortion was decriminalized by the Constitutional Court (2019 ruling took effect 2021), removing criminal penalties in early pregnancy.",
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
    "hasPolygon": true,
    "cx": 804.2,
    "cy": 196.1,
    "area": 59
  },
  {
    "name": "Republic of Moldova",
    "shortName": "Moldova",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "cx": 502.7,
    "cy": 157.9,
    "area": 15
  },
  {
    "name": "Romania",
    "shortName": "Romania",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 14 weeks of pregnancy.",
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
    "area": 219
  },
  {
    "name": "Russian Federation",
    "shortName": "Russia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy, up to 22 weeks in cases of rape, and at any stage for medical necessity.",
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
    "area": 21987
  },
  {
    "name": "Rwanda",
    "shortName": "Rwanda",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted in cases of rape, forced marriage, incest, severe fetal condition, or risk to the pregnant person's life or health.",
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
    "summary": "Abortion is permitted to preserve life and health.",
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
    "summary": "Abortion is permitted to preserve the woman's life or physical/mental health, or in cases of rape or incest.",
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
    "summary": "Abortion is permitted on physical, mental, and socio-economic grounds.",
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
    "summary": "Abortion is permitted to preserve the woman's life or physical/mental health (up to 20 weeks).",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy following the 2021 referendum.",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "summary": "Abortion is permitted to save the woman's life or protect against grave damage to health with medical committee approval.",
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
    "area": 1763
  },
  {
    "name": "Senegal",
    "shortName": "Senegal",
    "whoRegion": "African Region",
    "level": 10,
    "summary": "Abortion is prohibited in the Penal Code (with narrow medical ethics provision only when three physicians certify it is the sole way to save the woman's life).",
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
    "area": 117
  },
  {
    "name": "Serbia",
    "shortName": "Serbia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 10 weeks of pregnancy.",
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
    "cy": 169.3,
    "area": 74
  },
  {
    "name": "Seychelles",
    "shortName": "Seychelles",
    "whoRegion": "African Region",
    "level": 6,
    "summary": "Abortion is permitted to preserve physical or mental health, in cases of rape/incest, or severe fetal impairment.",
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
    "summary": "Abortion remains restricted under colonial-era law to saving the woman's life.",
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
    "cx": 380.3,
    "cy": 296.7,
    "area": 40
  },
  {
    "name": "Singapore",
    "shortName": "Singapore",
    "whoRegion": "Western Pacific Region",
    "level": 2,
    "summary": "Abortion is available on request up to 24 weeks of pregnancy (and later to save the pregnant woman's life).",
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
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "cx": 476.5,
    "cy": 157.6,
    "area": 73
  },
  {
    "name": "Slovenia",
    "shortName": "Slovenia",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 10 weeks of pregnancy.",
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
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "summary": "Abortion is permitted strictly only in cases of necessity to save the pregnant woman's life.",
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
    "area": 441
  },
  {
    "name": "South Africa",
    "shortName": "South Africa",
    "whoRegion": "African Region",
    "level": 3,
    "summary": "Abortion is available on request up to 12 weeks of pregnancy, and up to 20 weeks for physical/mental health, socio-economic reasons, rape, or fetal conditions.",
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
    "area": 1076
  },
  {
    "name": "South Sudan",
    "shortName": "South Sudan",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Abortion is permitted strictly to save the life of the pregnant woman.",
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
    "summary": "Abortion is available on request up to 14 weeks of pregnancy, and up to 22 weeks for health or fetal risks.",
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
    "cy": 182.1,
    "area": 448
  },
  {
    "name": "Sri Lanka",
    "shortName": "Sri Lanka",
    "whoRegion": "South-East Asia Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only in good faith to save the life of the pregnant woman.",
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
    "area": 30
  },
  {
    "name": "Sudan",
    "shortName": "Sudan",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 8,
    "summary": "Abortion is permitted only to save the pregnant woman's life or in cases of rape (within 90 days) or if the fetus has died in the womb.",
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
    "cx": 513.6,
    "cy": 277.8,
    "area": 2225
  },
  {
    "name": "Suriname",
    "shortName": "Suriname",
    "whoRegion": "Region of the Americas",
    "level": 9,
    "summary": "Abortion is prohibited under the Penal Code except under medical necessity to save the woman's life.",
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
    "area": 91
  },
  {
    "name": "Sweden",
    "shortName": "Sweden",
    "whoRegion": "European Region",
    "level": 2,
    "summary": "Abortion is available on request up to 18 weeks of pregnancy, and later with National Board of Health approval.",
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
    "area": 503
  },
  {
    "name": "Switzerland",
    "shortName": "Switzerland",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy across all cantons.",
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
    "area": 27
  },
  {
    "name": "Syrian Arab Republic",
    "shortName": "Syria",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is prohibited except to save the pregnant woman's life.",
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
    "area": 146
  },
  {
    "name": "Tajikistan",
    "shortName": "Tajikistan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "area": 83
  },
  {
    "name": "Thailand",
    "shortName": "Thailand",
    "whoRegion": "South-East Asia Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy, and up to 20 weeks with counseling.",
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
    "area": 320
  },
  {
    "name": "Timor-Leste",
    "shortName": "Timor-Leste",
    "whoRegion": "South-East Asia Region",
    "level": 8,
    "summary": "Abortion is permitted only when necessary to save the life of the pregnant woman.",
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
    "summary": "Abortion is permitted to save life or health, in cases of rape or incest, or severe fetal impairment.",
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
    "cy": 297.9,
    "area": 22
  },
  {
    "name": "Tonga",
    "shortName": "Tonga",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "summary": "Abortion is permitted to preserve the life as well as physical and mental health of the woman.",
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
    "summary": "Abortion is legal on request during the first 3 months (12 weeks) of pregnancy.",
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
    "area": 104
  },
  {
    "name": "Turkmenistan",
    "shortName": "Turkmenistan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 5 weeks of pregnancy and on broad grounds up to 12 weeks.",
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
    "cx": 596.9,
    "cy": 186.3,
    "area": 407
  },
  {
    "name": "Tuvalu",
    "shortName": "Tuvalu",
    "whoRegion": "Western Pacific Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the life of the pregnant woman.",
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
    "summary": "Abortion is legal on request up to 10 weeks of pregnancy.",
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
    "cy": 186.8,
    "area": 700
  },
  {
    "name": "Uganda",
    "shortName": "Uganda",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Abortion is heavily restricted under the Penal Code, permitted strictly to save the pregnant woman's life.",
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
    "area": 148
  },
  {
    "name": "Ukraine",
    "shortName": "Ukraine",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy, and up to 22 weeks on medical and social grounds.",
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
    "cx": 509.9,
    "cy": 150.6,
    "area": 579
  },
  {
    "name": "United Arab Emirates",
    "shortName": "UAE",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 7,
    "summary": "Abortion is permitted to save the pregnant woman's life, for severe fetal malformation, or under recent decrees for specific emergencies.",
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
    "area": 33
  },
  {
    "name": "United Kingdom of Great Britain and Northern Ireland",
    "shortName": "United Kingdom",
    "whoRegion": "European Region",
    "level": 2,
    "summary": "Abortion is permitted up to 24 weeks on broad health and socio-economic grounds in England, Scotland, and Wales, and on request up to 12 weeks in Northern Ireland.",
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
    "area": 161
  },
  {
    "name": "United Republic of Tanzania",
    "shortName": "Tanzania",
    "whoRegion": "African Region",
    "level": 9,
    "summary": "Abortion is permitted strictly to save the life of the pregnant woman.",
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
    "cy": 351.5,
    "area": 739
  },
  {
    "name": "United States of America",
    "shortName": "United States",
    "whoRegion": "Region of the Americas",
    "level": 4,
    "summary": "Abortion access is regulated state-by-state following the 2022 Supreme Court ruling: protected on request in many states (such as Massachusetts, California, and New York), while restricted or banned in others.",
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
    "area": 8142
  },
  {
    "name": "Uruguay",
    "shortName": "Uruguay",
    "whoRegion": "Region of the Americas",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy (14 weeks in cases of rape), and later for health or fetal risks.",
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
    "area": 142
  },
  {
    "name": "Uzbekistan",
    "shortName": "Uzbekistan",
    "whoRegion": "European Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 12 weeks of pregnancy.",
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
    "area": 360
  },
  {
    "name": "Vanuatu",
    "shortName": "Vanuatu",
    "whoRegion": "Western Pacific Region",
    "level": 7,
    "summary": "Abortion is permitted for good medical reasons to preserve the woman's life and health.",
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
    "summary": "Abortion is permitted strictly only when indispensable to save the life of the pregnant woman.",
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
    "area": 714
  },
  {
    "name": "Viet Nam",
    "shortName": "Viet Nam",
    "whoRegion": "Western Pacific Region",
    "level": 3,
    "summary": "Abortion is legal on request up to 22 weeks of pregnancy.",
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
    "area": 130
  },
  {
    "name": "Yemen",
    "shortName": "Yemen",
    "whoRegion": "Eastern Mediterranean Region",
    "level": 9,
    "summary": "Abortion is permitted strictly only to save the pregnant woman's life.",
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
    "cx": 569.3,
    "cy": 270.2,
    "area": 343
  },
  {
    "name": "Zambia",
    "shortName": "Zambia",
    "whoRegion": "African Region",
    "level": 5,
    "summary": "Abortion is permitted on broad health, mental health, and socio-economic grounds (requiring signatures of physicians where available).",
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
    "area": 604
  },
  {
    "name": "Zimbabwe",
    "shortName": "Zimbabwe",
    "whoRegion": "African Region",
    "level": 7,
    "summary": "Abortion is permitted only when pregnancy threatens life or permanent physical health, in cases of rape/incest, or severe fetal impairment.",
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
    "cx": 513.0,
    "cy": 397.1,
    "area": 321
  }
];

export const ABORTION_MAP_SVG_POLYGONS = [
  {
    "id": 0,
    "country": "Russian Federation",
    "d": "M645,61L648,61L649,62L652,62L653,63L657,63L658,64L667,64L669,65L670,66L663,72L665,74L666,73L671,73L672,72L681,72L682,73L683,72L684,73L697,73L698,74L701,74L703,72L704,73L713,73L717,75L718,77L722,78L724,80L726,80L727,81L728,80L728,78L742,78L745,75L752,75L753,76L759,76L760,77L764,77L765,78L770,78L773,80L790,80L791,81L795,82L797,84L817,84L818,85L821,85L822,86L825,86L826,85L825,83L839,84L840,85L845,85L846,86L852,86L855,88L862,89L865,91L869,91L873,93L878,93L879,94L879,95L881,97L881,98L880,98L879,97L877,97L870,94L865,94L863,93L862,94L863,96L861,97L860,99L862,101L868,104L865,104L863,106L862,106L859,111L851,111L850,112L846,110L845,112L843,113L844,119L846,121L849,121L852,124L852,126L855,129L855,131L854,132L854,134L855,135L854,136L854,139L853,140L850,137L849,137L849,136L846,133L845,133L838,126L837,124L837,121L839,119L839,113L841,111L841,109L836,103L834,103L832,105L833,106L833,108L832,109L828,106L821,106L819,108L819,114L818,115L812,114L811,113L806,113L805,114L804,113L803,114L792,114L790,116L789,120L787,123L785,131L786,132L788,132L793,136L802,135L806,137L806,138L808,139L810,145L814,150L814,160L811,167L811,170L809,172L805,170L803,171L802,168L800,166L804,166L805,165L805,162L804,161L804,156L802,152L796,153L795,154L792,154L788,150L784,148L780,148L778,147L778,146L775,143L774,143L774,142L769,137L765,135L762,135L761,134L753,134L751,135L750,136L750,139L752,140L752,146L750,148L747,146L739,146L736,148L728,149L727,148L725,148L723,146L720,146L719,145L716,145L715,144L713,145L709,145L702,140L694,139L691,143L693,147L692,146L687,146L684,144L679,144L678,143L674,145L671,148L668,148L666,149L664,147L661,148L654,143L642,142L635,135L632,134L629,131L623,134L621,132L616,131L613,128L609,128L608,127L605,129L602,129L598,131L592,131L591,132L587,133L586,134L587,136L587,139L586,141L588,143L591,144L586,144L584,142L581,142L580,143L577,143L576,144L575,143L572,143L567,140L565,140L564,141L562,140L560,142L559,142L556,145L556,146L554,145L552,147L551,149L552,153L555,156L559,158L559,161L558,161L556,163L555,167L561,177L558,175L556,175L555,173L553,173L552,172L548,172L545,170L537,169L533,166L530,165L531,164L532,160L534,158L533,156L534,156L536,154L535,153L535,148L534,147L531,147L530,146L527,146L526,145L522,145L520,142L518,142L516,138L512,138L511,139L510,138L511,138L513,136L513,135L507,130L507,128L505,126L500,126L497,121L497,117L499,115L501,115L502,114L502,113L500,111L499,111L501,109L501,108L502,108L505,105L505,104L502,101L502,99L499,96L500,94L498,92L498,88L496,86L495,86L495,85L497,84L503,84L504,85L514,86L517,88L521,89L522,91L520,92L514,92L513,91L507,91L506,90L504,90L503,91L503,92L507,94L512,100L514,100L518,102L520,100L520,99L522,99L523,100L525,98L524,96L528,94L530,94L531,93L532,94L533,93L532,87L533,87L532,89L536,92L540,92L542,89L545,89L546,88L549,88L550,87L568,86L570,84L576,84L577,85L580,85L583,87L587,88L589,86L589,85L585,82L583,82L583,80L582,79L583,75L586,74L587,75L589,75L589,77L591,79L592,79L592,80L594,82L594,84L596,86L595,87L595,89L596,90L594,90L593,92L595,94L598,94L599,95L603,92L604,90L604,87L603,86L604,86L605,84L604,83L600,83L598,81L598,79L595,77L597,76L599,77L601,77L602,76L608,76L609,77L612,77L613,76L608,72L614,72L615,71L618,71L621,67L623,67L624,66L628,66L629,65L633,65L634,64L642,64L643,62L645,61Z",
    "cx": 672.3,
    "cy": 110.6,
    "area": 21987,
    "isPrimary": true
  },
  {
    "id": 1,
    "country": "Canada",
    "d": "M212,78L214,78L214,80L212,82L214,84L214,86L215,87L217,87L217,90L218,91L221,91L220,92L217,92L215,94L213,94L212,96L208,98L206,98L198,103L192,104L190,106L188,106L185,109L184,109L178,116L178,118L180,119L179,123L180,124L187,124L192,129L194,129L195,130L199,130L200,132L198,136L198,140L201,144L203,144L207,142L209,140L210,138L210,135L213,131L220,128L223,125L224,123L224,117L225,117L228,114L230,108L232,106L233,106L234,107L238,107L239,108L241,108L244,111L244,117L247,120L251,120L253,118L257,116L260,122L259,123L259,127L261,128L261,130L262,131L264,131L269,137L268,138L268,140L266,141L261,141L256,145L252,145L251,146L250,145L245,145L244,146L235,146L229,149L223,155L222,155L219,158L220,160L217,163L215,163L214,164L204,164L199,168L193,168L191,169L189,172L183,173L188,168L191,168L192,167L192,163L190,161L186,159L183,159L183,154L179,151L171,151L168,153L164,153L162,151L158,151L158,150L156,148L155,149L104,149L103,150L79,150L77,149L74,144L72,143L72,141L73,140L73,133L79,128L79,126L77,124L77,122L78,121L78,113L77,112L75,112L71,115L70,114L71,112L70,111L67,111L68,111L73,106L74,106L78,102L79,102L83,98L84,98L100,84L105,84L108,86L110,86L114,84L121,84L122,83L133,83L136,85L138,84L148,84L150,86L153,86L156,90L171,89L173,87L179,87L181,89L183,89L184,90L186,89L190,90L191,89L195,89L196,88L197,88L199,90L201,90L204,88L206,88L208,86L209,84L208,80L212,78Z",
    "cx": 157.9,
    "cy": 122.8,
    "area": 10001,
    "isPrimary": true
  },
  {
    "id": 2,
    "country": "China",
    "d": "M753,137L761,137L762,138L765,138L769,140L778,150L780,151L784,151L788,153L792,157L797,157L799,155L801,156L801,160L802,161L802,163L799,163L797,165L797,167L800,170L800,171L799,171L797,173L797,174L796,174L794,176L791,176L786,182L786,183L782,184L782,182L779,179L776,179L775,181L769,186L769,189L773,191L777,195L779,195L781,193L783,194L779,199L779,202L783,204L786,207L787,210L791,214L790,219L793,221L792,222L793,223L793,225L792,226L792,229L790,232L790,235L783,243L779,245L775,245L773,247L771,248L768,248L765,250L761,248L756,248L753,244L751,244L748,242L746,244L738,245L737,246L737,248L734,248L731,246L731,244L729,242L729,241L727,239L725,239L727,235L727,230L722,224L719,224L717,221L710,221L708,223L707,223L705,225L705,226L704,226L700,225L699,224L695,226L694,225L692,226L689,226L688,225L685,225L681,223L679,221L674,219L672,217L668,217L661,212L663,210L663,209L660,203L658,201L657,201L657,200L655,198L652,198L650,197L650,196L647,193L646,193L645,189L642,186L641,186L641,184L643,183L646,183L647,181L651,180L656,176L656,169L654,167L654,166L658,166L659,165L658,159L663,160L665,158L665,154L667,152L668,152L669,154L673,156L676,156L680,161L680,163L683,166L690,166L696,169L702,175L710,175L711,176L713,175L716,175L720,177L724,177L727,179L729,179L734,176L740,176L746,171L746,169L744,167L744,166L745,167L749,167L751,165L753,165L756,162L756,161L762,161L764,159L761,156L756,153L754,154L752,153L749,153L749,150L751,151L755,147L754,145L755,139L753,137Z",
    "cx": 729.8,
    "cy": 196.7,
    "area": 9620,
    "isPrimary": true
  },
  {
    "id": 3,
    "country": "United States of America",
    "d": "M79,152L156,152L158,154L161,154L164,156L162,156L159,158L159,159L161,161L164,161L165,160L172,160L173,161L172,161L167,165L163,173L163,177L164,178L167,178L171,174L175,166L179,164L179,166L177,168L177,170L178,171L180,171L176,176L176,178L177,179L183,179L186,177L188,177L192,174L193,171L199,171L202,168L204,168L206,166L217,166L219,165L224,159L227,159L226,161L226,163L227,164L225,166L222,166L220,168L218,168L213,173L212,176L210,177L206,177L204,179L202,179L200,181L200,182L196,185L195,187L193,186L191,188L190,197L185,202L182,203L177,207L175,207L168,215L167,217L167,221L168,222L168,226L169,227L169,232L168,233L166,233L164,229L164,221L161,218L157,218L154,216L151,216L150,217L149,216L147,217L142,217L140,219L141,220L138,220L137,219L128,219L127,221L125,221L121,223L116,227L115,229L115,233L112,231L112,228L110,225L110,222L107,219L103,219L101,221L99,221L98,220L98,217L93,211L88,211L86,213L78,213L73,210L71,210L69,208L63,208L63,207L56,201L56,198L55,197L56,196L55,183L59,178L60,174L64,170L64,169L69,163L70,160L72,158L72,155L75,155L76,156L79,152Z",
    "cx": 125.4,
    "cy": 185.9,
    "area": 8142,
    "isPrimary": true
  },
  {
    "id": 4,
    "country": "Brazil",
    "d": "M224,312L225,312L225,316L224,317L224,319L225,320L225,322L228,325L230,325L236,322L237,323L239,323L241,320L242,321L247,321L248,322L251,319L252,316L253,316L253,318L255,321L255,325L256,327L261,331L261,333L262,334L263,334L265,332L267,332L274,336L274,338L275,339L278,338L282,340L290,340L292,341L298,347L303,348L305,351L305,357L304,358L304,360L302,364L298,368L297,371L293,376L293,392L291,395L292,397L287,409L286,410L281,410L276,413L274,413L266,420L266,427L267,428L267,431L264,434L263,437L260,439L258,443L258,446L257,445L254,442L245,437L245,435L247,433L247,432L253,427L253,422L251,420L250,420L251,419L251,415L249,413L246,413L246,412L243,409L240,408L238,406L238,404L237,403L238,393L235,390L235,388L233,386L229,386L227,378L225,376L222,376L218,373L214,372L212,370L212,368L211,367L211,363L210,362L206,362L201,366L197,367L195,366L195,364L193,361L192,361L190,363L186,361L183,355L185,352L185,349L188,346L194,345L195,344L195,341L196,340L196,330L195,329L195,327L196,327L198,325L196,323L200,323L201,322L201,323L203,325L208,327L215,321L215,319L213,315L217,316L219,314L221,314L224,312Z",
    "cx": 249.4,
    "cy": 366.7,
    "area": 7690,
    "isPrimary": true
  },
  {
    "id": 5,
    "country": "Australia",
    "d": "M842,372L845,372L846,373L850,373L852,374L849,377L849,379L847,381L848,383L850,384L850,385L854,389L857,390L860,393L863,393L866,390L868,386L868,383L869,382L870,376L872,372L873,373L873,380L875,382L877,382L878,383L878,387L879,388L879,397L885,402L886,408L890,412L890,414L893,418L894,424L893,425L893,430L887,442L886,442L883,446L881,446L878,449L878,450L870,459L868,463L866,464L862,464L858,467L856,467L854,465L851,465L848,467L847,466L843,466L841,465L841,458L840,457L840,450L841,449L840,447L838,447L832,452L831,451L830,446L828,444L824,442L819,441L818,442L813,442L812,443L804,444L799,447L796,447L795,449L793,449L792,450L782,450L774,455L772,454L772,450L775,446L775,431L774,430L774,427L773,426L776,422L774,418L777,413L777,411L783,406L789,405L791,403L800,401L806,395L807,391L810,392L812,390L812,388L813,388L820,380L822,380L825,384L830,384L831,383L831,380L832,378L833,378L836,374L840,374L842,372Z",
    "cx": 836.6,
    "cy": 420.6,
    "area": 7293,
    "isPrimary": true
  },
  {
    "id": 6,
    "country": "Denmark",
    "d": "M366,47L382,47L383,48L387,49L389,51L393,51L394,50L395,51L398,51L396,51L391,54L389,54L385,58L385,59L387,60L383,62L384,64L383,68L379,69L378,70L375,70L374,71L370,71L369,72L369,73L372,76L373,76L374,78L372,78L371,76L369,76L366,80L368,82L367,83L361,84L360,85L357,85L356,86L352,86L350,85L343,91L341,91L338,93L334,92L331,94L328,94L326,95L324,97L322,101L320,102L317,105L314,110L312,111L311,111L308,108L306,108L305,107L303,107L302,106L301,102L300,101L300,90L302,88L305,88L308,85L308,82L309,82L311,80L311,78L309,76L305,75L306,73L306,68L302,63L299,63L298,62L284,62L283,61L284,59L286,58L295,58L299,56L300,54L304,54L305,53L313,52L314,51L322,51L323,50L335,50L336,49L347,49L348,48L365,48L366,47Z",
    "cx": 337.4,
    "cy": 70.8,
    "area": 3545,
    "isPrimary": true
  },
  {
    "id": 7,
    "country": "Kazakhstan",
    "d": "M608,130L612,131L615,134L620,135L622,137L624,137L628,134L630,136L632,136L635,139L636,139L636,140L643,146L645,146L646,145L647,146L654,146L659,150L663,150L664,151L664,152L662,153L662,156L663,157L659,157L657,156L655,158L656,163L654,163L650,165L650,166L654,171L653,173L650,171L639,171L638,170L635,170L633,172L628,172L627,174L622,178L620,177L619,178L617,177L617,176L615,175L615,173L611,169L609,168L608,169L601,169L598,166L594,164L591,162L587,162L586,163L582,164L581,165L581,169L582,170L583,176L580,173L576,173L575,174L575,173L569,168L570,166L574,166L575,165L574,159L572,157L564,157L562,159L561,159L561,157L557,153L556,154L555,153L555,150L554,148L556,150L558,150L559,149L559,145L560,145L562,143L564,144L566,143L567,144L569,144L572,146L575,146L576,147L580,146L581,145L583,145L584,146L593,146L594,144L591,141L590,141L590,139L592,137L592,136L591,135L589,135L591,135L592,134L597,134L598,133L601,133L602,132L605,132L608,130Z",
    "cx": 611.8,
    "cy": 154.1,
    "area": 2927,
    "isPrimary": true
  },
  {
    "id": 8,
    "country": "Argentina",
    "d": "M212,409L216,412L218,412L219,410L221,410L225,414L226,414L227,416L230,416L234,419L237,420L238,421L237,422L236,427L238,429L239,428L240,429L246,429L240,439L240,445L241,446L240,451L241,452L241,454L246,458L248,463L247,465L244,467L238,467L237,468L235,468L234,469L235,475L233,476L229,475L228,476L228,479L229,481L231,482L230,484L231,485L231,489L227,493L227,495L228,497L231,499L233,500L233,503L231,505L231,507L230,508L230,513L232,515L227,515L225,514L224,512L219,508L219,505L220,504L219,503L219,497L217,493L218,492L217,491L217,489L215,488L212,482L211,476L209,472L210,471L210,467L208,464L208,461L209,460L209,457L208,456L209,450L205,442L205,439L206,438L205,436L205,432L206,431L206,428L207,427L207,422L206,421L206,418L207,418L209,416L210,414L210,411L212,409Z",
    "cx": 223.7,
    "cy": 454.2,
    "area": 2659,
    "isPrimary": true
  },
  {
    "id": 9,
    "country": "India",
    "d": "M653,202L655,202L658,205L658,207L660,209L658,210L659,214L661,216L667,219L665,221L665,223L668,226L676,230L683,230L685,233L689,233L690,234L692,234L694,236L694,240L695,241L695,245L696,246L696,248L692,249L690,251L690,254L688,255L682,261L682,262L671,272L672,274L672,283L671,284L671,290L666,296L664,295L663,291L661,288L661,286L657,279L657,277L653,271L653,268L650,262L650,258L649,257L649,255L650,254L648,251L648,247L646,246L644,248L644,251L641,251L638,248L640,246L638,244L636,244L634,242L638,242L642,240L642,238L638,233L637,229L638,228L641,228L648,219L650,210L648,208L647,208L646,204L651,204L653,202Z",
    "cx": 664.1,
    "cy": 246.3,
    "area": 2602,
    "isPrimary": true
  },
  {
    "id": 10,
    "country": "Algeria",
    "d": "M439,195L443,195L443,197L444,198L444,201L441,204L441,206L446,213L446,216L447,217L447,220L448,221L448,225L449,227L448,228L447,234L449,238L451,240L454,241L454,243L443,250L437,256L435,256L431,258L430,258L430,256L428,254L424,253L421,249L416,246L397,231L396,231L393,228L393,225L397,222L402,221L410,214L412,213L416,213L417,212L416,204L415,203L415,202L417,200L419,200L423,197L428,197L429,196L438,196L439,195Z",
    "cx": 427.1,
    "cy": 226.3,
    "area": 2234,
    "isPrimary": true
  },
  {
    "id": 11,
    "country": "Sudan",
    "d": "M529,247L531,247L533,249L534,255L535,256L535,260L538,264L537,264L534,267L534,270L533,271L533,278L532,279L532,281L529,284L528,288L526,289L526,293L525,294L525,296L523,297L523,300L528,304L531,310L528,310L525,313L516,313L513,310L510,310L509,311L507,309L504,304L500,300L500,299L495,295L495,292L490,282L490,278L491,277L491,275L492,273L495,271L495,257L497,257L499,255L498,254L498,250L523,250L525,251L529,247Z",
    "cx": 513.6,
    "cy": 277.8,
    "area": 2225,
    "isPrimary": true
  },
  {
    "id": 12,
    "country": "Democratic Republic of the Congo",
    "d": "M500,310L504,310L508,314L513,313L516,316L516,320L517,321L512,326L512,331L509,336L510,342L511,343L511,348L512,349L512,352L515,356L514,357L511,357L508,360L508,372L505,369L501,370L499,368L497,368L495,366L490,367L490,364L489,363L489,357L489,355L487,353L485,353L484,352L480,352L479,353L479,355L475,356L473,353L473,350L471,348L460,348L460,347L461,347L463,345L465,347L466,347L471,341L471,336L476,331L476,328L477,327L477,321L479,318L479,312L480,311L482,311L483,313L485,313L489,315L491,313L491,312L493,313L496,311L499,311L500,310Z",
    "cx": 493.9,
    "cy": 337.9,
    "area": 2000,
    "isPrimary": true
  },
  {
    "id": 13,
    "country": "Saudi Arabia",
    "d": "M540,213L544,214L557,224L565,224L567,226L568,226L568,227L574,232L574,236L576,238L576,239L578,241L579,241L579,242L583,246L586,246L587,247L592,248L592,251L590,255L584,258L576,258L574,259L570,261L567,265L566,264L563,264L562,263L559,263L558,264L557,263L555,263L554,265L551,260L548,257L548,256L544,253L541,243L537,239L536,236L528,225L528,223L531,223L533,221L534,221L536,219L536,215L540,213Z",
    "cx": 558.0,
    "cy": 240.6,
    "area": 1763,
    "isPrimary": true
  },
  {
    "id": 14,
    "country": "United States of America",
    "d": "M71,79L73,79L74,80L79,80L80,81L85,81L86,82L90,82L91,83L98,83L86,93L85,93L75,102L74,102L70,106L69,106L64,111L64,112L62,111L55,111L52,108L49,108L48,109L46,109L43,112L39,113L44,110L44,109L42,108L36,111L34,111L29,114L27,114L23,117L18,118L17,119L17,117L16,116L9,116L10,115L10,113L9,112L6,113L6,112L7,111L7,109L9,109L12,107L14,107L20,104L24,104L31,100L33,100L34,98L32,96L30,97L23,97L24,95L28,95L29,94L31,95L36,95L37,94L40,94L41,92L39,90L39,88L38,87L39,86L44,86L48,84L51,84L56,81L70,80L71,79Z",
    "cx": 52.9,
    "cy": 97.4,
    "area": 1707,
    "isPrimary": false
  },
  {
    "id": 15,
    "country": "Mongolia",
    "d": "M695,142L702,143L705,146L709,148L712,148L713,147L715,147L716,148L721,148L723,150L725,151L728,151L729,152L731,152L732,151L737,151L739,149L742,148L743,149L746,149L746,154L748,156L752,156L753,157L756,156L758,158L759,158L754,159L753,160L753,162L750,162L748,164L742,164L741,165L741,167L743,169L743,170L740,173L736,173L735,174L731,174L729,176L727,176L726,175L720,174L719,173L716,173L715,172L713,172L712,173L709,173L708,172L703,172L697,166L695,166L692,164L685,164L683,163L682,159L676,153L672,153L670,151L670,150L672,150L677,146L680,146L681,147L684,147L687,149L692,149L694,150L696,148L696,146L694,143L695,142Z",
    "cx": 714.5,
    "cy": 158.9,
    "area": 1657,
    "isPrimary": true
  },
  {
    "id": 16,
    "country": "Mexico",
    "d": "M64,211L68,211L78,216L86,216L89,214L92,214L95,217L95,220L97,223L99,224L102,224L104,222L107,222L107,225L109,228L109,231L110,233L112,235L114,235L111,242L111,253L113,256L113,258L119,263L128,263L129,262L131,262L134,259L135,257L135,254L137,252L143,252L142,253L142,257L140,260L138,260L134,263L131,262L128,265L128,267L130,269L127,269L125,271L125,272L124,272L119,268L116,268L115,269L110,269L109,268L107,268L104,266L102,266L96,261L94,261L88,256L88,253L89,252L89,247L87,245L85,240L80,235L79,229L74,222L74,215L72,213L67,212L65,215L65,221L64,220L64,211Z",
    "cx": 99.9,
    "cy": 241.9,
    "area": 1590,
    "isPrimary": true
  },
  {
    "id": 17,
    "country": "Iran (Islamic Republic of)",
    "d": "M553,186L555,188L559,188L562,186L562,188L565,191L565,192L567,194L569,194L573,197L579,197L584,194L586,191L591,191L594,193L597,193L599,195L602,196L603,197L603,203L602,204L603,206L603,210L605,214L607,216L606,220L608,224L612,227L612,229L614,230L613,230L610,233L610,235L605,235L604,234L601,234L599,233L596,229L593,229L592,230L587,230L580,226L578,222L573,217L568,217L566,211L564,209L561,208L561,207L559,205L559,203L561,201L560,200L560,198L558,196L557,196L557,195L555,193L553,189L553,186Z",
    "cx": 585.4,
    "cy": 210.2,
    "area": 1537,
    "isPrimary": true
  },
  {
    "id": 18,
    "country": "Libya",
    "d": "M456,210L457,211L462,211L463,212L465,212L465,213L468,216L473,217L476,219L480,219L482,217L482,212L484,212L485,211L489,211L491,213L493,213L495,217L494,218L494,220L495,221L495,241L496,242L496,248L496,254L492,255L488,253L486,251L479,248L477,246L472,244L470,242L463,244L460,242L458,242L454,238L453,238L450,234L451,232L451,221L450,219L452,216L451,214L452,214L456,210Z",
    "cx": 474.9,
    "cy": 230.4,
    "area": 1496,
    "isPrimary": true
  },
  {
    "id": 19,
    "country": "South Africa",
    "d": "M510,410L516,411L516,413L517,414L517,420L515,421L513,425L515,428L518,429L511,440L509,441L504,447L498,450L488,450L487,451L483,451L482,452L479,452L477,451L477,450L476,449L477,447L477,444L473,436L473,433L475,434L479,434L482,432L482,421L482,425L484,427L486,427L488,425L489,425L491,423L491,422L498,423L501,420L501,419L504,417L504,415L510,410Z",
    "cx": 496.5,
    "cy": 433.3,
    "area": 1076,
    "isPrimary": true
  },
  {
    "id": 20,
    "country": "Chad",
    "d": "M468,245L475,248L477,250L479,250L481,252L486,254L493,259L493,269L490,271L487,277L487,282L489,285L489,287L488,287L486,289L484,293L482,294L478,294L477,295L477,298L474,298L473,299L470,298L469,299L468,296L465,293L467,294L469,292L468,290L467,282L463,278L463,275L464,273L469,267L469,256L470,255L467,248L467,246L468,245Z",
    "cx": 477.6,
    "cy": 272.3,
    "area": 1070,
    "isPrimary": true
  },
  {
    "id": 21,
    "country": "Peru",
    "d": "M178,331L178,332L180,334L181,334L183,338L191,338L191,342L190,343L188,343L183,347L183,349L181,353L181,357L184,363L189,366L192,365L192,368L193,369L195,369L198,373L197,375L197,386L198,387L197,391L196,392L194,391L190,387L186,385L184,385L180,382L180,381L177,378L177,376L175,374L171,365L168,362L167,358L165,356L163,352L160,350L160,348L159,347L159,345L162,345L164,347L165,347L167,345L167,343L169,341L169,340L171,340L175,337L178,331Z",
    "cx": 180.4,
    "cy": 361.3,
    "area": 1051,
    "isPrimary": true
  },
  {
    "id": 22,
    "country": "Mali",
    "d": "M400,239L403,239L417,250L418,250L424,256L426,256L427,257L427,259L429,261L430,261L430,268L429,269L429,271L415,272L411,275L409,275L408,277L405,278L403,280L402,283L400,284L400,287L399,289L398,288L396,289L393,289L392,288L391,283L389,281L388,281L387,283L383,283L383,281L381,278L381,275L382,273L383,274L385,274L386,273L401,273L402,272L402,267L401,266L401,256L400,255L400,239Z",
    "cx": 407.1,
    "cy": 265.1,
    "area": 1050,
    "isPrimary": true
  },
  {
    "id": 23,
    "country": "Angola",
    "d": "M460,350L463,350L464,351L470,351L471,355L473,358L480,358L482,355L486,356L486,362L487,363L487,367L488,369L489,370L493,369L493,373L492,374L488,374L487,375L487,382L486,383L486,386L488,389L489,391L485,391L484,392L483,391L478,391L477,390L463,390L462,389L457,389L457,386L459,382L459,379L464,371L464,367L462,364L462,356L461,355L461,353L459,351L460,350Z",
    "cx": 473.9,
    "cy": 372.9,
    "area": 1029,
    "isPrimary": true
  },
  {
    "id": 24,
    "country": "Niger",
    "d": "M455,245L460,245L462,247L464,247L465,248L465,251L467,254L467,257L466,258L466,267L461,273L460,277L457,279L455,278L451,278L448,280L444,278L440,279L436,276L434,277L433,277L429,281L429,283L428,282L423,281L423,279L420,276L420,275L422,275L423,274L429,274L433,269L433,260L437,259L442,254L443,254L446,251L449,250L455,245Z",
    "cx": 448.3,
    "cy": 264.8,
    "area": 1012,
    "isPrimary": true
  },
  {
    "id": 25,
    "country": "Ethiopia",
    "d": "M539,276L540,277L542,276L543,277L546,277L552,283L550,286L550,288L552,290L554,290L554,292L557,296L561,298L563,298L566,300L568,300L568,301L561,309L557,309L553,312L550,312L548,311L544,314L542,314L538,311L534,310L531,304L526,299L528,297L528,293L529,292L529,290L531,288L531,286L535,281L535,278L538,278L539,276Z",
    "cx": 544.5,
    "cy": 296.8,
    "area": 946,
    "isPrimary": true
  },
  {
    "id": 26,
    "country": "Bolivia (Plurinational State of)",
    "d": "M206,365L208,365L209,370L212,374L216,375L221,379L224,379L226,387L229,389L232,389L232,391L235,394L235,397L234,398L231,396L224,398L221,402L221,406L221,407L218,407L217,408L216,407L210,406L208,409L206,409L206,405L203,402L204,401L204,399L200,392L200,390L201,389L201,387L200,386L200,375L201,374L201,372L199,370L203,368L206,365Z",
    "cx": 213.4,
    "cy": 388.8,
    "area": 913,
    "isPrimary": true
  },
  {
    "id": 27,
    "country": "Colombia",
    "d": "M182,288L186,288L184,290L184,292L183,293L183,295L185,297L185,301L188,304L193,304L195,307L200,307L199,308L199,312L201,315L200,316L200,320L197,320L196,321L195,320L192,323L193,324L192,326L192,330L194,332L194,335L193,336L191,335L184,335L184,334L178,327L174,325L170,325L168,323L167,323L167,321L170,318L171,314L172,313L172,305L171,304L171,301L173,299L173,298L175,298L176,297L176,295L182,288Z",
    "cx": 183.7,
    "cy": 314.0,
    "area": 907,
    "isPrimary": true
  },
  {
    "id": 28,
    "country": "Mauritania",
    "d": "M393,232L394,232L399,236L397,237L397,246L398,247L398,265L399,266L399,269L400,270L388,270L387,271L383,271L381,270L379,272L379,273L378,271L373,266L368,266L369,264L369,260L368,259L368,254L367,252L377,252L379,250L379,245L380,245L382,243L382,237L383,235L392,235L393,234L393,232Z",
    "cx": 385.7,
    "cy": 254.6,
    "area": 883,
    "isPrimary": true
  },
  {
    "id": 29,
    "country": "Egypt",
    "d": "M497,215L505,216L506,217L511,217L514,215L518,217L524,217L524,219L525,220L524,225L519,219L518,220L518,222L519,223L519,225L522,229L523,233L526,237L526,239L528,243L528,245L525,247L519,247L518,246L516,247L498,247L498,221L497,220L497,215Z",
    "cx": 511.0,
    "cy": 232.1,
    "area": 863,
    "isPrimary": true
  },
  {
    "id": 30,
    "country": "Nigeria",
    "d": "M436,279L440,282L442,282L443,281L446,283L449,283L451,281L455,281L456,282L458,282L460,280L462,281L463,286L460,289L459,293L456,297L454,303L452,301L449,302L446,305L445,309L441,311L437,310L436,307L433,304L428,303L428,296L431,291L431,283L433,281L433,280L435,280L436,279Z",
    "cx": 443.8,
    "cy": 293.3,
    "area": 757,
    "isPrimary": true
  },
  {
    "id": 31,
    "country": "Pakistan",
    "d": "M638,196L647,196L647,197L650,200L651,200L651,201L644,201L642,203L643,204L644,208L647,211L646,213L646,216L645,217L645,219L643,221L641,225L640,226L637,225L634,229L634,232L636,233L636,235L638,236L639,239L633,239L631,240L629,238L629,237L625,234L624,235L617,235L616,236L612,236L613,235L613,233L615,233L617,231L617,229L615,228L615,226L611,223L618,223L619,222L622,222L625,219L624,216L627,216L629,214L631,214L633,211L633,209L637,204L637,198L636,197L638,196Z",
    "cx": 632.5,
    "cy": 219.9,
    "area": 748,
    "isPrimary": true
  },
  {
    "id": 32,
    "country": "United Republic of Tanzania",
    "d": "M518,334L518,336L520,338L526,338L527,337L527,335L529,334L531,336L538,340L538,341L542,345L541,347L541,351L543,353L542,354L542,361L543,362L543,364L545,366L542,368L539,368L538,369L534,369L533,368L531,369L530,368L530,364L528,362L526,361L523,361L518,358L517,354L514,351L514,345L516,344L518,340L517,339L518,337L518,334Z",
    "cx": 529.7,
    "cy": 351.5,
    "area": 739,
    "isPrimary": true
  },
  {
    "id": 33,
    "country": "Venezuela (Bolivarian Republic of)",
    "d": "M193,288L198,288L202,291L206,291L210,293L217,291L220,294L222,294L222,297L224,299L223,300L223,302L221,304L221,308L222,310L216,313L214,313L210,311L209,313L212,319L211,321L208,324L204,322L204,319L203,318L203,316L204,315L202,312L203,306L201,304L196,304L196,303L194,301L188,301L188,297L186,294L187,290L188,289L187,291L187,294L189,296L190,296L192,294L192,291L191,290L193,288Z",
    "cx": 206.8,
    "cy": 302.2,
    "area": 714,
    "isPrimary": true
  },
  {
    "id": 34,
    "country": "T\u00fcrkiye",
    "d": "M522,177L528,180L531,180L532,181L539,181L542,179L546,179L548,180L548,183L550,184L550,188L551,189L551,191L549,191L548,192L542,192L541,193L535,193L534,194L530,193L529,194L529,195L528,194L523,194L519,196L514,193L512,193L511,194L503,193L503,192L501,190L502,188L501,187L500,183L506,183L508,181L513,181L522,177Z",
    "cx": 525.6,
    "cy": 186.8,
    "area": 700,
    "isPrimary": true
  },
  {
    "id": 35,
    "country": "Namibia",
    "d": "M457,392L461,392L462,393L477,393L478,394L484,394L484,403L483,404L483,407L481,407L480,408L480,421L479,422L479,431L474,431L474,430L472,428L470,430L469,429L468,425L466,422L466,417L465,416L466,409L462,404L459,398L459,396L457,394L457,392Z",
    "cx": 472.3,
    "cy": 408.4,
    "area": 688,
    "isPrimary": true
  },
  {
    "id": 36,
    "country": "Zambia",
    "d": "M515,359L516,359L517,361L519,361L521,363L522,363L524,366L523,367L522,378L520,378L518,380L514,381L513,383L512,383L507,388L506,388L503,392L499,392L497,390L492,390L489,386L489,384L489,377L493,377L495,375L495,372L496,371L498,371L501,373L505,372L505,373L507,374L510,378L513,378L514,377L514,372L510,370L511,368L511,363L510,362L511,360L514,360L515,359Z",
    "cx": 506.4,
    "cy": 377.1,
    "area": 604,
    "isPrimary": true
  },
  {
    "id": 37,
    "country": "Canada",
    "d": "M234,72L235,72L233,75L233,77L235,79L237,75L244,72L247,72L246,74L248,76L253,76L254,75L257,75L261,78L264,78L268,80L269,82L267,84L267,86L269,88L273,89L275,91L275,92L272,95L269,95L267,91L262,91L260,93L260,95L261,96L264,100L262,102L260,102L256,100L254,102L254,103L256,105L251,104L251,103L248,100L248,99L246,98L246,97L247,97L251,93L252,93L256,88L247,79L245,80L235,80L234,79L228,80L226,78L226,77L231,73L233,73L234,72Z",
    "cx": 253.8,
    "cy": 86.0,
    "area": 602,
    "isPrimary": false
  },
  {
    "id": 38,
    "country": "Mozambique",
    "d": "M543,370L545,370L545,373L546,374L546,383L541,389L536,391L526,401L527,403L527,406L528,407L528,415L527,417L526,418L522,418L520,420L520,415L519,414L519,411L518,410L522,406L522,404L524,402L524,401L524,399L523,398L524,396L524,389L519,385L516,385L515,384L523,380L524,382L527,382L526,384L526,387L527,389L529,391L530,391L533,387L533,381L530,376L529,372L530,371L531,372L533,371L534,372L539,372L543,370Z",
    "cx": 531.2,
    "cy": 390.1,
    "area": 586,
    "isPrimary": true
  },
  {
    "id": 39,
    "country": "Ukraine",
    "d": "M511,141L515,141L515,142L518,145L519,145L519,146L521,148L526,148L527,149L530,149L532,150L532,154L530,154L527,158L520,160L519,161L519,163L521,164L520,165L518,164L519,162L517,160L514,160L512,158L510,159L508,159L507,157L501,152L493,153L492,154L491,153L486,153L486,152L487,151L487,149L490,146L490,144L489,143L491,142L496,142L500,144L507,144L508,142L510,142L511,141Z",
    "cx": 509.9,
    "cy": 150.6,
    "area": 579,
    "isPrimary": true
  },
  {
    "id": 40,
    "country": "Afghanistan",
    "d": "M631,190L633,192L633,194L634,195L633,197L634,198L634,203L632,203L631,204L631,206L632,207L630,208L630,211L629,212L624,213L621,216L622,219L618,219L617,220L611,220L609,219L610,217L610,214L608,213L606,210L606,207L605,206L605,203L606,201L610,201L612,199L613,199L616,196L615,195L617,194L628,195L631,192L631,190Z",
    "cx": 619.6,
    "cy": 205.7,
    "area": 569,
    "isPrimary": true
  },
  {
    "id": 41,
    "country": "France",
    "d": "M428,146L430,146L434,149L436,150L439,150L441,152L442,152L442,155L441,155L437,160L437,161L439,162L439,168L440,169L439,170L437,170L436,169L432,169L430,170L428,173L426,173L423,171L422,172L418,171L419,165L420,164L419,160L412,154L412,153L414,153L415,154L418,152L423,151L425,150L428,147L428,146Z",
    "cx": 428.4,
    "cy": 159.6,
    "area": 519,
    "isPrimary": true
  },
  {
    "id": 42,
    "country": "Sweden",
    "d": "M475,86L481,89L482,91L482,94L481,93L479,94L473,101L470,102L467,105L467,111L469,113L470,113L470,114L469,116L468,116L466,118L465,124L461,126L460,127L458,126L459,124L455,119L456,115L458,113L457,111L458,110L458,108L456,104L457,102L459,102L461,100L462,95L464,94L467,89L469,89L471,87L474,87L475,86Z",
    "cx": 466.3,
    "cy": 104.5,
    "area": 503,
    "isPrimary": true
  },
  {
    "id": 43,
    "country": "Myanmar",
    "d": "M722,227L724,230L724,235L722,237L722,241L725,243L726,242L729,246L729,248L734,251L733,253L726,256L726,260L725,261L725,263L727,265L727,266L725,264L723,266L723,267L723,268L719,269L719,265L718,264L718,262L715,256L711,253L712,243L713,243L715,241L716,235L717,234L716,232L717,231L720,231L722,227Z",
    "cx": 720.8,
    "cy": 249.1,
    "area": 483,
    "isPrimary": true
  },
  {
    "id": 44,
    "country": "Botswana",
    "d": "M490,395L492,396L498,395L501,401L503,402L505,406L507,408L508,408L507,408L506,410L501,414L501,416L499,417L498,420L494,420L492,418L490,419L486,424L484,424L485,423L485,420L482,417L482,410L486,408L486,396L489,396L490,395Z",
    "cx": 493.2,
    "cy": 408.6,
    "area": 483,
    "isPrimary": true
  },
  {
    "id": 45,
    "country": "Madagascar",
    "d": "M574,377L575,377L576,379L576,382L577,383L575,385L574,393L571,398L571,401L567,409L566,415L562,419L559,419L556,416L556,408L559,403L559,391L561,388L566,387L571,382L572,379L574,377Z",
    "cx": 565.4,
    "cy": 399.0,
    "area": 471,
    "isPrimary": true
  },
  {
    "id": 46,
    "country": "Central African Republic",
    "d": "M489,290L490,290L492,292L492,296L495,299L496,299L501,305L502,305L503,308L502,307L499,307L493,310L491,309L489,311L489,312L488,311L485,311L482,308L479,308L478,310L476,312L476,314L475,313L473,313L471,314L470,316L466,311L466,307L468,304L468,302L473,302L475,300L476,301L478,300L480,298L480,297L484,296L489,290Z",
    "cx": 483.4,
    "cy": 304.0,
    "area": 470,
    "isPrimary": true
  },
  {
    "id": 47,
    "country": "Kenya",
    "d": "M530,312L531,313L532,312L533,313L536,313L538,315L540,316L543,316L544,317L548,314L550,315L550,316L548,318L548,332L549,334L547,336L544,342L542,342L537,336L534,335L530,332L530,328L529,327L532,322L532,320L529,314L530,312Z",
    "cx": 539.5,
    "cy": 325.9,
    "area": 450,
    "isPrimary": true
  },
  {
    "id": 48,
    "country": "Spain",
    "d": "M398,172L411,172L412,173L417,173L420,175L422,175L423,174L426,176L428,176L426,178L423,178L420,181L417,186L418,187L417,188L416,191L412,194L406,194L405,195L403,195L401,193L400,193L399,192L400,191L400,188L401,187L400,185L402,182L403,176L402,175L397,175L396,174L398,172Z",
    "cx": 410.0,
    "cy": 182.1,
    "area": 448,
    "isPrimary": true
  },
  {
    "id": 49,
    "country": "Somalia",
    "d": "M576,288L579,288L579,294L574,303L573,307L571,309L567,316L564,319L561,320L555,326L552,331L551,331L551,318L554,314L556,314L558,312L562,312L572,300L571,298L568,298L565,296L563,296L559,294L556,290L558,290L560,292L562,292L563,291L568,291L570,289L575,289L576,288Z",
    "cx": 564.9,
    "cy": 306.4,
    "area": 441,
    "isPrimary": true
  },
  {
    "id": 50,
    "country": "Turkmenistan",
    "d": "M591,175L595,176L598,180L602,180L604,184L609,188L615,191L617,191L614,192L613,193L613,196L609,198L607,198L604,194L601,193L597,190L594,190L591,188L586,188L584,189L583,191L582,191L582,188L579,183L579,182L581,182L582,181L581,177L584,180L585,179L586,180L588,180L589,179L589,177L591,175Z",
    "cx": 596.9,
    "cy": 186.3,
    "area": 407,
    "isPrimary": true
  },
  {
    "id": 51,
    "country": "Finland",
    "d": "M488,83L492,83L493,84L492,86L495,89L496,89L495,90L495,92L497,94L497,98L499,100L499,102L502,104L496,110L494,110L493,111L488,111L487,112L483,112L481,111L481,109L479,105L488,98L488,96L484,93L484,89L483,88L483,86L484,87L486,87L488,85L488,83Z",
    "cx": 490.1,
    "cy": 99.6,
    "area": 403,
    "isPrimary": true
  },
  {
    "id": 52,
    "country": "Indonesia",
    "d": "M790,314L793,314L794,315L794,318L795,319L795,325L792,331L790,333L789,340L787,341L785,339L783,339L782,338L780,338L779,339L775,338L773,337L772,333L770,331L770,329L769,328L769,324L770,324L772,326L777,326L779,324L781,325L786,324L790,317L790,314Z",
    "cx": 783.4,
    "cy": 329.0,
    "area": 394,
    "isPrimary": true
  },
  {
    "id": 53,
    "country": "Iraq",
    "d": "M549,194L554,195L554,196L558,200L558,201L556,203L556,206L564,213L565,218L564,218L562,221L559,221L556,220L553,217L552,217L544,211L541,210L539,208L545,203L546,201L545,197L549,194Z",
    "cx": 552.6,
    "cy": 208.1,
    "area": 381,
    "isPrimary": true
  },
  {
    "id": 54,
    "country": "Uzbekistan",
    "d": "M586,165L591,165L595,167L600,172L608,172L609,171L611,172L614,178L616,180L619,180L621,182L623,181L623,182L619,185L619,186L621,188L622,188L622,191L621,191L620,191L620,190L618,188L615,188L608,184L602,177L598,177L598,175L595,173L590,172L586,176L586,177L585,175L585,170L584,169L584,166L586,165Z",
    "cx": 603.9,
    "cy": 176.5,
    "area": 360,
    "isPrimary": true
  },
  {
    "id": 55,
    "country": "Germany",
    "d": "M448,132L451,133L453,135L457,133L458,133L460,135L460,138L461,139L461,142L462,143L457,144L455,146L455,149L457,151L458,151L458,152L457,152L456,154L454,155L444,154L445,153L445,151L441,148L440,142L443,139L444,136L446,136L447,135L448,132Z",
    "cx": 450.6,
    "cy": 143.5,
    "area": 359,
    "isPrimary": true
  },
  {
    "id": 56,
    "country": "Yemen",
    "d": "M576,261L582,261L585,267L584,267L582,269L581,272L579,273L575,273L573,275L569,276L566,278L564,278L561,280L557,280L558,277L555,271L557,268L557,266L558,267L562,266L563,267L566,267L568,268L572,263L576,261Z",
    "cx": 569.3,
    "cy": 270.2,
    "area": 343,
    "isPrimary": true
  },
  {
    "id": 57,
    "country": "Cameroon",
    "d": "M464,288L465,288L466,291L465,290L463,291L462,292L462,294L466,298L466,302L463,307L464,308L464,312L466,316L468,318L468,320L464,318L458,318L451,319L451,316L447,311L447,310L448,309L449,305L451,305L452,304L453,306L455,306L456,305L458,301L458,299L461,295L461,293L464,288Z",
    "cx": 458.5,
    "cy": 308.1,
    "area": 339,
    "isPrimary": true
  },
  {
    "id": 58,
    "country": "Morocco",
    "d": "M402,201L404,201L405,202L412,202L413,204L413,209L414,210L411,210L409,212L407,212L406,213L406,215L404,215L402,217L402,218L399,218L394,221L390,226L384,226L389,222L390,220L390,216L393,210L394,210L395,208L398,207L400,205L402,201Z",
    "cx": 400.2,
    "cy": 212.0,
    "area": 322,
    "isPrimary": true
  },
  {
    "id": 59,
    "country": "Zimbabwe",
    "d": "M513,386L514,387L517,387L519,388L522,392L521,394L521,402L519,404L517,408L513,408L509,406L501,396L501,395L505,394L507,392L507,391L513,386Z",
    "cx": 513.0,
    "cy": 397.1,
    "area": 321,
    "isPrimary": true
  },
  {
    "id": 60,
    "country": "Thailand",
    "d": "M732,256L734,256L734,257L737,259L737,265L738,266L740,265L743,265L745,263L746,263L749,266L749,268L752,272L752,274L747,274L745,275L743,277L742,280L741,280L739,278L737,278L735,280L735,281L735,278L732,274L732,271L733,269L728,262L729,261L729,258L730,258L732,256Z",
    "cx": 739.0,
    "cy": 268.8,
    "area": 320,
    "isPrimary": true
  },
  {
    "id": 61,
    "country": "Chile",
    "d": "M198,395L199,395L199,397L201,399L201,404L203,406L203,409L204,411L205,412L207,412L207,414L203,418L204,420L204,427L203,428L203,431L202,432L202,436L203,437L202,439L202,443L203,444L203,446L206,450L206,455L205,456L206,457L206,460L205,461L205,464L207,467L206,471L207,472L208,478L208,479L205,477L205,473L204,472L204,469L202,465L203,447L202,446L202,442L201,441L201,434L200,433L201,431L201,423L200,422L200,414L199,413L199,399L198,398L198,395Z",
    "cx": 202.9,
    "cy": 435.4,
    "area": 320,
    "isPrimary": true
  },
  {
    "id": 62,
    "country": "Poland",
    "d": "M468,133L485,134L486,136L485,140L486,141L487,145L484,149L483,148L479,148L478,149L477,148L473,147L471,145L464,143L464,139L463,138L463,136L468,133Z",
    "cx": 475.6,
    "cy": 140.2,
    "area": 318,
    "isPrimary": true
  },
  {
    "id": 63,
    "country": "Paraguay",
    "d": "M230,399L234,401L235,407L238,410L243,412L245,416L248,416L247,424L244,427L242,426L240,426L239,425L241,421L241,420L239,418L234,416L230,413L228,413L224,409L224,402L226,400L229,400L230,399Z",
    "cx": 235.6,
    "cy": 412.2,
    "area": 310,
    "isPrimary": true
  },
  {
    "id": 64,
    "country": "Indonesia",
    "d": "M726,310L729,310L738,319L739,321L742,322L747,326L749,330L749,332L751,333L753,337L755,338L755,341L756,342L755,345L755,347L753,347L747,341L747,340L742,334L740,329L737,326L736,321L733,318L732,318L732,317L726,311L726,310Z",
    "cx": 743.7,
    "cy": 329.9,
    "area": 284,
    "isPrimary": false
  },
  {
    "id": 65,
    "country": "Papua New Guinea",
    "d": "M871,340L878,342L884,347L883,348L885,350L887,350L888,351L887,355L890,358L891,361L893,363L894,363L893,364L892,363L890,363L887,359L887,358L885,356L883,356L880,354L878,355L875,358L875,359L873,360L870,360L871,340Z",
    "cx": 878.5,
    "cy": 351.4,
    "area": 276,
    "isPrimary": true
  },
  {
    "id": 66,
    "country": "Canada",
    "d": "M172,73L174,75L176,74L182,75L183,74L183,76L184,77L185,77L189,73L191,73L191,75L189,78L189,79L191,81L190,82L188,82L187,83L180,83L179,82L176,82L174,83L171,83L170,84L166,84L165,83L164,84L163,83L160,83L160,82L168,82L169,81L168,79L165,79L165,77L164,76L161,76L163,75L166,75L167,74L171,74L172,73Z",
    "cx": 176.5,
    "cy": 78.7,
    "area": 255,
    "isPrimary": false
  },
  {
    "id": 67,
    "country": "Canada",
    "d": "M276,48L281,48L282,49L302,49L298,49L295,51L291,51L290,52L284,53L283,54L277,54L274,56L270,56L268,57L267,58L263,59L261,61L249,61L250,60L256,60L262,57L263,56L263,54L266,54L268,52L267,51L262,51L264,50L275,49L276,48Z",
    "cx": 274.2,
    "cy": 53.2,
    "area": 251,
    "isPrimary": false
  },
  {
    "id": 68,
    "country": "Norway",
    "d": "M465,87L466,87L464,89L464,90L460,93L460,96L458,98L458,99L457,99L454,102L454,108L455,109L455,112L454,114L453,115L451,113L445,118L443,118L440,117L440,115L439,114L439,108L448,103L450,103L459,94L459,93L464,89L465,87Z",
    "cx": 449.0,
    "cy": 107.4,
    "area": 248,
    "isPrimary": true
  },
  {
    "id": 69,
    "country": "C\u00f4te d'Ivoire",
    "d": "M394,292L397,292L398,293L400,292L402,294L407,294L408,295L408,298L406,302L406,307L407,308L405,308L400,308L399,309L395,310L395,307L394,305L392,304L392,301L394,297L394,294L393,293L394,292Z",
    "cx": 399.8,
    "cy": 300.6,
    "area": 238,
    "isPrimary": true
  },
  {
    "id": 70,
    "country": "Papua New Guinea",
    "d": "M858,336L863,336L866,338L868,338L868,357L866,356L862,356L861,357L861,356L863,355L862,349L858,345L854,343L851,343L848,340L845,340L845,339L848,338L850,341L853,341L854,339L855,339L858,336Z",
    "cx": 861.3,
    "cy": 344.4,
    "area": 236,
    "isPrimary": false
  },
  {
    "id": 71,
    "country": "Congo",
    "d": "M473,316L475,316L476,317L475,319L475,323L474,324L474,329L469,335L468,341L465,344L464,342L462,343L456,343L457,342L457,340L457,338L458,337L459,338L464,338L466,335L466,331L464,328L466,324L463,321L462,321L470,323L473,316Z",
    "cx": 467.4,
    "cy": 330.8,
    "area": 229,
    "isPrimary": true
  },
  {
    "id": 72,
    "country": "Romania",
    "d": "M497,155L500,159L500,161L501,162L501,164L503,166L503,168L501,168L500,167L497,167L496,168L489,168L488,168L488,167L486,165L484,165L482,163L482,162L484,160L484,158L486,156L491,156L492,157L493,156L496,156L497,155Z",
    "cx": 492.6,
    "cy": 162.1,
    "area": 219,
    "isPrimary": true
  },
  {
    "id": 73,
    "country": "Oman",
    "d": "M595,240L595,241L598,244L601,244L603,246L603,250L599,255L599,257L595,261L595,262L593,262L591,265L589,265L587,266L585,262L585,260L592,257L594,255L594,251L595,250L595,248L593,246L593,244L595,240Z",
    "cx": 594.9,
    "cy": 253.8,
    "area": 207,
    "isPrimary": true
  },
  {
    "id": 74,
    "country": "Belarus",
    "d": "M498,128L504,129L509,135L507,136L507,138L508,139L507,139L506,141L499,141L495,139L492,139L491,140L489,140L488,139L489,138L489,136L488,135L492,134L494,132L494,131L498,128Z",
    "cx": 499.0,
    "cy": 135.3,
    "area": 203,
    "isPrimary": true
  },
  {
    "id": 75,
    "country": "Burkina Faso",
    "d": "M415,275L418,275L418,278L420,280L420,282L421,283L423,283L424,285L422,285L419,287L418,286L416,286L415,287L409,287L407,288L407,291L403,291L402,290L402,288L405,284L405,282L410,278L412,278L413,276L415,275Z",
    "cx": 412.4,
    "cy": 283.2,
    "area": 196,
    "isPrimary": true
  },
  {
    "id": 76,
    "country": "Morocco",
    "d": "M380,229L390,229L390,232L388,232L387,233L381,233L380,234L380,242L378,242L376,244L376,249L367,249L368,248L369,244L374,239L374,236L375,234L377,233L380,229Z",
    "cx": 377.5,
    "cy": 238.6,
    "area": 188,
    "isPrimary": false
  },
  {
    "id": 77,
    "country": "India",
    "d": "M711,224L716,224L716,225L718,227L719,227L719,228L717,228L713,232L714,233L713,235L713,238L712,240L710,240L709,241L710,243L709,244L708,242L706,241L709,238L707,236L705,236L704,235L700,235L700,234L698,233L700,233L704,231L707,228L707,227L711,224Z",
    "cx": 709.5,
    "cy": 232.1,
    "area": 183,
    "isPrimary": false
  },
  {
    "id": 78,
    "country": "Congo",
    "d": "M456,321L459,321L459,324L460,325L462,324L462,327L461,328L463,331L463,335L457,334L455,336L454,337L454,340L452,338L452,337L449,334L449,329L450,328L450,326L454,326L456,324L456,321Z",
    "cx": 455.9,
    "cy": 330.1,
    "area": 176,
    "isPrimary": false
  },
  {
    "id": 79,
    "country": "Ecuador",
    "d": "M165,325L168,326L169,328L174,328L175,330L175,332L173,334L173,335L169,337L166,340L164,344L162,343L163,338L160,335L161,330L165,325Z",
    "cx": 166.7,
    "cy": 333.1,
    "area": 175,
    "isPrimary": true
  },
  {
    "id": 80,
    "country": "Italy",
    "d": "M454,159L456,159L459,162L457,162L455,164L455,170L457,172L459,172L459,173L462,176L470,181L468,183L464,179L463,179L461,177L459,177L457,175L456,175L448,166L442,167L443,163L445,162L446,163L448,163L452,161L454,159Z",
    "cx": 454.6,
    "cy": 168.9,
    "area": 173,
    "isPrimary": true
  },
  {
    "id": 81,
    "country": "Ghana",
    "d": "M416,289L418,292L417,293L418,294L418,297L419,298L418,300L419,306L417,306L412,309L411,308L409,307L409,302L411,299L410,290L415,290L416,289Z",
    "cx": 413.9,
    "cy": 299.2,
    "area": 170,
    "isPrimary": true
  },
  {
    "id": 82,
    "country": "United Kingdom of Great Britain and Northern Ireland",
    "d": "M410,121L411,121L413,123L415,122L415,127L418,130L418,132L424,140L422,142L423,143L418,144L415,144L415,142L413,141L413,138L414,138L416,136L416,133L414,129L411,129L409,127L410,126L409,124L410,121Z",
    "cx": 416.2,
    "cy": 134.0,
    "area": 161,
    "isPrimary": true
  },
  {
    "id": 83,
    "country": "Guinea",
    "d": "M375,284L381,285L382,286L387,286L388,285L389,286L389,289L391,291L390,293L391,294L391,296L390,297L390,299L389,300L389,299L389,298L387,296L385,296L385,294L382,290L379,290L376,293L372,289L373,287L375,287L376,286L375,284Z",
    "cx": 382.9,
    "cy": 290.1,
    "area": 157,
    "isPrimary": true
  },
  {
    "id": 84,
    "country": "Kyrgyzstan",
    "d": "M636,173L638,173L639,174L650,174L652,175L652,176L651,176L649,178L646,178L645,180L642,180L641,181L639,182L638,184L634,184L633,183L635,182L636,180L632,177L629,177L630,175L635,175L636,173Z",
    "cx": 640.1,
    "cy": 177.5,
    "area": 148,
    "isPrimary": true
  },
  {
    "id": 85,
    "country": "Uganda",
    "d": "M526,315L527,315L528,319L529,320L528,324L526,326L523,326L521,327L518,331L515,331L514,331L515,330L515,327L519,322L519,316L525,316L526,315Z",
    "cx": 522.0,
    "cy": 322.6,
    "area": 148,
    "isPrimary": true
  },
  {
    "id": 86,
    "country": "Japan",
    "d": "M836,181L839,185L839,187L840,188L839,190L841,193L841,196L842,198L837,201L833,200L832,201L833,203L832,204L831,204L831,203L829,201L826,201L824,201L821,203L820,203L822,201L830,200L831,199L831,197L836,193L837,191L836,181Z",
    "cx": 835.1,
    "cy": 195.3,
    "area": 146,
    "isPrimary": true
  },
  {
    "id": 87,
    "country": "Syrian Arab Republic",
    "d": "M541,195L544,195L543,196L543,202L541,204L539,204L534,208L530,209L530,207L532,205L532,203L530,201L531,197L532,196L540,196L541,195Z",
    "cx": 536.3,
    "cy": 201.0,
    "area": 146,
    "isPrimary": true
  },
  {
    "id": 88,
    "country": "Uruguay",
    "d": "M244,439L246,440L247,442L249,442L251,444L255,446L255,449L256,451L254,453L252,453L248,453L247,452L243,451L243,449L244,448L243,446L243,440L244,439Z",
    "cx": 248.6,
    "cy": 447.3,
    "area": 142,
    "isPrimary": true
  },
  {
    "id": 89,
    "country": "Guyana",
    "d": "M227,300L228,300L230,304L233,306L233,309L231,310L231,315L233,317L234,320L232,320L231,321L230,322L228,321L227,319L228,317L228,312L227,311L227,309L226,308L224,308L224,305L226,303L226,301L227,300Z",
    "cx": 229.1,
    "cy": 310.7,
    "area": 132,
    "isPrimary": true
  },
  {
    "id": 90,
    "country": "Viet Nam",
    "d": "M747,277L751,277L752,278L756,278L758,277L759,278L759,283L758,283L756,285L755,285L753,288L750,289L747,285L747,282L746,281L746,278L747,277Z",
    "cx": 752.2,
    "cy": 281.9,
    "area": 130,
    "isPrimary": true
  },
  {
    "id": 91,
    "country": "Lao People's Democratic Republic",
    "d": "M740,250L742,253L746,254L747,255L747,256L745,258L748,261L749,261L755,268L755,269L757,270L757,272L759,274L756,274L755,275L754,275L755,274L755,272L752,268L751,264L748,261L744,260L740,262L740,259L739,257L736,255L737,252L738,252L740,250Z",
    "cx": 745.8,
    "cy": 260.4,
    "area": 129,
    "isPrimary": true
  },
  {
    "id": 92,
    "country": "Senegal",
    "d": "M369,269L372,269L374,271L375,271L375,272L378,275L378,279L380,281L380,282L375,281L374,281L375,279L370,276L366,277L365,274L367,270L369,269Z",
    "cx": 372.4,
    "cy": 275.0,
    "area": 117,
    "isPrimary": true
  },
  {
    "id": 93,
    "country": "Tunisia",
    "d": "M447,195L450,195L451,196L450,197L451,200L449,203L449,206L453,209L453,210L451,211L449,213L444,207L444,204L446,202L446,196L447,195Z",
    "cx": 448.1,
    "cy": 203.8,
    "area": 104,
    "isPrimary": true
  },
  {
    "id": 94,
    "country": "Suriname",
    "d": "M236,308L243,308L242,310L243,317L242,318L241,317L240,318L239,317L237,319L236,318L234,314L234,312L236,310L236,308Z",
    "cx": 238.8,
    "cy": 313.0,
    "area": 91,
    "isPrimary": true
  },
  {
    "id": 95,
    "country": "Viet Nam",
    "d": "M748,245L752,247L752,248L755,251L752,254L751,256L751,259L750,259L749,257L750,256L750,254L747,251L744,251L742,248L743,247L746,247L748,245Z",
    "cx": 749.0,
    "cy": 250.7,
    "area": 89,
    "isPrimary": false
  },
  {
    "id": 96,
    "country": "Canada",
    "d": "M233,152L238,152L238,153L236,153L235,154L236,155L235,159L237,160L237,161L235,161L234,162L230,163L229,162L230,160L230,157L229,156L227,156L233,152Z",
    "cx": 232.8,
    "cy": 157.1,
    "area": 83,
    "isPrimary": false
  },
  {
    "id": 97,
    "country": "Bulgaria",
    "d": "M497,170L500,170L501,171L500,174L496,177L493,177L491,176L489,176L488,175L488,171L496,171L497,170Z",
    "cx": 494.2,
    "cy": 173.3,
    "area": 83,
    "isPrimary": true
  },
  {
    "id": 98,
    "country": "Tajikistan",
    "d": "M625,185L626,186L638,187L639,189L642,189L643,191L639,191L636,193L635,190L631,187L626,192L625,192L625,188L623,186L625,185Z",
    "cx": 632.4,
    "cy": 188.7,
    "area": 83,
    "isPrimary": true
  },
  {
    "id": 99,
    "country": "Nepal",
    "d": "M670,220L672,220L674,222L678,223L682,227L691,229L691,231L690,231L689,230L686,230L682,227L676,227L670,224L668,222L670,220Z",
    "cx": 678.1,
    "cy": 225.3,
    "area": 83,
    "isPrimary": true
  },
  {
    "id": 100,
    "country": "Democratic People's Republic of Korea",
    "d": "M800,174L800,180L797,183L797,186L799,188L797,189L794,189L794,188L794,186L791,183L790,183L790,182L793,179L795,179L796,180L798,178L800,174Z",
    "cx": 795.7,
    "cy": 182.5,
    "area": 82,
    "isPrimary": true
  },
  {
    "id": 101,
    "country": "Iceland",
    "d": "M373,95L375,97L377,95L379,96L381,95L389,95L389,97L388,97L387,98L384,98L380,100L375,100L373,98L373,95Z",
    "cx": 380.6,
    "cy": 97.2,
    "area": 76,
    "isPrimary": true
  },
  {
    "id": 102,
    "country": "Serbia",
    "d": "M477,163L479,163L484,168L485,168L484,170L486,172L486,173L483,173L482,174L480,173L478,173L477,174L476,173L479,170L477,163Z",
    "cx": 480.8,
    "cy": 169.3,
    "area": 74,
    "isPrimary": true
  },
  {
    "id": 103,
    "country": "Bangladesh",
    "d": "M696,235L697,235L700,238L705,238L705,239L703,241L703,243L704,244L703,246L699,247L698,243L697,242L697,236L696,235Z",
    "cx": 700.3,
    "cy": 241.2,
    "area": 74,
    "isPrimary": true
  },
  {
    "id": 104,
    "country": "Viet Nam",
    "d": "M762,273L763,277L764,278L764,281L765,282L764,283L764,286L759,289L756,293L754,293L754,290L757,290L758,289L758,287L762,284L762,279L761,278L761,275L762,273Z",
    "cx": 760.5,
    "cy": 284.3,
    "area": 74,
    "isPrimary": false
  },
  {
    "id": 105,
    "country": "Nicaragua",
    "d": "M149,276L152,276L151,278L151,282L150,283L150,287L149,287L146,284L142,282L142,281L144,279L146,279L149,276Z",
    "cx": 147.7,
    "cy": 281.1,
    "area": 74,
    "isPrimary": true
  },
  {
    "id": 106,
    "country": "Canada",
    "d": "M158,70L166,70L167,71L172,71L168,71L167,72L163,72L162,73L160,73L159,74L155,74L154,75L149,76L148,75L149,74L153,73L158,70Z",
    "cx": 158.5,
    "cy": 72.4,
    "area": 73,
    "isPrimary": false
  },
  {
    "id": 107,
    "country": "Slovakia",
    "d": "M479,154L482,154L484,155L482,156L480,160L476,160L474,161L471,160L469,158L470,156L474,157L479,154Z",
    "cx": 476.5,
    "cy": 157.6,
    "area": 73,
    "isPrimary": true
  },
  {
    "id": 108,
    "country": "Benin",
    "d": "M427,285L428,286L428,291L427,292L427,294L425,296L425,304L424,303L424,293L422,289L427,285Z",
    "cx": 425.2,
    "cy": 292.6,
    "area": 67,
    "isPrimary": true
  },
  {
    "id": 109,
    "country": "Malaysia",
    "d": "M744,308L745,308L748,312L748,317L749,318L749,321L748,320L747,320L744,317L744,315L742,313L742,309L744,308Z",
    "cx": 745.6,
    "cy": 313.9,
    "area": 67,
    "isPrimary": true
  },
  {
    "id": 110,
    "country": "Canada",
    "d": "M264,148L266,151L269,151L270,150L269,156L266,155L264,154L262,155L257,155L264,148Z",
    "cx": 264.3,
    "cy": 152.7,
    "area": 66,
    "isPrimary": false
  },
  {
    "id": 111,
    "country": "Czechia",
    "d": "M459,146L466,146L468,148L471,148L472,150L470,151L468,151L467,150L463,150L461,151L459,149L458,149L458,147L459,146Z",
    "cx": 464.5,
    "cy": 148.5,
    "area": 65,
    "isPrimary": true
  },
  {
    "id": 112,
    "country": "Malaysia",
    "d": "M784,314L787,314L785,321L783,322L779,321L775,323L776,322L776,320L781,318L784,315L784,314Z",
    "cx": 782.1,
    "cy": 318.7,
    "area": 60,
    "isPrimary": false
  },
  {
    "id": 113,
    "country": "Republic of Korea",
    "d": "M800,191L803,191L806,194L806,195L808,197L808,200L807,200L806,201L804,201L803,200L803,198L801,195L801,192L800,191Z",
    "cx": 804.2,
    "cy": 196.1,
    "area": 59,
    "isPrimary": true
  },
  {
    "id": 114,
    "country": "Malawi",
    "d": "M526,364L528,368L528,370L526,372L526,373L527,374L528,378L530,380L530,383L531,384L531,385L529,387L529,385L529,383L530,382L527,379L525,379L525,377L524,376L524,375L526,374L526,368L527,367L526,364Z",
    "cx": 527.4,
    "cy": 376.2,
    "area": 58,
    "isPrimary": true
  },
  {
    "id": 115,
    "country": "Lithuania",
    "d": "M482,126L483,127L490,127L492,128L493,129L492,129L491,131L487,133L484,129L482,129L481,128L482,126Z",
    "cx": 487.0,
    "cy": 129.2,
    "area": 56,
    "isPrimary": true
  },
  {
    "id": 116,
    "country": "Greece",
    "d": "M489,179L492,179L489,180L487,182L488,184L488,187L489,188L487,188L484,188L482,186L482,184L483,182L489,179Z",
    "cx": 486.0,
    "cy": 183.9,
    "area": 56,
    "isPrimary": true
  },
  {
    "id": 117,
    "country": "Jordan",
    "d": "M537,209L538,211L537,212L535,212L532,215L533,216L533,218L529,221L528,220L530,212L533,212L537,209Z",
    "cx": 532.1,
    "cy": 214.8,
    "area": 56,
    "isPrimary": true
  },
  {
    "id": 118,
    "country": "New Zealand",
    "d": "M944,463L946,463L946,465L948,467L948,468L945,469L940,475L939,475L939,473L938,472L943,468L944,463Z",
    "cx": 943.1,
    "cy": 468.9,
    "area": 56,
    "isPrimary": true
  },
  {
    "id": 119,
    "country": "Honduras",
    "d": "M145,272L150,272L151,273L148,273L145,276L143,276L141,278L140,278L139,276L137,276L137,274L138,273L144,273L145,272Z",
    "cx": 142.9,
    "cy": 274.3,
    "area": 55,
    "isPrimary": true
  },
  {
    "id": 120,
    "country": "Austria",
    "d": "M461,153L462,154L464,153L468,153L467,157L466,158L464,158L458,158L457,157L458,157L459,156L459,154L461,153Z",
    "cx": 463.0,
    "cy": 155.7,
    "area": 54,
    "isPrimary": true
  },
  {
    "id": 121,
    "country": "Guatemala",
    "d": "M132,265L135,265L134,266L134,270L135,272L133,274L133,275L130,276L127,275L127,273L128,272L131,272L133,270L133,268L131,266L132,265Z",
    "cx": 131.6,
    "cy": 271.4,
    "area": 54,
    "isPrimary": true
  },
  {
    "id": 122,
    "country": "Indonesia",
    "d": "M759,352L763,352L765,354L768,354L769,355L771,355L773,353L781,357L773,357L767,354L761,354L759,352Z",
    "cx": 770.6,
    "cy": 354.8,
    "area": 54,
    "isPrimary": false
  },
  {
    "id": 123,
    "country": "Portugal",
    "d": "M396,177L397,178L400,178L399,179L399,182L397,184L398,186L397,187L397,190L396,191L396,192L395,191L395,189L394,188L395,186L395,183L396,182L396,177Z",
    "cx": 396.6,
    "cy": 183.9,
    "area": 53,
    "isPrimary": true
  },
  {
    "id": 124,
    "country": "Canada",
    "d": "M233,83L234,84L232,88L228,91L225,91L224,91L224,89L230,84L232,84L233,83Z",
    "cx": 228.9,
    "cy": 87.5,
    "area": 50,
    "isPrimary": false
  },
  {
    "id": 125,
    "country": "New Zealand",
    "d": "M910,488L914,488L911,491L904,495L901,495L900,494L901,493L903,493L910,488Z",
    "cx": 907.0,
    "cy": 491.5,
    "area": 49,
    "isPrimary": false
  },
  {
    "id": 126,
    "country": "Azerbaijan",
    "d": "M558,178L560,180L562,180L563,179L565,181L566,183L565,184L565,186L565,185L563,183L559,184L556,181L556,180L557,180L558,178Z",
    "cx": 561.1,
    "cy": 181.8,
    "area": 48,
    "isPrimary": true
  },
  {
    "id": 127,
    "country": "New Zealand",
    "d": "M928,477L930,479L929,479L921,486L917,487L915,487L916,486L919,485L928,477Z",
    "cx": 923.0,
    "cy": 482.5,
    "area": 48,
    "isPrimary": false
  },
  {
    "id": 128,
    "country": "Eritrea",
    "d": "M539,266L541,268L541,271L543,273L542,274L540,273L538,274L536,275L536,271L537,270L537,268L539,266Z",
    "cx": 538.9,
    "cy": 271.0,
    "area": 47,
    "isPrimary": true
  },
  {
    "id": 129,
    "country": "Liberia",
    "d": "M386,299L386,301L388,303L390,303L389,305L391,307L392,307L392,310L391,310L383,303L386,299Z",
    "cx": 387.7,
    "cy": 304.7,
    "area": 47,
    "isPrimary": true
  },
  {
    "id": 130,
    "country": "Chile",
    "d": "M211,485L212,488L214,490L214,493L216,496L216,503L217,504L216,505L215,499L212,494L212,488L211,487L211,485Z",
    "cx": 214.0,
    "cy": 494.8,
    "area": 47,
    "isPrimary": false
  },
  {
    "id": 131,
    "country": "Guyana",
    "d": "M246,309L251,313L248,319L246,318L246,314L245,313L245,310L246,309Z",
    "cx": 247.5,
    "cy": 313.8,
    "area": 46,
    "isPrimary": false
  },
  {
    "id": 132,
    "country": "Latvia",
    "d": "M489,121L493,123L495,123L497,126L493,126L489,124L481,124L482,123L487,124L489,122L489,121Z",
    "cx": 490.3,
    "cy": 123.8,
    "area": 44,
    "isPrimary": true
  },
  {
    "id": 133,
    "country": "Japan",
    "d": "M833,168L837,170L840,170L840,172L838,174L837,174L836,173L831,173L833,171L832,169L833,168Z",
    "cx": 835.7,
    "cy": 171.2,
    "area": 43,
    "isPrimary": false
  },
  {
    "id": 134,
    "country": "Australia",
    "d": "M847,478L854,478L851,481L851,482L848,484L846,484L846,479L847,478Z",
    "cx": 849.0,
    "cy": 480.5,
    "area": 43,
    "isPrimary": false
  },
  {
    "id": 135,
    "country": "Ireland",
    "d": "M401,133L402,134L404,134L404,137L399,140L398,140L398,134L400,134L401,133Z",
    "cx": 400.7,
    "cy": 136.4,
    "area": 41,
    "isPrimary": true
  },
  {
    "id": 136,
    "country": "Sierra Leone",
    "d": "M379,293L381,293L383,296L382,298L383,299L382,300L381,301L377,297L379,293Z",
    "cx": 380.3,
    "cy": 296.7,
    "area": 40,
    "isPrimary": true
  },
  {
    "id": 137,
    "country": "Philippines",
    "d": "M818,297L820,297L821,299L821,301L819,302L819,305L817,305L816,301L815,300L818,297Z",
    "cx": 818.2,
    "cy": 300.8,
    "area": 40,
    "isPrimary": true
  },
  {
    "id": 138,
    "country": "United States of America",
    "d": "M74,116L75,116L75,121L74,122L74,124L76,126L76,127L74,129L74,128L74,126L72,123L73,122L73,119L71,117L73,117L74,116Z",
    "cx": 73.9,
    "cy": 121.8,
    "area": 39,
    "isPrimary": false
  },
  {
    "id": 139,
    "country": "Philippines",
    "d": "M792,305L797,309L795,312L793,311L789,311L792,305Z",
    "cx": 792.8,
    "cy": 309.1,
    "area": 39,
    "isPrimary": false
  },
  {
    "id": 140,
    "country": "Finland",
    "d": "M481,80L489,80L488,80L486,82L485,84L481,84L479,83L479,82L481,80Z",
    "cx": 483.4,
    "cy": 81.8,
    "area": 38,
    "isPrimary": false
  },
  {
    "id": 141,
    "country": "Azerbaijan",
    "d": "M542,173L545,173L548,175L553,175L554,176L553,177L548,177L547,176L544,176L542,173Z",
    "cx": 547.8,
    "cy": 175.3,
    "area": 37,
    "isPrimary": false
  },
  {
    "id": 142,
    "country": "Canada",
    "d": "M207,71L211,71L211,73L209,75L207,75L206,76L204,76L203,75L203,74L205,74L207,71Z",
    "cx": 207.3,
    "cy": 73.4,
    "area": 35,
    "isPrimary": false
  },
  {
    "id": 143,
    "country": "Philippines",
    "d": "M801,263L803,264L803,270L802,271L802,274L800,273L800,271L801,270L801,263Z",
    "cx": 801.7,
    "cy": 268.5,
    "area": 34,
    "isPrimary": false
  },
  {
    "id": 144,
    "country": "United Arab Emirates",
    "d": "M592,238L592,241L590,245L589,244L585,243L583,243L583,242L588,242L592,238Z",
    "cx": 588.5,
    "cy": 242.0,
    "area": 33,
    "isPrimary": true
  },
  {
    "id": 145,
    "country": "Canada",
    "d": "M247,53L252,53L252,54L248,56L246,56L241,56L247,53Z",
    "cx": 246.8,
    "cy": 54.6,
    "area": 32,
    "isPrimary": false
  },
  {
    "id": 146,
    "country": "Serbia",
    "d": "M469,166L474,166L476,169L475,170L473,171L471,169L470,169L469,166Z",
    "cx": 472.5,
    "cy": 168.1,
    "area": 32,
    "isPrimary": false
  },
  {
    "id": 147,
    "country": "Indonesia",
    "d": "M803,333L805,334L807,334L808,333L807,336L803,337L802,338L802,341L801,340L803,333Z",
    "cx": 804.0,
    "cy": 336.0,
    "area": 32,
    "isPrimary": false
  },
  {
    "id": 148,
    "country": "Sri Lanka",
    "d": "M675,297L676,297L679,302L678,305L677,305L676,305L676,303L675,302L675,297Z",
    "cx": 676.6,
    "cy": 301.3,
    "area": 30,
    "isPrimary": true
  },
  {
    "id": 149,
    "country": "Switzerland",
    "d": "M444,157L448,157L449,158L451,158L448,159L447,160L445,159L442,160L442,158L444,157Z",
    "cx": 445.8,
    "cy": 158.4,
    "area": 27,
    "isPrimary": true
  },
  {
    "id": 150,
    "country": "Mexico",
    "d": "M67,225L68,225L70,233L65,229L67,225Z",
    "cx": 67.7,
    "cy": 228.8,
    "area": 27,
    "isPrimary": false
  },
  {
    "id": 151,
    "country": "Slovakia",
    "d": "M474,151L482,151L483,152L480,151L478,151L474,154L472,154L471,153L472,153L474,151Z",
    "cx": 476.1,
    "cy": 152.1,
    "area": 25,
    "isPrimary": false
  },
  {
    "id": 152,
    "country": "Uruguay",
    "d": "M221,513L224,517L230,517L227,519L225,519L222,516L221,513Z",
    "cx": 225.5,
    "cy": 516.9,
    "area": 24,
    "isPrimary": false
  },
  {
    "id": 153,
    "country": "Estonia",
    "d": "M489,116L494,117L494,119L495,120L493,120L489,118L489,116Z",
    "cx": 491.8,
    "cy": 117.9,
    "area": 22,
    "isPrimary": true
  },
  {
    "id": 154,
    "country": "Togo",
    "d": "M420,291L421,295L422,296L422,300L421,301L422,302L422,304L421,303L421,294L420,293L420,291Z",
    "cx": 421.2,
    "cy": 297.9,
    "area": 22,
    "isPrimary": true
  },
  {
    "id": 155,
    "country": "Canada",
    "d": "M218,96L221,96L222,98L220,98L219,99L216,99L216,98L218,96Z",
    "cx": 219.0,
    "cy": 97.5,
    "area": 21,
    "isPrimary": false
  },
  {
    "id": 156,
    "country": "Georgia",
    "d": "M528,160L529,161L527,163L523,163L522,162L523,161L527,161L528,160Z",
    "cx": 525.5,
    "cy": 161.8,
    "area": 20,
    "isPrimary": true
  },
  {
    "id": 157,
    "country": "Canada",
    "d": "M186,64L187,65L191,66L186,66L182,66L182,65L185,65L186,64Z",
    "cx": 186.1,
    "cy": 65.5,
    "area": 19,
    "isPrimary": false
  },
  {
    "id": 158,
    "country": "Malaysia",
    "d": "M734,295L736,296L738,300L738,302L735,299L734,295Z",
    "cx": 736.0,
    "cy": 298.4,
    "area": 19,
    "isPrimary": false
  },
  {
    "id": 159,
    "country": "Indonesia",
    "d": "M842,332L845,332L847,334L847,335L846,335L843,335L842,332Z",
    "cx": 844.4,
    "cy": 333.6,
    "area": 19,
    "isPrimary": false
  },
  {
    "id": 160,
    "country": "Croatia",
    "d": "M468,161L471,163L474,163L470,163L467,164L466,166L465,165L468,162L468,161Z",
    "cx": 468.7,
    "cy": 163.3,
    "area": 18,
    "isPrimary": true
  },
  {
    "id": 161,
    "country": "Bhutan",
    "d": "M698,227L702,228L702,229L700,230L696,229L698,227Z",
    "cx": 699.1,
    "cy": 228.6,
    "area": 18,
    "isPrimary": true
  },
  {
    "id": 162,
    "country": "Albania",
    "d": "M483,176L486,176L487,177L485,178L483,179L482,178L483,176Z",
    "cx": 484.2,
    "cy": 177.3,
    "area": 17,
    "isPrimary": true
  },
  {
    "id": 163,
    "country": "Costa Rica",
    "d": "M147,290L149,290L151,292L152,295L150,293L149,293L147,291L147,290Z",
    "cx": 149.5,
    "cy": 292.0,
    "area": 17,
    "isPrimary": true
  },
  {
    "id": 164,
    "country": "Netherlands",
    "d": "M440,137L440,139L439,139L437,141L437,142L436,141L435,141L437,139L437,138L439,138L440,137Z",
    "cx": 437.8,
    "cy": 139.4,
    "area": 16,
    "isPrimary": true
  },
  {
    "id": 165,
    "country": "Canada",
    "d": "M242,66L252,66L250,66L249,67L242,66Z",
    "cx": 247.1,
    "cy": 66.3,
    "area": 15,
    "isPrimary": false
  },
  {
    "id": 166,
    "country": "Denmark",
    "d": "M448,124L449,124L449,126L447,128L447,129L446,128L446,126L448,124Z",
    "cx": 447.5,
    "cy": 126.2,
    "area": 15,
    "isPrimary": false
  },
  {
    "id": 167,
    "country": "Republic of Moldova",
    "d": "M500,155L503,156L503,157L505,159L504,159L503,161L503,158L500,155Z",
    "cx": 502.7,
    "cy": 157.9,
    "area": 15,
    "isPrimary": true
  },
  {
    "id": 168,
    "country": "Azerbaijan",
    "d": "M550,180L553,180L553,181L555,183L551,182L550,180Z",
    "cx": 552.3,
    "cy": 181.4,
    "area": 15,
    "isPrimary": false
  },
  {
    "id": 169,
    "country": "Panama",
    "d": "M155,296L156,297L161,297L160,298L160,299L159,299L155,297L155,296Z",
    "cx": 158.1,
    "cy": 297.5,
    "area": 14,
    "isPrimary": true
  },
  {
    "id": 170,
    "country": "Indonesia",
    "d": "M808,338L809,342L810,343L808,344L808,341L807,340L808,338Z",
    "cx": 808.3,
    "cy": 341.1,
    "area": 14,
    "isPrimary": false
  },
  {
    "id": 171,
    "country": "Albania",
    "d": "M479,176L481,180L480,182L479,180L479,176Z",
    "cx": 479.8,
    "cy": 179.1,
    "area": 13,
    "isPrimary": false
  },
  {
    "id": 172,
    "country": "Dominican Republic",
    "d": "M194,258L197,260L195,261L193,261L194,258Z",
    "cx": 194.8,
    "cy": 259.9,
    "area": 13,
    "isPrimary": true
  },
  {
    "id": 173,
    "country": "Canada",
    "d": "M220,71L225,71L224,72L219,72L220,71Z",
    "cx": 222.0,
    "cy": 71.5,
    "area": 12,
    "isPrimary": false
  },
  {
    "id": 174,
    "country": "Netherlands",
    "d": "M434,144L436,144L436,145L438,146L437,146L436,147L434,145L433,145L434,144Z",
    "cx": 435.4,
    "cy": 145.2,
    "area": 12,
    "isPrimary": false
  },
  {
    "id": 175,
    "country": "Lesotho",
    "d": "M506,434L508,435L505,437L504,437L504,436L506,434Z",
    "cx": 505.8,
    "cy": 435.5,
    "area": 12,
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
    "d": "M53.42,79.0L62.91,79.0L61.96,80.4L66.7,81.46L70.49,81.46L71.44,82.86L79.03,82.86L79.03,83.56L81.88,84.26L89.46,84.96L93.26,84.61L98.0,85.67L94.21,112.68L80.93,111.28L79.98,109.18L76.19,108.12L72.39,108.82L70.49,107.77L66.7,109.18L63.86,108.12L65.75,107.42L63.86,106.72L59.11,106.72L54.37,108.12L51.53,108.12L48.68,110.23L41.09,110.93L42.04,113.74L35.4,115.14L32.56,114.79L24.97,117.25L18.33,117.6L15.48,119.0L10.74,118.3L13.59,117.6L18.33,117.6L31.61,113.04L30.66,112.68L34.45,111.28L27.81,110.93L25.92,111.98L24.97,110.93L23.07,111.28L17.38,109.53L13.59,109.53L15.48,106.37L9.79,106.37L9.79,104.26L7.9,103.91L9.79,103.21L9.79,102.16L6.0,100.75L7.9,99.7L12.64,99.35L15.48,99.7L16.43,101.11L18.33,101.46L20.23,98.3L27.81,98.3L31.61,97.6L31.61,94.79L33.51,94.44L33.51,93.04L31.61,92.68L25.92,93.39L18.33,92.68L16.43,91.98L16.43,90.93L19.28,91.28L21.18,90.58L15.48,89.18L21.18,88.12L25.92,88.12L27.81,88.47L27.81,89.88L36.35,91.98L38.25,91.28L38.25,89.88L35.4,89.18L38.25,88.47L38.25,87.77L33.51,86.72L33.51,85.32L29.71,82.51L30.66,81.81L35.4,82.86L39.2,82.16L42.04,80.4L45.84,79.7L47.73,79.7L48.68,80.4L53.42,79.0Z",
    "cx": 39.0,
    "cy": 97.9,
    "area": 6409
  },
  {
    "code": "CO",
    "name": "Colorado",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 3,
    "gridY": 3,
    "d": "M103.1,183.18L112.55,184.33L124.14,185.32L123.28,193.57L122.43,197.2L108.68,196.05L101.17,195.06L100.95,194.4L103.1,184.66L103.1,183.18Z",
    "cx": 110.2,
    "cy": 189.7,
    "area": 7132
  },
  {
    "code": "DC",
    "name": "Washington, D.C.",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 9,
    "gridY": 4,
    "d": "M202.6,187.3L206.2,187.3L206.2,190.9L202.6,190.9Z",
    "cx": 204.45,
    "cy": 189.12,
    "area": 15
  },
  {
    "code": "MD",
    "name": "Maryland",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "Protected throughout pregnancy",
    "gridX": 9,
    "gridY": 3,
    "d": "M206.6,185.49L208.1,185.49L208.1,185.98L207.89,185.82L207.46,186.48L206.82,186.64L206.17,187.3L206.6,189.28L206.39,190.11L206.82,190.93L204.67,190.27L204.24,190.44L203.81,189.94L204.24,189.61L204.02,188.46L202.52,188.13L201.02,186.48L206.6,185.49Z M208.1,186.48L208.53,186.48L209.39,189.28L210.04,189.78L211.54,189.78L211.32,190.77L210.9,190.93L210.04,190.93L209.18,190.11L208.1,190.11L208.1,186.48Z",
    "cx": 207.1,
    "cy": 188.4,
    "area": 744
  },
  {
    "code": "MI",
    "name": "Michigan",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "No statutory gestational limit",
    "gridX": 7,
    "gridY": 2,
    "d": "M175.89,169.65L176.75,169.65L178.04,170.31L180.19,170.64L180.62,173.94L179.33,175.1L179.33,175.92L180.62,176.42L182.12,174.93L183.19,174.93L184.05,175.92L184.48,178.73L183.84,179.22L183.62,180.87L182.77,181.69L180.4,181.86L172.24,182.19L172.89,181.53L172.67,181.36L173.1,181.03L173.32,179.71L173.32,178.07L172.03,176.25L172.46,174.93L172.24,173.45L173.53,172.46L173.96,172.46L174.18,172.79L174.82,172.79L175.25,172.46L175.25,171.3L175.89,170.64L175.89,169.65Z M165.8,164.7L166.45,165.03L164.94,165.86L164.94,167.18L166.66,167.01L167.3,167.67L170.31,168.17L171.38,167.18L173.75,166.85L174.18,166.52L174.39,167.18L175.03,167.67L176.54,167.51L177.18,168.5L175.89,168.66L173.96,168.17L173.32,168.33L172.24,168.99L171.17,169.16L170.96,169.49L170.1,169.16L168.81,169.98L167.73,171.63L167.52,170.64L166.66,169.82L160.43,168.17L160.86,167.34L163.44,166.52L163.87,165.86L165.8,164.7Z",
    "cx": 173.5,
    "cy": 171.8,
    "area": 3845
  },
  {
    "code": "MN",
    "name": "Minnesota",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 5,
    "gridY": 1,
    "d": "M140.89,160.58L145.4,160.58L147.76,161.73L149.27,161.73L149.7,162.06L151.84,162.23L152.06,162.56L152.92,162.23L152.7,162.72L153.13,163.05L155.06,163.05L155.92,163.55L161.08,163.22L158.5,164.21L157.0,165.2L156.14,166.19L155.71,166.02L155.28,166.35L154.21,167.84L154.21,169.82L152.49,170.48L152.92,171.3L152.49,173.61L153.99,175.1L154.85,175.1L154.85,175.43L156.35,176.09L157.21,176.91L157.21,177.57L142.61,177.57L142.61,171.96L142.18,169.16L142.4,167.34L141.97,166.35L141.97,164.54L141.54,163.22L141.11,162.89L140.89,160.58Z",
    "cx": 150.7,
    "cy": 167.1,
    "area": 5623
  },
  {
    "code": "NJ",
    "name": "New Jersey",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 10,
    "gridY": 2,
    "d": "M209.39,180.04L211.32,180.54L210.68,182.02L211.75,182.19L211.75,184.0L210.9,185.32L210.47,185.49L209.61,185.49L208.75,184.99L208.96,184.5L210.04,184.0L209.82,182.85L208.53,182.02L208.75,180.87L209.39,180.04Z",
    "cx": 210.0,
    "cy": 183.0,
    "area": 343
  },
  {
    "code": "NM",
    "name": "New Mexico",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 3,
    "gridY": 4,
    "d": "M100.74,195.88L102.89,195.88L107.18,196.54L115.77,197.2L118.78,197.53L119.2,197.86L117.7,212.54L115.12,212.38L107.18,211.72L106.11,211.72L105.46,212.21L99.88,211.72L99.23,212.87L97.73,212.71L100.74,195.88Z",
    "cx": 107.6,
    "cy": 205.0,
    "area": 8210
  },
  {
    "code": "OR",
    "name": "Oregon",
    "level": 1,
    "status": "Legal at any stage",
    "gestationalLimit": "No gestational limit",
    "gridX": 1,
    "gridY": 2,
    "d": "M64.45,158.93L67.02,159.75L67.45,160.58L67.24,161.07L68.74,161.9L70.68,162.06L71.96,162.72L77.98,162.72L80.55,163.22L83.34,163.88L84.2,165.2L84.63,165.36L84.63,165.69L83.34,166.35L82.49,168.33L81.84,168.99L81.63,170.64L79.69,175.76L77.12,175.26L68.96,173.61L57.36,170.64L58.01,169.98L58.01,169.16L57.36,168.33L58.87,168.17L59.72,166.35L61.01,165.36L61.01,164.87L62.09,164.21L61.66,163.88L62.3,162.56L62.95,162.23L62.52,162.06L64.45,159.75L64.66,159.92L65.09,159.59L64.45,159.42L64.45,158.93Z",
    "cx": 69.3,
    "cy": 164.9,
    "area": 7306
  },
  {
    "code": "VT",
    "name": "Vermont",
    "level": 1,
    "status": "Legal at any stage (Constitutional right)",
    "gestationalLimit": "No gestational limit",
    "gridX": 10,
    "gridY": 0,
    "d": "M212.61,167.01L214.33,167.18L214.33,168.5L213.69,168.99L213.69,173.61L212.61,173.78L211.97,173.78L211.54,172.13L210.68,171.14L210.47,169.32L209.82,168.5L209.82,167.84L212.18,167.34L212.61,167.01Z",
    "cx": 212.2,
    "cy": 169.7,
    "area": 539
  },
  {
    "code": "CA",
    "name": "California",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 1,
    "gridY": 3,
    "d": "M57.36,171.3L57.79,171.63L58.65,171.47L69.82,174.27L67.24,180.37L66.38,183.51L74.11,192.25L77.12,196.21L79.26,198.36L80.34,200.17L80.12,200.5L80.55,201.16L78.84,202.65L77.98,204.13L78.41,204.96L78.19,205.45L69.82,204.96L69.82,203.14L68.53,201.82L68.53,201.0L66.38,200.5L67.02,199.84L65.95,199.02L65.52,199.02L64.66,198.36L64.45,198.52L63.59,197.7L59.94,196.71L59.72,196.21L60.37,194.73L59.94,194.23L60.15,193.41L58.87,192.09L57.58,189.12L57.15,188.95L57.58,188.79L56.93,188.29L56.93,186.64L57.36,185.65L57.79,186.81L58.44,187.14L58.87,186.81L58.44,185.98L58.65,184.66L60.15,184.99L61.01,184.5L61.01,184.0L57.79,183.84L57.36,184.33L56.93,184.33L56.93,183.84L56.5,183.67L56.5,182.35L55.43,181.36L55.0,180.37L55.86,178.4L55.0,176.09L55.64,175.1L56.5,174.6L56.29,174.11L56.72,173.94L57.36,172.79L57.36,171.3Z",
    "cx": 63.1,
    "cy": 188.9,
    "area": 11632
  },
  {
    "code": "CT",
    "name": "Connecticut",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 11,
    "gridY": 2,
    "d": "M216.48,177.9L216.48,178.4L216.26,178.23L215.4,178.73L214.55,178.73L213.04,179.71L212.61,178.89L212.4,178.07L213.69,178.07L213.9,178.4L214.76,178.07L216.26,178.23L216.48,177.9Z",
    "cx": 214.8,
    "cy": 178.4,
    "area": 107
  },
  {
    "code": "DE",
    "name": "Delaware",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 10,
    "gridY": 3,
    "d": "M209.18,185.98L210.25,187.14L210.04,187.3L210.9,187.96L210.68,188.13L211.32,188.46L211.11,188.95L211.54,189.28L211.11,189.28L210.04,189.28L209.82,188.95L209.18,187.47L209.18,185.98Z",
    "cx": 210.3,
    "cy": 188.0,
    "area": 118
  },
  {
    "code": "HI",
    "name": "Hawaii",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 0,
    "gridY": 6,
    "d": "M36.29,252.0L46.95,255.81L50.0,258.77L49.24,259.62L40.86,261.31L39.33,263.0L37.05,263.0L35.52,261.31L36.29,260.04L34.0,256.23L36.29,254.96L36.29,252.0Z",
    "cx": 39.8,
    "cy": 258.2,
    "area": 325
  },
  {
    "code": "IL",
    "name": "Illinois",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 6,
    "gridY": 2,
    "d": "M160.22,181.03L167.95,181.03L169.24,183.01L170.1,192.42L169.02,194.07L168.59,196.21L167.52,197.04L166.66,196.87L165.59,197.53L164.73,196.71L164.51,195.55L162.37,194.07L162.37,192.09L161.08,191.76L160.43,190.93L158.93,189.78L158.5,189.78L158.5,186.81L159.36,186.15L159.57,184.83L160.65,184.33L161.94,183.01L161.94,182.52L160.22,181.03Z",
    "cx": 163.3,
    "cy": 189.5,
    "area": 3625
  },
  {
    "code": "ME",
    "name": "Maine",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability ( and later when medically necessary)",
    "gridX": 11,
    "gridY": 0,
    "d": "M219.7,158.1L220.56,158.43L221.85,158.43L223.99,162.72L226.14,163.05L227.0,164.21L227.0,165.03L225.71,165.53L225.28,166.02L224.21,166.35L223.35,166.35L222.92,165.86L222.71,166.02L222.71,167.84L222.06,168.0L221.42,168.99L220.34,169.32L220.13,169.82L220.34,170.31L219.7,170.81L219.91,170.97L219.48,171.3L219.48,171.96L219.05,172.13L216.05,166.19L216.69,164.37L217.12,164.04L217.12,162.72L216.48,161.24L217.55,158.6L218.84,158.6L219.7,158.1Z",
    "cx": 221.1,
    "cy": 165.4,
    "area": 2170
  },
  {
    "code": "MA",
    "name": "Massachusetts",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 11,
    "gridY": 1,
    "d": "M218.63,172.95L219.05,172.95L219.27,173.45L218.63,173.94L218.84,174.6L219.27,174.93L220.13,174.77L220.56,175.1L220.34,175.43L221.2,175.92L220.77,175.92L220.13,176.75L219.05,176.09L219.27,175.92L218.63,175.43L212.4,176.58L212.18,175.59L212.18,174.6L212.83,174.6L213.04,175.59L217.34,175.59L217.77,175.26L217.77,174.6L217.34,174.27L216.91,174.27L216.48,174.93L216.26,174.27L215.62,174.27L215.4,174.77L214.76,174.11L217.77,173.61L218.63,172.95Z",
    "cx": 217.5,
    "cy": 174.8,
    "area": 370
  },
  {
    "code": "MT",
    "name": "Montana",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 3,
    "gridY": 1,
    "d": "M90.22,155.46L108.68,158.27L121.57,159.59L121.78,159.75L119.85,171.63L119.42,171.8L112.98,171.14L100.52,169.49L99.88,169.82L99.45,170.97L96.44,170.31L94.51,170.31L93.65,169.65L93.44,168.83L92.58,168.0L92.36,165.86L91.5,165.36L91.72,164.54L92.79,163.71L92.15,162.72L92.15,161.9L91.5,161.24L91.5,160.25L89.57,157.94L90.22,155.46Z",
    "cx": 99.2,
    "cy": 165.0,
    "area": 10508
  },
  {
    "code": "NV",
    "name": "Nevada",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 2,
    "gridY": 3,
    "d": "M70.46,174.27L79.91,176.42L88.07,177.9L83.13,194.73L82.92,195.06L82.27,194.73L80.98,194.73L80.34,195.22L79.69,197.2L80.12,198.03L79.91,198.36L77.76,195.88L77.55,195.22L75.83,193.74L74.11,191.26L67.24,183.67L67.24,182.85L67.67,182.35L67.45,181.53L70.46,174.27Z",
    "cx": 76.7,
    "cy": 188.9,
    "area": 8130
  },
  {
    "code": "NH",
    "name": "New Hampshire",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 10,
    "gridY": 1,
    "d": "M215.19,166.52L215.62,166.52L218.2,171.96L218.2,172.62L216.05,173.28L214.76,173.45L214.55,172.79L214.76,169.16L215.4,168.5L215.19,166.52Z",
    "cx": 215.8,
    "cy": 170.1,
    "area": 389
  },
  {
    "code": "NY",
    "name": "New York",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP (or fetal viability)",
    "gridX": 9,
    "gridY": 1,
    "d": "M207.46,168.0L208.96,168.17L209.61,169.49L209.61,170.97L210.25,172.29L210.9,172.79L211.11,174.11L211.54,174.6L211.54,177.57L212.18,179.05L212.18,179.55L211.75,179.71L211.97,179.88L211.11,180.04L208.53,179.38L207.24,178.07L205.96,177.74L202.95,178.4L201.66,178.4L201.23,178.73L199.73,178.73L198.87,179.05L193.72,179.71L193.5,179.22L195.65,177.41L195.65,176.75L194.79,176.25L194.79,175.92L195.86,175.43L199.08,175.43L201.23,174.93L202.09,173.94L202.74,173.78L202.31,171.8L202.95,171.14L203.16,170.31L204.67,169.16L204.45,168.99L207.46,168.0Z",
    "cx": 204.4,
    "cy": 175.2,
    "area": 3031
  },
  {
    "code": "OH",
    "name": "Ohio",
    "level": 2,
    "status": "Legal before fetal viability (Constitutional right)",
    "gestationalLimit": "Fetal viability (~22 to 24 weeks)",
    "gridX": 8,
    "gridY": 2,
    "d": "M190.28,180.7L190.71,180.7L190.93,181.2L191.57,186.64L190.71,187.8L187.92,190.11L187.49,191.43L186.63,191.43L185.77,190.77L182.77,190.77L179.97,190.11L179.33,189.94L178.47,182.68L182.98,182.35L183.84,183.01L184.7,183.01L186.42,182.19L188.56,181.86L190.28,180.7Z",
    "cx": 186.3,
    "cy": 185.7,
    "area": 2733
  },
  {
    "code": "PA",
    "name": "Pennsylvania",
    "level": 2,
    "status": "Legal through 24th week LMP (5.5 months)",
    "gestationalLimit": "24 weeks LMP",
    "gridX": 9,
    "gridY": 2,
    "d": "M205.96,178.23L207.03,178.56L207.46,179.22L208.75,179.88L208.1,181.86L208.53,182.85L209.61,183.34L209.61,183.84L208.75,183.84L207.89,185.16L202.52,185.82L202.09,185.65L199.94,186.15L193.93,186.81L192.43,186.97L192.64,186.64L192.21,186.31L191.35,180.54L191.78,180.54L192.86,179.71L193.07,180.21L193.93,180.21L205.96,178.23Z",
    "cx": 201.1,
    "cy": 182.6,
    "area": 2892
  },
  {
    "code": "RI",
    "name": "Rhode Island",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 11,
    "gridY": 3,
    "d": "M215.83,176.25L217.12,176.25L217.34,177.08L215.19,176.91L213.26,176.91L214.12,176.91L215.83,176.25Z",
    "cx": 215.5,
    "cy": 176.7,
    "area": 69
  },
  {
    "code": "VA",
    "name": "Virginia",
    "level": 2,
    "status": "Legal through second trimester (~26 weeks)",
    "gestationalLimit": "End of second trimester",
    "gridX": 8,
    "gridY": 4,
    "d": "M201.45,187.8L202.31,188.46L200.8,188.62L201.02,189.78L202.95,189.78L203.38,189.28L202.74,188.95L203.16,189.12L203.38,188.62L203.81,188.95L203.59,190.44L206.82,191.26L207.03,191.59L207.03,191.92L205.96,192.25L205.96,192.75L207.24,193.24L207.03,193.41L205.74,193.08L204.67,193.41L204.45,193.74L206.6,194.07L207.89,194.89L209.82,194.73L209.82,195.06L200.16,196.21L185.77,197.86L184.91,197.7L188.35,195.06L188.56,194.4L189.42,195.22L190.28,195.22L191.14,194.4L192.21,194.56L193.72,194.07L194.36,193.57L194.36,192.75L195.0,192.25L195.86,192.09L196.51,191.26L197.58,191.26L199.08,189.78L199.51,189.94L199.73,188.79L200.37,188.79L201.45,187.8Z",
    "cx": 200.1,
    "cy": 192.1,
    "area": 2503
  },
  {
    "code": "WA",
    "name": "Washington",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 1,
    "gridY": 1,
    "d": "M72.82,152.0L74.76,152.33L75.18,152.66L76.47,152.66L77.76,153.15L86.35,154.64L86.78,154.97L87.21,154.8L83.56,163.38L78.19,162.23L73.25,162.23L71.53,162.06L70.68,161.57L68.53,161.4L67.88,160.91L68.31,160.74L67.88,160.41L67.88,159.59L65.52,158.43L65.52,157.77L65.95,157.61L65.74,156.95L66.38,156.62L65.52,156.12L66.17,154.64L66.17,152.33L67.02,153.15L70.25,154.14L69.82,155.46L70.46,155.79L70.25,156.95L70.68,157.28L71.53,156.29L71.53,155.63L72.82,155.46L72.39,153.81L72.82,152.0Z",
    "cx": 71.9,
    "cy": 156.7,
    "area": 4423
  },
  {
    "code": "AZ",
    "name": "Arizona",
    "level": 2,
    "status": "Legal before fetal viability (~24 weeks LMP)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 2,
    "gridY": 4,
    "d": "M83.99,193.41L99.88,195.55L96.87,212.71L95.58,212.54L90.0,211.88L82.27,208.58L81.41,207.92L81.2,208.09L77.76,206.6L78.19,206.11L79.05,206.11L79.48,205.78L78.84,203.97L81.2,201.33L80.55,199.18L80.77,195.72L81.2,195.22L82.06,195.22L83.13,196.05L83.56,195.72L83.99,193.41Z",
    "cx": 83.9,
    "cy": 202.4,
    "area": 8447
  },
  {
    "code": "MO",
    "name": "Missouri",
    "level": 2,
    "status": "Legal before fetal viability (Constitutional amendment)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 6,
    "gridY": 3,
    "d": "M145.4,187.3L156.35,187.3L157.43,188.13L157.64,190.11L159.14,190.77L160.65,192.25L161.51,192.42L161.29,193.74L161.72,194.56L163.87,196.05L164.08,197.7L165.59,198.36L165.37,198.85L164.73,198.85L164.3,199.18L164.08,200.17L163.22,200.34L162.58,199.35L148.19,199.51L147.76,191.43L147.12,190.93L147.33,189.61L145.62,188.29L145.4,187.3Z",
    "cx": 157.5,
    "cy": 193.9,
    "area": 4561
  },
  {
    "code": "WY",
    "name": "Wyoming",
    "level": 2,
    "status": "Legal before fetal viability (Bans blocked by court)",
    "gestationalLimit": "Fetal viability (~24 weeks)",
    "gridX": 3,
    "gridY": 2,
    "d": "M100.52,169.98L119.63,172.29L118.13,183.51L117.92,184.17L117.06,184.0L114.91,184.0L113.62,183.67L105.68,183.01L97.3,181.86L97.73,179.22L99.02,175.76L98.81,175.43L99.88,171.3L100.52,169.98Z",
    "cx": 107.2,
    "cy": 178.4,
    "area": 6825
  },
  {
    "code": "KS",
    "name": "Kansas",
    "level": 3,
    "status": "Legal through 22nd week LMP (5 months)",
    "gestationalLimit": "22 weeks LMP",
    "gridX": 4,
    "gridY": 3,
    "d": "M124.57,188.29L137.03,188.79L144.76,188.79L145.83,189.12L146.48,189.78L146.26,191.1L147.12,191.92L147.12,198.03L145.83,197.86L123.5,197.2L123.93,191.59L124.57,188.29Z",
    "cx": 138.1,
    "cy": 191.7,
    "area": 5754
  },
  {
    "code": "WI",
    "name": "Wisconsin",
    "level": 3,
    "status": "Legal through 22nd week LMP (5 months)",
    "gestationalLimit": "22 weeks LMP",
    "gridX": 6,
    "gridY": 1,
    "d": "M158.07,167.34L158.72,167.34L158.29,167.84L158.5,168.17L159.36,168.17L161.08,168.99L162.8,169.16L165.59,169.98L166.88,170.97L167.52,172.79L166.23,174.27L166.45,175.1L167.3,174.77L167.73,173.78L168.81,173.12L168.16,173.94L168.38,174.27L167.73,174.93L167.3,176.58L167.95,180.21L166.88,180.37L159.14,180.37L158.29,179.55L158.5,178.07L158.07,177.74L158.07,176.75L157.0,175.76L156.14,175.59L153.35,173.61L153.35,172.79L153.78,172.46L153.35,170.64L154.42,170.48L154.85,169.82L155.06,168.0L158.07,167.34Z",
    "cx": 161.1,
    "cy": 173.1,
    "area": 3592
  },
  {
    "code": "UT",
    "name": "Utah",
    "level": 3,
    "status": "Legal through 18th week LMP",
    "gestationalLimit": "18 weeks LMP",
    "gridX": 2,
    "gridY": 2,
    "d": "M88.5,177.9L96.87,179.05L97.09,179.71L96.44,182.19L97.3,182.52L101.81,183.01L102.24,183.34L100.31,194.56L100.09,194.89L99.23,194.89L92.58,194.07L91.72,193.74L88.5,193.57L84.42,192.75L88.5,177.9Z",
    "cx": 95.0,
    "cy": 186.9,
    "area": 6083
  },
  {
    "code": "NE",
    "name": "Nebraska",
    "level": 4,
    "status": "Legal through 12th week LMP",
    "gestationalLimit": "12 weeks LMP",
    "gridX": 4,
    "gridY": 2,
    "d": "M119.2,178.56L124.36,179.05L131.23,179.22L133.81,180.04L135.52,180.21L136.38,180.7L138.96,180.37L139.6,180.7L140.68,180.7L141.75,181.36L141.97,181.2L141.97,181.86L142.61,182.52L143.68,185.16L143.68,186.64L144.33,187.14L144.54,187.8L144.33,188.46L142.18,188.29L125.0,187.8L125.0,185.16L124.36,184.66L118.78,184.17L119.2,178.56Z",
    "cx": 135.1,
    "cy": 182.9,
    "area": 5034
  },
  {
    "code": "NC",
    "name": "North Carolina",
    "level": 4,
    "status": "Legal through 12th week LMP",
    "gestationalLimit": "12 weeks LMP",
    "gridX": 8,
    "gridY": 5,
    "d": "M208.53,195.72L209.18,195.72L209.61,196.38L208.53,196.21L207.03,197.37L207.03,197.86L207.89,198.03L209.39,197.7L208.75,198.52L209.61,198.85L208.96,199.02L208.1,198.69L206.6,199.35L206.82,200.5L207.67,201.0L207.03,201.33L205.74,201.33L205.96,201.66L205.31,201.99L205.53,202.48L204.88,203.64L204.24,202.98L203.59,202.81L203.38,203.31L203.81,203.97L202.95,204.63L198.44,202.15L194.79,202.32L193.5,201.66L192.0,201.66L189.21,201.82L186.2,202.81L182.98,202.98L183.84,202.48L184.91,202.32L187.27,200.67L189.21,199.84L191.35,197.86L208.53,195.72Z",
    "cx": 201.5,
    "cy": 200.4,
    "area": 2676
  },
  {
    "code": "FL",
    "name": "Florida",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 9,
    "gridY": 7,
    "d": "M192.86,216.5L193.93,216.5L193.93,217.33L195.43,220.46L195.43,221.12L196.29,221.78L196.29,222.61L199.08,226.24L194.58,226.24L193.93,226.73L193.5,226.24L192.64,226.24L192.43,224.92L190.93,224.42L191.14,222.28L190.5,221.29L190.07,220.96L189.21,220.96L187.7,219.47L186.85,219.31L186.2,218.48L185.13,218.32L184.27,218.65L183.84,219.14L180.83,219.97L180.62,218.81L179.76,217.99L177.83,218.15L177.18,217.66L176.32,217.66L175.25,218.15L174.18,217.49L173.75,217.49L173.75,217.82L173.32,217.99L173.32,217.0L174.61,217.16L176.54,216.83L181.26,216.67L181.69,217.33L191.14,217.16L192.21,217.66L192.86,216.5Z M199.73,227.06L199.73,227.89L200.59,229.7L199.51,231.85L199.73,232.67L199.08,233.0L198.23,232.34L198.01,231.35L196.72,231.19L195.43,230.53L195.22,229.37L194.15,229.21L194.15,227.72L199.3,227.72L199.73,227.06Z",
    "cx": 189.2,
    "cy": 222.4,
    "area": 3004
  },
  {
    "code": "GA",
    "name": "Georgia",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 8,
    "gridY": 6,
    "d": "M186.2,203.31L186.2,204.13L190.93,207.76L190.93,208.09L192.86,209.24L193.93,210.4L194.15,211.39L195.0,211.55L195.22,211.88L193.93,213.37L193.5,215.84L192.64,215.68L191.78,216.67L185.13,216.67L182.34,216.67L181.91,216.34L181.26,214.19L181.91,211.55L180.4,209.57L179.11,203.8L182.77,203.8L186.2,203.31Z",
    "cx": 188.1,
    "cy": 210.7,
    "area": 3941
  },
  {
    "code": "IA",
    "name": "Iowa",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 5,
    "gridY": 2,
    "d": "M142.4,178.07L157.43,178.07L157.86,178.4L157.64,179.88L159.79,181.53L160.43,181.69L160.86,182.52L161.29,182.68L160.86,183.51L158.72,184.66L158.72,185.65L157.64,187.3L156.14,186.64L144.76,186.81L144.33,186.48L144.33,184.66L143.68,184.0L143.47,182.52L142.4,180.87L142.4,178.07Z",
    "cx": 152.8,
    "cy": 182.7,
    "area": 3891
  },
  {
    "code": "SC",
    "name": "South Carolina",
    "level": 8,
    "status": "Restricted after 6 weeks LMP (Cardiac-cell activity cutoff)",
    "gestationalLimit": "6 weeks LMP",
    "gridX": 9,
    "gridY": 5,
    "d": "M192.21,202.15L193.07,202.15L195.0,202.98L198.44,202.65L202.31,204.96L201.23,205.78L200.37,207.43L199.73,207.43L199.3,207.76L199.08,208.75L197.58,209.74L196.08,209.74L195.43,210.23L196.08,210.73L195.22,210.73L192.86,208.25L192.21,208.09L192.21,207.76L191.78,207.76L191.35,207.43L191.57,207.26L190.93,207.1L186.85,203.8L187.06,203.14L188.78,202.48L192.21,202.15Z",
    "cx": 194.6,
    "cy": 206.5,
    "area": 1662
  },
  {
    "code": "ND",
    "name": "North Dakota",
    "level": 8,
    "status": "Heavily restricted / 6-week and life/health exceptions under court review",
    "gestationalLimit": "6 weeks LMP / Restricted",
    "gridX": 4,
    "gridY": 1,
    "d": "M123.5,159.59L124.36,159.92L126.29,159.75L126.72,160.08L129.73,159.92L130.16,160.25L140.25,160.58L140.03,161.4L141.54,165.53L141.75,169.65L139.17,169.65L121.14,168.83L122.21,160.25L122.43,159.75L123.5,159.59Z",
    "cx": 130.2,
    "cy": 162.3,
    "area": 4805
  },
  {
    "code": "AL",
    "name": "Alabama",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/grave health exception)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 6,
    "d": "M174.18,204.13L178.04,204.13L178.47,204.63L179.76,210.07L180.83,211.39L180.83,216.01L172.89,216.34L172.24,216.83L172.46,218.32L171.81,218.32L171.38,216.5L170.74,216.17L170.31,216.5L170.53,218.32L170.31,218.65L169.88,218.48L169.88,204.63L174.18,204.13Z",
    "cx": 173.8,
    "cy": 213.0,
    "area": 3405
  },
  {
    "code": "AR",
    "name": "Arkansas",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 5,
    "gridY": 5,
    "d": "M154.85,200.01L162.15,200.01L162.58,201.0L163.87,201.16L162.8,203.8L161.94,204.46L161.72,205.45L160.0,207.43L160.0,210.07L159.36,210.56L155.49,210.56L149.7,210.4L149.7,209.24L148.62,208.75L148.41,207.92L148.41,203.47L147.98,201.66L148.19,200.17L154.85,200.01Z",
    "cx": 155.8,
    "cy": 205.1,
    "area": 3668
  },
  {
    "code": "ID",
    "name": "Idaho",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/rape exceptions)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 2,
    "gridY": 1,
    "d": "M87.85,154.97L89.36,155.46L88.71,157.94L90.65,160.58L91.07,162.72L91.5,163.22L91.5,163.88L90.65,164.7L90.43,166.02L91.5,166.52L91.93,168.33L93.22,170.31L94.73,171.14L96.23,170.97L99.02,171.8L97.3,178.4L96.44,178.56L93.01,177.9L88.71,177.41L80.55,175.76L80.77,174.44L82.49,170.31L82.49,169.49L83.99,166.85L85.49,166.02L85.49,165.36L84.42,164.21L84.42,163.22L87.85,154.97Z",
    "cx": 89.4,
    "cy": 167.3,
    "area": 5644
  },
  {
    "code": "IN",
    "name": "Indiana",
    "level": 9,
    "status": "Illegal (Near-total ban with limited life, health, rape, or lethal fetal exceptions)",
    "gestationalLimit": "Banned (narrow exceptions)",
    "gridX": 7,
    "gridY": 3,
    "d": "M173.96,182.52L177.61,182.52L178.9,190.44L178.69,191.1L177.18,191.92L176.97,192.91L175.89,193.9L174.61,193.41L173.75,194.4L172.67,194.56L170.74,194.4L169.67,194.89L169.88,193.57L170.74,192.58L169.88,183.18L170.74,183.18L171.6,182.68L173.96,182.52Z",
    "cx": 173.7,
    "cy": 189.7,
    "area": 2412
  },
  {
    "code": "KY",
    "name": "Kentucky",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 4,
    "d": "M179.33,190.77L181.69,191.1L182.77,191.59L185.99,191.76L186.85,192.25L187.06,193.41L187.92,194.4L183.84,197.7L181.69,198.03L173.53,198.36L170.1,198.69L169.67,198.52L167.95,199.18L166.45,199.18L166.45,197.86L167.95,197.86L169.24,196.71L169.45,195.88L170.74,195.06L173.96,195.06L174.82,194.23L176.32,194.56L177.61,193.24L178.26,191.92L179.11,191.59L179.33,190.77Z",
    "cx": 176.5,
    "cy": 195.0,
    "area": 2399
  },
  {
    "code": "LA",
    "name": "Louisiana",
    "level": 10,
    "status": "Illegal (Total ban with narrow life/medically futile exceptions)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 5,
    "gridY": 6,
    "d": "M149.48,211.06L159.79,211.06L160.22,213.04L158.29,216.17L158.07,217.33L164.3,217.33L164.3,218.32L164.73,218.98L162.8,218.65L162.15,218.98L162.15,219.31L161.29,219.14L161.08,219.8L161.51,220.13L162.37,219.97L163.01,220.46L164.08,220.13L164.08,220.79L165.16,220.79L165.16,221.62L165.8,222.28L164.73,221.62L163.87,221.62L163.65,222.44L163.44,222.11L162.37,221.95L161.94,222.28L162.37,222.77L162.15,222.94L161.29,222.77L161.08,221.95L160.86,222.28L160.0,222.28L160.0,221.12L159.57,220.79L159.14,221.29L158.29,220.46L156.35,220.63L156.14,221.12L156.57,221.45L155.06,221.29L154.85,221.62L154.64,221.29L153.56,221.12L152.27,219.64L151.84,219.97L151.84,220.96L151.41,220.96L151.63,217.0L150.99,216.34L150.77,214.85L150.34,214.69L149.48,213.2L149.48,211.06Z",
    "cx": 158.9,
    "cy": 219.5,
    "area": 2850
  },
  {
    "code": "MS",
    "name": "Mississippi",
    "level": 10,
    "status": "Illegal (Total ban except to save life or reported rape)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 6,
    "gridY": 6,
    "d": "M163.01,204.3L168.81,204.3L169.02,204.63L168.81,215.35L167.09,215.35L159.79,215.35L161.08,212.71L160.43,211.55L160.65,208.91L160.22,208.09L162.58,205.29L163.01,204.3Z",
    "cx": 163.7,
    "cy": 209.2,
    "area": 2591
  },
  {
    "code": "OK",
    "name": "Oklahoma",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 4,
    "d": "M120.06,197.53L127.36,197.53L126.94,197.7L127.15,197.86L131.23,197.7L131.87,198.03L136.17,198.19L136.38,197.86L137.24,197.86L136.81,198.03L137.03,198.19L147.12,198.36L147.98,207.59L147.98,208.91L146.48,207.92L142.83,208.09L141.97,208.42L141.75,208.09L139.82,207.59L139.6,207.92L138.75,208.09L137.89,208.09L137.67,207.76L137.24,208.25L136.81,208.25L135.74,207.1L134.67,207.26L133.16,206.93L131.66,205.78L129.51,205.45L129.73,199.51L129.3,199.18L119.85,198.69L120.06,197.53Z",
    "cx": 135.2,
    "cy": 203.2,
    "area": 5068
  },
  {
    "code": "SD",
    "name": "South Dakota",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 0,
    "d": "M120.71,169.16L126.94,169.65L141.54,170.15L141.75,177.57L141.32,177.74L141.32,178.23L141.75,178.23L141.75,179.88L141.75,180.37L139.6,179.71L136.17,179.88L131.44,178.56L119.85,178.07L119.63,176.58L120.49,172.46L120.71,169.16Z",
    "cx": 132.9,
    "cy": 176.0,
    "area": 5358
  },
  {
    "code": "TN",
    "name": "Tennessee",
    "level": 10,
    "status": "Illegal (Total ban except to save mother's life)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 7,
    "gridY": 5,
    "d": "M187.06,198.03L190.07,198.19L188.56,199.35L185.13,201.0L184.91,201.49L182.34,202.32L181.05,203.31L171.6,203.8L165.16,203.8L163.44,203.8L163.65,203.14L164.3,202.65L165.16,199.84L168.59,199.84L169.88,199.18L178.9,198.85L185.77,198.36L187.06,198.03Z",
    "cx": 176.8,
    "cy": 200.8,
    "area": 2527
  },
  {
    "code": "TX",
    "name": "Texas",
    "level": 10,
    "status": "Illegal (Total ban except narrow life-saving medical emergency)",
    "gestationalLimit": "Banned at all stages",
    "gridX": 4,
    "gridY": 5,
    "d": "M119.85,199.02L129.08,199.68L129.08,205.95L131.01,206.11L132.52,207.1L134.02,207.43L134.67,207.92L135.74,207.59L135.95,208.09L136.81,208.58L139.82,208.58L140.25,208.09L141.11,208.25L141.75,208.91L143.25,208.42L146.26,208.42L147.33,209.24L148.62,209.24L149.05,209.57L149.05,213.53L150.13,215.18L150.34,216.67L150.99,217.66L150.99,219.47L150.56,220.63L149.91,221.29L149.05,221.29L148.19,221.78L147.76,221.62L147.76,220.96L147.33,220.63L146.05,221.12L145.83,221.62L146.26,222.77L145.19,223.6L144.97,223.43L143.68,223.93L143.47,223.76L143.25,224.09L140.25,223.93L140.03,224.75L139.39,225.08L139.39,225.41L138.75,225.58L138.32,226.57L136.6,226.57L136.38,226.9L137.46,227.39L137.46,227.89L135.95,228.22L135.74,229.04L136.17,229.21L137.03,230.69L137.03,231.52L137.67,232.84L137.46,233.0L135.95,232.18L134.02,232.34L133.81,232.01L132.95,232.01L131.66,231.02L131.44,230.2L130.37,229.54L129.94,227.56L128.65,226.57L129.08,226.4L128.65,226.07L128.44,226.24L128.01,225.58L128.22,225.41L127.36,224.75L126.51,222.77L124.14,220.79L122.21,220.13L118.99,219.64L117.49,220.79L117.49,221.29L116.41,222.44L114.91,221.45L112.98,220.79L111.9,219.47L111.04,216.83L108.68,215.18L108.68,214.85L106.32,212.71L106.32,212.38L108.9,212.38L117.49,213.2L118.35,213.04L119.2,205.45L118.99,202.81L118.99,203.31L119.42,203.31L119.85,199.02Z",
    "cx": 133.3,
    "cy": 219.0,
    "area": 19353
  },
  {
    "code": "WV",
    "name": "West Virginia",
    "level": 9,
    "status": "Illegal (Near-total ban with narrow medical emergency and early rape exceptions)",
    "gestationalLimit": "Banned (narrow exceptions)",
    "gridX": 8,
    "gridY": 3,
    "d": "M192.0,186.97L192.43,187.63L193.29,187.3L195.43,187.14L195.86,189.12L196.94,188.95L197.15,188.13L198.23,187.3L199.94,186.97L200.8,187.14L200.8,187.8L200.16,188.29L199.3,188.29L198.87,189.28L197.37,190.77L196.08,190.44L195.65,190.77L195.22,190.44L193.5,190.6L193.07,190.44L194.15,190.44L194.58,189.94L194.58,189.28L194.15,188.95L190.28,188.95L191.35,188.13L192.0,186.97Z M188.35,191.1L189.21,191.92L189.42,191.59L189.85,191.92L194.15,191.76L194.36,192.09L193.72,192.75L193.5,193.57L193.07,193.74L191.57,194.07L190.71,193.74L190.07,194.23L190.28,194.56L189.64,194.56L189.21,193.9L188.56,193.74L187.7,192.91L188.35,191.1Z",
    "cx": 193.7,
    "cy": 190.4,
    "area": 989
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
    "d": "M78.05,107.71L79.95,107.71L85.28,109.8L96.33,112.59L98.61,112.59L107.75,114.69L110.8,114.69L112.32,115.39L108.9,142.97L111.94,145.77L112.32,147.16L113.47,147.51L114.23,149.26L116.51,151.0L117.66,153.1L120.32,155.54L120.32,156.59L123.37,159.38L123.37,162.53L124.89,164.62L120.7,164.27L115.37,164.27L100.9,162.53L97.47,161.48L96.71,161.83L96.33,160.43L95.18,159.73L94.8,157.99L93.28,157.29L92.9,155.19L91.0,153.8L89.47,153.8L89.47,152.75L88.33,151.7L85.66,150.65L86.42,148.21L85.66,147.16L87.19,146.46L88.71,144.72L87.57,143.67L85.28,144.02L85.66,142.27L84.9,141.23L84.9,139.13L86.04,137.39L84.9,136.69L82.62,137.39L82.24,136.34L81.85,133.89L83.76,131.8L85.28,126.56L81.09,122.72L81.09,117.48L78.05,107.71Z",
    "cx": 96.8,
    "cy": 142.3,
    "area": 10930
  },
  {
    "code": "ON",
    "name": "Ontario",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks",
    "gestationalLimit": "First 24 weeks (Legal at all stages)",
    "gridX": 5,
    "gridY": 2,
    "d": "M193.45,120.97L197.64,123.07L203.35,123.07L204.5,123.77L206.4,123.77L207.16,123.07L212.88,121.67L213.64,122.37L214.02,124.47L217.06,128.31L217.06,129.35L226.97,134.24L228.87,134.24L234.2,142.27L236.11,146.46L239.54,149.96L242.58,151.35L244.87,151.7L246.77,150.65L249.44,150.65L252.87,151.7L255.53,149.96L257.06,147.86L258.2,147.86L258.58,148.56L257.06,150.65L256.29,153.45L253.63,155.89L253.25,157.64L250.58,158.68L247.53,161.83L246.77,165.32L247.53,166.02L249.44,165.67L247.53,166.72L246.01,168.81L244.87,168.81L243.35,169.86L241.82,173.0L241.06,171.95L241.06,169.86L241.82,168.81L241.82,167.41L240.3,164.27L240.3,161.48L244.11,161.83L244.87,160.78L244.87,159.03L242.2,156.59L240.3,156.24L238.77,154.84L228.87,157.64L225.82,157.64L221.25,152.75L218.21,153.45L215.16,151.35L213.26,151.35L211.35,152.05L208.69,152.05L205.64,157.64L202.21,157.64L200.31,159.03L195.74,157.99L193.83,157.99L190.78,159.03L187.36,156.24L183.55,141.58L187.74,134.59L193.45,120.97Z",
    "cx": 228.8,
    "cy": 150.5,
    "area": 12041
  },
  {
    "code": "QC",
    "name": "Quebec",
    "level": 1,
    "status": "Legal at all stages; available on request up to 24 weeks (and later in specialized centers)",
    "gestationalLimit": "First 24 weeks (Legal at all stages)",
    "gridX": 6,
    "gridY": 2,
    "d": "M238.01,80.12L242.58,81.52L242.2,82.57L243.35,84.66L244.49,85.71L246.77,85.71L248.68,88.15L248.68,89.2L255.15,93.74L254.77,95.49L253.63,95.49L252.11,97.23L249.06,97.23L247.92,98.28L248.3,98.98L247.53,98.98L246.77,100.03L249.06,101.42L248.3,102.47L248.68,103.52L250.58,104.91L253.63,105.96L253.25,106.31L254.39,107.71L256.68,108.41L257.82,107.36L259.34,108.75L261.63,108.06L263.91,108.41L264.29,107.71L265.82,108.06L266.96,106.66L266.2,104.91L270.01,101.77L276.86,94.44L279.53,91.99L280.29,91.99L279.91,94.44L278.77,96.18L279.53,97.93L279.53,101.77L276.1,105.61L275.34,105.61L267.34,111.9L264.67,115.04L264.29,117.48L265.06,119.58L263.53,121.67L263.15,124.82L263.53,134.59L259.72,141.58L259.72,145.77L257.82,145.77L256.68,146.11L252.87,149.96L251.72,148.91L246.77,148.91L245.63,149.61L242.96,149.61L241.06,148.91L238.39,146.46L229.63,132.15L230.78,132.15L231.54,131.45L231.54,130.05L230.4,129.35L230.78,127.61L230.01,126.21L229.25,126.21L228.11,124.47L225.82,123.07L223.92,119.93L222.4,119.58L224.3,116.44L225.44,112.94L225.44,109.8L223.92,106.31L220.11,103.17L214.4,101.42L214.4,96.53L211.73,94.09L210.21,91.99L209.83,90.25L207.16,88.15L207.54,86.76L212.88,85.71L213.64,85.01L213.64,83.96L215.16,83.27L219.35,83.96L221.25,85.36L225.44,84.31L230.78,89.55L230.4,90.6L231.54,91.65L232.68,91.65L234.2,89.55L236.49,89.55L238.01,90.25L239.54,88.85L239.92,84.31L238.01,80.12Z",
    "cx": 244.3,
    "cy": 106.9,
    "area": 17048
  },
  {
    "code": "AB",
    "name": "Alberta",
    "level": 2,
    "status": "Legal at all stages; available on request up to 20 weeks",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 2,
    "gridY": 2,
    "d": "M114.23,115.39L124.51,116.44L137.08,116.78L137.08,118.88L134.41,121.67L135.18,122.37L137.46,122.02L138.22,159.73L138.6,164.62L127.18,164.62L125.27,162.53L124.89,158.34L122.23,155.89L119.94,152.05L115.37,147.86L115.37,146.81L110.8,141.92L114.23,115.39Z",
    "cx": 126.2,
    "cy": 139.1,
    "area": 8145
  },
  {
    "code": "NT",
    "name": "Northwest Territories",
    "level": 2,
    "status": "Legal at all stages; available up to 19 to 20 weeks",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 2,
    "gridY": 1,
    "d": "M107.37,68.95L108.13,68.95L108.52,71.04L109.66,72.44L110.8,72.44L111.56,71.39L111.56,72.44L112.32,73.14L113.85,73.14L115.37,72.09L117.66,72.79L116.51,79.77L125.65,87.46L126.42,87.46L127.18,88.85L131.75,91.99L135.94,92.34L138.99,95.14L153.46,96.53L156.12,113.64L143.56,115.04L134.8,115.04L126.42,115.04L106.99,112.94L105.09,112.25L104.71,109.45L103.56,108.06L102.04,108.41L98.99,107.71L99.37,105.61L98.61,103.87L97.47,103.17L96.71,101.42L95.57,101.07L95.95,93.39L94.8,92.69L94.8,91.3L92.9,88.15L93.66,86.06L94.42,85.71L94.42,82.92L92.9,82.22L93.28,78.03L90.61,76.63L89.85,75.23L91.76,70.35L93.66,70.7L95.95,70.0L96.71,71.74L98.23,71.74L100.14,70.0L102.42,70.0L103.18,69.3L106.23,69.65L107.37,68.95Z",
    "cx": 108.7,
    "cy": 86.8,
    "area": 12547
  },
  {
    "code": "NU",
    "name": "Nunavut",
    "level": 2,
    "status": "Legal at all stages; available up to 19 to 20 weeks (and via regional referral)",
    "gestationalLimit": "First 20 weeks (Legal at all stages)",
    "gridX": 4,
    "gridY": 1,
    "d": "M159.55,60.92L161.08,61.27L162.98,64.06L164.88,65.46L165.27,68.95L166.79,69.65L168.31,69.3L168.69,70.7L171.36,74.19L172.88,73.84L173.26,72.44L172.5,70.0L173.26,70.0L174.03,70.7L173.65,72.09L174.79,74.19L178.22,76.98L179.36,76.98L180.5,74.89L180.5,70.7L179.74,69.65L180.5,67.55L179.74,66.16L177.83,65.11L177.83,64.41L180.88,63.71L183.17,65.11L183.55,64.76L184.31,66.16L183.17,67.2L183.17,68.25L187.74,71.39L187.36,74.89L185.83,75.58L184.69,77.33L182.02,76.98L180.12,77.68L180.12,79.08L180.88,79.77L182.41,79.77L182.02,81.87L180.88,82.92L178.98,82.92L177.83,82.22L175.17,82.22L173.65,82.92L173.65,83.96L175.17,84.66L177.07,84.66L178.22,85.36L182.02,85.01L182.02,88.15L180.5,89.9L179.36,89.9L178.22,90.95L177.83,92.69L174.03,92.69L171.36,91.99L170.6,93.39L170.98,94.44L177.83,95.14L177.45,96.18L175.93,96.18L175.17,97.23L175.55,99.33L174.03,101.77L173.26,108.41L173.65,109.8L170.6,111.2L161.08,112.59L157.65,112.59L157.65,110.15L156.89,108.75L154.6,95.14L138.99,93.39L136.7,90.95L132.89,90.6L131.37,89.2L130.61,89.2L129.46,87.8L125.65,85.36L124.51,83.61L123.75,83.61L118.42,79.42L119.18,78.03L119.18,74.54L119.94,74.19L121.85,75.93L126.42,76.63L128.32,77.68L128.32,78.73L127.94,78.38L126.42,79.42L126.8,81.87L134.8,82.22L137.08,81.52L139.75,83.96L139.75,85.36L140.51,86.06L143.18,85.36L143.18,83.96L141.65,81.17L144.32,79.08L145.46,79.08L146.98,80.12L149.27,80.12L151.17,81.17L153.84,80.82L154.98,79.77L157.27,80.12L158.41,79.42L159.55,80.12L161.46,79.42L161.46,80.47L162.6,81.52L164.12,81.17L164.88,80.47L164.12,77.33L165.27,76.63L166.41,74.19L166.41,72.44L165.27,71.39L164.88,69.65L161.84,68.95L159.55,67.55L159.55,66.16L160.31,65.81L158.79,64.76L159.55,60.92Z M172.12,48.0L175.93,48.35L177.45,50.79L177.83,52.89L178.98,52.89L179.74,52.19L179.74,50.79L180.5,51.84L182.02,51.14L181.64,48.35L186.59,48.35L186.98,50.09L189.26,49.4L190.4,50.44L191.93,48.35L191.93,50.44L192.69,51.14L195.74,50.44L197.64,48.7L198.02,49.05L197.26,50.79L198.02,51.49L199.16,51.49L201.07,49.75L200.69,51.14L203.35,53.24L202.59,54.28L203.35,55.33L205.26,55.33L206.02,54.63L209.83,55.33L212.49,54.28L215.54,55.33L217.83,55.33L218.97,53.94L219.73,53.94L219.73,55.68L221.25,56.73L220.49,58.82L221.64,59.87L221.64,60.92L220.49,61.27L217.83,59.17L216.68,59.87L213.26,59.17L211.73,60.22L211.73,61.62L212.49,63.71L213.64,64.76L220.87,65.81L222.4,66.85L224.68,67.2L226.97,69.65L225.44,70.7L219.73,70.0L218.59,71.04L218.21,71.74L220.11,73.14L228.11,74.19L223.92,75.93L222.4,75.93L220.11,75.58L216.3,76.63L215.16,74.89L211.73,75.23L207.54,73.49L206.02,75.23L206.4,75.58L204.12,75.93L203.73,78.03L202.97,78.73L201.45,78.38L201.07,75.58L203.73,74.89L206.78,71.04L206.02,69.65L204.12,69.3L204.5,65.46L203.73,62.66L196.88,59.17L193.83,59.17L193.07,58.47L191.93,58.47L191.17,58.13L191.17,57.43L188.12,57.43L187.36,56.73L185.07,56.38L183.55,57.08L183.55,58.13L185.07,58.82L183.55,58.82L182.02,59.87L181.64,60.92L176.31,61.62L175.93,62.66L172.88,61.62L171.74,62.66L170.22,61.27L171.36,61.27L172.5,60.22L170.6,58.82L167.55,58.82L166.41,56.03L166.41,50.44L168.31,48.7L168.31,51.84L170.98,56.73L171.74,57.43L172.12,57.08L173.65,58.82L175.17,58.82L175.93,58.13L175.55,56.38L174.41,55.33L172.88,55.33L173.26,53.59L171.74,52.19L172.12,48.0Z M140.13,57.78L141.27,57.78L142.79,59.52L143.94,63.71L144.7,64.41L144.7,66.51L147.36,68.95L149.65,69.65L149.27,71.04L146.98,72.09L148.51,74.19L150.03,74.19L149.27,74.89L146.22,74.89L142.41,73.14L140.51,75.23L138.6,75.58L135.56,77.33L132.13,77.33L130.99,75.23L129.08,73.84L127.56,73.84L126.04,72.79L126.04,72.09L137.08,72.09L137.08,59.87L138.22,63.36L139.75,65.11L141.27,63.71L140.13,57.78Z M129.08,57.43L129.84,57.78L129.08,59.52L129.46,60.92L130.99,60.57L132.51,58.82L133.27,59.52L133.27,60.92L134.03,61.62L135.18,61.62L135.56,62.32L135.56,70.7L134.8,70.7L135.18,70.35L134.41,69.3L131.75,68.25L130.61,67.55L126.8,67.9L124.51,67.2L124.89,66.16L127.18,65.81L128.7,64.76L128.32,63.71L124.51,64.06L124.13,61.97L124.89,61.62L124.89,60.22L126.04,58.82L129.08,57.43Z M117.66,51.14L121.08,51.14L122.23,52.54L125.27,52.89L127.18,54.63L127.18,55.68L126.42,55.68L122.61,58.47L120.32,61.27L119.56,63.36L117.66,63.36L116.51,64.06L116.13,61.97L114.23,60.57L114.23,59.17L118.04,53.94L117.66,51.14Z M184.69,81.52L185.83,82.92L190.02,82.57L193.45,83.61L194.21,85.01L191.55,85.01L190.4,86.41L190.78,87.11L190.02,89.55L189.26,89.55L188.5,88.5L186.21,89.55L186.59,86.76L184.69,81.52Z M152.32,53.24L152.7,54.63L151.94,56.03L153.08,57.08L153.84,56.73L155.36,58.13L155.74,59.87L155.74,60.57L153.84,61.62L153.84,62.66L152.32,60.92L148.13,58.13L148.89,58.13L149.27,58.82L150.79,58.47L150.79,56.38L149.65,55.33L149.65,53.59L151.55,53.94L152.32,53.24Z",
    "cx": 167.5,
    "cy": 69.1,
    "area": 17924
  },
  {
    "code": "SK",
    "name": "Saskatchewan",
    "level": 2,
    "status": "Legal at all stages; available up to 19 weeks in province",
    "gestationalLimit": "First 19 weeks (Legal at all stages)",
    "gridX": 3,
    "gridY": 2,
    "d": "M152.32,115.39L156.12,115.39L156.89,116.78L157.65,123.42L156.12,126.21L157.27,128.31L155.74,129.7L155.74,130.4L157.65,130.75L158.41,129.7L159.17,130.4L160.7,139.13L166.03,159.73L166.03,162.53L144.32,164.62L140.13,164.62L138.99,120.28L142.79,119.93L145.84,118.88L146.22,118.18L144.7,117.13L140.51,117.48L138.99,116.78L152.32,115.39Z",
    "cx": 152.1,
    "cy": 129.6,
    "area": 7781
  },
  {
    "code": "MB",
    "name": "Manitoba",
    "level": 3,
    "status": "Legal at all stages; available up to 16 weeks in province (later by referral)",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 4,
    "gridY": 2,
    "d": "M172.88,111.9L173.65,111.9L174.41,115.39L175.93,116.78L179.36,116.44L182.41,120.28L182.41,121.32L183.93,122.72L186.59,122.02L187.36,120.97L191.17,121.32L190.78,123.42L188.88,126.56L184.69,137.04L183.17,138.08L183.17,139.13L181.26,141.92L186.21,158.34L176.69,160.43L170.22,161.83L167.93,161.48L165.65,152.05L165.65,149.26L164.88,148.56L163.36,139.83L162.6,139.13L161.84,134.24L161.08,133.2L160.31,129.35L160.7,123.42L159.55,122.02L158.41,115.39L158.41,114.69L166.03,113.99L166.79,113.29L172.88,111.9Z",
    "cx": 173.6,
    "cy": 130.3,
    "area": 7249
  },
  {
    "code": "NB",
    "name": "New Brunswick",
    "level": 3,
    "status": "Legal at all stages; available up to 16 weeks in province",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 7,
    "gridY": 2,
    "d": "M277.62,121.32L278.0,123.07L279.15,124.12L280.67,124.12L282.96,125.16L284.48,125.16L285.24,124.47L285.62,124.82L284.48,125.86L282.96,130.75L281.05,132.15L280.67,133.2L276.86,132.15L276.86,131.1L276.1,131.1L272.67,127.96L269.63,127.96L268.48,128.66L268.48,125.51L274.58,122.37L276.86,122.72L277.62,121.32Z",
    "cx": 278.2,
    "cy": 126.6,
    "area": 830
  },
  {
    "code": "NS",
    "name": "Nova Scotia",
    "level": 3,
    "status": "Legal at all stages; available up to 16 weeks in province",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 8,
    "gridY": 2,
    "d": "M293.24,120.97L294.0,120.97L293.62,123.42L292.48,125.86L291.72,126.21L291.72,127.26L289.81,129.01L289.81,135.29L287.53,135.29L286.76,134.59L286.76,133.54L287.15,130.05L288.29,129.01L287.91,128.66L289.43,127.96L290.57,125.86L289.05,124.82L287.15,125.86L287.15,124.82L291.34,123.07L293.24,120.97Z",
    "cx": 289.9,
    "cy": 127.3,
    "area": 341
  },
  {
    "code": "NL",
    "name": "Newfoundland and Labrador",
    "level": 3,
    "status": "Legal at all stages; available up to 15 to 16 weeks in province",
    "gestationalLimit": "First 16 weeks in-province",
    "gridX": 8,
    "gridY": 1,
    "d": "M244.49,82.22L247.53,82.22L248.3,83.61L249.44,82.92L249.82,83.61L252.87,84.66L254.39,87.11L257.44,87.46L260.48,86.76L261.25,87.8L262.39,87.8L265.06,86.06L267.72,85.71L268.86,84.66L267.34,89.55L267.34,91.65L268.48,93.74L270.01,93.04L271.53,85.71L272.29,85.71L273.43,87.11L274.58,87.11L275.34,85.36L276.86,85.01L281.43,87.46L281.81,89.9L279.53,89.9L276.48,93.04L274.96,93.74L274.96,94.44L273.43,95.84L272.29,96.18L271.53,97.93L266.58,102.47L265.06,102.47L265.06,101.07L264.29,100.37L262.39,100.37L262.39,102.82L264.29,105.61L263.15,106.31L261.25,105.96L260.48,106.66L259.34,106.66L257.06,104.22L255.53,105.26L254.39,104.22L251.72,103.52L250.96,102.82L250.96,101.07L256.29,101.42L257.44,102.47L260.1,102.47L260.48,100.72L258.58,100.37L258.96,99.33L260.87,97.93L261.25,95.49L259.34,94.09L257.44,94.09L256.68,92.69L253.63,90.6L253.25,89.55L250.58,88.5L249.06,85.36L247.92,84.31L245.63,84.31L244.49,82.22Z M284.86,91.3L286.76,93.39L288.29,97.23L289.81,97.23L290.57,96.53L290.57,95.49L291.72,95.84L294.0,95.14L295.53,94.09L295.91,92.34L297.43,91.65L298.57,93.39L301.62,95.14L301.24,96.53L302.0,97.58L300.86,97.58L299.33,98.98L297.81,100.03L296.67,102.47L295.14,103.17L291.34,107.01L291.34,104.22L290.57,103.17L289.81,103.17L289.81,101.07L288.29,100.03L287.91,98.28L285.24,94.44L284.48,91.65L284.86,91.3Z",
    "cx": 271.3,
    "cy": 94.7,
    "area": 3408
  },
  {
    "code": "YT",
    "name": "Yukon",
    "level": 3,
    "status": "Legal at all stages; available up to 13 weeks locally (and up to 25 weeks in BC)",
    "gestationalLimit": "First 13 weeks locally",
    "gridX": 1,
    "gridY": 1,
    "d": "M86.04,64.06L87.19,64.41L89.09,68.25L90.23,69.3L87.57,76.63L91.38,78.73L90.61,82.57L91.38,83.61L92.9,83.96L91.38,85.71L90.61,88.15L93.66,93.74L93.66,101.42L95.18,103.17L95.95,103.17L95.95,104.22L97.47,106.31L97.09,108.41L98.23,109.45L100.14,109.45L102.8,110.5L102.8,111.9L94.8,110.5L75.76,104.91L70.81,102.82L71.19,101.77L69.67,100.37L67.0,99.68L86.04,64.06Z",
    "cx": 89.5,
    "cy": 92.8,
    "area": 5494
  },
  {
    "code": "PE",
    "name": "Prince Edward Island",
    "level": 3,
    "status": "Legal at all stages; available up to 12 weeks locally (and later via regional partner clinics)",
    "gestationalLimit": "First 12 weeks locally",
    "gridX": 8,
    "gridY": 3,
    "d": "M282.3,120.8L286.7,120.8L286.7,124.0L282.3,124.0Z",
    "cx": 284.48,
    "cy": 122.37,
    "area": 18
  }
];

export const AUSTRALIA_STATE_SVG_POLYGONS = [
  {
    "code": "ACT",
    "name": "Australian Capital Territory",
    "level": 1,
    "status": "Legal at any stage if provided by a medical doctor (Free for ACT residents)",
    "gestationalLimit": "No gestational limit (Legal at any stage)",
    "gridX": 4,
    "gridY": 3,
    "d": "M876.9,452.7L880.5,452.7L880.5,456.3L876.9,456.3Z",
    "cx": 878.68,
    "cy": 454.47,
    "area": 18
  },
  {
    "code": "VIC",
    "name": "Victoria",
    "level": 2,
    "status": "Available on request for the first 24 weeks (5.5 months); beyond 24 weeks with two doctors' approval",
    "gestationalLimit": "First 24 weeks (5.5 months)",
    "gridX": 3,
    "gridY": 4,
    "d": "M856.38,449.95L859.33,450.21L860.95,452.34L861.48,451.54L862.83,451.81L863.37,453.41L865.78,454.74L866.05,455.53L867.13,456.33L868.47,456.33L868.74,455.53L870.35,455.53L871.7,456.07L874.92,456.07L876.8,455.53L877.34,457.93L877.88,458.46L882.18,460.59L880.56,461.12L876.0,461.39L876.0,461.92L873.85,464.31L871.96,464.58L871.7,465.11L871.16,465.11L870.89,464.31L869.81,464.05L870.08,462.98L869.01,462.72L868.2,461.39L866.05,462.19L866.05,462.98L863.9,464.85L860.68,463.25L859.33,463.25L858.53,462.72L857.45,463.25L856.38,462.19L856.38,449.95Z",
    "cx": 867.8,
    "cy": 459.0,
    "area": 2935
  },
  {
    "code": "NT",
    "name": "Northern Territory",
    "level": 2,
    "status": "Available on request for the first 24 weeks (5.5 months); beyond 24 weeks with two doctors' approval",
    "gestationalLimit": "First 24 weeks (5.5 months)",
    "gridX": 2,
    "gridY": 1,
    "d": "M831.12,373.6L833.0,374.93L834.61,374.93L834.88,375.72L836.76,375.46L838.64,376.26L839.18,375.46L840.79,376.79L842.14,375.72L842.67,375.99L842.67,376.52L841.87,377.32L842.14,377.59L839.99,378.65L839.99,381.05L838.37,382.91L838.37,383.97L839.18,384.77L840.26,385.04L842.67,387.43L844.29,387.43L845.63,388.23L845.9,420.95L835.69,420.95L819.56,420.95L819.56,385.3L820.64,384.5L821.44,384.77L821.71,383.97L822.79,383.44L822.79,382.91L821.18,381.84L822.25,379.71L823.59,378.92L823.06,378.12L823.86,377.32L824.4,377.59L825.21,377.05L826.01,375.99L829.78,376.26L831.12,375.19L831.12,373.6Z",
    "cx": 832.9,
    "cy": 382.5,
    "area": 15590
  },
  {
    "code": "WA",
    "name": "Western Australia",
    "level": 2,
    "status": "Available on request for the first 23 weeks (5.5 months); beyond 23 weeks with two doctors' approval",
    "gestationalLimit": "First 23 weeks (5.5 months)",
    "gridX": 1,
    "gridY": 2,
    "d": "M813.11,380.78L813.38,381.31L814.19,381.31L816.07,383.44L816.07,385.83L817.41,385.83L817.68,384.77L818.49,383.97L818.49,438.77L813.92,440.64L809.89,440.64L804.52,443.3L803.44,445.43L801.56,446.76L798.33,446.76L797.8,446.22L794.3,446.22L792.96,446.76L791.08,446.76L789.2,448.62L787.85,448.62L786.51,450.21L785.44,450.21L784.9,450.75L781.67,450.48L779.52,449.68L778.45,448.35L776.84,447.82L776.84,446.49L777.91,446.22L778.99,444.89L778.72,442.5L779.52,439.84L778.99,439.57L778.72,437.98L776.84,434.25L776.57,430.26L774.15,426.27L774.15,424.41L772.81,422.28L774.42,420.68L774.69,419.62L772.0,414.03L772.0,412.97L773.07,411.37L773.07,407.12L773.07,407.91L773.61,408.45L774.69,408.18L775.49,406.32L776.3,405.52L777.91,405.25L779.79,403.39L781.41,402.59L784.63,402.59L785.97,401.53L787.85,401.26L789.47,400.2L790.54,400.47L794.57,399.14L796.19,397.81L797.53,395.41L799.41,394.08L799.41,393.28L798.87,393.02L798.87,391.15L800.75,389.82L802.63,392.48L802.9,391.69L803.98,391.15L804.25,389.56L803.44,389.29L803.44,388.76L807.2,388.76L807.47,388.49L806.93,387.96L806.13,387.96L806.13,387.16L806.67,386.63L806.4,385.83L807.74,386.1L808.01,385.04L808.81,384.77L808.55,383.44L809.89,383.44L810.7,382.64L810.7,382.11L812.04,382.11L813.11,380.78Z",
    "cx": 793.9,
    "cy": 411.6,
    "area": 31163
  },
  {
    "code": "SA",
    "name": "South Australia",
    "level": 2,
    "status": "Available on request for the first 22 weeks and 6 days (~23 weeks); later with two doctors' approval",
    "gestationalLimit": "First 23 weeks (5.5 months)",
    "gridX": 2,
    "gridY": 3,
    "d": "M819.56,422.01L855.3,422.01L855.3,457.4L852.89,457.4L852.35,455.27L851.81,454.2L849.93,452.61L848.85,452.34L848.05,452.87L848.59,452.34L848.85,449.95L847.24,447.55L846.44,448.09L845.36,451.01L845.63,447.82L847.24,445.69L846.97,444.63L847.51,444.1L846.44,441.43L845.63,441.7L845.63,443.03L844.56,444.1L844.29,445.43L842.41,446.49L839.45,449.95L839.72,449.42L838.91,448.35L838.64,446.76L837.57,445.69L837.3,444.36L835.42,443.3L835.96,442.23L833.54,440.1L831.93,440.37L830.85,439.57L829.24,439.84L825.74,437.71L824.94,438.24L819.56,438.51L819.56,422.01Z",
    "cx": 841.1,
    "cy": 444.6,
    "area": 11604
  },
  {
    "code": "NSW",
    "name": "New South Wales",
    "level": 2,
    "status": "Available on request for the first 22 weeks (5 months); beyond 22 weeks with two doctors' approval",
    "gestationalLimit": "First 22 weeks (5 months)",
    "gridX": 4,
    "gridY": 2,
    "d": "M891.04,427.33L891.85,427.87L894.0,427.33L894.0,429.46L893.19,430.79L893.46,431.59L892.39,434.52L892.39,437.18L891.85,439.04L890.51,440.64L890.78,441.43L890.24,441.97L889.43,441.97L889.16,442.76L887.82,443.83L887.55,444.89L886.74,445.43L887.01,446.22L886.21,447.55L886.48,447.82L885.94,448.35L885.67,449.95L884.86,450.21L885.13,451.28L884.33,452.87L883.52,453.41L883.52,456.07L882.71,457.66L882.98,459.79L878.15,457.93L878.15,456.86L877.07,454.74L874.65,455.27L872.77,454.74L871.7,455.27L868.74,454.47L867.93,455.0L867.93,455.53L867.4,455.53L865.78,453.67L864.17,453.14L863.1,451.01L861.75,450.75L860.68,451.01L860.68,450.48L859.6,449.42L856.38,449.15L856.38,429.46L880.3,429.46L881.1,428.93L881.1,428.4L881.91,428.13L884.59,428.13L886.21,428.4L887.01,430.0L887.82,430.26L888.36,429.46L889.7,429.46L890.24,428.67L889.97,427.87L891.04,427.33Z",
    "cx": 881.3,
    "cy": 442.9,
    "area": 11751
  },
  {
    "code": "QLD",
    "name": "Queensland",
    "level": 2,
    "status": "Available on request for the first 22 weeks (5 months); beyond 22 weeks with two doctors' approval",
    "gestationalLimit": "First 22 weeks (5 months)",
    "gridX": 4,
    "gridY": 1,
    "d": "M859.87,372.0L860.95,372.0L861.22,372.53L861.22,374.13L862.02,374.93L862.02,375.99L862.56,376.26L862.83,377.59L863.37,377.85L863.37,380.25L864.17,382.38L864.71,382.91L865.52,382.91L866.59,382.11L868.47,383.97L869.01,388.49L871.16,391.42L870.89,394.08L871.96,395.41L871.96,396.48L874.65,398.34L875.46,398.34L875.46,398.87L876.26,399.67L877.61,399.93L878.41,400.73L879.22,400.73L878.95,401.8L879.76,403.13L880.83,403.39L880.56,404.19L881.37,404.99L881.37,406.05L881.91,406.85L881.64,407.38L882.18,408.18L882.98,408.18L883.52,408.71L884.33,407.91L885.13,408.71L885.67,408.71L885.67,411.64L886.74,412.17L887.82,413.5L889.16,413.77L889.7,415.1L890.78,415.9L891.04,416.96L891.85,417.23L891.85,418.29L892.66,419.62L892.39,423.88L893.19,424.67L893.73,426.8L890.78,426.8L889.43,427.33L889.16,428.67L888.63,428.4L887.82,429.2L886.74,427.87L884.33,427.33L881.64,427.33L880.3,428.67L871.43,428.67L856.38,428.67L856.38,421.48L855.84,420.95L846.7,420.95L846.7,389.29L846.97,389.82L849.66,390.36L850.47,391.69L852.89,393.02L854.5,392.75L855.84,391.95L856.11,390.62L857.72,387.7L857.45,386.63L858.26,384.77L858.26,377.85L858.8,377.85L859.33,377.05L858.53,375.72L859.6,374.93L859.33,374.39L859.87,372.0Z",
    "cx": 872.5,
    "cy": 400.5,
    "area": 20606
  },
  {
    "code": "TAS",
    "name": "Tasmania",
    "level": 3,
    "status": "Available on request for the first 16 weeks (4 months); beyond 16 weeks with two doctors' approval",
    "gestationalLimit": "First 16 weeks (4 months)",
    "gridX": 3,
    "gridY": 5,
    "d": "M867.67,473.36L869.81,473.62L871.7,474.95L873.04,475.22L874.11,475.22L875.19,474.16L877.61,473.62L877.88,477.35L876.8,478.95L876.53,481.07L876.0,480.54L874.65,480.81L874.92,481.87L874.65,482.4L873.85,482.4L873.85,484.0L872.5,483.73L871.96,482.94L871.43,482.94L869.81,481.07L870.35,479.21L869.81,478.95L867.67,475.22L867.67,473.36Z",
    "cx": 872.9,
    "cy": 478.6,
    "area": 969
  }
];
