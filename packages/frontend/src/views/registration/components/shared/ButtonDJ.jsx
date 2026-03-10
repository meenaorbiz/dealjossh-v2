import React from 'react';

const ButtonDJ = ({ 
  children, // Use children instead of just 'label'
  label,    // Keep label for backward compatibility
  onClick, 
  loading = false, 
  disabled = false, 
  icon = null,
  type = "button",
  variant = "primary" // Add variants for 'secondary' (black) buttons
}) => {
  const isPrimary = variant === "primary";
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`w-full py-5 rounded-3xl font-black text-white transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95 
        ${isPrimary ? 'bg-orange-500 shadow-orange-200' : 'bg-gray-900 shadow-gray-200'}
        ${(disabled || loading) ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:scale-[1.02]'}
      `}
    >
      {loading ? (
        <span className="animate-spin text-2xl">🌀</span>
      ) : (
        <>
          {icon && <span>{icon}</span>}
          {/* Display children OR label if children isn't provided */}
          {children || label}
        </>
      )}
    </button>
  );
};

export default ButtonDJ;