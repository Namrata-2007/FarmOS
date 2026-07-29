import React from 'react';
import {
  Sprout,
  Droplets,
  CloudRain,
  AlertTriangle,
  Stethoscope,
  TrendingUp,
  Landmark,
  Store,
  ArrowUpRight,
  ShieldAlert,
  Thermometer,
  Activity,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { Farm, Field, WeatherData, CropDoctorScan } from '../types';

interface DashboardOverviewProps {
  farm: Farm;
  weather: WeatherData;
  recentScans: CropDoctorScan[];
  onNavigate: (tab: string) => void;
  onSelectField: (field: Field) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  farm,
  weather,
  recentScans,
  onNavigate,
  onSelectField,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Banner: Weather Action Intelligence Alert */}
      {weather.aiRiskLevel === 'High Alert' && (
        <div className="bg-[#fff9f0] border border-[#fee7c8] rounded-2xl p-4 sm:p-5 shadow-xs relative overflow-hidden text-[#2d3a31]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div className="flex items-start space-x-3.5">
              <div className="p-2.5 bg-[#fef3c7] text-[#b45309] rounded-xl border border-[#fde68a] shrink-0">
                <AlertTriangle className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#fef3c7] text-[#92400e] border border-[#fde68a]">
                    AI Weather Intelligence Alert
                  </span>
                  <span className="text-xs text-[#6b7280]">Nagpur District • Next 24 Hours</span>
                </div>
                <h3 className="text-lg font-extrabold text-[#1e2e25] mt-1">
                  {weather.aiActionHeadline || 'Heavy Thunderstorms & Rain Expected Tomorrow'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 text-xs text-[#374151]">
                  {weather.aiRecommendations?.slice(0, 4).map((rec, i) => (
                    <div key={i} className="flex items-start space-x-1.5 bg-white p-2 rounded-lg border border-[#fde68a] shadow-2xs">
                      <span className="text-[#2d4f3c] font-bold">✓</span>
                      <span>{rec.replace(/^✓\s*/, '')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="shrink-0 flex sm:flex-col gap-2">
              <button
                onClick={() => onNavigate('weather')}
                className="px-4 py-2.5 bg-[#1e2e25] hover:bg-[#2d4f3c] text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all shadow-xs"
              >
                <span>Weather OS</span>
                <ArrowUpRight className="w-4 h-4 text-[#a4d65e]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Farm Digital Twin Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md relative overflow-hidden text-white">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <Zap className="w-4 h-4" /> Digital Twin Active • {farm.district}, {farm.state}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {farm.name}
            </h1>
            <p className="text-[#c5d8cb] text-sm mt-1 max-w-2xl">
              Owner: <span className="text-white font-semibold">{farm.ownerName}</span> • Total Area: <span className="text-[#a4d65e] font-bold">{farm.totalAreaAcres} Acres</span> • Irrigation Source: <span className="text-white font-semibold">{farm.waterSource}</span>
            </p>
          </div>

          {/* Quick Metrics KPI Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#1e2e25]/80 p-3.5 rounded-xl border border-[#3b614b]">
            <div className="p-2">
              <div className="text-[11px] text-[#a3b8aa] font-bold uppercase tracking-wider">Active Plots</div>
              <div className="text-xl font-black text-white mt-0.5">{farm.fields.length} Fields</div>
              <div className="text-[10px] text-[#a4d65e] font-semibold mt-0.5">100% Monitored</div>
            </div>
            <div className="p-2">
              <div className="text-[11px] text-[#a3b8aa] font-bold uppercase tracking-wider">Soil Moisture</div>
              <div className="text-xl font-black text-[#a4d65e] mt-0.5">54.6% Avg</div>
              <div className="text-[10px] text-[#c5d8cb] font-semibold mt-0.5">Optimal Range</div>
            </div>
            <div className="p-2">
              <div className="text-[11px] text-[#a3b8aa] font-bold uppercase tracking-wider">Expected Yield</div>
              <div className="text-xl font-black text-[#fcd34d] mt-0.5">15.8 Tons</div>
              <div className="text-[10px] text-[#a4d65e] font-semibold mt-0.5">93% Confidence</div>
            </div>
            <div className="p-2">
              <div className="text-[11px] text-[#a3b8aa] font-bold uppercase tracking-wider">Water Saved</div>
              <div className="text-xl font-black text-[#a4d65e] mt-0.5">34%</div>
              <div className="text-[10px] text-[#c5d8cb] font-semibold mt-0.5">Smart Drip Active</div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Action Shortcuts Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => onNavigate('crop-doctor')}
          className="bg-white hover:border-[#2d4f3c] border border-gray-200/90 rounded-2xl p-4 text-left transition-all duration-200 group shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-[#f0f9ea] border border-[#c4e8aa] text-[#2d4f3c] flex items-center justify-center mb-3 group-hover:bg-[#a4d65e] transition-colors">
            <Stethoscope className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-[#1e2e25] text-sm group-hover:text-[#2d4f3c] transition-colors">
            AI Crop Doctor
          </h4>
          <p className="text-xs text-[#5c6f62] mt-0.5 line-clamp-2 font-medium">
            Leaf disease diagnosis & treatment guide
          </p>
        </button>

        <button
          onClick={() => onNavigate('irrigation')}
          className="bg-white hover:border-[#2d4f3c] border border-gray-200/90 rounded-2xl p-4 text-left transition-all duration-200 group shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-[#f0f9ea] border border-[#c4e8aa] text-[#2d4f3c] flex items-center justify-center mb-3 group-hover:bg-[#a4d65e] transition-colors">
            <Droplets className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-[#1e2e25] text-sm group-hover:text-[#2d4f3c] transition-colors">
            Smart Irrigation
          </h4>
          <p className="text-xs text-[#5c6f62] mt-0.5 line-clamp-2 font-medium">
            Soil moisture based water calculator & IoT pump
          </p>
        </button>

        <button
          onClick={() => onNavigate('market')}
          className="bg-white hover:border-[#2d4f3c] border border-gray-200/90 rounded-2xl p-4 text-left transition-all duration-200 group shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-[#fff9f0] border border-[#fee7c8] text-[#b45309] flex items-center justify-center mb-3 group-hover:bg-[#fcd34d] transition-colors">
            <Store className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-[#1e2e25] text-sm group-hover:text-[#2d4f3c] transition-colors">
            Market Intelligence
          </h4>
          <p className="text-xs text-[#5c6f62] mt-0.5 line-clamp-2 font-medium">
            Live mandi prices & AI sell/hold recommendations
          </p>
        </button>

        <button
          onClick={() => onNavigate('schemes')}
          className="bg-white hover:border-[#2d4f3c] border border-gray-200/90 rounded-2xl p-4 text-left transition-all duration-200 group shadow-xs hover:shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-[#f0f9ea] border border-[#c4e8aa] text-[#2d4f3c] flex items-center justify-center mb-3 group-hover:bg-[#a4d65e] transition-colors">
            <Landmark className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-[#1e2e25] text-sm group-hover:text-[#2d4f3c] transition-colors">
            Govt Scheme Matcher
          </h4>
          <p className="text-xs text-[#5c6f62] mt-0.5 line-clamp-2 font-medium">
            Find subsidies, PM-Kisan & insurance schemes
          </p>
        </button>
      </div>

      {/* Digital Twin Fields Real-time Telemetry Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-black text-[#1e2e25] flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#2d4f3c]" />
              Digital Twin Field Telemetry
            </h2>
            <p className="text-xs text-[#5c6f62] font-medium">
              Live IoT sensor feeds for each field plot in your farm
            </p>
          </div>
          <button
            onClick={() => onNavigate('irrigation')}
            className="text-xs text-[#2d4f3c] hover:text-[#1e2e25] font-extrabold flex items-center gap-1"
          >
            Configure Sensors →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {farm.fields.map((field) => {
            const isCaution = field.healthStatus === 'Caution';

            return (
              <div
                key={field.id}
                className={`bg-white border rounded-2xl p-5 relative overflow-hidden transition-all shadow-xs ${
                  isCaution
                    ? 'border-[#fee7c8] bg-[#fffaf5]'
                    : 'border-gray-200/90 hover:border-[#2d4f3c]'
                }`}
              >
                {/* Field Status Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-[#5c6f62] uppercase tracking-wider">
                    {field.areaAcres} Acres
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                      isCaution
                        ? 'bg-[#fff9f0] text-[#b45309] border border-[#fee7c8]'
                        : 'bg-[#f0f9ea] text-[#2d4f3c] border border-[#c4e8aa]'
                    }`}
                  >
                    {isCaution ? <ShieldAlert className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    {field.healthStatus}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-[#1e2e25] mb-1">{field.name}</h3>
                <div className="text-xs text-[#5c6f62] flex items-center space-x-2 mb-4 font-semibold">
                  <span className="font-extrabold text-[#2d4f3c]">{field.currentCrop}</span>
                  <span className="text-gray-300">•</span>
                  <span>{field.cropVariety}</span>
                </div>

                {/* Telemetry Sensor Bars */}
                <div className="space-y-3 bg-[#f8faf9] p-3 rounded-xl border border-gray-200/80 mb-4 text-xs">
                  {/* Soil Moisture */}
                  <div>
                    <div className="flex justify-between text-[#2d3a31] mb-1 font-semibold">
                      <span className="flex items-center gap-1 text-[#5c6f62]">
                        <Droplets className="w-3.5 h-3.5 text-sky-600" /> Soil Moisture
                      </span>
                      <span className="font-extrabold text-sky-700">{field.moistureLevel}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          field.moistureLevel < 45 ? 'bg-amber-500' : 'bg-[#2d4f3c]'
                        }`}
                        style={{ width: `${field.moistureLevel}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Soil Temperature */}
                  <div className="flex items-center justify-between pt-1 border-t border-gray-200/80">
                    <span className="flex items-center gap-1 text-[#5c6f62] font-semibold">
                      <Thermometer className="w-3.5 h-3.5 text-amber-600" /> Soil Temp
                    </span>
                    <span className="font-extrabold text-[#1e2e25]">{field.tempC}°C</span>
                  </div>

                  {/* NPK & pH */}
                  <div className="flex items-center justify-between pt-1 border-t border-gray-200/80 text-[11px] font-medium">
                    <span className="text-[#5c6f62]">NPK: <strong className="text-[#1e2e25]">{field.nitrogenN}-{field.phosphorusP}-{field.potassiumK}</strong></span>
                    <span className="text-[#5c6f62]">pH: <strong className="text-[#2d4f3c]">{field.phLevel}</strong></span>
                  </div>
                </div>

                {/* Card Action buttons */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => {
                      onSelectField(field);
                      onNavigate('crop-doctor');
                    }}
                    className="py-2 px-3 bg-[#e8ede9] hover:bg-[#dce3dd] text-[#1e2e25] rounded-xl font-bold flex items-center justify-center space-x-1 transition-colors border border-[#d2dcd4]"
                  >
                    <Stethoscope className="w-3.5 h-3.5 text-[#2d4f3c]" />
                    <span>Scan Leaf</span>
                  </button>
                  <button
                    onClick={() => {
                      onSelectField(field);
                      onNavigate('irrigation');
                    }}
                    className="py-2 px-3 bg-[#1e2e25] hover:bg-[#2d4f3c] text-white rounded-xl font-bold flex items-center justify-center space-x-1 transition-colors shadow-2xs"
                  >
                    <Droplets className="w-3.5 h-3.5 text-[#a4d65e]" />
                    <span>Water Plan</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent AI Crop Doctor Scan History */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-black text-[#1e2e25] flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-[#2d4f3c]" />
              Recent AI Diagnostics History
            </h3>
            <p className="text-xs text-[#5c6f62] font-medium">
              Computer Vision Leaf Disease Inspections logged for your farm
            </p>
          </div>
          <button
            onClick={() => onNavigate('crop-doctor')}
            className="text-xs text-[#2d4f3c] hover:text-[#1e2e25] font-extrabold"
          >
            Run New Diagnosis +
          </button>
        </div>

        <div className="space-y-3">
          {recentScans.map((scan) => (
            <div
              key={scan.id}
              className="bg-[#f8faf9] border border-gray-200/80 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start space-x-3.5">
                <img
                  src={scan.imageUrl}
                  alt={scan.cropName}
                  className="w-16 h-16 rounded-xl object-cover border border-gray-200 shrink-0"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-[#1e2e25] text-sm">{scan.cropName}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#fff9f0] text-[#b45309] border border-[#fee7c8]">
                      {scan.severity} Severity
                    </span>
                    <span className="text-xs text-gray-400">{scan.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#b45309] mt-0.5">{scan.diseaseName}</h4>
                  <p className="text-xs text-[#5c6f62] line-clamp-1 mt-1 font-medium">{scan.description}</p>
                </div>
              </div>

              <div className="shrink-0 flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-xs text-[#5c6f62] font-medium">AI Confidence</div>
                  <div className="text-sm font-black text-[#2d4f3c]">{scan.confidenceScore}%</div>
                </div>
                <button
                  onClick={() => onNavigate('crop-doctor')}
                  className="px-3.5 py-1.5 bg-[#1e2e25] hover:bg-[#2d4f3c] text-white text-xs font-bold rounded-xl transition-colors shadow-2xs"
                >
                  View Remedies
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
