import React, { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  Award,
  AlertTriangle,
  Lightbulb,
  DollarSign,
  RefreshCw,
  BarChart2,
} from 'lucide-react';
import { YieldForecast } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface YieldPredictionProps {
  initialYield: YieldForecast;
}

export const YieldPrediction: React.FC<YieldPredictionProps> = ({ initialYield }) => {
  const [crop, setCrop] = useState<string>(initialYield.crop || 'Tomato');
  const [acreage, setAcreage] = useState<number>(initialYield.acreage || 4.0);
  const [soilQuality, setSoilQuality] = useState<string>('High Quality Black Loam');
  const [fertilizerKg, setFertilizerKg] = useState<number>(150);
  const [rainfallMm, setRainfallMm] = useState<number>(850);
  const [historicalYield, setHistoricalYield] = useState<number>(12.5);
  const [forecast, setForecast] = useState<YieldForecast>(initialYield);
  const [isPredicting, setIsPredicting] = useState<boolean>(false);

  const handlePredict = async () => {
    setIsPredicting(true);
    try {
      const response = await fetch('/api/ai/yield-prediction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop,
          acreage,
          soilQuality,
          fertilizerKg,
          rainfallMm,
          historicalYield,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setForecast({
          crop,
          acreage,
          expectedYieldTons: data.expectedYieldTons || 15.8,
          yieldPerAcreTons: data.yieldPerAcreTons || 3.95,
          confidenceScore: data.confidenceScore || 93,
          potentialRevenueINR: data.potentialRevenueINR || 505600,
          keyBoostingFactors: data.keyBoostingFactors || ['Optimal NPK balance', 'Drip fertigation'],
          riskFactors: data.riskFactors || ['Late season heat wave'],
          optimizationTip: data.optimizationTip || 'Apply foliar spray during fruit set.',
        });
      }
    } catch (err) {
      console.error('Yield prediction error:', err);
    } finally {
      setIsPredicting(false);
    }
  };

  const chartData = [
    { name: 'Historical Avg', tons: historicalYield, fill: '#5c6f62' },
    { name: 'AI Predicted Yield', tons: forecast.expectedYieldTons, fill: '#2d4f3c' },
    { name: 'Max Potential', tons: Number((forecast.expectedYieldTons * 1.15).toFixed(1)), fill: '#a4d65e' },
  ];

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <TrendingUp className="w-4 h-4" /> AI Yield Modeling Engine
            </div>
            <h1 className="text-2xl font-black text-white">
              Yield Prediction & Revenue Forecasting
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Combines soil chemistry, historical harvests, fertilizer ratios, and satellite microclimate trends to project harvest output.
            </p>
          </div>

          <div className="bg-[#1e2e25]/90 p-2.5 rounded-xl border border-[#3b614b] text-right shrink-0">
            <div className="text-[10px] text-[#a3b8aa] uppercase font-bold">Predicted Harvest</div>
            <div className="text-xl font-black text-[#a4d65e] mt-0.5">
              {forecast.expectedYieldTons} Tons
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Input Parameters (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-5 space-y-4 shadow-xs">
          <h3 className="font-extrabold text-[#1e2e25] text-sm flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#2d4f3c]" />
            Agronomic Predictor Inputs
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#5c6f62] block mb-1">Crop:</label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full py-2 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
              >
                <option value="Tomato">Tomato</option>
                <option value="Cotton">Cotton</option>
                <option value="Wheat">Wheat</option>
                <option value="Soybean">Soybean</option>
                <option value="Rice / Paddy">Rice / Paddy</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#5c6f62] block mb-1">Acreage (Acres):</label>
              <input
                type="number"
                step="0.5"
                value={acreage}
                onChange={(e) => setAcreage(Number(e.target.value))}
                className="w-full py-2 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#5c6f62] block mb-1">Soil Quality & Health:</label>
            <select
              value={soilQuality}
              onChange={(e) => setSoilQuality(e.target.value)}
              className="w-full py-2 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
            >
              <option value="High Quality Black Loam">High Quality Black Loam</option>
              <option value="Medium Fertile Alluvial">Medium Fertile Alluvial</option>
              <option value="Coarse Low Nitrogen Soil">Coarse Low Nitrogen Soil</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#5c6f62] block mb-1">Fertilizer (kg/acre):</label>
              <input
                type="number"
                value={fertilizerKg}
                onChange={(e) => setFertilizerKg(Number(e.target.value))}
                className="w-full py-2 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#5c6f62] block mb-1">Rainfall (mm/yr):</label>
              <input
                type="number"
                value={rainfallMm}
                onChange={(e) => setRainfallMm(Number(e.target.value))}
                className="w-full py-2 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#5c6f62] block mb-1">
              Historical Past Harvest Avg (Tons):
            </label>
            <input
              type="number"
              step="0.5"
              value={historicalYield}
              onChange={(e) => setHistoricalYield(Number(e.target.value))}
              className="w-full py-2 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
            />
          </div>

          <button
            onClick={handlePredict}
            disabled={isPredicting}
            className="w-full py-3 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl text-sm flex items-center justify-center space-x-2 transition-all shadow-xs disabled:opacity-50"
          >
            {isPredicting ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-[#1e2e25]" />
                <span>Running Machine Learning Model...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-[#1e2e25]" />
                <span>Predict Yield & Revenue</span>
              </>
            )}
          </button>
        </div>

        {/* Right Output & Recharts (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Key Metric Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white border border-gray-200/90 rounded-2xl p-4 text-center shadow-xs">
              <div className="text-[11px] text-[#5c6f62] font-bold uppercase">Total Expected Yield</div>
              <div className="text-2xl font-black text-[#2d4f3c] mt-1">{forecast.expectedYieldTons} Tons</div>
              <div className="text-[10px] text-[#5c6f62] font-semibold mt-0.5">{forecast.yieldPerAcreTons} Tons / Acre</div>
            </div>

            <div className="bg-white border border-gray-200/90 rounded-2xl p-4 text-center shadow-xs">
              <div className="text-[11px] text-[#5c6f62] font-bold uppercase">AI Confidence</div>
              <div className="text-2xl font-black text-[#2d4f3c] mt-1">{forecast.confidenceScore}%</div>
              <div className="text-[10px] text-[#2d4f3c] mt-0.5 font-bold">High Precision</div>
            </div>

            <div className="bg-white border border-gray-200/90 rounded-2xl p-4 text-center shadow-xs">
              <div className="text-[11px] text-[#5c6f62] font-bold uppercase">Est. Market Revenue</div>
              <div className="text-2xl font-black text-[#b45309] mt-1">
                ₹{(forecast.potentialRevenueINR).toLocaleString()}
              </div>
              <div className="text-[10px] text-[#5c6f62] font-semibold mt-0.5">Based on ₹32/kg market rate</div>
            </div>
          </div>

          {/* Recharts Yield Comparison Bar Chart */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs">
            <h4 className="font-extrabold text-[#1e2e25] text-sm mb-4 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#2d4f3c]" />
              Yield Harvest Comparison (Tons)
            </h4>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" stroke="#5c6f62" fontSize={11} tickLine={false} />
                  <YAxis stroke="#5c6f62" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', color: '#1e2e25', fontSize: '12px' }}
                  />
                  <Bar dataKey="tons" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Boosting Factors & Hazards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#f0f9ea] border border-[#c4e8aa] rounded-xl p-4">
              <h5 className="font-extrabold text-[#2d4f3c] text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#2d4f3c]" />
                Key Yield Drivers
              </h5>
              <ul className="space-y-1.5 text-xs text-[#2d3a31] font-medium">
                {forecast.keyBoostingFactors?.map((factor, i) => (
                  <li key={i} className="flex items-start space-x-1.5">
                    <span className="text-[#2d4f3c] font-bold">•</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#fff9f0] border border-[#fee7c8] rounded-xl p-4">
              <h5 className="font-extrabold text-[#b45309] text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#b45309]" />
                Potential Hazards
              </h5>
              <ul className="space-y-1.5 text-xs text-[#2d3a31] font-medium">
                {forecast.riskFactors?.map((risk, i) => (
                  <li key={i} className="flex items-start space-x-1.5">
                    <span className="text-[#b45309] font-bold">•</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Optimization Tip */}
          <div className="bg-[#f8faf9] border border-gray-200/80 p-4 rounded-xl text-xs text-[#2d3a31] font-medium flex items-start space-x-3">
            <Lightbulb className="w-5 h-5 text-[#b45309] shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold text-[#1e2e25] block mb-0.5">AI Yield Boost Advice:</span>
              <span>{forecast.optimizationTip}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
