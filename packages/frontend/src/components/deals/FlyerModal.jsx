import React, { useEffect } from 'react';
import { Share2, Download, X, Store, Zap } from 'lucide-react';

const FlyerModal = ({ isOpen, onClose, dealData, qrCode }) => {
  if (!isOpen) return null;

  // Function to handle "Share to WhatsApp"
  const handleShare = () => {
    const text = `🔥 ${dealData.description}\n\nScan this QR code or visit DealJosh to grab this deal!`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
      
      {/* Container */}
      <div className="relative bg-white rounded-[48px] w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500">
        
        {/* Close Icon */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-gray-100/80 backdrop-blur-md rounded-full hover:bg-white transition-colors z-50"
        >
          <X size={20} className="text-gray-600" />
        </button>

        {/* 1. FLYER CONTENT (The part the user screenshots) */}
        <div className="flex flex-col items-center text-center p-8 pb-10 space-y-6">
          
          {/* Branded Header */}
          <div className="flex items-center gap-2 px-4 py-1.5 bg-orange-50 rounded-full border border-orange-100">
            <Zap size={14} className="text-orange-500 fill-orange-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-orange-600">
              Live on DealJosh
            </span>
          </div>

          {/* Product Name */}
          <h2 className="text-3xl font-black text-gray-900 leading-tight">
            {dealData.productName}
          </h2>

          {/* Product Image Preview */}
          <div className="relative w-full aspect-square rounded-[32px] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-100">
            {dealData.imagePreview ? (
              <img 
                src={dealData.imagePreview} 
                alt="Product" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                <Store size={48} className="text-gray-200" />
              </div>
            )}
          </div>

          {/* AI-Generated Punchy Phrase (Requirement 4) */}
          <div className="px-2">
            <p className="text-lg font-bold text-gray-700 leading-relaxed italic">
              "{dealData.description}"
            </p>
          </div>

          {/* QR Code Section (Requirement 9) */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-orange-500 to-green-500 rounded-[40px] opacity-10 blur-xl group-hover:opacity-20 transition-opacity" />
            <div className="relative bg-white p-4 rounded-[36px] shadow-xl border border-gray-100">
              <img 
                src={qrCode} 
                alt="Deal QR Code" 
                className="w-36 h-36"
              />
            </div>
          </div>

          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
            Scan to Claim Deal
          </p>
        </div>

        {/* 2. ACTION BUTTONS (Point 10) */}
        <div className="p-6 bg-gray-50/80 backdrop-blur-sm border-t border-gray-100 flex gap-4">
          <button 
            onClick={handleShare}
            className="flex-1 bg-[#25D366] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-green-100 active:scale-95 transition-transform"
          >
            <Share2 size={18} /> WhatsApp
          </button>
          
          <button 
            onClick={() => window.print()} // Simple download/print fallback
            className="flex-1 bg-gray-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-gray-200 active:scale-95 transition-transform"
          >
            <Download size={18} /> Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default FlyerModal;