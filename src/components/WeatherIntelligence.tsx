import React, { useState } from 'react';
import {
  CloudSun,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  AlertTriangle,
  Sparkles,
  MapPin,
  RefreshCw,
  CheckCircle2,
  Thermometer,
} from 'lucide-react';
import { WeatherData } from '../types';

interface WeatherIntelligenceProps {
  weather: WeatherData;
  onUpdateWeather: (newWeather: WeatherData) => void;
}

const LOCATIONS = [
  'Nagpur Agricultural Zone, Maharashtra',
  'Nashik Vineyard Belt, Maharashtra',
  'Pune Farm Belt, Maharashtra',
  'Karnal Rice & Wheat Zone, Haryana',
  'Guntur Chili & Cotton Belt, Andhra Pradesh',
  'Ludhiana Agro District, Punjab',
];

export const WeatherIntelligence: React.FC<WeatherIntelligenceProps> = ({
  weather,
  onUpdateWeather,
}) => {
  const [selectedLoc, setSelectedLoc] = useState<string>(weather.location);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const handleRefreshInsights = async (locName: string = selectedLoc) => {
    setIsRefreshing(true);

    try {
      const response = await fetch('/api/ai/weather-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: locName,
          forecastData: weather,
          currentCrops: ['Tomato', 'Cotton', 'Soybean'],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        onUpdateWeather({
          ...weather,
          location: locName,
          aiActionHeadline: data.summaryHeadline || weather.aiActionHeadline,
          aiRiskLevel: data.riskLevel || weather.aiRiskLevel,
          aiRecommendations: data.keyRecommendations || weather.aiRecommendations,
        });
      }
    } catch (err) {
      console.error('Weather update error:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Top Header Card */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <CloudSun className="w-4 h-4" /> Agro-Weather Engine
            </div>
            <h1 className="text-2xl font-black text-white">
              Smart Weather Intelligence & Action Advisor
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              FarmOS interprets raw weather data directly into tactical farming actions (irrigation, spraying, harvesting, drainage).
            </p>
          </div>

          {/* Location Switcher */}
          <div className="flex items-center space-x-2 bg-[#1e2e25]/90 p-2 rounded-xl border border-[#3b614b] text-white shrink-0">
            <MapPin className="w-4 h-4 text-[#a4d65e] shrink-0" />
            <select
              value={selectedLoc}
              onChange={(e) => {
                setSelectedLoc(e.target.value);
                handleRefreshInsights(e.target.value);
              }}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer pr-2"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc} className="bg-[#1e2e25] text-white">
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main AI Actionable Farming Command Box */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-[#f0f9ea] text-[#2d4f3c] rounded-xl border border-[#c4e8aa]">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#2d4f3c] uppercase tracking-wider">
                AI Weather Action Plan
              </span>
              <h2 className="text-xl font-black text-[#1e2e25]">
                {weather.aiActionHeadline}
              </h2>
            </div>
          </div>

          <button
            onClick={() => handleRefreshInsights()}
            disabled={isRefreshing}
            className="px-4 py-2 bg-[#1e2e25] hover:bg-[#2d4f3c] text-white text-xs font-bold rounded-xl flex items-center space-x-2 transition-colors shadow-2xs shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#a4d65e] ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Re-Analyze Weather</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          {weather.aiRecommendations?.map((rec, idx) => (
            <div
              key={idx}
              className="bg-[#f8faf9] border border-gray-200/80 p-3.5 rounded-xl flex items-start space-x-3 text-xs text-[#2d3a31]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#2d4f3c] shrink-0 mt-0.5" />
              <span className="leading-relaxed font-semibold">{rec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Current Real-time Sensor Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 text-center shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#fff9f0] border border-[#fee7c8] text-[#b45309] mx-auto flex items-center justify-center mb-2">
            <Thermometer className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#5c6f62]">Current Temp</div>
          <div className="text-2xl font-black text-[#1e2e25] mt-0.5">{weather.currentTemp}°C</div>
          <div className="text-[10px] text-[#5c6f62] font-semibold mt-0.5">Feels like {weather.feelsLike}°C</div>
        </div>

        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 text-center shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#f0f9ea] border border-[#c4e8aa] text-[#2d4f3c] mx-auto flex items-center justify-center mb-2">
            <Droplets className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#5c6f62]">Air Humidity</div>
          <div className="text-2xl font-black text-[#2d4f3c] mt-0.5">{weather.humidity}%</div>
          <div className="text-[10px] text-[#b45309] font-bold mt-0.5">Fungal Risk High</div>
        </div>

        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 text-center shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] text-[#166534] mx-auto flex items-center justify-center mb-2">
            <CloudRain className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#5c6f62]">Rain Probability</div>
          <div className="text-2xl font-black text-[#166534] mt-0.5">{weather.rainProb}%</div>
          <div className="text-[10px] text-[#5c6f62] font-semibold mt-0.5">Precipitation Expected</div>
        </div>

        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 text-center shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#f0f9ea] border border-[#c4e8aa] text-[#2d4f3c] mx-auto flex items-center justify-center mb-2">
            <Wind className="w-5 h-5" />
          </div>
          <div className="text-xs font-bold text-[#5c6f62]">Wind Velocity</div>
          <div className="text-2xl font-black text-[#2d4f3c] mt-0.5">{weather.windSpeedKm} km/h</div>
          <div className="text-[10px] text-[#5c6f62] font-semibold mt-0.5">Gusting WNW</div>
        </div>
      </div>

      {/* 7-Day Weather Forecast Grid */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs">
        <h3 className="text-lg font-black text-[#1e2e25] mb-4 flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-[#2d4f3c]" />
          7-Day Agricultural Micro-Forecast
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {weather.forecast7Days?.map((day, i) => (
            <div
              key={i}
              className={`p-3.5 rounded-xl border text-center transition-all ${
                i === 0
                  ? 'bg-[#f0f9ea] border-[#2d4f3c] ring-1 ring-[#2d4f3c]'
                  : 'bg-[#f8faf9] border-gray-200/80 hover:border-gray-300'
              }`}
            >
              <div className="text-xs font-extrabold text-[#1e2e25]">{day.day}</div>
              <div className="my-2 flex justify-center">
                {day.rainProb > 50 ? (
                  <CloudRain className="w-7 h-7 text-[#2d4f3c]" />
                ) : (
                  <Sun className="w-7 h-7 text-amber-500" />
                )}
              </div>
              <div className="text-xs font-black text-[#1e2e25]">
                {day.tempMax}° / <span className="text-[#5c6f62] font-semibold">{day.tempMin}°C</span>
              </div>
              <div className="text-[10px] font-bold text-[#2d4f3c] mt-1">
                💧 {day.rainProb}% Rain
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
