
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import ScanPlant from './components/ScanPlant';
import Marketplace from './components/Marketplace';
import PlantingKits from './components/PlantingKits';
import KitDetails from './components/KitDetails';
import Profile from './components/Profile';
import Settings from './components/Settings';
import { View, AppSettings, Kit } from './types';
import { Leaf } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.HOME);
  const [selectedKit, setSelectedKit] = useState<Kit | null>(null);
  const [previousView, setPreviousView] = useState<View>(View.HOME);
  
  // Settings State
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'default',
    language: 'en',
    notifications: true,
    dataSaver: false,
  });

  // Apply Theme CSS Variables
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'default') {
      root.style.setProperty('--c-50', '#f0fdf4');
      root.style.setProperty('--c-100', '#dcfce7');
      root.style.setProperty('--c-200', '#bbf7d0');
      root.style.setProperty('--c-300', '#86efac');
      root.style.setProperty('--c-500', '#22c55e');
      root.style.setProperty('--c-600', '#16a34a');
      root.style.setProperty('--c-700', '#15803d');
    } else if (settings.theme === 'ocean') {
      root.style.setProperty('--c-50', '#eff6ff');
      root.style.setProperty('--c-100', '#dbeafe');
      root.style.setProperty('--c-200', '#bfdbfe');
      root.style.setProperty('--c-300', '#93c5fd');
      root.style.setProperty('--c-500', '#3b82f6');
      root.style.setProperty('--c-600', '#2563eb');
      root.style.setProperty('--c-700', '#1d4ed8');
    } else if (settings.theme === 'sunset') {
      root.style.setProperty('--c-50', '#fff7ed');
      root.style.setProperty('--c-100', '#ffedd5');
      root.style.setProperty('--c-200', '#fed7aa');
      root.style.setProperty('--c-300', '#fdba74');
      root.style.setProperty('--c-500', '#f97316');
      root.style.setProperty('--c-600', '#ea580c');
      root.style.setProperty('--c-700', '#c2410c');
    }
  }, [settings.theme]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleViewKit = (kit: Kit) => {
    setSelectedKit(kit);
    setPreviousView(view);
    setView(View.KIT_DETAILS);
  };

  const handleBackFromKit = () => {
    setSelectedKit(null);
    setView(previousView);
  };

  const renderView = () => {
    switch (view) {
      case View.SCAN:
        return <ScanPlant onViewKit={handleViewKit} />;
      case View.MARKET:
        return <Marketplace />;
      case View.KITS:
        return <PlantingKits onViewKit={handleViewKit} />;
      case View.KIT_DETAILS:
        return selectedKit ? <KitDetails kit={selectedKit} onBack={handleBackFromKit} /> : <PlantingKits onViewKit={handleViewKit} />;
      case View.PROFILE:
        return <Profile onOpenSettings={() => setView(View.SETTINGS)} />;
      case View.SETTINGS:
        return <Settings settings={settings} updateSettings={updateSettings} onBack={() => setView(View.PROFILE)} />;
      case View.HOME:
      default:
        return <HomeView setView={setView} onViewKit={() => setView(View.KITS)} />;
    }
  };

  return (
    <div className="h-screen w-full bg-gray-100 flex justify-center">
      {/* Mobile Container wrapper to simulate phone on desktop */}
      <div className="w-full h-full max-w-md bg-white relative shadow-2xl overflow-hidden flex flex-col">
        {renderView()}
        {view !== View.SETTINGS && view !== View.KIT_DETAILS && <Navigation currentView={view} setView={setView} />}
      </div>
    </div>
  );
};

const HomeView: React.FC<{ setView: (v: View) => void; onViewKit: () => void }> = ({ setView, onViewKit }) => {
  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="absolute top-0 w-full h-64 bg-primary-600 rounded-b-[40px] z-0 transition-colors duration-500"></div>
      
      <div className="relative z-10 p-6 pt-12 flex flex-col h-full overflow-y-auto pb-24">
        <div className="flex justify-between items-center mb-6">
          <div className="text-white">
            <p className="opacity-80 text-sm font-medium">Welcome back,</p>
            <h1 className="text-3xl font-bold">CityHarvest</h1>
          </div>
          <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
            <Leaf className="text-white" />
          </div>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-2xl p-6 shadow-xl mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Start Your Garden</h2>
          <p className="text-gray-500 text-sm mb-4">Turn your balcony into a food source. Scan your space to get AI recommendations.</p>
          <button 
            onClick={() => setView(View.SCAN)}
            className="w-full bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition shadow-lg shadow-primary-200"
          >
            Scan Space
          </button>
        </div>

        <h3 className="font-bold text-lg text-gray-800 mb-4">Community Activity</h3>
        
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-xl flex items-center space-x-4 border border-gray-100">
             <img src="https://picsum.photos/100/100?random=10" className="w-16 h-16 rounded-lg object-cover" alt="harvest" />
             <div className="flex-1">
               <h4 className="font-semibold text-gray-900">Mrs. Hoa listed Spinach</h4>
               <p className="text-xs text-gray-500">District 1 • 5 mins ago</p>
               <button onClick={() => setView(View.MARKET)} className="text-primary-600 text-xs font-bold mt-1">View in Market</button>
             </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-xl flex items-center space-x-4 border border-gray-100">
             <img src="https://picsum.photos/100/100?random=11" className="w-16 h-16 rounded-lg object-cover" alt="harvest" />
             <div className="flex-1">
               <h4 className="font-semibold text-gray-900">New Planting Kit: Chili</h4>
               <p className="text-xs text-gray-500">Perfect for sunny rooftops</p>
               <button onClick={onViewKit} className="text-primary-600 text-xs font-bold mt-1">Check it out</button>
             </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-50 to-primary-50 p-4 rounded-xl border border-blue-100">
          <h3 className="font-bold text-blue-900 mb-1">Did you know?</h3>
          <p className="text-xs text-blue-700 leading-relaxed">
            Growing 1kg of tomatoes at home saves approx 2kg of CO2 emissions compared to supermarket logistics.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
