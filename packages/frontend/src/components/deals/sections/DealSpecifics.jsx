import React from 'react';

/**
 * DealSpecifics
 * Dynamically renders input fields based on the selected deal type.
 * Positioned at the top of the CreateDealForm.
 */
const DealSpecifics = ({ type, value, onChange }) => {
  
  // Helper to update specific keys in the object
  const updateValue = (key, val) => {
    onChange({ ...value, [key]: val });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80px]">
      {/* 1. DISCOUNT TYPE */}
      {type === 'discount' && (
        <div className="flex items-center gap-3 animate-in zoom-in-95 duration-300">
          <input
            type="number"
            placeholder="0"
            className="w-20 p-3 text-3xl font-black text-center text-orange-600 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all"
            value={value.percent || ''}
            onChange={(e) => updateValue('percent', e.target.value)}
          />
          <span className="text-2xl font-black text-gray-800 uppercase tracking-tighter">
            % OFF
          </span>
        </div>
      )}

      {/* 2. BOGO TYPE */}
      {type === 'bogo' && (
        <div className="flex items-center gap-4 animate-in zoom-in-95 duration-300">
          <div className="flex flex-col items-center">
             <span className="text-[10px] font-black text-gray-400 mb-1">BUY</span>
             <input
                type="number"
                placeholder="1"
                className="w-16 p-3 text-2xl font-black text-center text-green-600 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-green-500 focus:bg-white outline-none transition-all"
                value={value.buy || ''}
                onChange={(e) => updateValue('buy', e.target.value)}
             />
          </div>
          <span className="text-xl font-black text-gray-300 mt-4">+</span>
          <div className="flex flex-col items-center">
             <span className="text-[10px] font-black text-gray-400 mb-1">GET</span>
             <input
                type="number"
                placeholder="1"
                className="w-16 p-3 text-2xl font-black text-center text-green-600 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-green-500 focus:bg-white outline-none transition-all"
                value={value.get || ''}
                onChange={(e) => updateValue('get', e.target.value)}
             />
          </div>
          <span className="text-lg font-black text-gray-800 mt-4 ml-1 uppercase">Free</span>
        </div>
      )}

      {/* 3. CASHBACK / POINTS TYPE */}
      {type === 'cashback' && (
        <div className="flex items-center gap-3 animate-in zoom-in-95 duration-300">
          <span className="text-xl font-black text-gray-800 uppercase">EARN</span>
          <input
            type="number"
            placeholder="50"
            className="w-24 p-3 text-3xl font-black text-center text-blue-600 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all"
            value={value.points || ''}
            onChange={(e) => updateValue('points', e.target.value)}
          />
          <span className="text-xl font-black text-gray-800 uppercase tracking-tighter">
            POINTS
          </span>
        </div>
      )}
    </div>
  );
};

// 🎯 CRITICAL: This line fixes the SyntaxError you just saw!
export default DealSpecifics;