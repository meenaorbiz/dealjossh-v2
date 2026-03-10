import React, { useState, useEffect } from 'react';
import { Smartphone, Timer } from 'lucide-react';
import ButtonDJ from '../components/shared/ButtonDJ';

const MobileAuth = ({ onComplete, regData }) => {
  const [mobile, setMobile] = useState(regData.primaryMobile.number || '');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);

  // ⏱️ Timer logic for resending OTP
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleRequestOtp = async () => {
    if (mobile.length !== 10) return;
    setLoading(true);
    
    try {
      // 🎯 THE DIRECT HIT: Explicitly swapping the port to 8080
     // const apiBase = window.location.origin.replace('9000', '8080').replace('5173', '8080');
     const apiBase = "http://localhost:8080"; 
     const targetUrl = `${apiBase}/api/v1/auth/check?mobile=${mobile}`;
      
      console.log("🚀 FINAL ATTEMPT TO:", targetUrl);

      const res = await fetch(targetUrl, {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      });
      
      // If we get HTML (the SyntaxError culprit), it means we're still hit with a redirect
      const contentType = res.headers.get("content-type");
      if (!res.ok || (contentType && contentType.includes("text/html"))) {
        throw new Error("STILL_BLOCKED");
      }

      const data = await res.json();
      console.log("✅ SUCCESS:", data);
      
      setShowOtp(true);
      setTimer(30);
    } catch (err) {
      console.error("❌ ERROR:", err);
      alert("Almost there! Click the 8080 port link in the bottom-right notification one more time to make sure it's active.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = () => {
    // 🔒 Dev Bypass: 123456
    if (otp === '123456') { 
      onComplete({ number: mobile, verified: true });
    } else {
      alert("Invalid OTP. Use 123456 for testing.");
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* Icon & Heading */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto text-orange-600 shadow-sm border border-orange-200">
          <Smartphone size={32} />
        </div>
        <h3 className="text-xl font-black text-gray-800 tracking-tight">Verify Mobile</h3>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Step 1: Ownership Check</p>
      </div>

      {!showOtp ? (
        /* PHASE 1: MOBILE INPUT */
        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r pr-3 border-gray-200">
              <span className="text-xl">🇮🇳</span>
              <span className="font-black text-gray-800 text-lg">+91</span>
            </div>
            <input 
              type="tel" 
              maxLength="10" 
              placeholder="98765 43210"
              className="w-full pl-28 pr-4 py-5 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-3xl text-2xl font-black transition-all outline-none shadow-sm"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          
          <ButtonDJ 
            onClick={handleRequestOtp} 
            disabled={mobile.length !== 10} 
            loading={loading}
          >
            SEND OTP CODE
          </ButtonDJ>
        </div>
      ) : (
        /* PHASE 2: OTP INPUT */
        <div className="space-y-6">
          <div className="space-y-2 text-center">
            <input 
              type="text" 
              maxLength="6" 
              placeholder="000000"
              className="w-full p-5 bg-orange-50 border-2 border-orange-500 rounded-3xl text-center text-4xl font-black tracking-[0.4em] outline-none shadow-inner text-orange-600 focus:bg-white transition-colors"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Testing? Enter 123456</p>
          </div>
          
          <ButtonDJ 
            onClick={handleVerify} 
            variant="secondary"
          >
            VERIFY & PROCEED
          </ButtonDJ>

          <div className="flex justify-between items-center px-4">
            <button 
              onClick={() => setShowOtp(false)} 
              className="text-[10px] font-black text-gray-400 uppercase tracking-tighter underline"
            >
              Wrong Number?
            </button>
            {timer > 0 ? (
              <span className="text-[10px] font-black text-gray-500 uppercase flex items-center gap-1.5">
                <Timer size={14} className="text-orange-500"/> {timer}s
              </span>
            ) : (
              <button 
                onClick={handleRequestOtp} 
                className="text-[10px] font-black text-orange-600 uppercase tracking-tighter"
              >
                Resend OTP
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileAuth;