export interface Field {
  id: string;
  name: string;
  areaAcres: number;
  currentCrop: string;
  cropVariety: string;
  sowingDate: string;
  expectedHarvest: string;
  healthStatus: 'Optimal' | 'Caution' | 'Critical';
  moistureLevel: number; // percentage
  tempC: number;
  humidityPct: number;
  nitrogenN: number; // ppm or rating
  phosphorusP: number;
  potassiumK: number;
  phLevel: number;
  sensorOnline: boolean;
}

export interface Farm {
  id: string;
  name: string;
  ownerName: string;
  location: string;
  state: string;
  district: string;
  totalAreaAcres: number;
  waterSource: string;
  fields: Field[];
}

export interface CropDoctorScan {
  id: string;
  date: string;
  imageUrl: string;
  cropName: string;
  diseaseName: string;
  healthy: boolean;
  confidenceScore: number;
  severity: 'Low' | 'Moderate' | 'High' | 'Critical';
  description: string;
  organicRemedies: string[];
  chemicalRemedies: string[];
  preventiveMeasures: string[];
  estimatedYieldImpact: string;
}

export interface DailyForecast {
  day: string;
  tempMax: number;
  tempMin: number;
  rainProb: number;
  humidity: number;
  condition: 'Sunny' | 'Partly Cloudy' | 'Heavy Rain' | 'Scattered Showers' | 'Thunderstorm';
}

export interface WeatherData {
  location: string;
  currentTemp: number;
  feelsLike: number;
  humidity: number;
  rainProb: number;
  windSpeedKm: number;
  solarRadiation: number;
  uvIndex: number;
  condition: string;
  forecast7Days: DailyForecast[];
  aiActionHeadline?: string;
  aiRiskLevel?: 'Safe' | 'Caution' | 'High Alert';
  aiRecommendations?: string[];
}

export interface IrrigationPlan {
  crop: string;
  stage: string;
  soilType: string;
  litersPerSqMeter: number;
  totalLitersNeeded: number;
  recommendedTime: string;
  durationMinutes: number;
  waterSavedPercentage: number;
  explanation: string;
  nextIrrigationWindow: string;
  isPumpActive?: boolean;
}

export interface YieldForecast {
  crop: string;
  acreage: number;
  expectedYieldTons: number;
  yieldPerAcreTons: number;
  confidenceScore: number;
  potentialRevenueINR: number;
  keyBoostingFactors: string[];
  riskFactors: string[];
  optimizationTip: string;
}

export interface Mandi {
  name: string;
  distanceKm: number;
  pricePerKg: number;
  demandLevel: string;
}

export interface MarketCommodity {
  commodity: string;
  category: string;
  unit: string;
  currentAvgPriceINR: number;
  predictedPriceTomorrowINR: number;
  priceTrend7Days: number[];
  priceForecast3Days: number[];
  actionRecommendation: 'SELL_NOW' | 'HOLD_1_DAY' | 'HOLD_3_DAYS';
  recommendationReasoning: string;
  nearbyMandis: Mandi[];
}

export interface SchemeItem {
  id: string;
  schemeName: string;
  categoryTag: string;
  matchPercentage: number;
  benefitSummary: string;
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  applicationSteps: string[];
  officialPortalUrl: string;
}

export type ExpenseCategory =
  | 'Seeds'
  | 'Fertilizer'
  | 'Pesticides'
  | 'Labor'
  | 'Equipment/Fuel'
  | 'Water/Electricity'
  | 'Transport'
  | 'Other';

export interface ExpenseItem {
  id: string;
  date: string;
  category: ExpenseCategory;
  amountINR: number;
  description: string;
  fieldName: string;
}

export interface RevenueItem {
  id: string;
  date: string;
  crop: string;
  quantityTons: number;
  pricePerKg: number;
  totalAmountINR: number;
  buyerName: string;
}

export interface CalendarTask {
  id: string;
  title: string;
  crop: string;
  fieldName: string;
  date: string;
  category: 'Sowing' | 'Irrigation' | 'Fertilizer' | 'Pesticide' | 'Harvest' | 'Inspection';
  status: 'Pending' | 'Completed';
  priority: 'High' | 'Medium' | 'Low';
  notes?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: string;
  audioBase64?: string;
}
