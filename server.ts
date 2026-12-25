import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, Modality } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '20mb' }));

// Helper to initialize Gemini client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not set. Please set it in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'FarmOS API', timestamp: new Date().toISOString() });
});

// 1. AI Crop Doctor - Vision Disease Diagnostics
app.post('/api/ai/crop-doctor', async (req, res) => {
  try {
    const { imageBase64, mimeType = 'image/jpeg', cropHint = '' } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'Image base64 content is required' });
    }

    // Clean base64 string if data URL prefix exists
    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [
        {
          inlineData: {
            mimeType,
            data: cleanBase64,
          },
        },
        {
          text: `You are an expert plant pathologist and AI Crop Doctor for FarmOS.
Examine this crop leaf/plant image carefully. ${cropHint ? `The farmer indicates this crop might be ${cropHint}.` : ''}

Provide a precise diagnostic report in JSON format matching the schema with:
1. diseaseName: String (e.g., "Tomato Early Blight", "Cotton Leaf Curl Virus", "Healthy Crop", "Paddy Blast", "Wheat Stripe Rust", "Pest Infestation - Fall Armyworm")
2. healthy: Boolean (true if plant is healthy)
3. confidenceScore: Number (e.g., 94)
4. affectedCrop: String
5. severity: String ("Low", "Moderate", "High", "Critical")
6. description: Clear 2-3 sentence overview of the condition and visible symptoms.
7. organicRemedies: Array of strings with eco-friendly organic treatments or bio-pesticides.
8. chemicalRemedies: Array of strings with recommended fungicides/pesticides and precise dosage per acre.
9. preventiveMeasures: Array of strings with cultural practices to avoid spread.
10. estimatedYieldImpact: String (e.g. "10-15% reduction if untreated in 7 days")`,
        },
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diseaseName: { type: Type.STRING },
            healthy: { type: Type.BOOLEAN },
            confidenceScore: { type: Type.NUMBER },
            affectedCrop: { type: Type.STRING },
            severity: { type: Type.STRING },
            description: { type: Type.STRING },
            organicRemedies: { type: Type.ARRAY, items: { type: Type.STRING } },
            chemicalRemedies: { type: Type.ARRAY, items: { type: Type.STRING } },
            preventiveMeasures: { type: Type.ARRAY, items: { type: Type.STRING } },
            estimatedYieldImpact: { type: Type.STRING },
          },
          required: [
            'diseaseName',
            'healthy',
            'confidenceScore',
            'affectedCrop',
            'severity',
            'description',
            'organicRemedies',
            'chemicalRemedies',
            'preventiveMeasures',
            'estimatedYieldImpact',
          ],
        },
      },
    });

    const resultText = response.text || '{}';
    const parsed = JSON.parse(resultText);
    res.json(parsed);
  } catch (error: any) {
    console.error('Crop doctor error:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze crop image' });
  }
});

// 2. Smart Weather Intelligence & Farming Actions
app.post('/api/ai/weather-insights', async (req, res) => {
  try {
    const { location = 'Nagpur, India', forecastData, currentCrops = ['Tomato', 'Wheat'] } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Analyze the following weather data for location "${location}" and crops [${currentCrops.join(', ')}].
Weather details: ${JSON.stringify(forecastData || { temp: 32, humidity: 78, rainProb: 85, windSpeed: 18 })}

Translate raw weather data into practical, urgent farming actions.
Return a JSON object with:
1. summaryHeadline: Catchy action summary (e.g., "Heavy Rainfall Expected Tomorrow")
2. riskLevel: "Safe" | "Caution" | "High Alert"
3. keyRecommendations: Array of 3-4 strings with clear icons/directives (e.g., "✓ Delay irrigation for next 48 hours", "✓ Postpone pesticide spraying due to rain wash-off", "✓ Clear field drainage channels to prevent waterlogging", "✓ Harvest mature tomato crop today")
4. cropSpecificAdvice: Array of objects [{ crop: "Tomato", advice: "..." }, { crop: "Wheat", advice: "..." }]
5. humidityDiseaseRisk: String explaining humidity-triggered fungus or pest risks.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summaryHeadline: { type: Type.STRING },
            riskLevel: { type: Type.STRING },
            keyRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            cropSpecificAdvice: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  crop: { type: Type.STRING },
                  advice: { type: Type.STRING },
                },
                required: ['crop', 'advice'],
              },
            },
            humidityDiseaseRisk: { type: Type.STRING },
          },
          required: ['summaryHeadline', 'riskLevel', 'keyRecommendations', 'cropSpecificAdvice', 'humidityDiseaseRisk'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Weather insights error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate weather recommendations' });
  }
});

