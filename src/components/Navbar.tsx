import React from 'react';
import {
  Sprout,
  Sun,
  CloudRain,
  Globe,
  Bell,
  Cpu,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { Farm } from '../types';

interface NavbarProps {
  farm: Farm;
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const LANGUAGES = [
  { code: 'English', label: 'English' },
  { code: 'Hindi', label: 'हिंदी (Hindi)' },
  { code: 'Marathi', label: 'मराठी (Marathi)' },
  { code: 'Telugu', label: 'తెలుగు (Telugu)' },
  { code: 'Tamil', label: 'தமிழ் (Tamil)' },
  { code: 'Punjabi', label: 'ਪੰਜਾਬੀ (Punjabi)' },
];

export const Navbar: React.FC<NavbarProps> = ({
  farm,
  selectedLanguage,
  onLanguageChange,
  activeTab,
  onTabChange,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#1e2e25] border-b border-[#2d4036] text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Digital OS Identity */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('overview')}>
            <div className="w-10 h-10 rounded-xl bg-[#a4d65e] flex items-center justify-center shadow-sm">
              <Sprout className="w-6 h-6 text-[#1e2e25]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Farm<span className="text-[#a4d65e]">OS</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#1e2e25] bg-[#a4d65e] rounded-full flex items-center gap-1 uppercase">
                  <Cpu className="w-3 h-3 text-[#1e2e25]" /> High Density AI OS
                </span>
              </div>
              <p className="text-xs text-[#a3b8aa] hidden sm:block">
                Digital Operating System for Modern Agriculture
              </p>
            </div>
          </div>

          {/* Farm Switcher & Live Status */}
          <div className="hidden md:flex items-center space-x-4 bg-[#2d4f3c]/60 px-3.5 py-1.5 rounded-xl border border-[#3b614b]">
            <div className="flex items-center space-x-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-[#a4d65e] animate-ping"></span>
              <span className="font-bold text-white">{farm.name}</span>
            </div>
            <span className="text-[#3b614b]">|</span>
            <div className="text-xs text-[#c5d8cb] flex items-center space-x-2">
              <span>{farm.location}, {farm.state}</span>
              <span className="px-2 py-0.5 rounded bg-[#1e2e25] text-[#a4d65e] font-mono text-[11px] font-bold">
                {farm.totalAreaAcres} Acres
              </span>
            </div>
          </div>

          {/* Right Actions: Weather ticker, Language, Alert */}
          <div className="flex items-center space-x-3">
            {/* Live Weather Indicator Pill */}
            <div
              onClick={() => onTabChange('weather')}
              className="hidden lg:flex items-center space-x-2.5 px-3 py-1.5 bg-[#2d4f3c]/80 hover:bg-[#2d4f3c] transition-colors rounded-xl text-xs cursor-pointer border border-[#3b614b]"
              title="Click to view Weather Intelligence"
            >
              <CloudRain className="w-4 h-4 text-[#a4d65e]" />
              <div className="text-left">
                <div className="font-semibold text-white">32°C • 85% Rain</div>
                <div className="text-[10px] text-[#fcd34d] font-bold uppercase">High Alert</div>
              </div>
            </div>

            {/* Language Selector */}
            <div className="relative flex items-center bg-[#2d4f3c] border border-[#3b614b] rounded-xl px-2.5 py-1 text-xs text-white">
              <Globe className="w-3.5 h-3.5 text-[#a4d65e] mr-1.5" />
              <select
                value={selectedLanguage}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="bg-transparent text-xs font-semibold focus:outline-none cursor-pointer pr-1 text-white"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-[#1e2e25] text-white">
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Assistant Launcher */}
            <button
              onClick={() => onTabChange('assistant')}
              className="px-3.5 py-1.5 bg-[#a4d65e] hover:bg-[#93c74d] text-[#1e2e25] rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm"
            >
              <Cpu className="w-4 h-4" />
              <span className="hidden sm:inline">AI Voice OS</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
