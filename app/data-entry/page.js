'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GameCard from '../components/GameCard';

export default function DataEntryPage() {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    // Check if user is admin
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user && data.user.role === 'admin') {
          setIsAuthorized(true);
        } else {
          router.push('/');
        }
        setAuthLoading(false);
      })
      .catch(err => {
        console.error('Error checking auth:', err);
        router.push('/login');
        setAuthLoading(false);
      });
  }, [router]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 flex items-center justify-center">
        <div className="text-4xl">⏳ Đang kiểm tra quyền truy cập...</div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Vui lòng chọn file Excel');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('year', year.toString());

    try {
      const response = await fetch('/api/data/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setResult({
          success: true,
          message: `Đã import ${data.count} bản ghi thành công!`,
          stats: data.stats,
        });
        setFile(null);
      } else {
        setResult({
          success: false,
          message: data.message || 'Có lỗi xảy ra khi import dữ liệu',
        });
      }
    } catch (error) {
      setResult({
        success: false,
        message: 'Có lỗi xảy ra. Vui lòng thử lại.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 py-16 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            📊 Nhập dữ liệu chạy bộ
          </h1>
          <p className="text-xl text-gray-700">Upload file Excel để import dữ liệu</p>
        </div>

        <GameCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Chọn file Excel
              </label>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                required
              />
              <p className="text-sm text-gray-500 mt-2">
                File Excel cần có các cột: Ngày, Người dùng, Km, Thời gian (phút)
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Năm
              </label>
              <select
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value))}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              >
                {[2023, 2024, 2025, 2026].map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !file}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Đang xử lý...' : '🚀 Upload và Import'}
            </button>
          </form>

          {result && (
            <div
              className={`mt-6 p-4 rounded-lg ${
                result.success
                  ? 'bg-green-100 border-2 border-green-500 text-green-800'
                  : 'bg-red-100 border-2 border-red-500 text-red-800'
              }`}
            >
              <div className="font-bold text-lg mb-2">
                {result.success ? '✅ Thành công!' : '❌ Lỗi'}
              </div>
              <p>{result.message}</p>
              {result.stats && (
                <div className="mt-4 space-y-2">
                  <div>📊 Tổng số bản ghi: {result.stats.totalRecords}</div>
                  <div>👥 Số người dùng: {result.stats.totalUsers}</div>
                  <div>📏 Tổng km: {result.stats.totalKm.toFixed(2)} km</div>
                </div>
              )}
            </div>
          )}
        </GameCard>

        <GameCard className="mt-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">📝 Hướng dẫn</h2>
          <div className="space-y-2 text-gray-700">
            <p>• File Excel cần có định dạng như sau:</p>
            <div className="bg-gray-100 p-4 rounded-lg overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="px-2 py-1 border">Ngày</th>
                    <th className="px-2 py-1 border">Người dùng</th>
                    <th className="px-2 py-1 border">Km</th>
                    <th className="px-2 py-1 border">Thời gian</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-2 py-1 border">2025-01-15</td>
                    <td className="px-2 py-1 border">Nguyễn Văn A</td>
                    <td className="px-2 py-1 border">5.5</td>
                    <td className="px-2 py-1 border">30</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>• Hệ thống sẽ tự động tính toán km/ngày, tuần và tốc độ trung bình</p>
            <p>• Dữ liệu sẽ được gán danh hiệu tự động nếu đạt điều kiện</p>
          </div>
        </GameCard>
      </div>
    </div>
  );
}