// 3. Smart Irrigation Calculator
app.post('/api/ai/irrigation-plan', async (req, res) => {
  try {
    const { crop, stage, soilType, landAreaAcres = 2, currentMoisture = 35, tempC = 30 } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Calculate smart irrigation requirements for:
Crop: ${crop}, Stage: ${stage}, Soil Type: ${soilType}, Area: ${landAreaAcres} Acres, Current Soil Moisture: ${currentMoisture}%, Temp: ${tempC}°C.

Return JSON object:
1. litersPerSqMeter: Number (e.g., 18.5)
2. totalLitersNeeded: Number (e.g., 148000)
3. recommendedTime: String (e.g., "06:15 AM (Drip Irrigation)")
4. durationMinutes: Number (e.g., 45)
5. waterSavedPercentage: Number (e.g., 32)
6. explanation: Short clear reason for this watering plan based on soil absorption rate and crop transpiration.
7. nextIrrigationWindow: String (e.g., "In 3 days if no rainfall occurs")`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            litersPerSqMeter: { type: Type.NUMBER },
            totalLitersNeeded: { type: Type.NUMBER },
            recommendedTime: { type: Type.STRING },
            durationMinutes: { type: Type.NUMBER },
            waterSavedPercentage: { type: Type.NUMBER },
            explanation: { type: Type.STRING },
            nextIrrigationWindow: { type: Type.STRING },
          },
          required: ['litersPerSqMeter', 'totalLitersNeeded', 'recommendedTime', 'durationMinutes', 'waterSavedPercentage', 'explanation', 'nextIrrigationWindow'],
        },
      },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (error: any) {
    console.error('Irrigation plan error:', error);
    res.status(500).json({ error: error.message || 'Failed to calculate irrigation' });
  }
});

// 4. Yield Prediction Engine
app.post('/api/ai/yield-prediction', async (req, res) => {
  try {
    const { crop, acreage, soilQuality, fertilizerKg, rainfallMm, historicalYield } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Act as an agronomy data model. Predict crop yield for:
Crop: ${crop}, Acreage: ${acreage} acres, Soil Quality: ${soilQuality}, Fertilizer: ${fertilizerKg} kg, Avg Rainfall: ${rainfallMm} mm, Historical Avg: ${historicalYield} tons.

Return JSON:
1. expectedYieldTons: Number (e.g. 15.8)
2. yieldPerAcreTons: Number (e.g. 3.16)
3. confidenceScore: Number (percentage e.g. 93)
4. potentialRevenueINR: Number (estimated revenue based on current average market prices)
5. keyBoostingFactors: Array of 3 key positive drivers (e.g., "Optimal nitrogen ratio", "Balanced irrigation cycle")
6. riskFactors: Array of 2 potential yield hazards (e.g., "Late-season temperature spikes")
7. optimizationTip: Actionable advice to boost yield by an extra 5-10%.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            expectedYieldTons: { type: Type.NUMBER },
            yieldPerAcreTons: { type: Type.NUMBER },
            confidenceScore: { type: Type.NUMBER },
            potentialRevenueINR: { type: Type.NUMBER },
            keyBoostingFactors: { type: Type.ARRAY, items: { type: Type.STRING } },
            riskFactors: { type: Type.ARRAY, items: { type: Type.STRING } },
            optimizationTip: { type: Type.STRING },
          },
          required: ['expectedYieldTons', 'yieldPerAcreTons', 'confidenceScore', 'potentialRevenueINR', 'keyBoostingFactors', 'riskFactors', 'optimizationTip'],
        },
      },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (error: any) {
    console.error('Yield prediction error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate yield prediction' });
  }
});

// 5. Market Intelligence & Recommendation
app.post('/api/ai/market-intelligence', async (req, res) => {
  try {
    const { commodity = 'Tomato', location = 'Maharashtra' } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Analyze current market dynamics for commodity "${commodity}" in region "${location}".

Return JSON:
1. currentAvgPriceINR: Number (price per kg, e.g. 32)
2. predictedPriceTomorrowINR: Number (e.g. 35)
3. priceTrend7Days: Array of 7 numbers representing last 7 days daily prices per kg
4. priceForecast3Days: Array of 3 numbers representing next 3 days forecasted prices
5. actionRecommendation: String ("SELL_NOW", "HOLD_1_DAY", "HOLD_3_DAYS")
6. recommendationReasoning: Clear advice (e.g. "High market demand in neighboring urban centers expected tomorrow. Hold tomato sales for 1 day to gain approx ₹3/kg extra profit.")
7. nearbyMandis: Array of 3 objects [{ name: "APMC Market Azadpur", distanceKm: 12, pricePerKg: 34, demandLevel: "High" }, ...]`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            currentAvgPriceINR: { type: Type.NUMBER },
            predictedPriceTomorrowINR: { type: Type.NUMBER },
            priceTrend7Days: { type: Type.ARRAY, items: { type: Type.NUMBER } },
            priceForecast3Days: { type: Type.ARRAY, items: { type: Type.NUMBER } },
            actionRecommendation: { type: Type.STRING },
            recommendationReasoning: { type: Type.STRING },
            nearbyMandis: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  distanceKm: { type: Type.NUMBER },
                  pricePerKg: { type: Type.NUMBER },
                  demandLevel: { type: Type.STRING },
                },
                required: ['name', 'distanceKm', 'pricePerKg', 'demandLevel'],
              },
            },
          },
          required: ['currentAvgPriceINR', 'predictedPriceTomorrowINR', 'priceTrend7Days', 'priceForecast3Days', 'actionRecommendation', 'recommendationReasoning', 'nearbyMandis'],
        },
      },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (error: any) {
    console.error('Market intelligence error:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch market intelligence' });
  }
});

