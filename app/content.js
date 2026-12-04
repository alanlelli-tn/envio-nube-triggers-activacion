// Contenido editable del tablero. Para actualizar números, editá solo este objeto.
// Views y clics: API de Userflow. Merchants, conversiones y paquetes: export de sesiones + Databricks (NuvemLens).
export const meta = {
  responsable: 'Alan Lelli',
  activacion: '26 ago 2026',
  corte: '30 nov 2026',
  criterio: 'Primera señal de uso de Envío Nube: pedido con Envío Nube elegido en el checkout o primera etiqueta',
};

export const data = {
 "t1": {
  "merchants": 18551,
  "priorLabel": 2378,
  "priorSel": 350,
  "prior": 2728,
  "base": 15823,
  "conv": 1416,
  "baseClick": 9213,
  "convClick": 836,
  "baseNoClick": 6610,
  "convNoClick": 580,
  "convWithLabel": 1132,
  "convSelOnly": 284,
  "packages": 26522,
  "shippers": 1053,
  "pkgMedianShipper": 2.0,
  "pkgTop1": 2069,
  "pkgTop10": 10390,
  "days": [
   146,
   89,
   123,
   167,
   193,
   698
  ],
  "medianDays": 14.0,
  "ages": [
   {
    "label": "0 a 6 días",
    "base": 965,
    "conv": 30
   },
   {
    "label": "7 a 13 días",
    "base": 995,
    "conv": 44
   },
   {
    "label": "14 a 27 días",
    "base": 1803,
    "conv": 93
   },
   {
    "label": "28 días o más",
    "base": 12060,
    "conv": 1249
   }
  ],
  "views": 20101,
  "uniqueViews": 18784,
  "clicksActivar": 5906,
  "clicksConocer": 5169,
  "merchClickActivar": 5727,
  "merchClickConocer": 5021
 },
 "t2": {
  "merchants": 9305,
  "priorLabel": 2401,
  "priorSel": 296,
  "prior": 2697,
  "base": 6608,
  "conv": 885,
  "baseClick": 1883,
  "convClick": 325,
  "baseNoClick": 4725,
  "convNoClick": 560,
  "convWithLabel": 727,
  "convSelOnly": 158,
  "packages": 16302,
  "shippers": 683,
  "pkgMedianShipper": 3.0,
  "pkgTop1": 1737,
  "pkgTop10": 5743,
  "days": [
   100,
   68,
   75,
   117,
   128,
   397
  ],
  "medianDays": 12.0,
  "ages": [
   {
    "label": "0 a 6 días",
    "base": 414,
    "conv": 19
   },
   {
    "label": "7 a 13 días",
    "base": 432,
    "conv": 30
   },
   {
    "label": "14 a 27 días",
    "base": 840,
    "conv": 69
   },
   {
    "label": "28 días o más",
    "base": 4922,
    "conv": 767
   }
  ],
  "views": 10363,
  "uniqueViews": 9464,
  "clicksActivar": 1542,
  "clicksConocer": 1092,
  "merchClickActivar": 1504,
  "merchClickConocer": 1064
 },
 "all": {
  "merchants": 24376,
  "priorLabel": 3944,
  "priorSel": 525,
  "prior": 4469,
  "base": 19907,
  "conv": 2301,
  "baseClick": 10571,
  "convClick": 1330,
  "baseNoClick": 9336,
  "convNoClick": 971,
  "convWithLabel": 1859,
  "convSelOnly": 442,
  "packages": 42824,
  "shippers": 1736,
  "pkgMedianShipper": 3.0,
  "pkgTop1": 2069,
  "pkgTop10": 11612,
  "days": [
   201,
   138,
   188,
   271,
   337,
   1166
  ],
  "medianDays": 15.0,
  "ages": [
   {
    "label": "0 a 6 días",
    "base": 1195,
    "conv": 42
   },
   {
    "label": "7 a 13 días",
    "base": 1251,
    "conv": 61
   },
   {
    "label": "14 a 27 días",
    "base": 2302,
    "conv": 155
   },
   {
    "label": "28 días o más",
    "base": 15159,
    "conv": 2043
   }
  ],
  "views": 30464,
  "uniqueViews": 24848,
  "clicksActivar": 7448,
  "clicksConocer": 6261
 },
 "attribution": {
  "duplicated": 513,
  "toT1": 163,
  "toT2": 350
 },
 "overlap": {
  "users": 3400,
  "merchants": 3480
 },
 "export": {
  "sessionsT1": 20101,
  "sessionsT2": 10363,
  "usersT1": 18784,
  "usersT2": 9464,
  "merchantsT1": 18551,
  "merchantsT2": 9305
 },
 "monthly": {
  "months": [
   "2026-08",
   "2026-09",
   "2026-10",
   "2026-11"
  ],
  "all": {
   "views": [
    2033,
    10309,
    9655,
    8467
   ],
   "clicksActivar": [
    484,
    2560,
    2348,
    2056
   ],
   "clicksConocer": [
    420,
    2175,
    2004,
    1662
   ],
   "ctr": [
    0.44466305951795376,
    0.4593074012998351,
    0.4507509062661833,
    0.4391165702137711
   ],
   "merchants": [
    1930,
    9131,
    8547,
    7533
   ],
   "newMerchants": [
    1930,
    8836,
    7425,
    6185
   ],
   "activations": [
    36,
    515,
    832,
    918
   ],
   "cohortBase": [
    1604,
    7137,
    6082,
    5084
   ],
   "cohortConv": [
    266,
    1050,
    699,
    286
   ],
   "cohortCvr": [
    0.1658354114713217,
    0.1471206389239176,
    0.11492929957250904,
    0.05625491738788355
   ],
   "base14": [
    1604,
    7137,
    6082,
    2638
   ],
   "conv14": [
    104,
    406,
    372,
    150
   ],
   "cvr14": [
    0.06483790523690773,
    0.056886647050581475,
    0.061164090759618546,
    0.05686125852918878
   ],
   "packages": [
    83,
    3637,
    12530,
    26574
   ],
   "shippers": [
    13,
    366,
    893,
    1323
   ],
   "pkgHist": [
    4104,
    20159,
    13482,
    5079
   ],
   "shippersHist": [
    30,
    415,
    663,
    628
   ],
   "monthBase": [
    1604,
    7339,
    6743,
    5814
   ]
  },
  "t1": {
   "views": [
    1435,
    6964,
    6298,
    5404
   ],
   "clicksActivar": [
    401,
    2038,
    1865,
    1602
   ],
   "clicksConocer": [
    347,
    1803,
    1652,
    1367
   ],
   "ctr": [
    0.5212543554006969,
    0.5515508328546812,
    0.5584312480152429,
    0.5494078460399704
   ],
   "merchants": [
    1429,
    6821,
    6159,
    5295
   ],
   "newMerchants": [
    1429,
    6725,
    5695,
    4702
   ],
   "activations": [
    25,
    304,
    530,
    557
   ],
   "cohortBase": [
    1235,
    5711,
    4861,
    4016
   ],
   "cohortConv": [
    138,
    646,
    448,
    184
   ],
   "cohortCvr": [
    0.11174089068825911,
    0.11311504114866049,
    0.09216210656243572,
    0.045816733067729085
   ],
   "base14": [
    1235,
    5711,
    4861,
    2056
   ],
   "conv14": [
    56,
    257,
    240,
    91
   ],
   "cvr14": [
    0.045344129554655874,
    0.045000875503414466,
    0.04937255708701913,
    0.04426070038910506
   ],
   "packages": [
    74,
    2645,
    7471,
    16332
   ],
   "shippers": [
    7,
    212,
    540,
    783
   ],
   "pkgHist": [
    3065,
    13089,
    7671,
    2697
   ],
   "shippersHist": [
    20,
    243,
    419,
    371
   ],
   "monthBase": [
    1235,
    5774,
    5165,
    4358
   ]
  },
  "t2": {
   "views": [
    598,
    3345,
    3357,
    3063
   ],
   "clicksActivar": [
    83,
    522,
    483,
    454
   ],
   "clicksConocer": [
    73,
    372,
    352,
    295
   ],
   "ctr": [
    0.2608695652173913,
    0.2672645739910314,
    0.2487339886803694,
    0.2445315050603983
   ],
   "merchants": [
    594,
    3262,
    3255,
    2985
   ],
   "newMerchants": [
    594,
    3206,
    2933,
    2572
   ],
   "activations": [
    11,
    211,
    302,
    361
   ],
   "cohortBase": [
    449,
    2275,
    2072,
    1812
   ],
   "cohortConv": [
    92,
    376,
    285,
    132
   ],
   "cohortCvr": [
    0.20489977728285078,
    0.16527472527472528,
    0.13754826254826255,
    0.0728476821192053
   ],
   "base14": [
    449,
    2275,
    2072,
    966
   ],
   "conv14": [
    37,
    168,
    164,
    70
   ],
   "cvr14": [
    0.08240534521158129,
    0.07384615384615385,
    0.07915057915057915,
    0.07246376811594203
   ],
   "packages": [
    9,
    992,
    5059,
    10242
   ],
   "shippers": [
    6,
    154,
    353,
    540
   ],
   "pkgHist": [
    1039,
    7070,
    5811,
    2382
   ],
   "shippersHist": [
    10,
    172,
    244,
    257
   ],
   "monthBase": [
    449,
    2307,
    2230,
    2011
   ]
  }
 }
};

const nf = new Intl.NumberFormat('es-AR');
export const n = (v) => nf.format(v);
export const pct = (a, b, d = 1) =>
  b ? ((a / b) * 100).toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d }) + '%' : '–';
