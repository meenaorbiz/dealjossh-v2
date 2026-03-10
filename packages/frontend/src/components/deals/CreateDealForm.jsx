import React, { useState } from 'react';
import { Sparkles, Camera, Clock, Zap, Loader2, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';

import DealSpecifics from './sections/DealSpecifics';
import { fetchAiSuggestion, validateDealData } from './sections/DealLogic';
import FlyerModal from './FlyerModal';

const CreateDealForm = ({ merchantId }) => {
  const [dealType, setDealType] = useState('discount');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [showFlyer, setShowFlyer] = useState(false);
  const [resultData, setResultData] = useState({ qr: '', description: '' });

  const [form, setForm] = useState({
    productName: '',
    description: '',
    image: null,
    imagePreview: null,
    startDate: '',
    startTime: '09:00',
    endDate: '',
    endTime: '21:00',
    specifics: {}
  });

  // 🛠️ CLOUD-SAFE URL 
  const getApiUrl = () => {
    const origin = window.location.origin;
    // Specifically targets the workstation port swap
    return origin.includes('9000') ? origin.replace('9000', '8080') : origin;
  };

  const handleAiMagic = async () => {
    if (!form.productName) return;
    setIsAiLoading(true);
    const suggestion = await fetchAiSuggestion(form.productName, dealType);
    setForm(prev => ({ ...prev, description: suggestion }));
    setIsAiLoading(false);
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    const check = validateDealData(form, dealType);
    if (!check.valid) {
        console.error("Validation Failed:", check.msg);
        return;
    }

    setIsPublishing(true);
    const API_URL = getApiUrl();

    try {
      const formData = new FormData();
      formData.append('productName', form.productName);
      formData.append('description', form.description);
      formData.append('type', dealType);
      formData.append('merchantId', merchantId);
      formData.append('specifics', JSON.stringify(form.specifics));
      formData.append('start_time', `${form.startDate}T${form.startTime}:00Z`);
      formData.append('end_time', `${form.endDate}T${form.endTime}:00Z`);
      if (form.image) formData.append('image', form.image);

      const response = await fetch(`${API_URL}/api/v1/merchant/deal/create`, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        setResultData({ qr: result.qr_code, description: result.description || form.description });
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        setShowFlyer(true);
      }
    } catch (error) {
      console.error("Publish Error:", error);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="relative w-full max-w-lg mx-auto pb-10">
      <form onSubmit={handlePublish} className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
        
        {/* TOP: DEAL TYPE & DYNAMIC FIELDS */}
        <div className="p-6 bg-gradient-to-b from-orange-50/50 to-white border-b border-gray-100">
          <div className="flex bg-gray-200/50 p-1 rounded-2xl mb-6">
            {['discount', 'bogo', 'cashback'].map((t) => (
              <button key={t} type="button" onClick={() => setDealType(t)}
                className={`flex-1 py-2 px-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  dealType === t ? 'bg-white text-orange-600 shadow-md' : 'text-gray-400'
                }`}>
                {t}
              </button>
            ))}
          </div>
          <div className="bg-white p-4 rounded-3xl border border-orange-100 shadow-inner">
            <DealSpecifics type={dealType} value={form.specifics} onChange={(val) => setForm(f => ({...f, specifics: val}))} />
          </div>
        </div>

        {/* MIDDLE: PRODUCT & AI */}
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Product Name</label>
            <div className="relative">
              <input type="text" className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-orange-500 outline-none font-bold"
                value={form.productName} onChange={(e) => setForm({...form, productName: e.target.value})} placeholder="What are you selling?" />
              <button type="button" onClick={handleAiMagic} disabled={isAiLoading}
                className="absolute right-2 top-2 h-10 px-4 bg-orange-500 text-white rounded-xl shadow-lg flex items-center gap-2 hover:bg-orange-600 active:scale-95 transition-all">
                {isAiLoading ? <Loader2 className="animate-spin" size={16} /> : <><Sparkles size={16} /><span className="text-[10px] font-black uppercase tracking-wider">Magic</span></>}
              </button>
            </div>
          </div>

          <textarea className="w-full p-4 bg-gray-50 rounded-2xl border-none italic text-sm text-gray-600" rows="2"
            value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} placeholder="AI description will appear here..." />

          {/* PHOTO & TIMERS */}
          <div className="grid grid-cols-2 gap-4">
            <label className="aspect-square bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer overflow-hidden relative">
                {form.imagePreview ? <img src={form.imagePreview} className="w-full h-full object-cover" /> : <><Camera size={24} className="text-gray-300"/><span className="text-[9px] font-bold text-gray-400 mt-2">SNAP PHOTO</span></>}
                <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => {
                    const file = e.target.files[0];
                    if(file) setForm({...form, image: file, imagePreview: URL.createObjectURL(file)});
                }} />
            </label>

            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-2xl space-y-1">
                <div className="flex items-center gap-2 text-[9px] font-black text-gray-400 uppercase"><Calendar size={10}/> Starts</div>
                <input type="date" className="bg-transparent w-full text-xs font-bold outline-none" onChange={(e) => setForm({...form, startDate: e.target.value})} />
                <input type="time" className="bg-transparent w-full text-xs font-bold border-t border-gray-200 pt-1 mt-1 outline-none" value={form.startTime} onChange={(e) => setForm({...form, startTime: e.target.value})} />
              </div>
              <div className="p-3 bg-gray-50 rounded-2xl space-y-1">
                <div className="flex items-center gap-2 text-[9px] font-black text-gray-400 uppercase"><Clock size={10}/> Ends</div>
                <input type="date" className="bg-transparent w-full text-xs font-bold outline-none" onChange={(e) => setForm({...form, endDate: e.target.value})} />
                <input type="time" className="bg-transparent w-full text-xs font-bold border-t border-gray-200 pt-1 mt-1 outline-none" value={form.endTime} onChange={(e) => setForm({...form, endTime: e.target.value})} />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 pt-0">
          <button type="submit" disabled={isPublishing}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50">
            {isPublishing ? <Loader2 className="animate-spin" /> : <><Zap size={18} fill="currentColor" /> CREATE FLYER</>}
          </button>
        </div>
      </form>
      <FlyerModal isOpen={showFlyer} onClose={() => setShowFlyer(false)} dealData={{...form, description: resultData.description}} qrCode={resultData.qr} />
    </div>
  );
};

export default CreateDealForm;