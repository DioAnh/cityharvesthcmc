
import React, { useState } from 'react';
import { ShoppingBag, Star, Package, Sprout, Shovel, Droplet, Plus } from 'lucide-react';
import { MOCK_KITS } from '../constants';
import { Kit } from '../types';

interface PlantingKitsProps {
  onViewKit: (kit: Kit) => void;
}

const PlantingKits: React.FC<PlantingKitsProps> = ({ onViewKit }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Starter Pack', 'Seeds', 'Soil & Fert', 'Tools'];

  const filteredKits = activeCategory === 'All' 
    ? MOCK_KITS 
    : MOCK_KITS.filter(k => k.category === activeCategory);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-20">
        <h1 className="text-2xl font-bold text-gray-800">Garden Supplies</h1>
        <p className="text-sm text-gray-500 mt-1">Everything you need to grow at home.</p>
        
        {/* Category Filter */}
        <div className="flex space-x-2 mt-4 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {filteredKits.map((kit) => (
            <KitCard key={kit.id} kit={kit} onClick={() => onViewKit(kit)} />
          ))}
        </div>
      </div>
    </div>
  );
};

const KitCard: React.FC<{ kit: Kit; onClick: () => void }> = ({ kit, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full text-left transition-transform hover:scale-[1.02] active:scale-[0.98]"
    >
      <div className="relative h-32 bg-gray-100 w-full">
        <img src={kit.image} alt={kit.name} className="w-full h-full object-cover" />
        {kit.difficulty && (
          <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${
            kit.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : 
            kit.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
          }`}>
            {kit.difficulty}
          </span>
        )}
      </div>
      
      <div className="p-3 flex-1 flex flex-col w-full">
        <div className="flex justify-between items-start mb-1 w-full">
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wide">{kit.category}</p>
          <div className="flex items-center text-[10px] text-orange-500 font-bold">
            <Star size={10} className="fill-current mr-0.5" />
            {kit.rating}
          </div>
        </div>
        
        <h3 className="font-bold text-gray-800 text-sm leading-tight mb-2 line-clamp-2">{kit.name}</h3>
        
        <p className="text-[10px] text-gray-500 line-clamp-2 mb-3 flex-1">{kit.description}</p>
        
        <div className="flex items-center justify-between mt-auto w-full">
          <span className="text-primary-700 font-bold text-sm">
            {new Intl.NumberFormat('vi-VN').format(kit.price)}₫
          </span>
          <div className="bg-gray-900 text-white w-7 h-7 rounded-lg flex items-center justify-center shadow-md">
            <Plus size={16} />
          </div>
        </div>
      </div>
    </button>
  );
};

export default PlantingKits;
