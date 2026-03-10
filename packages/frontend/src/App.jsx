import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AuthShell from './views/registration/AuthShell';
import CreateDealForm from './components/deals/CreateDealForm'; 
import MobileLayout from './components/common/MobileLayout';
import './index.css';

function App() {
  // 🚨 TEMP RESET: Clears old session data on load to fix the "Anju" sticky login issue.
  // We will delete these next two lines once you've successfully tested Step 1.
  localStorage.clear(); 
  
  // 1. SESSION PERSISTENCE
  const [merchant, setMerchant] = useState(() => {
    const saved = localStorage.getItem('dj_merchant');
    return saved ? JSON.parse(saved) : null;
  });

  // 🚨 FORCE RESET: Set to false to ensure we start at the Registration screen.
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleAuthSuccess = (merchantData) => {
    setMerchant(merchantData);
    setIsLoggedIn(true);
    localStorage.setItem('dj_merchant', JSON.stringify(merchantData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setMerchant(null);
    localStorage.removeItem('dj_merchant');
  };

  return (
    <Router>
      {/* MobileLayout provides the branded header and PWA container */}
      <MobileLayout showNav={isLoggedIn} merchant={merchant}>
        <div className="w-full h-full p-4">
          {isLoggedIn ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <CreateDealForm merchantId={merchant?.id} />
              <button 
                onClick={handleLogout}
                className="mt-8 w-full py-3 text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-red-500 transition-colors"
              >
                Logout from Store
              </button>
            </div>
          ) : (
            <div className="animate-in fade-in zoom-in-95 duration-500">
              <AuthShell onLoginSuccess={handleAuthSuccess} />
            </div>
          )}
        </div>
      </MobileLayout>
    </Router>
  );
}

export default App;