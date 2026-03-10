import React from 'react';
import { Smartphone, Store, MapPin, CheckCircle2 } from 'lucide-react';

const SectionProgress = ({ active, onNavigate, regData }) => {
  const sections = [
    { id: 'mobile', icon: Smartphone, label: 'Auth', completed: regData.primaryMobile.verified },
    { id: 'store', icon: Store, label: 'Store', completed: !!regData.store.name },
    { id: 'address', icon: MapPin, label: 'Map', completed: regData.address.verified },
  ];

  return (
    <div className="flex justify-around items-center px-4 py-6 bg-gray-50/50 border-b border-gray-100">
      {sections.map((s, idx) => (
        <React.Fragment key={s.id}>
          <button
            onClick={() => onNavigate(s.id)}
            className="flex flex-col items-center gap-1 group relative transition-all"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm ${
              active === s.id ? 'bg-orange-500 text-white shadow-orange-200' : 'bg-white text-gray-300'
            }`}>
              <s.icon size={20} />
              {s.completed && (
                <div className="absolute -top-1 -right-1 bg-green-500 rounded-full border-2 border-white animate-in zoom-in">
                  <CheckCircle2 size={14} className="text-white" />
                </div>
              )}
            </div>
            <span className={`text-[9px] font-black uppercase tracking-tighter ${
              active === s.id ? 'text-orange-600' : 'text-gray-400'
            }`}>{s.label}</span>
          </button>
          {idx < sections.length - 1 && (
            <div className="h-[2px] w-8 bg-gray-100 mt-[-15px]"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default SectionProgress;