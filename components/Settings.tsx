import React from 'react';
import { ArrowLeft, Bell, Globe, Wifi, Moon, ChevronRight, Check } from 'lucide-react';
import { View, AppSettings, AppTheme } from '../types';

interface SettingsProps {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, updateSettings, onBack }) => {
  const themes: { id: AppTheme; name: string; color: string }[] = [
    { id: 'default', name: 'Eco Green', color: '#16a34a' },
    { id: 'ocean', name: 'Ocean Blue', color: '#2563eb' },
    { id: 'sunset', name: 'Sunset Orange', color: '#ea580c' },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white p-6 pt-12 shadow-sm flex items-center sticky top-0 z-20">
        <button onClick={onBack} className="mr-4 text-gray-600 hover:text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Appearance Section */}
        <section>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 px-2">Appearance</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center mb-3">
                <div className="p-2 bg-gray-100 rounded-lg mr-3">
                  <Moon size={20} className="text-gray-600" />
                </div>
                <span className="font-medium text-gray-800">App Theme</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => updateSettings({ theme: t.id })}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                      settings.theme === t.id 
                        ? 'border-primary-600 bg-primary-50' 
                        : 'border-transparent bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div 
                      className="w-8 h-8 rounded-full mb-2 shadow-sm" 
                      style={{ backgroundColor: t.color }}
                    />
                    <span className={`text-xs font-medium ${
                      settings.theme === t.id ? 'text-primary-700' : 'text-gray-600'
                    }`}>
                      {t.name}
                    </span>
                    {settings.theme === t.id && (
                      <div className="absolute top-2 right-2">
                        <Check size={12} className="text-primary-600" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* General Section */}
        <section>
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 px-2">General</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-100">
            
            {/* Language */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mr-3">
                  <Globe size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Language</p>
                  <p className="text-xs text-gray-500">English / Tiếng Việt</p>
                </div>
              </div>
              <button 
                onClick={() => updateSettings({ language: settings.language === 'en' ? 'vi' : 'en' })}
                className="flex items-center text-sm font-medium text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200"
              >
                {settings.language === 'en' ? 'English' : 'Tiếng Việt'}
              </button>
            </div>

            {/* Notifications */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg mr-3">
                  <Bell size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Daily Garden Tips</p>
                  <p className="text-xs text-gray-500">Receive care reminders</p>
                </div>
              </div>
              <button 
                onClick={() => updateSettings({ notifications: !settings.notifications })}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${
                  settings.notifications ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                  settings.notifications ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Data Saver */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg mr-3">
                  <Wifi size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Data Saver</p>
                  <p className="text-xs text-gray-500">Low resolution images</p>
                </div>
              </div>
              <button 
                onClick={() => updateSettings({ dataSaver: !settings.dataSaver })}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${
                  settings.dataSaver ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                  settings.dataSaver ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

          </div>
        </section>

        {/* Info */}
        <div className="text-center pt-8 pb-4">
          <p className="text-xs text-gray-400">CityHarvest v1.2.0</p>
          <p className="text-xs text-gray-300 mt-1">Made with ❤️ in HCMC</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;