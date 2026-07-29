import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { NavigationTabs } from './components/NavigationTabs';
import { DashboardOverview } from './components/DashboardOverview';
import { CropDoctor } from './components/CropDoctor';
import { WeatherIntelligence } from './components/WeatherIntelligence';
import { SmartIrrigation } from './components/SmartIrrigation';
import { YieldPrediction } from './components/YieldPrediction';
import { MarketIntelligence } from './components/MarketIntelligence';
import { SchemeFinder } from './components/SchemeFinder';
import { ExpenseTracker } from './components/ExpenseTracker';
import { VoiceAssistant } from './components/VoiceAssistant';
import { FarmCalendar } from './components/FarmCalendar';

import {
  INITIAL_FARM,
  INITIAL_WEATHER,
  INITIAL_SCANS,
  INITIAL_IRRIGATION,
  INITIAL_YIELD,
  INITIAL_EXPENSES,
  INITIAL_REVENUES,
  INITIAL_TASKS,
} from './data/mockData';

import {
  Farm,
  Field,
  WeatherData,
  CropDoctorScan,
  IrrigationPlan,
  YieldForecast,
  ExpenseItem,
  RevenueItem,
  CalendarTask,
} from './types';

export default function App() {
  const [farm, setFarm] = useState<Farm>(INITIAL_FARM);
  const [selectedField, setSelectedField] = useState<Field>(INITIAL_FARM.fields[0]);
  const [weather, setWeather] = useState<WeatherData>(INITIAL_WEATHER);
  const [recentScans, setRecentScans] = useState<CropDoctorScan[]>(INITIAL_SCANS);
  const [irrigationPlan, setIrrigationPlan] = useState<IrrigationPlan>(INITIAL_IRRIGATION);
  const [yieldForecast, setYieldForecast] = useState<YieldForecast>(INITIAL_YIELD);
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [revenues, setRevenues] = useState<RevenueItem[]>(INITIAL_REVENUES);
  const [tasks, setTasks] = useState<CalendarTask[]>(INITIAL_TASKS);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');
  const [activeTab, setActiveTab] = useState<string>('overview');

  const handleAddScan = (scan: CropDoctorScan) => {
    setRecentScans((prev) => [scan, ...prev]);
  };

  const handleAddExpense = (exp: ExpenseItem) => {
    setExpenses((prev) => [exp, ...prev]);
  };

  const handleAddRevenue = (rev: RevenueItem) => {
    setRevenues((prev) => [rev, ...prev]);
  };

  const handleAddTask = (task: CalendarTask) => {
    setTasks((prev) => [task, ...prev]);
  };

  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' }
          : t
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Top OS Navigation Header */}
      <Navbar
        farm={farm}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Sub-Header Navigation Tabs */}
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && (
          <DashboardOverview
            farm={farm}
            weather={weather}
            recentScans={recentScans}
            onNavigate={setActiveTab}
            onSelectField={setSelectedField}
          />
        )}

        {activeTab === 'crop-doctor' && (
          <CropDoctor onAddScan={handleAddScan} recentScans={recentScans} />
        )}

        {activeTab === 'weather' && (
          <WeatherIntelligence weather={weather} onUpdateWeather={setWeather} />
        )}

        {activeTab === 'irrigation' && (
          <SmartIrrigation
            fields={farm.fields}
            selectedField={selectedField}
            onSelectField={setSelectedField}
            irrigationPlan={irrigationPlan}
            onUpdatePlan={setIrrigationPlan}
          />
        )}

        {activeTab === 'yield' && <YieldPrediction initialYield={yieldForecast} />}

        {activeTab === 'market' && <MarketIntelligence />}

        {activeTab === 'schemes' && <SchemeFinder />}

        {activeTab === 'finances' && (
          <ExpenseTracker
            expenses={expenses}
            revenues={revenues}
            onAddExpense={handleAddExpense}
            onAddRevenue={handleAddRevenue}
          />
        )}

        {activeTab === 'assistant' && (
          <VoiceAssistant
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
        )}

        {activeTab === 'calendar' && (
          <FarmCalendar
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-400">FarmOS Digital Ecosystem</span>
            <span>•</span>
            <span>AI Powered Agriculture Operating System</span>
          </div>
          <p>© 2026 FarmOS Platform. Empowering Farmers through Intelligent Automation.</p>
        </div>
      </footer>
    </div>
  );
}
