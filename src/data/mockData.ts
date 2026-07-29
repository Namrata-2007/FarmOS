import {
  Farm,
  CropDoctorScan,
  WeatherData,
  IrrigationPlan,
  MarketCommodity,
  SchemeItem,
  ExpenseItem,
  RevenueItem,
  CalendarTask,
  YieldForecast,
} from '../types';

export const INITIAL_FARM: Farm = {
  id: 'farm-01',
  name: 'Green Harvest Smart Estate',
  ownerName: 'Rajesh Patil',
  location: 'Nagpur District',
  state: 'Maharashtra',
  district: 'Nagpur',
  totalAreaAcres: 12.5,
  waterSource: 'Solar Tube Well + Drip Lines',
  fields: [
    {
      id: 'field-1',
      name: 'Plot A - North Terrace',
      areaAcres: 4.0,
      currentCrop: 'Tomato',
      cropVariety: 'Heirloom Red Hybrid',
      sowingDate: '2026-05-15',
      expectedHarvest: '2026-08-20',
      healthStatus: 'Caution',
      moistureLevel: 42,
      tempC: 31,
      humidityPct: 76,
      nitrogenN: 68,
      phosphorusP: 45,
      potassiumK: 52,
      phLevel: 6.8,
      sensorOnline: true,
    },
    {
      id: 'field-2',
      name: 'Plot B - Central Meadow',
      areaAcres: 5.0,
      currentCrop: 'Cotton',
      cropVariety: 'Bt Cotton Long Staple',
      sowingDate: '2026-06-01',
      expectedHarvest: '2026-11-15',
      healthStatus: 'Optimal',
      moistureLevel: 58,
      tempC: 29,
      humidityPct: 70,
      nitrogenN: 82,
      phosphorusP: 50,
      potassiumK: 60,
      phLevel: 7.1,
      sensorOnline: true,
    },
    {
      id: 'field-3',
      name: 'Plot C - River Bank Block',
      areaAcres: 3.5,
      currentCrop: 'Soybean',
      cropVariety: 'JS 335 Organic',
      sowingDate: '2026-06-10',
      expectedHarvest: '2026-09-30',
      healthStatus: 'Optimal',
      moistureLevel: 64,
      tempC: 28,
      humidityPct: 72,
      nitrogenN: 75,
      phosphorusP: 48,
      potassiumK: 58,
      phLevel: 6.5,
      sensorOnline: true,
    },
  ],
};

