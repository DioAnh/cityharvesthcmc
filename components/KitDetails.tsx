
import React, { useState } from 'react';
import { ArrowLeft, Star, Heart, Share2, Minus, Plus, ShoppingBag, Truck, ShieldCheck, Leaf } from 'lucide-react';
import { Kit } from '../types';

interface KitDetailsProps {
  kit: Kit;
  onBack: () => void;
}

const KitDetails: React.FC<KitDetailsProps> = ({ kit, onBack }) => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        
        {/* Header Image */}
        <div className="relative h-72 bg-gray-100">
          <img src={kit.image} alt={kit.name} className="w-full h-full object-cover" />
          
          {/* Top Bar Actions */}
          <div className="absolute top-0 left-0 right-0 p-4 pt-12 flex justify-between items-center bg-gradient-to-b from-black/40 to-transparent">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="flex gap-3">
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : ""} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="px-6 py-6 -mt-6 bg-white rounded-t-3xl relative z-10">
          {/* Badge & Rating */}
          <div className="flex justify-between items-center mb-3">
            <span className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-bold rounded-full uppercase tracking-wide">
              {kit.category}
            </span>
            <div className="flex items-center text-orange-500 font-bold text-sm">
              <Star size={14} className="fill-current mr-1" />
              {kit.rating} <span className="text-gray-400 font-normal ml-1">(128 reviews)</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">{kit.name}</h1>
          <div className="text-2xl font-bold text-primary-600 mb-6">
            {new Intl.NumberFormat('vi-VN').format(kit.price)}₫
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="font-bold text-gray-900 mb-2">About this Kit</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {kit.description} Perfect for urban settings, this kit is designed to maximize yield in small spaces like balconies and windowsills. All materials are organic and eco-friendly.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg text-primary-600 shadow-sm">
                 <Leaf size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Difficulty</p>
                <p className="font-semibold text-gray-800">{kit.difficulty || 'All Levels'}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg text-blue-600 shadow-sm">
                 <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Warranty</p>
                <p className="font-semibold text-gray-800">30 Days</p>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="flex items-center gap-3 p-4 border border-gray-100 rounded-xl mb-6">
            <Truck className="text-gray-400" size={24} />
            <div>
              <p className="font-bold text-gray-800 text-sm">Free Delivery in District 1</p>
              <p className="text-xs text-gray-500">Order before 2 PM for same-day delivery.</p>
            </div>
          </div>

          <div className="h-20"></div> {/* Spacing for sticky footer */}
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 px-6 pb-8 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <div className="flex gap-4">
          <div className="flex items-center bg-gray-100 rounded-xl px-2">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-12 flex items-center justify-center text-gray-600 hover:text-gray-900"
            >
              <Minus size={18} />
            </button>
            <span className="w-8 text-center font-bold text-gray-900">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-12 flex items-center justify-center text-gray-600 hover:text-gray-900"
            >
              <Plus size={18} />
            </button>
          </div>
          
          <button className="flex-1 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-95 transition-all shadow-lg">
            <ShoppingBag size={20} />
            Add to Cart - {new Intl.NumberFormat('vi-VN').format(kit.price * quantity)}₫
          </button>
        </div>
      </div>
    </div>
  );
};

export default KitDetails;
