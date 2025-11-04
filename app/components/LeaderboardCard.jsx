'use client';

import Link from 'next/link';
import Badge from './Badge';

export default function LeaderboardCard({ user, rank, onClick }) {
  const rankColors = {
    1: 'from-yellow-400 to-yellow-600',
    2: 'from-gray-300 to-gray-500',
    3: 'from-orange-400 to-orange-600',
  };

  const rankEmojis = {
    1: '🥇',
    2: '🥈',
    3: '🥉',
  };

  return (
    <div
      onClick={onClick}
      className={`
        relative bg-gradient-to-r ${rankColors[rank] || 'from-blue-400 to-purple-600'}
        rounded-xl p-6 shadow-2xl
        hover:scale-105 transition-all duration-300
        cursor-pointer border-4 border-white
        ${rank <= 3 ? 'ring-4 ring-yellow-300' : ''}
      `}
    >
      {/* Rank badge */}
      <div className="absolute -top-4 -left-4 bg-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-2xl shadow-lg">
        {rankEmojis[rank] || rank}
      </div>

      <div className="flex items-center space-x-4">
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-4xl shadow-lg border-4 border-white">
          {user.avatar || '👤'}
        </div>

        {/* Info */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white mb-2">{user.name}</h3>
          <div className="grid grid-cols-3 gap-4 text-white">
            <div>
              <div className="text-sm opacity-80">Tổng KM</div>
              <div className="text-xl font-bold">{user.totalKm || 0} km</div>
            </div>
            <div>
              <div className="text-sm opacity-80">Tốc độ</div>
              <div className="text-xl font-bold">{user.avgSpeed || 0} km/h</div>
            </div>
            <div>
              <div className="text-sm opacity-80">Danh hiệu</div>
              <div className="text-xl font-bold">{user.badges?.length || 0}</div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 max-w-xs">
          {user.badges?.slice(0, 3).map((badge, idx) => (
            <Badge key={idx} badge={badge} size="sm" />
          ))}
          {user.badges?.length > 3 && (
            <div className="text-white font-bold">+{user.badges.length - 3}</div>
          )}
        </div>
      </div>
    </div>
  );
}