// Sample crop disease images represented as high-quality data SVG images so they work offline & instantly
export const SAMPLE_CROP_IMAGES = [
  {
    id: 'sample-1',
    title: 'Tomato Leaf Spot (Early Blight)',
    crop: 'Tomato',
    hint: 'Brown target-like spots on lower leaves',
    // Realistic SVG data URI of early blight tomato leaf
    dataUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="%232e4d25"/><path d="M200 40 Q280 120 230 260 Q180 340 200 380 Q140 300 130 220 Q120 120 200 40 Z" fill="%23437d36"/><path d="M200 40 Q205 200 200 380" stroke="%2382b366" stroke-width="6"/><path d="M190 120 L130 90" stroke="%2382b366" stroke-width="4"/><path d="M205 160 L270 130" stroke="%2382b366" stroke-width="4"/><path d="M195 220 L140 190" stroke="%2382b366" stroke-width="4"/><circle cx="170" cy="150" r="22" fill="%236e4b1f" stroke="%23a8832a" stroke-width="4"/><circle cx="170" cy="150" r="12" fill="%2338230b"/><circle cx="230" cy="210" r="28" fill="%236e4b1f" stroke="%23a8832a" stroke-width="5"/><circle cx="230" cy="210" r="16" fill="%2338230b"/><circle cx="160" cy="270" r="18" fill="%238c3218" stroke="%23d66024" stroke-width="3"/><text x="20" y="380" fill="white" font-family="sans-serif" font-size="14">Sample: Tomato Early Blight</text></svg>`,
  },
  {
    id: 'sample-2',
    title: 'Cotton Leaf Curl Virus',
    crop: 'Cotton',
    hint: 'Upward curling of leaves & thickened veins',
    dataUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="%231e3d23"/><path d="M200 50 C290 80 320 200 250 310 C200 370 180 350 170 300 C150 200 120 100 200 50 Z" fill="%23568c3b" stroke="%23ccb833" stroke-width="8" stroke-dasharray="8,4"/><path d="M200 50 Q210 200 170 300" stroke="%23e6d85e" stroke-width="8"/><path d="M190 120 Q120 100 130 160" stroke="%23e6d85e" stroke-width="5" fill="none"/><path d="M205 180 Q270 160 260 240" stroke="%23e6d85e" stroke-width="5" fill="none"/><path d="M180 250 Q130 230 140 290" stroke="%23e6d85e" stroke-width="5" fill="none"/><text x="20" y="380" fill="white" font-family="sans-serif" font-size="14">Sample: Cotton Leaf Curl</text></svg>`,
  },
  {
    id: 'sample-3',
    title: 'Healthy Paddy Rice Leaf',
    crop: 'Rice / Paddy',
    hint: 'Vibrant green, smooth elongated leaf blade',
    dataUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="%231a331a"/><path d="M200 20 Q240 180 210 380 Q190 380 160 180 Z" fill="%2347a332"/><line x1="185" y1="20" x2="185" y2="380" stroke="%237cd665" stroke-width="3"/><line x1="185" y1="100" x2="168" y2="150" stroke="%237cd665" stroke-width="2"/><line x1="185" y1="180" x2="202" y2="230" stroke="%237cd665" stroke-width="2"/><text x="20" y="380" fill="white" font-family="sans-serif" font-size="14">Sample: Healthy Paddy Leaf</text></svg>`,
  },
];

export const INITIAL_SCANS: CropDoctorScan[] = [
  {
    id: 'scan-101',
    date: '2026-07-26 10:30 AM',
    imageUrl: SAMPLE_CROP_IMAGES[0].dataUrl,
    cropName: 'Tomato',
    diseaseName: 'Tomato Early Blight (Alternaria solani)',
    healthy: false,
    confidenceScore: 94,
    severity: 'Moderate',
    description: 'Concentric dark target spots observed on mature lower foliage with yellow halo margins.',
    organicRemedies: [
      'Spray Neem Oil (5ml/L water) mixed with mild soap emulsifier every 5 days.',
      'Apply Trichoderma viride bio-fungicide to soil around roots.',
    ],
    chemicalRemedies: [
      'Spray Mancozeb 75% WP @ 2g/L water or Copper Oxychloride @ 3g/L.',
      'Ensure complete coverage of lower canopy leaves.',
    ],
    preventiveMeasures: [
      'Prune lower infected leaves up to 12 inches above soil.',
      'Avoid overhead sprinkler irrigation to keep leaves dry.',
    ],
    estimatedYieldImpact: '10 - 15% potential drop if untreated within 5 days.',
  },
];

export const INITIAL_WEATHER: WeatherData = {
  location: 'Nagpur Agricultural Zone',
  currentTemp: 32,
  feelsLike: 36,
  humidity: 78,
  rainProb: 85,
  windSpeedKm: 18,
  solarRadiation: 6.4,
  uvIndex: 8,
  condition: 'Heavy Thunderstorms Expected',
  forecast7Days: [
    { day: 'Today', tempMax: 32, tempMin: 24, rainProb: 85, humidity: 78, condition: 'Heavy Rain' },
    { day: 'Wed', tempMax: 30, tempMin: 23, rainProb: 60, humidity: 82, condition: 'Scattered Showers' },
    { day: 'Thu', tempMax: 31, tempMin: 22, rainProb: 20, humidity: 68, condition: 'Partly Cloudy' },
    { day: 'Fri', tempMax: 33, tempMin: 23, rainProb: 10, humidity: 62, condition: 'Sunny' },
    { day: 'Sat', tempMax: 34, tempMin: 24, rainProb: 15, humidity: 60, condition: 'Sunny' },
    { day: 'Sun', tempMax: 33, tempMin: 24, rainProb: 35, humidity: 65, condition: 'Partly Cloudy' },
    { day: 'Mon', tempMax: 32, tempMin: 23, rainProb: 40, humidity: 70, condition: 'Scattered Showers' },
  ],
  aiActionHeadline: '⛈️ Urgent Alert: High Rainfall & Humidity Surge Detected',
  aiRiskLevel: 'High Alert',
  aiRecommendations: [
    '✓ Stop drip/sprinkler irrigation for next 48 hours to prevent root rot.',
    '✓ Postpone chemical pesticide spraying as rain will wash away treatments.',
    '✓ Ensure field drainage outlets are clear in Plot A (Tomato) to avoid standing water.',
    '✓ Harvest mature tomato crops immediately to avoid fruit cracking.',
  ],
};

export const INITIAL_IRRIGATION: IrrigationPlan = {
  crop: 'Tomato',
  stage: 'Fruit Formation',
  soilType: 'Black Cotton Soil (Heavy Clay)',
  litersPerSqMeter: 18.5,
  totalLitersNeeded: 148000,
  recommendedTime: '06:15 AM (Early Morning Drip)',
  durationMinutes: 45,
  waterSavedPercentage: 34,
  explanation: 'High soil moisture retention coupled with forecasted rain requires short 45-min targeted drip pulsing instead of flood irrigation.',
  nextIrrigationWindow: 'In 3 Days (Auto-paused due to rain forecast)',
  isPumpActive: false,
};

export const INITIAL_YIELD: YieldForecast = {
  crop: 'Tomato',
  acreage: 4.0,
  expectedYieldTons: 15.8,
  yieldPerAcreTons: 3.95,
  confidenceScore: 93,
  potentialRevenueINR: 505600, // 15.8 tons * 1000 kg * ₹32/kg
  keyBoostingFactors: [
    'Optimal Potassium & Phosphorus nutrient ratio',
    'Drip fertigation precision watering',
    'Favorable temperature range during pollination stage',
  ],
  riskFactors: ['Potential early blight humidity outbreak', 'High afternoon solar heat radiation'],
  optimizationTip: 'Apply micronutrient foliar spray (Zinc + Boron @ 1g/L) during active fruit set to increase tomato size by 8%.',
};

export const MARKET_COMMODITIES: MarketCommodity[] = [
  {
    commodity: 'Tomato',
    category: 'Vegetables',
    unit: '₹/kg',
    currentAvgPriceINR: 32,
    predictedPriceTomorrowINR: 35,
    priceTrend7Days: [26, 28, 27, 29, 31, 30, 32],
    priceForecast3Days: [35, 37, 34],
    actionRecommendation: 'HOLD_1_DAY',
    recommendationReasoning:
      'High supply constraint in neighboring Mumbai & Pune mandis due to rain transit delays. Holding tomato stock for 24 hours will yield ~₹3/kg extra profit margin.',
    nearbyMandis: [
      { name: 'Kalamna APMC Market, Nagpur', distanceKm: 14, pricePerKg: 34, demandLevel: 'Very High' },
      { name: 'Saoner Grain & Veg Mandi', distanceKm: 28, pricePerKg: 31, demandLevel: 'Moderate' },
      { name: 'Wardha Wholesale APMC', distanceKm: 52, pricePerKg: 33, demandLevel: 'High' },
    ],
  },
  {
    commodity: 'Cotton (Kapash)',
    category: 'Cash Crop',
    unit: '₹/Quintal',
    currentAvgPriceINR: 7450,
    predictedPriceTomorrowINR: 7520,
    priceTrend7Days: [7200, 7250, 7300, 7380, 7400, 7420, 7450],
    priceForecast3Days: [7520, 7580, 7600],
    actionRecommendation: 'HOLD_3_DAYS',
    recommendationReasoning: 'Global textile demand surge coupled with government MSP procurement starting next week. Prices expected to rally up to ₹7,600/Quintal.',
    nearbyMandis: [
      { name: 'Yavatmal Cotton APMC', distanceKm: 85, pricePerKg: 7500, demandLevel: 'High' },
      { name: 'Kalamna Cotton Yard, Nagpur', distanceKm: 18, pricePerKg: 7450, demandLevel: 'High' },
    ],
  },
  {
    commodity: 'Soybean',
    category: 'Oilseeds',
    unit: '₹/Quintal',
    currentAvgPriceINR: 4850,
    predictedPriceTomorrowINR: 4820,
    priceTrend7Days: [4950, 4920, 4900, 4880, 4860, 4850, 4850],
    priceForecast3Days: [4820, 4800, 4790],
    actionRecommendation: 'SELL_NOW',
    recommendationReasoning: 'Heavy import arrival of soy oil weakening domestic processor prices. Sell current dry stock today before price dips further.',
    nearbyMandis: [
      { name: 'Nagpur Grain APMC', distanceKm: 15, pricePerKg: 4880, demandLevel: 'Moderate' },
      { name: 'Amravati Soybean Hub', distanceKm: 120, pricePerKg: 4910, demandLevel: 'High' },
    ],
  },
  {
    commodity: 'Wheat (Sharbati)',
    category: 'Food Grains',
    unit: '₹/Quintal',
    currentAvgPriceINR: 2850,
    predictedPriceTomorrowINR: 2860,
    priceTrend7Days: [2800, 2810, 2820, 2830, 2840, 2850, 2850],
    priceForecast3Days: [2860, 2870, 2880],
    actionRecommendation: 'HOLD_1_DAY',
    recommendationReasoning: 'Stable government buffer stock demand. Prices steadily appreciating by ₹10-15/Quintal daily.',
    nearbyMandis: [
      { name: 'Saoner Grain APMC', distanceKm: 28, pricePerKg: 2870, demandLevel: 'High' },
    ],
  },
];

export const GOVERNMENT_SCHEMES: SchemeItem[] = [
  {
    id: 'pm-kisan',
    schemeName: 'PM-Kisan Samman Nidhi Yojana',
    categoryTag: 'Direct Financial Income Support',
    matchPercentage: 98,
    benefitSummary: 'Direct financial benefit of ₹6,000 per year paid in 3 equal installments of ₹2,000 directly into farmer bank account.',
    eligibilityCriteria: [
      'All landholding farmers families having cultivable land in their names.',
      'Small and marginal farmer households owning up to 2 hectares (5 acres).',
    ],
    requiredDocuments: [
      'Aadhaar Card linked with mobile number',
      'Land ownership records (7/12 extract / Khatauni)',
      'Bank Account passbook copy with IFSC',
    ],
    applicationSteps: [
      'Visit official portal pmkisan.gov.in or nearest CSC center.',
      'Click on "New Farmer Registration" and enter Aadhaar details.',
      'Upload 7/12 land document and verify e-KYC via OTP.',
    ],
    officialPortalUrl: 'https://pmkisan.gov.in',
  },
  {
    id: 'pm-kusum',
    schemeName: 'PM-KUSUM Solar Pump Scheme',
    categoryTag: '90% Solar Irrigation Subsidy',
    matchPercentage: 95,
    benefitSummary: 'Up to 90% government subsidy (30% Central + 30% State + 30% Bank Loan) for installing 3HP to 7.5HP solar powered water pumps.',
    eligibilityCriteria: [
      'Farmers having open water source (well, borewell, canal).',
      'Preference for off-grid farms without electric connection.',
    ],
    requiredDocuments: [
      'Land title document (7/12)',
      'Borewell/Well proof certificate',
      'Aadhaar card & Bank details',
    ],
    applicationSteps: [
      'Register on state renewable energy portal (MEDA / MSEDCL).',
      'Submit farm location survey coordinates.',
      'Pay 10% farmer share deposit after approval.',
    ],
    officialPortalUrl: 'https://pmkusum.mnre.gov.in',
  },
  {
    id: 'pmfby',
    schemeName: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    categoryTag: 'Comprehensive Crop Insurance',
    matchPercentage: 92,
    benefitSummary: 'Complete financial protection against crop loss due to drought, flood, pests, or unseasonal storm at a minimal premium (1.5% - 2%).',
    eligibilityCriteria: ['Farmers growing notified crops in notified areas including sharecroppers.'],
    requiredDocuments: ['Sowing certificate from Talathi / Agriculture Officer', 'Aadhaar Card', 'Bank Passbook'],
    applicationSteps: ['Apply through bank branch, CSC portal, or PMFBY mobile app within 14 days of sowing.'],
    officialPortalUrl: 'https://pmfby.gov.in',
  },
  {
    id: 'sub-mission-mechanization',
    schemeName: 'Sub-Mission on Agricultural Mechanization (SMAM)',
    categoryTag: '50% Machinery Subsidy',
    matchPercentage: 88,
    benefitSummary: '50% to 80% subsidy on purchase of Tractors, Rotavators, Drip Automation Kits, and Harvesters.',
    eligibilityCriteria: ['Small & Marginal Farmers, Women Farmers, and SC/ST farmers given priority.'],
    requiredDocuments: ['Proforma Invoice from authorized machinery dealer', 'Aadhaar Card', 'Land proof'],
    applicationSteps: ['Apply on agrimachinery.nic.in portal before the start of sowing season.'],
    officialPortalUrl: 'https://agrimachinery.nic.in',
  },
];

export const INITIAL_EXPENSES: ExpenseItem[] = [
  { id: 'exp-1', date: '2026-05-10', category: 'Seeds', amountINR: 18500, description: 'Hybrid Tomato Seeds (10 packets) & Nursery tray', fieldName: 'Plot A - Tomato' },
  { id: 'exp-2', date: '2026-05-18', category: 'Fertilizer', amountINR: 14200, description: 'DAP & 19:19:19 NPK Water Soluble Bags', fieldName: 'Plot A - Tomato' },
  { id: 'exp-3', date: '2026-06-02', category: 'Labor', amountINR: 9600, description: 'Manual weeding & bed preparation (6 workers)', fieldName: 'Plot B - Cotton' },
  { id: 'exp-4', date: '2026-06-15', category: 'Equipment/Fuel', amountINR: 6500, description: 'Diesel for tractor ploughing (65 Liters)', fieldName: 'Plot C - Soybean' },
  { id: 'exp-5', date: '2026-07-04', category: 'Pesticides', amountINR: 4800, description: 'Organic Neem Oil spray & Sticky Traps', fieldName: 'Plot A - Tomato' },
  { id: 'exp-6', date: '2026-07-20', category: 'Water/Electricity', amountINR: 3200, description: 'Electricity tariff for tube well pump', fieldName: 'Plot A - Tomato' },
];

export const INITIAL_REVENUES: RevenueItem[] = [
  { id: 'rev-1', date: '2026-07-15', crop: 'Tomato', quantityTons: 2.5, pricePerKg: 31, totalAmountINR: 77500, buyerName: 'Kalamna Wholesale Trader' },
  { id: 'rev-2', date: '2026-07-22', crop: 'Tomato', quantityTons: 3.0, pricePerKg: 33, totalAmountINR: 99000, buyerName: 'FreshDirect Agri Procure' },
];

export const INITIAL_TASKS: CalendarTask[] = [
  { id: 'task-1', title: 'Foliar Spraying of Micronutrients', crop: 'Tomato', fieldName: 'Plot A - Tomato', date: '2026-07-29', category: 'Fertilizer', status: 'Pending', priority: 'High', notes: 'Spray Zinc Boron mixture at sunrise' },
  { id: 'task-2', title: 'Inspect Plot B for Aphid / Leaf Curl', crop: 'Cotton', fieldName: 'Plot B - Cotton', date: '2026-07-30', category: 'Inspection', status: 'Pending', priority: 'Medium' },
  { id: 'task-3', title: 'Pulse Drip Irrigation (45 mins)', crop: 'Tomato', fieldName: 'Plot A - Tomato', date: '2026-07-31', category: 'Irrigation', status: 'Pending', priority: 'High' },
  { id: 'task-4', title: 'Soil Nitrogen Test & Bed Dressing', crop: 'Soybean', fieldName: 'Plot C - Soybean', date: '2026-08-02', category: 'Fertilizer', status: 'Pending', priority: 'Low' },
];
