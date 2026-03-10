import React from 'react';

const Header = ({ user, lang, toggleLang }) => {
  return (
    <header className="w-full bg-white shadow-sm">
      {/* Slim Brand Gradient Strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-green-500 via-orange-500 to-orange-600"></div>
      
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* DJ Monogram Logo */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-orange-500 flex items-center justify-center shadow-sm">
            <span className="text-white font-black text-xl italic tracking-tighter">DJ</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black text-gray-800 tracking-tight leading-none">DEAL JOSH</span>
            <span className="text-[10px] font-bold text-orange-600 tracking-widest uppercase">Bemisaal</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={toggleLang} className="text-xs font-bold px-2 py-1 border rounded text-gray-600 hover:bg-gray-50">
            {lang === 'en' ? 'हिन्दी' : 'EN'}
          </button>
          {user && <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">{user.name[0]}</div>}
        </div>
      </div>
    </header>
  );
};

export default Header;