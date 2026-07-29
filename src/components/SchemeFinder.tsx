import React, { useState } from 'react';
import {
  Landmark,
  Sparkles,
  CheckCircle2,
  FileCheck,
  ExternalLink,
  Search,
  ChevronRight,
  RefreshCw,
  Info,
} from 'lucide-react';
import { SchemeItem } from '../types';
import { GOVERNMENT_SCHEMES } from '../data/mockData';

export const SchemeFinder: React.FC = () => {
  const [schemes, setSchemes] = useState<SchemeItem[]>(GOVERNMENT_SCHEMES);
  const [state, setState] = useState<string>('Maharashtra');
  const [acreage, setAcreage] = useState<number>(3.5);
  const [category, setCategory] = useState<string>('Small & Marginal Farmer');
  const [selectedScheme, setSelectedScheme] = useState<SchemeItem | null>(GOVERNMENT_SCHEMES[0]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const handleSearchSchemes = async () => {
    setIsSearching(true);
    try {
      const response = await fetch('/api/ai/scheme-finder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state,
          acreage,
          category,
          mainCrop: 'Tomato',
        }),
      });

      if (response.ok) {
        const matchedData = await response.json();
        if (Array.isArray(matchedData) && matchedData.length > 0) {
          setSchemes(matchedData);
          setSelectedScheme(matchedData[0]);
        }
      }
    } catch (err) {
      console.error('Scheme match error:', err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6 text-[#2d3a31]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#2d4f3c] to-[#1e2e25] border border-[#2d4036] rounded-2xl p-6 shadow-md text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#a4d65e] text-xs font-bold uppercase tracking-widest mb-1">
              <Landmark className="w-4 h-4" /> Direct Benefit Transfer (DBT)
            </div>
            <h1 className="text-2xl font-black text-white">
              Government Scheme Finder & Subsidy Matcher
            </h1>
            <p className="text-[#c5d8cb] text-xs sm:text-sm mt-1">
              Finds government financial grants, solar pump subsidies, crop insurance, and machinery discounts matching your land records.
            </p>
          </div>

          <div className="px-3 py-1.5 bg-[#1e2e25]/90 border border-[#3b614b] rounded-xl text-xs font-bold text-[#a4d65e] shrink-0">
            AI Eligibility Match Engine Active
          </div>
        </div>
      </div>

      {/* Filter Parameters */}
      <div className="bg-white border border-gray-200/90 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-bold text-[#5c6f62] block mb-1">State / Union Territory:</label>
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
            >
              <option value="Maharashtra">Maharashtra</option>
              <option value="Punjab">Punjab</option>
              <option value="Haryana">Haryana</option>
              <option value="Andhra Pradesh">Andhra Pradesh</option>
              <option value="Telangana">Telangana</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
              <option value="Madhya Pradesh">Madhya Pradesh</option>
              <option value="Gujarat">Gujarat</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-[#5c6f62] block mb-1">Landholding Size (Acres):</label>
            <input
              type="number"
              step="0.5"
              value={acreage}
              onChange={(e) => setAcreage(Number(e.target.value))}
              className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#5c6f62] block mb-1">Farmer Category:</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full py-2.5 px-3 bg-[#f8faf9] border border-gray-200 rounded-xl text-xs text-[#1e2e25] font-bold focus:outline-none focus:border-[#2d4f3c]"
            >
              <option value="Small & Marginal Farmer">Small & Marginal Farmer (&lt; 5 Acres)</option>
              <option value="Large Farmer">Large Farmer (&gt; 5 Acres)</option>
              <option value="Women Farmer">Women Farmer</option>
              <option value="SC / ST Category">SC / ST Category</option>
              <option value="Tenant / Sharecropper">Tenant / Sharecropper</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSearchSchemes}
          disabled={isSearching}
          className="w-full py-3 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] font-extrabold rounded-xl text-sm flex items-center justify-center space-x-2 transition-all shadow-xs disabled:opacity-50"
        >
          {isSearching ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin text-[#1e2e25]" />
              <span>Matching Government Portals with AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-[#1e2e25]" />
              <span>Find Eligible Government Schemes</span>
            </>
          )}
        </button>
      </div>

      {/* Schemes Grid (Left list, Right details) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-extrabold text-[#1e2e25] text-sm">Matched Schemes ({schemes.length})</h3>

          {schemes.map((scheme) => {
            const isSelected = selectedScheme?.id === scheme.id;
            return (
              <div
                key={scheme.id}
                onClick={() => setSelectedScheme(scheme)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#f0f9ea] border-[#c4e8aa] shadow-xs ring-1 ring-[#a4d65e]'
                    : 'bg-white border-gray-200/90 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2d4f3c] bg-[#e8ede9] px-2 py-0.5 rounded border border-[#d2dcd4]">
                    {scheme.categoryTag}
                  </span>
                  <span className="text-xs font-black text-[#2d4f3c]">
                    {scheme.matchPercentage}% Match
                  </span>
                </div>

                <h4 className="font-black text-[#1e2e25] text-sm">{scheme.schemeName}</h4>
                <p className="text-xs text-[#5c6f62] font-semibold mt-1 line-clamp-2">{scheme.benefitSummary}</p>
              </div>
            );
          })}
        </div>

        {/* Right Scheme Detail Card (7 cols) */}
        <div className="lg:col-span-7">
          {selectedScheme ? (
            <div className="bg-white border border-gray-200/90 rounded-2xl p-6 space-y-6 shadow-xs sticky top-36">
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold text-[#2d4f3c] uppercase tracking-wider">
                    {selectedScheme.categoryTag}
                  </span>
                  <span className="text-xs font-black text-[#2d4f3c] bg-[#f0f9ea] px-2.5 py-0.5 rounded border border-[#c4e8aa]">
                    {selectedScheme.matchPercentage}% Eligible
                  </span>
                </div>
                <h2 className="text-xl font-black text-[#1e2e25]">{selectedScheme.schemeName}</h2>
              </div>

              {/* Benefit Summary Box */}
              <div className="bg-[#f0f9ea] border border-[#c4e8aa] p-4 rounded-xl text-xs text-[#2d3a31]">
                <h4 className="font-extrabold text-[#2d4f3c] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2d4f3c]" /> Key Direct Benefits
                </h4>
                <p className="leading-relaxed font-semibold">{selectedScheme.benefitSummary}</p>
              </div>

              {/* Eligibility & Documents Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#f8faf9] border border-gray-200/90 p-4 rounded-xl">
                  <h4 className="font-extrabold text-[#1e2e25] text-xs uppercase mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2d4f3c]" /> Eligibility Criteria
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#2d3a31] font-semibold">
                    {selectedScheme.eligibilityCriteria?.map((crit, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-[#2d4f3c] font-bold">•</span>
                        <span>{crit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#f8faf9] border border-gray-200/90 p-4 rounded-xl">
                  <h4 className="font-extrabold text-[#1e2e25] text-xs uppercase mb-2 flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4 text-[#2d4f3c]" /> Required Documents
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#2d3a31] font-semibold">
                    {selectedScheme.requiredDocuments?.map((doc, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-[#2d4f3c] font-bold">•</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Step-by-Step Guide */}
              <div className="bg-[#f8faf9] border border-gray-200/90 p-4 rounded-xl space-y-2 text-xs">
                <h4 className="font-extrabold text-[#1e2e25] uppercase tracking-wider">
                  How to Apply Step-by-Step:
                </h4>
                <div className="space-y-1.5 text-[#2d3a31] font-medium">
                  {selectedScheme.applicationSteps?.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <span className="w-5 h-5 rounded-full bg-[#1e2e25] text-[#a4d65e] font-extrabold flex items-center justify-center shrink-0 text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed font-semibold">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Link */}
              <a
                href={selectedScheme.officialPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-[#1e2e25] hover:bg-[#2d4f3c] text-white font-extrabold rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors border border-[#2d4036] shadow-2xs"
              >
                <span>Visit Official Portal ({selectedScheme.officialPortalUrl})</span>
                <ExternalLink className="w-4 h-4 text-[#a4d65e]" />
              </a>
            </div>
          ) : (
            <div className="bg-white border border-gray-200/90 rounded-2xl p-12 text-center text-[#5c6f62] font-semibold">
              Select a scheme on the left to view eligibility & registration instructions.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
