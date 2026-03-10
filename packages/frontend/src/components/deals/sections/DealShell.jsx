import React from 'react';

/**
 * DealShell Component (Point 2, 3, 4, 5)
 * Handles the "Common" fields that every deal requires.
 */
export const DealCommonFields = ({ data, onChange, onAiMagic, isAiLoading }) => {
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a local preview URL
      onChange('imagePreview', URL.createObjectURL(file));
      // Store the actual file for the Go Backend
      onChange('imageFile', file);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 2 & 3. PRODUCT NAME & PICTURE */}
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
            2. Product Name
          </label>
          <input 
            type="text" 
            value={data.productName}
            onChange={(e) => onChange('productName', e.target.value)}
            placeholder="e.g. Designer Saree"
            className="w-full mt-2 p-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-orange-400 font-medium text-gray-700 shadow-sm transition-all"
          />
        </div>
        
        <div className="w-24">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center block">
            3. Photo
          </label>
          <label className="relative mt-2 w-24 h-20 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center bg-white cursor-pointer hover:border-orange-300 transition-colors overflow-hidden shadow-sm">
            {data.imagePreview ? (
              <img src={data.imagePreview} className="w-full h-full object-cover animate-in fade-in zoom-in duration-300" alt="preview" />
            ) : (
              <span className="text-2xl grayscale opacity-40">📷</span>
            )}
            <input 
              type="file" 
              accept="image/*" 
              capture="environment" 
              className="hidden" 
              onChange={handleFileChange} 
            />
          </label>
        </div>
      </div>

      {/* 4. AI DESCRIPTION / PUNCHLINE */}
      <div>
        <div className="flex justify-between items-center mb-2 px-1">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            4. Catchy Phrase (AI)
          </label>
          <button 
            type="button"
            onClick={onAiMagic}
            disabled={isAiLoading}
            className={`text-[10px] font-bold px-3 py-1 rounded-full border transition-all ${
              isAiLoading 
                ? 'bg-gray-100 text-gray-400 border-transparent' 
                : 'bg-white border-orange-200 text-orange-600 hover:bg-orange-50 shadow-sm active:scale-95'
            }`}
          >
            {isAiLoading ? '🪄 Writing...' : '🪄 Magic Suggest'}
          </button>
        </div>
        <textarea 
          rows="3"
          value={data.description}
          onChange={(e) => onChange('description', e.target.value)}
          className="w-full p-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-orange-400 text-sm italic text-gray-600 shadow-sm leading-relaxed"
          placeholder="Tip: Use the magic wand to generate a punchy Hindi/English description!"
        />
      </div>

      {/* 5. DEAL VALIDITY (Date & Time Picker) */}
      <div className="pt-2 border-t border-gray-100/50">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-3 block">
          5. Deal Validity (Dates & Times)
        </label>
        
        <div className="grid grid-cols-2 gap-4">
          {/* Start Date & Time */}
          <div className="space-y-2">
            <div className="bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-[9px] font-bold text-gray-400 uppercase ml-1 mb-1">Starts</p>
              <input 
                type="date" 
                value={data.startDate}
                onChange={(e) => onChange('startDate', e.target.value)}
                className="w-full text-xs font-bold text-gray-700 bg-transparent outline-none cursor-pointer"
              />
              <input 
                type="time" 
                value={data.startTime}
                onChange={(e) => onChange('startTime', e.target.value)}
                className="w-full mt-1 text-[10px] text-orange-500 bg-transparent outline-none cursor-pointer border-t border-gray-50 pt-1"
              />
            </div>
          </div>

          {/* End Date & Time */}
          <div className="space-y-2">
            <div className="bg-white p-2 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-[9px] font-bold text-gray-400 uppercase ml-1 mb-1">Ends</p>
              <input 
                type="date" 
                value={data.endDate}
                onChange={(e) => onChange('endDate', e.target.value)}
                className="w-full text-xs font-bold text-gray-700 bg-transparent outline-none cursor-pointer"
              />
              <input 
                type="time" 
                value={data.endTime}
                onChange={(e) => onChange('endTime', e.target.value)}
                className="w-full mt-1 text-[10px] text-red-400 bg-transparent outline-none cursor-pointer border-t border-gray-50 pt-1"
              />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};