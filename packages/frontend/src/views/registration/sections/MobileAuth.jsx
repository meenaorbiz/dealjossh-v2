import React, { useState, useEffect } from 'react';
import { Smartphone, Timer } from 'lucide-react';
import ButtonDJ from '../components/shared/ButtonDJ';

const MobileAuth = ({ onComplete, regData }) => {
  const [mobile, setMobile] = useState(regData.primaryMobile.number || '');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);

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
      // 🎯 THE LOCAL TRUTH: Direct hit to your Go server on port 8080
      const targetUrl = `http://localhost:8080/api/v1/auth/check?mobile=${mobile}`;
      
      console.log("🚀 Local Request to:", targetUrl);

      const res = await fetch(targetUrl);
      
      if (!res.ok) throw new Error("BACKEND_ERROR");

      const data = await res.json();
      setShowOtp(true);
      setTimer(30);
    } catch (err) {
      console.error("❌ Connection Error:", err);
      alert("Backend not found! Ensure 'go run main.go' is running in your terminal on port 8080.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = () => {
    if (otp === '123456') { 
      onComplete({ number: mobile, verified: true });
    } else {
      alert("Invalid OTP. Use 123456.");
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto text-orange-600 shadow-sm border border-orange-200">
          <Smartphone size={32} />
        </div>
        <h3 className="text-xl font-black text-gray-800 tracking-tight">Verify Mobile</h3>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Local Mode Active</p>
      </div>

      {!showOtp ? (
        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r pr-3 border-gray-200">
              <span className="text-xl">🇮🇳</span>
              <span className="font-black text-gray-800 text-lg">+91</span>
            </div>
            <input 
              type="tel" maxLength="10" placeholder="98765 43210"
              className="w-full pl-28 pr-4 py-5 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-3xl text-2xl font-black transition-all outline-none"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <ButtonDJ onClick={handleRequestOtp} disabled={mobile.length !== 10} loading={loading}>
            SEND OTP CODE
          </ButtonDJ>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-2 text-center">
            <input 
              type="text" maxLength="6" placeholder="000000"
              className="w-full p-5 bg-orange-50 border-2 border-orange-500 rounded-3xl text-center text-4xl font-black tracking-[0.4em] outline-none text-orange-600"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <ButtonDJ onClick={handleVerify} variant="secondary">
            VERIFY & PROCEED
          </ButtonDJ>
        </div>
      )}
    </div>
  );
};

export default MobileAuth;