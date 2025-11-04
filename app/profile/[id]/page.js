'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import GameCard from '../../../components/GameCard';
import Badge from '../../../components/Badge';

export default function ProfilePage() {
  const params = useParams();
  const userId = params.id;
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/data/profile/${userId}`);
      const data = await response.json();
      setUser(data.user);
      setStats(data.stats);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setLoading(false);
    }
  };

  const handleUpdate = async (updatedData) => {
    try {
      const response = await fetch(`/api/data/profile/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 flex items-center justify-center">
        <div className="text-4xl">⏳ Đang tải...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 flex items-center justify-center">
        <div className="text-4xl">❌ Không tìm thấy người dùng</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <GameCard className="mb-8">
          <div className="flex items-center space-x-6">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-6xl border-4 border-white shadow-xl">
              {user.avatar || '👤'}
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{user.name}</h1>
              <p className="text-lg text-gray-600 mb-4">{user.email}</p>
              {user.employeeId && (
                <p className="text-sm text-gray-500">Mã nhân viên: {user.employeeId}</p>
              )}
            </div>
          </div>
        </GameCard>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <GameCard className="bg-gradient-to-br from-blue-500 to-blue-700 text-white">
              <div className="text-center">
                <div className="text-4xl mb-2">📏</div>
                <div className="text-3xl font-bold mb-2">{stats.totalKm.toFixed(1)}</div>
                <div className="text-lg">Tổng km</div>
              </div>
            </GameCard>

            <GameCard className="bg-gradient-to-br from-green-500 to-green-700 text-white">
              <div className="text-center">
                <div className="text-4xl mb-2">⚡</div>
                <div className="text-3xl font-bold mb-2">{stats.avgSpeed}</div>
                <div className="text-lg">Tốc độ (km/h)</div>
              </div>
            </GameCard>

            <GameCard className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white">
              <div className="text-center">
                <div className="text-4xl mb-2">🏃</div>
                <div className="text-3xl font-bold mb-2">{stats.totalRuns}</div>
                <div className="text-lg">Lần chạy</div>
              </div>
            </GameCard>
          </div>
        )}

        {/* Badges */}
        <GameCard>
          <h2 className="text-3xl font-bold mb-6 text-gray-800">🏅 Danh hiệu đã đạt</h2>
          {user.badges && user.badges.length > 0 ? (
            <div className="flex flex-wrap gap-4">
              {user.badges.map((badge, idx) => (
                <Badge key={idx} badge={badge} size="lg" />
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Chưa có danh hiệu nào</p>
          )}
        </GameCard>
      </div>
    </div>
  );
}


