import React from 'react';
import { Home, PlusSquare, User, CreditCard, Crown } from 'lucide-react';

/**
 * MobileLayout: The Master Frame
 * Provides the PWA safe-area, Brand Header, and Floating Bottom Nav.
 */
const MobileLayout = ({ children, showNav = true, merchant }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start sm:py-8">
      {/* 📱 Mobile-Device Container (Capacitor Look) */}
      <div className="w-full max-w-md bg-white min-h-screen sm:min-h-[844px] flex flex-col shadow-2xl relative overflow-hidden sm:rounded-[40px] border border-gray-100">
        
        {/* 1. BRAND HEADER (Sticky) */}
        <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-gray-100 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-200">
              <span className="text-white font-black text-xs italic">DJ</span>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tighter text-gray-900 leading-none">
                DEAL<span className="text-orange-500">JOSH</span>
              </h1>
              <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Partner</p>
            </div>
          </div>

          {merchant && (
            <div className="flex items-center gap-2 animate-in slide-in-from-right-4">
              {merchant.isPremium && (
                <div className="bg-yellow-100 p-1.5 rounded-lg border border-yellow-200">
                  <Crown size={14} className="text-yellow-600" />
                </div>
              )}
              <div className="text-right">
                <p className="text-[9px] font-black text-orange-500 uppercase tracking-widest leading-none mb-1">Active</p>
                <p className="text-xs font-bold text-gray-800 truncate max-w-[90px]">{merchant.name || 'Store'}</p>
              </div>
            </div>
          )}
        </header>

        {/* 2. DYNAMIC CONTENT AREA */}
        <main className="flex-grow overflow-y-auto overflow-x-hidden">
          {children}
        </main>

        {/* 3. FLOATING BOTTOM NAVIGATION (Requirement 5/8) */}
        {showNav && (
          <div className="absolute bottom-6 left-0 right-0 px-6 pointer-events-none">
            <nav className="bg-black/90 backdrop-blur-xl rounded-[24px] p-2 flex justify-around items-center shadow-2xl border border-white/10 pointer-events-auto">
              <NavIcon icon={Home} label="Home" active />
              <NavIcon icon={PlusSquare} label="Post" />
              <NavIcon icon={CreditCard} label="Pay" />
              <NavIcon icon={User} label="Profile" />
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * NavIcon Component for Bottom Navigation
 */
const NavIcon = ({ icon: Icon, label, active = false }) => (
  <button className={`flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${
    active ? 'text-orange-500 scale-110' : 'text-gray-500 hover:text-white'
  }`}>
    <Icon size={20} strokeWidth={active ? 3 : 2} />
    <span className="text-[8px] font-black mt-1 uppercase tracking-tighter">{label}</span>
  </button>
);

export default MobileLayout;