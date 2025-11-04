'use client';

export default function GameCard({ children, className = '', hover = true }) {
  return (
    <div
      className={`
        bg-gradient-to-br from-white to-gray-100 
        rounded-xl shadow-lg p-6 
        border-2 border-gray-200
        ${hover ? 'hover:shadow-2xl hover:scale-105' : ''}
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
}


