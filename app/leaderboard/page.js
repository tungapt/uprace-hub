'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import LeaderboardCard from '../components/LeaderboardCard';
import GameCard from '../components/GameCard';

export default function LeaderboardPage() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState({
    year: new Date().getFullYear(),
    sortBy: 'totalKm', // totalKm, badges, speed
  });

  useEffect(() => {
    fetchLeaderboard();
  }, [filter]);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(
        `/api/data/leaderboard?year=${filter.year}&sortBy=${filter.sortBy}`
      );
      const data = await response.json();
      setUsers(data.users || []);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  const handleUserClick = (userId) => {
    router.push(`/profile/${userId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🏆 Bảng xếp hạng
          </h1>
        </div>

        {/* Filters */}
        <GameCard className="mb-8">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Năm</label>
              <select
                value={filter.year}
                onChange={(e) => setFilter({ ...filter, year: parseInt(e.target.value) })}
                className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              >
                {[2023, 2024, 2025, 2026].map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Sắp xếp theo</label>
              <select
                value={filter.sortBy}
                onChange={(e) => setFilter({ ...filter, sortBy: e.target.value })}
                className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              >
                <option value="totalKm">Tổng km</option>
                <option value="badges">Số danh hiệu</option>
                <option value="speed">Tốc độ</option>
              </select>
            </div>
          </div>
        </GameCard>

        {/* Leaderboard */}
        <div className="space-y-6">
          {users.length > 0 ? (
            users.map((user, idx) => (
              <LeaderboardCard
                key={user.id}
                user={user}
                rank={idx + 1}
                onClick={() => handleUserClick(user.id)}
              />
            ))
          ) : (
            <GameCard>
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🏃</div>
                <p className="text-xl text-gray-600">Chưa có dữ liệu</p>
              </div>
            </GameCard>
          )}
        </div>
      </div>
    </div>
  );
}


