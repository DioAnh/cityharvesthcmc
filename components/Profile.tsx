import React from 'react';
import { INITIAL_USER_STATS, MOCK_USER_GARDEN } from '../constants';
import { Settings, TrendingUp, Droplet, Scissors, Zap, Search, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { UserPlant, TaskType } from '../types';

const data = [
  { name: 'Mon', kg: 0.5 },
  { name: 'Tue', kg: 0.8 },
  { name: 'Wed', kg: 1.2 },
  { name: 'Thu', kg: 0.9 },
  { name: 'Fri', kg: 1.5 },
  { name: 'Sat', kg: 2.0 },
  { name: 'Sun', kg: 1.8 },
];

const TaskIcon: React.FC<{ type: TaskType, className?: string }> = ({ type, className }) => {
  switch (type) {
    case 'water': return <Droplet size={16} className={className} />;
    case 'harvest': return <Scissors size={16} className={className} />;
    case 'fertilize': return <Zap size={16} className={className} />;
    default: return <Search size={16} className={className} />;
  }
};

interface ProfileProps {
  onOpenSettings: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onOpenSettings }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header Profile */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white pt-12 pb-8 px-6 rounded-b-[2.5rem] shadow-lg relative z-10 transition-all duration-500">
        <button 
          onClick={onOpenSettings}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <Settings size={20} className="text-white/80" />
        </button>
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full border-2 border-white/50 bg-white/20 flex items-center justify-center text-2xl font-bold backdrop-blur-md">
            NT
          </div>
          <div>
            <h1 className="text-2xl font-bold">Nguyen Thanh</h1>
            <div className="flex items-center space-x-2 mt-1">
               <span className="bg-white/20 px-2 py-0.5 rounded text-xs font-medium backdrop-blur-sm">
                 {INITIAL_USER_STATS.level} Grower
               </span>
               <span className="flex items-center text-xs text-primary-100">
                 <MapPinIcon size={12} className="mr-1" /> District 3
               </span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center border border-white/10">
            <p className="text-2xl font-bold">{INITIAL_USER_STATS.producedKg}</p>
            <p className="text-[10px] text-primary-100 uppercase tracking-wide">Kg Grown</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center border border-white/10">
            <p className="text-2xl font-bold">{INITIAL_USER_STATS.carbonSaved}</p>
            <p className="text-[10px] text-primary-100 uppercase tracking-wide">CO2 Saved</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 text-center border border-white/10">
             <p className="text-xl font-bold">
               {(INITIAL_USER_STATS.earnings / 1000).toFixed(0)}k
             </p>
            <p className="text-[10px] text-primary-100 uppercase tracking-wide">Earned</p>
          </div>
        </div>
      </div>

      {/* Dashboard */}
      <div className="p-6 pb-24 overflow-y-auto space-y-8">
        
        {/* Weekly Harvest Chart */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800 flex items-center text-sm">
              <TrendingUp size={16} className="mr-2 text-primary-600" />
              Weekly Output
            </h3>
            <span className="text-[10px] bg-primary-50 text-primary-600 px-2 py-1 rounded-full font-medium">Last 7 Days</span>
          </div>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} tick={{fill: '#9CA3AF'}} interval={0} />
                <Tooltip 
                  cursor={{fill: '#F3F4F6'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontSize: '12px'}}
                />
                <Bar dataKey="kg" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 6 ? 'var(--c-600)' : 'var(--c-200)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* My Garden Section */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800 text-lg">My Smart Garden</h3>
            <button className="text-primary-600 bg-primary-50 p-1.5 rounded-lg hover:bg-primary-100 transition-colors">
              <Plus size={20} />
            </button>
          </div>
          
          <div className="space-y-4">
            {MOCK_USER_GARDEN.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

const PlantCard: React.FC<{ plant: UserPlant }> = ({ plant }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3">
      <div className="flex items-start gap-4">
        <div className="relative w-20 h-20 flex-shrink-0">
          <img 
            src={plant.image} 
            alt={plant.name} 
            className="w-full h-full object-cover rounded-xl"
          />
          <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm border border-gray-100">
             <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center text-xs font-bold text-primary-700">
               {plant.health}%
             </div>
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-gray-900 leading-tight">{plant.name}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{plant.variety}</p>
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              plant.stage === 'Harvest Ready' ? 'bg-orange-100 text-orange-700' : 'bg-blue-50 text-blue-700'
            }`}>
              {plant.stage}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-md border border-gray-200">
              {plant.type}
            </span>
            <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-md border border-gray-200">
              {plant.quantity}
            </span>
          </div>
        </div>
      </div>

      {/* Task Action Bar */}
      <div className={`mt-1 rounded-xl p-3 flex items-center justify-between ${
        plant.nextTask.isUrgent ? 'bg-red-50 border border-red-100' : 'bg-gray-50 border border-gray-100'
      }`}>
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className={`p-2 rounded-full flex-shrink-0 ${
             plant.nextTask.isUrgent ? 'bg-white text-red-500' : 'bg-white text-gray-500'
          }`}>
            <TaskIcon type={plant.nextTask.type as TaskType} />
          </div>
          <div className="min-w-0">
            <p className={`text-xs font-bold truncate ${
              plant.nextTask.isUrgent ? 'text-red-700' : 'text-gray-700'
            }`}>
              {plant.nextTask.title}
            </p>
            <p className={`text-[10px] truncate ${
              plant.nextTask.isUrgent ? 'text-red-500' : 'text-gray-500'
            }`}>
              Due: {plant.nextTask.due}
            </p>
          </div>
        </div>
        <button className={`ml-2 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm flex-shrink-0 transition-colors ${
          plant.nextTask.isUrgent 
            ? 'bg-red-600 text-white hover:bg-red-700' 
            : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
        }`}>
          Complete
        </button>
      </div>
    </div>
  );
};

const MapPinIcon: React.FC<{size?: number, className?: string}> = ({size = 24, className}) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

export default Profile;