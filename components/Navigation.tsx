
import React from 'react';
import { Home, Scan, ShoppingBag, User, Package } from 'lucide-react';
import { View } from '../types';

interface NavigationProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-5px_15px_rgba(0,0,0,0.04)] pb-safe z-50">
       <div className="relative max-w-md mx-auto h-[70px] flex items-center justify-between px-4">
         
         {/* Left Side */}
         <div className="flex-1 flex justify-around items-end h-full pb-3">
            <NavButton 
              view={View.HOME} 
              currentView={currentView} 
              setView={setView} 
              icon={Home} 
              label="Home" 
            />
            <NavButton 
              view={View.MARKET} 
              currentView={currentView} 
              setView={setView} 
              icon={ShoppingBag} 
              label="Market" 
            />
         </div>

         {/* Middle - Premium Floating Action Button */}
         <div className="relative w-20 flex justify-center h-full pointer-events-none">
            <div className="absolute -top-6 pointer-events-auto flex flex-col items-center group">
              <button
                onClick={() => setView(View.SCAN)}
                className={`w-[60px] h-[60px] rounded-full flex items-center justify-center transition-all duration-300 shadow-lg shadow-primary-500/30 ${
                  currentView === View.SCAN 
                    ? 'bg-gradient-to-br from-primary-700 to-primary-900 ring-4 ring-primary-100 scale-105' 
                    : 'bg-gradient-to-br from-primary-500 to-primary-600 ring-[6px] ring-white hover:-translate-y-1'
                }`}
              >
                <Scan size={26} className="text-white" strokeWidth={2.5} />
              </button>
              <span className={`text-[10px] font-bold mt-1.5 tracking-wide transition-colors duration-300 ${
                currentView === View.SCAN ? 'text-primary-700' : 'text-gray-400 group-hover:text-primary-600'
              }`}>
                PLANT
              </span>
            </div>
         </div>

         {/* Right Side */}
         <div className="flex-1 flex justify-around items-end h-full pb-3">
            <NavButton 
              view={View.KITS} 
              currentView={currentView} 
              setView={setView} 
              icon={Package} 
              label="Kits" 
            />
            <NavButton 
              view={View.PROFILE} 
              currentView={currentView} 
              setView={setView} 
              icon={User} 
              label="Profile" 
            />
         </div>

       </div>
    </div>
  );
};

const NavButton: React.FC<{
  view: View; 
  currentView: View; 
  setView: (v: View) => void; 
  icon: React.ElementType; 
  label: string;
}> = ({ view, currentView, setView, icon: Icon, label }) => {
  const isActive = currentView === view;
  return (
    <button
      onClick={() => setView(view)}
      className={`flex flex-col items-center justify-center w-12 transition-all duration-200 group ${
        isActive ? 'text-primary-600' : 'text-gray-400 hover:text-gray-600'
      }`}
    >
      <div className={`p-1 rounded-xl transition-all duration-200 ${isActive ? 'bg-primary-50' : 'bg-transparent group-hover:bg-gray-50'}`}>
        <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
      </div>
      <span className="text-[10px] mt-1 font-medium">{label}</span>
    </button>
  );
}

export default Navigation;
