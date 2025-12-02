import React, { useState, useMemo } from 'react';
import { MapPin, Search, Filter, Leaf, Plus, X, ChevronDown, Check } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

const Marketplace: React.FC = () => {
  // --- States ---
  const [searchTerm, setSearchTerm] = useState('');
  const [quickFilter, setQuickFilter] = useState<'All' | 'Nearby' | 'Verified'>('All');
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Advanced Filters
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'distance' | 'priceAsc' | 'priceDesc'>('distance');

  // Derive unique districts from data
  const districts = useMemo(() => {
    const d = new Set(MOCK_PRODUCTS.map(p => p.sellerDistrict));
    return ['All', ...Array.from(d).sort()];
  }, []);

  // --- Filtering Logic ---
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      // 1. Text Search
      const matchesSearch = p.cropName.toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchesSearch) return false;

      // 2. Quick Filters (Tabs)
      if (quickFilter === 'Nearby' && p.distance > 2) return false;
      if (quickFilter === 'Verified' && !p.isVerified) return false;

      // 3. Advanced Filters
      // Price
      if (p.price > maxPrice) return false;
      // District
      if (selectedDistrict !== 'All' && p.sellerDistrict !== selectedDistrict) return false;

      return true;
    }).sort((a, b) => {
      // 4. Sorting
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return a.distance - b.distance; // Default: distance
    });
  }, [searchTerm, quickFilter, maxPrice, selectedDistrict, sortBy]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* --- Header & Search --- */}
      <div className="bg-white px-6 pt-12 pb-2 shadow-sm sticky top-0 z-20">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Green Market</h1>
            <div className="flex items-center text-gray-500 text-sm mt-1">
              <MapPin size={14} className="mr-1" />
              <span>District 1, HCMC</span>
            </div>
          </div>
          <button className="bg-primary-600 text-white p-2 rounded-full shadow-lg hover:bg-primary-700 active:scale-95 transition-transform">
            <Plus size={24} />
          </button>
        </div>

        {/* Search Bar + Filter Toggle */}
        <div className="flex space-x-2 mb-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Find fresh basil, tomatoes..."
              className="w-full bg-gray-100 rounded-xl py-3 pl-10 pr-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
          <button 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`px-3 rounded-xl flex items-center justify-center transition-colors ${showAdvanced ? 'bg-primary-100 text-primary-700 border-primary-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
          >
            <Filter size={20} />
          </button>
        </div>

        {/* Quick Filter Tabs */}
        {!showAdvanced && (
           <div className="flex space-x-2 mt-2 pb-2 overflow-x-auto no-scrollbar">
           {['All', 'Nearby', 'Verified'].map((f) => (
             <button
               key={f}
               onClick={() => setQuickFilter(f as any)}
               className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                 quickFilter === f 
                   ? 'bg-gray-800 text-white border-gray-800' 
                   : 'bg-white border-gray-200 text-gray-600'
               }`}
             >
               {f}
             </button>
           ))}
         </div>
        )}

        {/* --- Advanced Filter Panel --- */}
        {showAdvanced && (
          <div className="mt-2 py-4 border-t border-gray-100 animate-fade-in-down bg-white rounded-b-xl">
            <div className="space-y-4">
              
              {/* Sort By */}
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Sort By</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Nearest', value: 'distance' },
                    { label: 'Price Low', value: 'priceAsc' },
                    { label: 'Price High', value: 'priceDesc' }
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSortBy(opt.value as any)}
                      className={`text-xs py-2 px-2 rounded-lg font-medium border ${
                        sortBy === opt.value
                          ? 'bg-primary-50 border-primary-200 text-primary-700'
                          : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* District Filter */}
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Location</label>
                <div className="relative">
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2 px-3 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-primary-500"
                  >
                    {districts.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <ChevronDown size={16} />
                  </div>
                </div>
              </div>

              {/* Price Filter */}
              <div>
                 <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Max Price</label>
                    <span className="text-xs font-bold text-primary-600">{new Intl.NumberFormat('vi-VN').format(maxPrice)}₫</span>
                 </div>
                 <input 
                   type="range" 
                   min="5000" 
                   max="100000" 
                   step="5000" 
                   value={maxPrice} 
                   onChange={(e) => setMaxPrice(Number(e.target.value))}
                   className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                 />
              </div>

              <button 
                onClick={() => {
                  setSelectedDistrict('All');
                  setMaxPrice(100000);
                  setSortBy('distance');
                  setQuickFilter('All');
                  setSearchTerm('');
                }}
                className="w-full py-2 text-center text-xs text-gray-400 underline hover:text-gray-600"
              >
                Reset Filters
              </button>

            </div>
          </div>
        )}
      </div>

      {/* --- Product List --- */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-4">
        <div className="flex justify-between items-end mb-2 px-1">
          <span className="text-xs text-gray-500 font-medium">
            Showing {filteredProducts.length} results
          </span>
        </div>

        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <Leaf size={48} className="mb-3 opacity-20 text-primary-500" />
            <p className="font-medium">No fresh produce found.</p>
            <p className="text-sm mt-1">Try adjusting your filters.</p>
            <button 
               onClick={() => {
                 setSearchTerm('');
                 setMaxPrice(100000);
                 setSelectedDistrict('All');
                 setQuickFilter('All');
               }}
               className="mt-4 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex space-x-4 active:scale-[0.99] transition-transform duration-150">
      <div className="relative w-24 h-24 flex-shrink-0">
        <img 
          src={product.image} 
          alt={product.cropName} 
          loading="lazy"
          className="w-full h-full object-cover rounded-lg bg-gray-100"
        />
        {product.isVerified && (
          <div className="absolute top-1 left-1 bg-primary-500 text-white text-[10px] px-1.5 py-0.5 rounded-md font-bold shadow-sm flex items-center">
            <Check size={8} className="mr-0.5" strokeWidth={4} />
            VERIFIED
          </div>
        )}
      </div>
      
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-gray-800 line-clamp-1">{product.cropName}</h3>
            <span className="text-xs text-gray-500 flex-shrink-0 flex items-center bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded ml-2">
               {product.distance} km
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1 line-clamp-1">by {product.sellerName} • {product.sellerDistrict}</p>
        </div>
        
        <div className="flex justify-between items-end mt-2">
          <div>
            <span className="text-primary-700 font-bold text-lg">
              {new Intl.NumberFormat('vi-VN').format(product.price)}₫
            </span>
            <span className="text-gray-400 text-xs ml-1">/{product.unit}</span>
          </div>
          <button className="bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-gray-800 transition-colors">
            Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;