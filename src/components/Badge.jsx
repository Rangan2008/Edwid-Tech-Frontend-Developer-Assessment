import React from 'react';

/**
 * Badge Component for status display
 */
const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 shadow-sm',
    success: 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-800 shadow-emerald-200',
    warning: 'bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-800 shadow-amber-200',
    danger: 'bg-gradient-to-r from-red-100 to-pink-100 text-red-800 shadow-red-200',
    info: 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 shadow-blue-200'
  };

  return (
    <span className={`px-3.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 shadow-md transition-all duration-300 hover:scale-105 ${variants[variant]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60 animate-pulse"></span>
      {children}
    </span>
  );
};

export default Badge;
