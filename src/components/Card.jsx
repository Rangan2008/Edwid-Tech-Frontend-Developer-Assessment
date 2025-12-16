import React from 'react';

/**
 * Reusable Card Component
 */
const Card = ({
  children,
  className = '',
  hover = false,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-2xl shadow-xl p-6 border border-white/30 transition-all duration-300 animate-slide-in ${
        hover ? 'hover-lift cursor-pointer hover:shadow-2xl hover:border-purple-300/50' : ''
      } ${className}`}
      style={{
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {children}
    </div>
  );
};

export default Card;
