import { useState, useEffect } from 'react';

// Dynamic Labels for consistency
export const REG_LABELS = {
  STEP_MOBILE: 'Verify Mobile',
  STEP_STORE: 'Store Details',
  STEP_ADDRESS: 'Location',
  STEP_EXTRA: 'Optional Info'
};

export const useRegistrationStore = () => {
  const [regData, setRegData] = useState(() => {
    const saved = localStorage.getItem('dj_reg_draft');
    return saved ? JSON.parse(saved) : {
      currentStep: 'mobile',
      primaryMobile: { number: '', verified: false },
      store: { name: '', photo: null, email: '', website: '' },
      address: { lat: null, lng: null, text: '', verified: false },
      assistant: { name: '', mobile: '', verified: false }
    };
  });

  useEffect(() => {
    localStorage.setItem('dj_reg_draft', JSON.stringify(regData));
  }, [regData]);

  const updateSection = (section, data) => {
    setRegData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const setStep = (step) => setRegData(prev => ({ ...prev, currentStep: step }));

  return { regData, updateSection, setStep, labels: REG_LABELS };
};