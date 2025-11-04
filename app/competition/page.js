'use client';

import { useState, useEffect } from 'react';
import GameCard from '../components/GameCard';

export default function CompetitionPage() {
  const [formData, setFormData] = useState({
    participantName: '',
    km: '',
    time: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [badge, setBadge] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecentResults();
  }, []);

  const fetchRecentResults = async () => {
    try {
      const response = await fetch('/api/data/competition/recent');
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Error fetching results:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/data/competition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setBadge(data.suggestedBadge);
        setFormData({
          participantName: '',
          km: '',
          time: '',
          date: new Date().toISOString().split('T')[0],
        });
        fetchRecentResults();
      }
    } catch (error) {
      console.error('Error submitting competition:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ⚔️ So tài
          </h1>
          <p className="text-xl text-gray-700">Nhập kết quả thi đấu của bạn</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <GameCard>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">📝 Nhập kết quả</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Tên người tham gia
                </label>
                <input
                  type="text"
                  value={formData.participantName}
                  onChange={(e) => setFormData({ ...formData, participantName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Quãng đường (km)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.km}
                  onChange={(e) => setFormData({ ...formData, km: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Thời gian (phút)</label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Ngày</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:scale-105 transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Đang xử lý...' : '🚀 Gửi kết quả'}
              </button>
            </form>

            {badge && (
              <div className="mt-6 p-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg text-center">
                <div className="text-4xl mb-2">🎉</div>
                <p className="font-bold text-white">Bạn đã đạt được danh hiệu!</p>
                <div className="mt-2 text-white">{badge.name}</div>
              </div>
            )}
          </GameCard>

          {/* Recent Results */}
          <GameCard>
            <h2 className="text-2xl font-bold mb-6 text-gray-800">📊 Kết quả gần đây</h2>
            {results.length > 0 ? (
              <div className="space-y-4">
                {results.map((result, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-lg">{result.participantName}</div>
                        <div className="text-sm text-gray-600">
                          {result.km} km trong {result.time} phút
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">
                          {(result.km / (result.time / 60)).toFixed(2)} km/h
                        </div>
                        <div className="text-sm text-gray-600">
                          {new Date(result.date).toLocaleDateString('vi-VN')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">Chưa có kết quả nào</p>
            )}
          </GameCard>
        </div>
      </div>
    </div>
  );
}


