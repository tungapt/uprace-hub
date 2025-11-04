'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import GameCard from './components/GameCard';

export default function Home() {
  const [stats, setStats] = useState({
    totalParticipants: 0,
    totalKm: 0,
    totalRuns: 0,
    activeUsers: 0,
  });

  useEffect(() => {
    // Fetch stats from API
    fetch('/api/data/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error('Error fetching stats:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
            🏃 UPRACE HUB
          </h1>
          <p className="text-2xl text-gray-700 mb-8">
            Sự kiện chạy bộ nội bộ công ty - Game hóa cuộc sống vận động
          </p>
          <Link
            href="/leaderboard"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xl rounded-xl shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
          >
            🎮 Bắt đầu ngay!
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <GameCard className="bg-gradient-to-br from-blue-500 to-blue-700 text-white">
            <div className="text-center">
              <div className="text-5xl mb-4">👥</div>
              <div className="text-4xl font-bold mb-2">{stats.totalParticipants}</div>
              <div className="text-lg">Người tham gia</div>
            </div>
          </GameCard>

          <GameCard className="bg-gradient-to-br from-green-500 to-green-700 text-white">
            <div className="text-center">
              <div className="text-5xl mb-4">📏</div>
              <div className="text-4xl font-bold mb-2">{stats.totalKm.toFixed(1)}</div>
              <div className="text-lg">Tổng km</div>
            </div>
          </GameCard>

          <GameCard className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white">
            <div className="text-center">
              <div className="text-5xl mb-4">🏃</div>
              <div className="text-4xl font-bold mb-2">{stats.totalRuns}</div>
              <div className="text-lg">Lần chạy</div>
            </div>
          </GameCard>

          <GameCard className="bg-gradient-to-br from-red-500 to-pink-600 text-white">
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <div className="text-4xl font-bold mb-2">{stats.activeUsers}</div>
              <div className="text-lg">Người hoạt động</div>
            </div>
          </GameCard>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/leaderboard">
            <GameCard className="hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 hover:text-white cursor-pointer h-full">
              <div className="text-center">
                <div className="text-6xl mb-4">🏆</div>
                <h3 className="text-2xl font-bold mb-2">Bảng xếp hạng</h3>
                <p className="text-gray-600">Xem ai đang dẫn đầu cuộc đua!</p>
              </div>
            </GameCard>
          </Link>

          <Link href="/competition">
            <GameCard className="hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 hover:text-white cursor-pointer h-full">
              <div className="text-center">
                <div className="text-6xl mb-4">⚔️</div>
                <h3 className="text-2xl font-bold mb-2">So tài</h3>
                <p className="text-gray-600">Nhập kết quả thi đấu của bạn!</p>
              </div>
            </GameCard>
          </Link>

          <Link href="/gallery">
            <GameCard className="hover:bg-gradient-to-br hover:from-green-500 hover:to-emerald-500 hover:text-white cursor-pointer h-full">
              <div className="text-center">
                <div className="text-6xl mb-4">📸</div>
                <h3 className="text-2xl font-bold mb-2">Thư viện ảnh</h3>
                <p className="text-gray-600">Xem những khoảnh khắc đáng nhớ!</p>
              </div>
            </GameCard>
          </Link>
        </div>
      </section>
    </div>
  );
}
