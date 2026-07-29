import React from 'react';
import {
  LayoutDashboard,
  Stethoscope,
  CloudSun,
  Droplets,
  TrendingUp,
  Store,
  Landmark,
  Wallet,
  Bot,
  CalendarDays,
} from 'lucide-react';

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const TABS = [
  { id: 'overview', label: 'Farm Overview', icon: LayoutDashboard, badge: 'Live' },
  { id: 'crop-doctor', label: 'AI Crop Doctor', icon: Stethoscope, badge: 'AI Vision' },
  { id: 'weather', label: 'Weather OS', icon: CloudSun, badge: 'Alert' },
  { id: 'irrigation', label: 'Smart Irrigation', icon: Droplets },
  { id: 'yield', label: 'Yield Predictor', icon: TrendingUp },
  { id: 'market', label: 'Market Prices', icon: Store },
  { id: 'schemes', label: 'Govt Schemes', icon: Landmark, badge: 'Match' },
  { id: 'finances', label: 'Expenses & P&L', icon: Wallet },
  { id: 'assistant', label: 'AI Voice Advisor', icon: Bot, badge: 'TTS' },
  { id: 'calendar', label: 'Farm Calendar', icon: CalendarDays },
];

export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <nav className="bg-[#1e2e25] border-b border-[#2d4036] backdrop-blur-md sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex space-x-1 overflow-x-auto py-2.5 no-scrollbar scroll-smooth">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-[#a4d65e] text-[#1e2e25] shadow-sm font-extrabold scale-[1.02]'
                    : 'text-[#c5d8cb] hover:text-white hover:bg-[#2d4f3c]/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#1e2e25]' : 'text-[#a3b8aa]'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 text-[9px] rounded-full font-bold uppercase tracking-wider ${
                      isActive
                        ? 'bg-[#1e2e25] text-[#a4d65e]'
                        : 'bg-[#2d4f3c] text-[#a4d65e] border border-[#3b614b]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
