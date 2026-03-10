import React from 'react';
import { useRegistrationStore } from './hooks/useRegistrationStore';
import SectionProgress from './components/SectionProgress';
import MobileAuth from './sections/MobileAuth';

const AuthShell = ({ onLoginSuccess }) => {
  const { regData, updateSection, setStep, labels } = useRegistrationStore();

  const handleMobileComplete = (data) => {
    updateSection('primaryMobile', data);
    setStep('store'); // Automatically move to next section
  };

  return (
    <div className="flex flex-col w-full min-h-[500px] animate-in fade-in duration-500">
      {/* 🧭 Navigation Progress Bar */}
      <SectionProgress 
        active={regData.currentStep} 
        onNavigate={setStep} 
        regData={regData} 
      />
      
      {/* ⚡ Dynamic Section Rendering */}
      <div className="p-6">
        {regData.currentStep === 'mobile' && (
          <MobileAuth 
            regData={regData} 
            onComplete={handleMobileComplete} 
          />
        )}

        {regData.currentStep === 'store' && (
          <div className="text-center py-20 space-y-4">
            <h3 className="text-gray-800 font-bold">Step 2: Store Details</h3>
            <p className="text-sm text-gray-400 italic">Up Next: Store Name & Pictures...</p>
            <button 
              onClick={() => setStep('mobile')}
              className="text-orange-500 text-xs font-bold uppercase"
            >
              ← Back to Mobile
            </button>
          </div>
        )}
        
        {/* We will add AddressMap here next */}
      </div>
    </div>
  );
};

export default AuthShell;