// 6. Government Scheme Recommender
app.post('/api/ai/scheme-finder', async (req, res) => {
  try {
    const { state = 'Maharashtra', acreage = 3, mainCrop = 'Tomato', category = 'Small Farmer', incomeLevel = 'Low' } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Find relevant government agricultural schemes for a farmer with:
State: ${state}, Land Size: ${acreage} Acres, Major Crop: ${mainCrop}, Category: ${category}, Income Level: ${incomeLevel}.

Return JSON array of 4 eligible schemes:
Each object in array:
1. id: String (e.g. "pm-kisan")
2. schemeName: String (e.g., "PM-Kisan Samman Nidhi")
3. categoryTag: String ("Financial Grant", "Solar Subsidy", "Crop Insurance", "Equipment Subsidy", "Organic Support")
4. matchPercentage: Number (e.g. 98)
5. benefitSummary: String (e.g., "₹6,000 per year direct income support in 3 installments")
6. eligibilityCriteria: Array of strings
7. requiredDocuments: Array of strings (e.g., "Aadhaar Card", "Land record 7/12 extract", "Bank Passbook")
8. applicationSteps: Array of strings
9. officialPortalUrl: String`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              schemeName: { type: Type.STRING },
              categoryTag: { type: Type.STRING },
              matchPercentage: { type: Type.NUMBER },
              benefitSummary: { type: Type.STRING },
              eligibilityCriteria: { type: Type.ARRAY, items: { type: Type.STRING } },
              requiredDocuments: { type: Type.ARRAY, items: { type: Type.STRING } },
              applicationSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              officialPortalUrl: { type: Type.STRING },
            },
            required: ['id', 'schemeName', 'categoryTag', 'matchPercentage', 'benefitSummary', 'eligibilityCriteria', 'requiredDocuments', 'applicationSteps', 'officialPortalUrl'],
          },
        },
      },
    });

    res.json(JSON.parse(response.text || '[]'));
  } catch (error: any) {
    console.error('Scheme finder error:', error);
    res.status(500).json({ error: error.message || 'Failed to match government schemes' });
  }
});

// 7. AI Multilingual Farmer Assistant
app.post('/api/ai/assistant', async (req, res) => {
  try {
    const { question, language = 'English', context = {} } = req.body;
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are FarmOS Assistant, an expert AI agricultural advisor helping farmers in simple, respectful, practical terms.
Language requested: ${language}.
Respond entirely in ${language} (if Hindi or Marathi or Punjabi or Telugu or Tamil, write in native script if possible or easy readable transliteration, but prefer native script).
Keep advice action-oriented, well-structured with bullet points or numbered steps, and easy for farmers to follow.
Context of farmer's farm: ${JSON.stringify(context)}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: question,
      config: {
        systemInstruction,
      },
    });

    res.json({ answer: response.text, language });
  } catch (error: any) {
    console.error('AI assistant error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate assistant response' });
  }
});

// 8. AI Voice TTS Audio Generator
app.post('/api/ai/tts', async (req, res) => {
  try {
    const { text, voiceName = 'Kore' } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Text parameter is required for TTS' });
    }

    const ai = getGeminiClient();

    // Summarize text to a clean short speech phrase if text is very long
    const promptText = text.length > 300 ? text.substring(0, 300) + '...' : text;

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: `Say clearly in a friendly warm tone: ${promptText}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(500).json({ error: 'No audio generated by TTS model' });
    }

    res.json({ audioBase64: base64Audio, sampleRate: 24000 });
  } catch (error: any) {
    console.error('TTS error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate speech audio' });
  }
});

// ----------------------------------------------------
// VITE MIDDLEWARE & STATIC SERVING
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🌾 FarmOS Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
