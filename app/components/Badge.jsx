'use client';

export default function Badge({ badge, size = 'md' }) {
  const sizeClasses = {
    sm: 'text-sm px-2 py-1',
    md: 'text-base px-3 py-2',
    lg: 'text-lg px-4 py-3',
  };

  return (
    <div
      className={`
        inline-flex items-center space-x-2
        rounded-full font-bold
        ${sizeClasses[size]}
        bg-gradient-to-r ${badge.color || 'from-yellow-400 to-orange-500'}
        text-white shadow-lg
        hover:scale-110 transition-transform duration-300
        animate-pulse
      `}
      title={badge.description}
    >
      <span className="text-xl">{badge.icon || '🏅'}</span>
      <span>{badge.name}</span>
    </div>
  );
}


