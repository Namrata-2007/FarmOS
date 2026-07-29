import React, { useState } from 'react';
import {
  Droplets,
  Zap,
  Clock,
  CheckCircle2,
  Sliders,
  Play,
  Square,
  Sparkles,
  Info,
  RefreshCw,
  TrendingDown,
} from 'lucide-react';
import { IrrigationPlan, Field } from '../types';

interface SmartIrrigationProps {
  fields: Field[];
  selectedField: Field;
  onSelectField: (field: Field) => void;
  irrigationPlan: IrrigationPlan;
  onUpdatePlan: (plan: IrrigationPlan) => void;
}

export const SmartIrrigation: React.FC<SmartIrrigationProps> = ({
  fields,
  selectedField,
  onSelectField,
  irrigationPlan,
  onUpdatePlan,
}) => {
  const [moisture, setMoisture] = useState<number>(selectedField.moistureLevel || 42);
  const [cropStage, setCropStage] = useState<string>('Fruit Formation');
  const [soilType, setSoilType] = useState<string>('Black Cotton Soil (Heavy Clay)');
  const [isPumpOn, setIsPumpOn] = useState<boolean>(false);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  // Recalculate smart irrigation plan using Gemini API
  const handleCalculatePlan = async () => {
    setIsCalculating(true);
    try {
      const response = await fetch('/api/ai/irrigation-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop: selectedField.currentCrop,
          stage: cropStage,
          soilType,
          landAreaAcres: selectedField.areaAcres,
          currentMoisture: moisture,
          tempC: selectedField.tempC,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        onUpdatePlan({
          crop: selectedField.currentCrop,
          stage: cropStage,
          soilType,
          litersPerSqMeter: data.litersPerSqMeter || 18.5,
          totalLitersNeeded: data.totalLitersNeeded || 148000,
          recommendedTime: data.recommendedTime || '06:15 AM (Drip Pulse)',
          durationMinutes: data.durationMinutes || 45,
          waterSavedPercentage: data.waterSavedPercentage || 34,
          explanation: data.explanation || 'Optimal water cycle calculated.',
          nextIrrigationWindow: data.nextIrrigationWindow || 'In 3 Days',
          isPumpActive: isPumpOn,
        });
      }
    } catch (err) {
      console.error('Irrigation plan error:', err);
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Top Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <Droplets className="w-4 h-4 animate-bounce" /> Smart Hydration Engine
            </div>
            <h1 className="text-2xl font-black text-white">
              Smart Irrigation Calculator & IoT Drip Automation
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Optimizes water delivery per square meter based on soil moisture sensors, transpiration index, and local weather forecasts.
            </p>
          </div>

          {/* Field Plot Switcher */}
          <div className="flex items-center space-x-2 bg-[#1e2e25]/90 p-2 rounded-xl border border-[#3b614b] text-white shrink-0">
            <span className="text-xs text-[#a3b8aa] font-bold">Selected Plot:</span>
            <select
              value={selectedField.id}
              onChange={(e) => {
                const found = fields.find((f) => f.id === e.target.value);
                if (found) {
                  onSelectField(found);
                  setMoisture(found.moistureLevel);
                }
              }}
              className="bg-transparent text-xs font-bold text-[#a4d65e] focus:outline-none cursor-pointer pr-2"
            >
              {fields.map((f) => (
                <option key={f.id} value={f.id} className="bg-[#1e2e25] text-white">
                  {f.name} ({f.currentCrop})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-5 space-y-5 shadow-xs">
          <h3 className="font-extrabold text-[#1e2e25] text-sm flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#2d4f3c]" />
            Field Parameters & Sensor Simulator
          </h3>

          {/* Moisture Slider */}
          <div className="space-y-2 bg-[#f8faf9] p-4 rounded-xl border border-gray-200">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#2d3a31] font-bold">Simulated Soil Moisture:</span>
              <span className="font-black text-[#2d4f3c] text-sm">{moisture}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              value={moisture}
              onChange={(e) => setMoisture(Number(e.target.value))}
              className="w-full accent-[#2d4f3c] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#5c6f62] font-semibold">
              <span>10% (Bone Dry)</span>
              <span>45% (Optimal)</span>
              <span>90% (Saturated)</span>
            </div>
          </div>

          {/* Growth Stage */}
          <div>
            <label className="text-xs font-bold text-[#5c6f62] block mb-1">
              Crop Lifecycle Growth Stage:
            </label>
            <select
              value={cropStage}
              onChange={(e) => setCropStage(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
            >
              <option value="Sowing & Germination">Sowing & Germination</option>
              <option value="Vegetative Canopy Growth">Vegetative Canopy Growth</option>
              <option value="Fruit Formation / Flowering">Fruit Formation / Flowering</option>
              <option value="Maturation & Pre-Harvest">Maturation & Pre-Harvest</option>
            </select>
          </div>

          {/* Soil Type */}
          <div>
            <label className="text-xs font-bold text-[#5c6f62] block mb-1">
              Soil Type Classification:
            </label>
            <select
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
            >
              <option value="Black Cotton Soil (Heavy Clay)">Black Cotton Soil (Heavy Clay)</option>
              <option value="Red Sandy Loam Soil">Red Sandy Loam Soil</option>
              <option value="Alluvial Silt Loam">Alluvial Silt Loam</option>
              <option value="Coarse Sandy Soil">Coarse Sandy Soil</option>
            </select>
          </div>

          {/* Calculate CTA */}
          <button
            onClick={handleCalculatePlan}
            disabled={isCalculating}
            className="w-full py-3 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl text-sm flex items-center justify-center space-x-2 transition-all shadow-xs disabled:opacity-50"
          >
            {isCalculating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-[#1e2e25]" />
                <span>Calculating Drip Volume with AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-[#1e2e25]" />
                <span>Calculate Smart Water Requirement</span>
              </>
            )}
          </button>
        </div>

        {/* Right Output & IoT Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Main Calculation Summary Card */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-gray-200/80 pb-4">
              <div>
                <span className="text-xs text-[#5c6f62] font-semibold">Target Field:</span>
                <h2 className="text-lg font-black text-[#1e2e25] mt-0.5">
                  {selectedField.name} ({selectedField.areaAcres} Acres)
                </h2>
              </div>

              <div className="px-3 py-1 bg-[#f0f9ea] text-[#2d4f3c] border border-[#c4e8aa] rounded-xl text-xs font-bold flex items-center gap-1">
                <TrendingDown className="w-4 h-4 text-[#2d4f3c]" />
                <span>{irrigationPlan.waterSavedPercentage}% Water Saved</span>
              </div>
            </div>

            {/* Calculated Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="bg-[#f8faf9] p-3.5 rounded-xl border border-gray-200/80 text-center">
                <div className="text-[11px] text-[#5c6f62] uppercase font-bold">Water / m²</div>
                <div className="text-xl font-black text-[#2d4f3c] mt-1">
                  {irrigationPlan.litersPerSqMeter} Liters
                </div>
              </div>

              <div className="bg-[#f8faf9] p-3.5 rounded-xl border border-gray-200/80 text-center">
                <div className="text-[11px] text-[#5c6f62] uppercase font-bold">Optimal Start Time</div>
                <div className="text-sm font-extrabold text-[#b45309] mt-1.5 flex items-center justify-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#b45309]" />
                  {irrigationPlan.recommendedTime}
                </div>
              </div>

              <div className="bg-[#f8faf9] p-3.5 rounded-xl border border-gray-200/80 text-center col-span-2 sm:col-span-1">
                <div className="text-[11px] text-[#5c6f62] uppercase font-bold">Total Volume</div>
                <div className="text-xl font-black text-[#2d4f3c] mt-1">
                  {(irrigationPlan.totalLitersNeeded / 1000).toFixed(1)}k Liters
                </div>
              </div>
            </div>

            {/* AI Reasoning */}
            <div className="bg-[#f0f9ea] border border-[#c4e8aa] p-4 rounded-xl text-xs text-[#2d3a31] font-medium">
              <div className="font-extrabold text-[#2d4f3c] mb-1 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#2d4f3c]" />
                AI Smart Hydration Reasoning:
              </div>
              <p className="leading-relaxed">{irrigationPlan.explanation}</p>
            </div>

            {/* IoT Valve & Pump Simulator Box */}
            <div className="bg-[#f8faf9] border border-gray-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isPumpOn ? 'bg-[#2d4f3c] animate-ping' : 'bg-gray-400'}`}></div>
                  <h4 className="font-extrabold text-[#1e2e25] text-sm">
                    IoT Solenoid Pump Override Switch
                  </h4>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-xs font-bold ${isPumpOn ? 'bg-[#f0f9ea] text-[#2d4f3c] border border-[#c4e8aa]' : 'bg-gray-200 text-[#5c6f62]'}`}>
                  {isPumpOn ? 'PUMP ACTIVE (DRIP FLOWING)' : 'PUMP STANDBY'}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  onClick={() => setIsPumpOn(!isPumpOn)}
                  className={`flex-1 py-3 px-4 rounded-xl font-black text-sm flex items-center justify-center space-x-2 transition-all shadow-xs ${
                    isPumpOn
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-[#1e2e25] hover:bg-[#2d4f3c] text-white'
                  }`}
                >
                  {isPumpOn ? (
                    <>
                      <Square className="w-4 h-4 fill-white" />
                      <span>HALT WATER PUMP</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white text-[#a4d65e]" />
                      <span>START SMART DRIP CYCLE</span>
                    </>
                  )}
                </button>
              </div>

              {isPumpOn && (
                <div className="p-3 bg-[#f0f9ea] border border-[#c4e8aa] rounded-xl text-xs text-[#2d4f3c] flex items-center justify-between font-bold animate-pulse">
                  <span className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-[#2d4f3c]" />
                    Watering Plot A (45 min drip timer active)...
                  </span>
                  <span className="font-mono font-black text-[#1e2e25]">Flow: 42.5 L/min</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
