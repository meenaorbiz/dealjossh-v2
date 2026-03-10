import React from 'react';

const RecurringPicker = ({ selectedDays, onToggleDay, config = 'weekly' }) => {
  const days = [
    { key: 'Sun', label: 'S' },
    { key: 'Mon', label: 'M' },
    { key: 'Tue', label: 'T' },
    { key: 'Wed', label: 'W' },
    { key: 'Thu', label: 'T' },
    { key: 'Fri', label: 'F' },
    { key: 'Sat', label: 'S' },
  ];

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-500">
      <div className="flex justify-between items-center">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
          6. Recurring Schedule
        </label>
        <span className="text-[9px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase">
          {config}
        </span>
      </div>

      <div className="flex justify-between gap-1">
        {days.map((day) => {
          const isActive = selectedDays.includes(day.key);
          return (
            <button
              key={day.key}
              type="button"
              onClick={() => onToggleDay(day.key)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 ${
                isActive
                  ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-100 scale-110'
                  : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'
              }`}
            >
              {day.label}
            </button>
          );
        })}
      </div>

      <div className="bg-blue-50/50 p-3 rounded-2xl border border-blue-100/50">
        <p className="text-[10px] text-blue-600 font-medium leading-relaxed">
          💡 <span className="font-bold">Pro-Tip:</span> Selecting specific days ensures your deal only 
          goes live when your shop is most active. 
          {selectedDays.length > 0 ? ` (Active on: ${selectedDays.join(', ')})` : ''}
        </p>
      </div>
    </div>
  );
};

export default RecurringPicker;