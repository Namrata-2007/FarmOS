import React, { useState } from 'react';
import {
  Store,
  TrendingUp,
  TrendingDown,
  Sparkles,
  MapPin,
  Clock,
  RefreshCw,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { MarketCommodity } from '../types';
import { MARKET_COMMODITIES } from '../data/mockData';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const MarketIntelligence: React.FC = () => {
  const [selectedCommodity, setSelectedCommodity] = useState<string>('Tomato');
  const [commodities, setCommodities] = useState<MarketCommodity[]>(MARKET_COMMODITIES);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const activeData = commodities.find((c) => c.commodity === selectedCommodity) || commodities[0];

  const handleRefreshMarketData = async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch('/api/ai/market-intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          commodity: selectedCommodity,
          location: 'Maharashtra',
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const updated = commodities.map((c) => {
          if (c.commodity === selectedCommodity) {
            return {
              ...c,
              currentAvgPriceINR: data.currentAvgPriceINR || c.currentAvgPriceINR,
              predictedPriceTomorrowINR: data.predictedPriceTomorrowINR || c.predictedPriceTomorrowINR,
              priceTrend7Days: data.priceTrend7Days || c.priceTrend7Days,
              priceForecast3Days: data.priceForecast3Days || c.priceForecast3Days,
              actionRecommendation: data.actionRecommendation || c.actionRecommendation,
              recommendationReasoning: data.recommendationReasoning || c.recommendationReasoning,
              nearbyMandis: data.nearbyMandis || c.nearbyMandis,
            };
          }
          return c;
        });
        setCommodities(updated);
      }
    } catch (err) {
      console.error('Market intelligence error:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Build Recharts data array combining past 7 days + 3 days forecast
  const chartData = [
    ...activeData.priceTrend7Days.map((val, idx) => ({
      day: `Day -${7 - idx}`,
      price: val,
      type: 'Historical',
    })),
    ...activeData.priceForecast3Days.map((val, idx) => ({
      day: `Forecast +${idx + 1}`,
      price: val,
      type: 'AI Forecast',
    })),
  ];

  const isHold = activeData.actionRecommendation.includes('HOLD');

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <Store className="w-4 h-4" /> Real-time Mandi Intelligence
            </div>
            <h1 className="text-2xl font-black text-white">
              Market Price Forecasting & Sell/Hold Advisory
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Tracks wholesale APMC Mandi rates, supply-chain delays, and urban buyer demand to maximize profit margins for your crops.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-[#1e2e25]/90 p-2 rounded-xl border border-[#3b614b] text-white shrink-0">
            <span className="text-xs text-[#a3b8aa] font-bold">Commodity:</span>
            <select
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              className="bg-transparent text-xs font-bold text-[#a4d65e] focus:outline-none cursor-pointer pr-2"
            >
              {commodities.map((c) => (
                <option key={c.commodity} value={c.commodity} className="bg-[#1e2e25] text-white">
                  {c.commodity} ({c.unit})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* AI Recommendation Highlight Box */}
      <div
        className={`border rounded-2xl p-6 shadow-xs relative overflow-hidden transition-all ${
          isHold
            ? 'bg-[#fff9f0] border-[#fee7c8] text-[#b45309]'
            : 'bg-[#f0f9ea] border-[#c4e8aa] text-[#2d4f3c]'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-4">
            <div
              className={`p-3.5 rounded-2xl border shrink-0 ${
                isHold
                  ? 'bg-[#fef3c7] text-[#b45309] border-[#fde68a]'
                  : 'bg-white text-[#2d4f3c] border-[#c4e8aa]'
              }`}
            >
              <Sparkles className="w-7 h-7 animate-pulse" />
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span
                  className={`text-xs font-black uppercase px-2.5 py-0.5 rounded border ${
                    isHold
                      ? 'bg-[#fef3c7] text-[#b45309] border-[#fde68a]'
                      : 'bg-white text-[#2d4f3c] border-[#c4e8aa]'
                  }`}
                >
                  AI Action Directive: {activeData.actionRecommendation.replace(/_/g, ' ')}
                </span>
                <span className="text-xs text-[#5c6f62] font-semibold">APMC Demand Model</span>
              </div>

              <h2 className="text-lg font-extrabold text-[#1e2e25] mt-1.5">
                {activeData.recommendationReasoning}
              </h2>
            </div>
          </div>

          <button
            onClick={handleRefreshMarketData}
            disabled={isRefreshing}
            className="px-4 py-2.5 bg-[#1e2e25] hover:bg-[#2d4f3c] text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 transition-colors shadow-2xs shrink-0"
          >
            <RefreshCw className={`w-4 h-4 text-[#a4d65e] ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Update Live Mandi Rates</span>
          </button>
        </div>
      </div>

      {/* Metric Cards & Price Trend Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Metric Cards (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs space-y-4">
            <h3 className="font-extrabold text-[#1e2e25] text-sm">
              Price Dynamics ({activeData.commodity})
            </h3>

            <div className="p-4 bg-[#f8faf9] rounded-xl border border-gray-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-[#5c6f62] font-bold">Today's Avg Mandi Price</div>
                <div className="text-2xl font-black text-[#1e2e25] mt-0.5">
                  ₹{activeData.currentAvgPriceINR}{' '}
                  <span className="text-xs text-[#5c6f62] font-semibold">/ {activeData.unit}</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#fff9f0] border border-[#fee7c8] flex items-center justify-center text-[#b45309] font-black">
                ₹
              </div>
            </div>

            <div className="p-4 bg-[#f8faf9] rounded-xl border border-gray-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-[#5c6f62] font-bold">Predicted Tomorrow</div>
                <div className="text-2xl font-black text-[#2d4f3c] mt-0.5">
                  ₹{activeData.predictedPriceTomorrowINR}{' '}
                  <span className="text-xs text-[#5c6f62] font-semibold">/ {activeData.unit}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-extrabold text-[#2d4f3c] flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +₹
                  {(
                    activeData.predictedPriceTomorrowINR - activeData.currentAvgPriceINR
                  ).toFixed(0)}
                </span>
                <span className="text-[10px] text-[#5c6f62] font-semibold block">Surge expected</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recharts Price Trend Chart (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-[#1e2e25] text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#2d4f3c]" />
              10-Day Price Trend & AI Projection ({activeData.unit})
            </h3>
            <span className="text-xs text-[#5c6f62] font-semibold">Past 7 Days + 3 Days AI Forecast</span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" stroke="#5c6f62" fontSize={11} tickLine={false} />
                <YAxis stroke="#5c6f62" fontSize={11} tickLine={false} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#e2e8f0',
                    borderRadius: '8px',
                    color: '#1e2e25',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#2d4f3c"
                  strokeWidth={3}
                  dot={{ fill: '#2d4f3c', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Nearby APMC Mandis Price Matrix Table */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs">
        <h3 className="text-lg font-black text-[#1e2e25] mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#2d4f3c]" />
          Nearby APMC Mandis Comparison ({activeData.commodity})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#2d3a31]">
            <thead className="bg-[#f8faf9] text-[#5c6f62] uppercase font-bold text-[10px] tracking-wider border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">Mandi Name</th>
                <th className="py-3 px-4">Distance</th>
                <th className="py-3 px-4">Rate per {activeData.unit}</th>
                <th className="py-3 px-4">Buyer Demand</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200/80">
              {activeData.nearbyMandis?.map((mandi, i) => (
                <tr key={i} className="hover:bg-[#f8faf9] transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#1e2e25]">{mandi.name}</td>
                  <td className="py-3.5 px-4 text-[#5c6f62] font-semibold">{mandi.distanceKm} km away</td>
                  <td className="py-3.5 px-4 font-black text-[#2d4f3c]">
                    ₹{mandi.pricePerKg}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#f0f9ea] text-[#2d4f3c] border border-[#c4e8aa]">
                      {mandi.demandLevel} Demand
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="px-3 py-1 bg-[#e8ede9] hover:bg-[#dce3dd] text-[#1e2e25] text-[11px] font-bold rounded-lg border border-[#d2dcd4]">
                      View Logistics
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
