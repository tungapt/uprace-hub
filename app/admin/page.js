'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GameCard from '../components/GameCard';

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('users');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      })
      .catch(err => {
        console.error('Error checking auth:', err);
        router.push('/login');
        setLoading(false);
      });
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 flex items-center justify-center">
        <div className="text-4xl">⏳ Đang kiểm tra quyền truy cập...</div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  const tabs = [
    { id: 'users', label: '👥 Người dùng', icon: '👥' },
    { id: 'badges', label: '🏅 Danh hiệu', icon: '🏅' },
    { id: 'data', label: '📊 Dữ liệu chạy bộ', icon: '📊' },
    { id: 'photos', label: '📸 Ảnh kỷ niệm', icon: '📸' },
    { id: 'weather', label: '🌤️ Thời tiết', icon: '🌤️' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ⚙️ Trang quản trị
          </h1>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-bold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105 shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'users' && <UsersManagement />}
          {activeTab === 'badges' && <BadgesManagement />}
          {activeTab === 'data' && <DataManagement />}
          {activeTab === 'photos' && <PhotosManagement />}
          {activeTab === 'weather' && <WeatherManagement />}
        </div>
      </div>
    </div>
  );
}

// Users Management Component
function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users');
      const data = await response.json();
      setUsers(data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  return (
    <GameCard>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">👥 Quản lý người dùng</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg hover:scale-105 transition-all"
        >
          ➕ Tạo tài khoản
        </button>
      </div>

      {showCreateForm && (
        <CreateUserForm
          onClose={() => setShowCreateForm(false)}
          onSuccess={() => {
            fetchUsers();
            setShowCreateForm(false);
          }}
        />
      )}

      <div className="space-y-4">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={(user) => setEditingUser(user)}
            onUpdate={fetchUsers}
          />
        ))}
      </div>
    </GameCard>
  );
}

function UserCard({ user, onEdit, onUpdate }) {
  return (
    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-3xl">
            {user.avatar || '👤'}
          </div>
          <div>
            <div className="font-bold text-lg">{user.name}</div>
            <div className="text-sm text-gray-600">{user.email}</div>
            {user.employeeId && (
              <div className="text-sm text-gray-500">Mã: {user.employeeId}</div>
            )}
            <div className="text-sm font-semibold text-blue-600">
              Tổng km: {user.totalKm || 0} km
            </div>
          </div>
        </div>
        <button
          onClick={() => onEdit(user)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          ✏️ Chỉnh sửa
        </button>
      </div>
    </div>
  );
}

function CreateUserForm({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    employeeId: '',
    password: '',
    role: 'user',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  return (
    <div className="mb-6 p-4 bg-gray-50 rounded-lg border-2 border-gray-300">
      <h3 className="text-xl font-bold mb-4">Tạo tài khoản mới</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Tên"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg"
          required
        />
        <input
          type="text"
          placeholder="Mã nhân viên"
          value={formData.employeeId}
          onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg"
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg"
          required
        />
        <select
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg"
        >
          <option value="user">Người dùng</option>
          <option value="admin">Quản trị viên</option>
        </select>
        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Tạo
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}

// Badges Management Component
function BadgesManagement() {
  const [badges, setBadges] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    fetchBadges();
  }, []);

  const fetchBadges = async () => {
    try {
      const response = await fetch('/api/badges');
      const data = await response.json();
      setBadges(data.badges || []);
    } catch (error) {
      console.error('Error fetching badges:', error);
    }
  };

  return (
    <GameCard>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">🏅 Quản lý danh hiệu</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg hover:scale-105 transition-all"
        >
          ➕ Tạo danh hiệu
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className="p-4 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg border-2 border-yellow-300"
          >
            <div className="text-4xl mb-2">{badge.icon}</div>
            <div className="font-bold text-lg mb-1">{badge.name}</div>
            <div className="text-sm text-gray-600 mb-2">{badge.description}</div>
            <div className="text-xs text-gray-500">
              Điều kiện: {JSON.stringify(badge.condition)}
            </div>
          </div>
        ))}
      </div>
    </GameCard>
  );
}

// Data Management Component
function DataManagement() {
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({
    year: new Date().getFullYear(),
    userId: '',
    date: '',
  });

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      const params = new URLSearchParams(filters);
      const response = await fetch(`/api/data?${params}`);
      const data = await response.json();
      setData(data.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <GameCard>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">📊 Quản lý dữ liệu chạy bộ</h2>
      {/* Filters and table will go here */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="px-4 py-2">Ngày</th>
              <th className="px-4 py-2">Người dùng</th>
              <th className="px-4 py-2">Km</th>
              <th className="px-4 py-2">Thời gian</th>
              <th className="px-4 py-2">Tốc độ</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr key={idx} className="border-b">
                <td className="px-4 py-2">{item.date}</td>
                <td className="px-4 py-2">{item.userName}</td>
                <td className="px-4 py-2">{item.km}</td>
                <td className="px-4 py-2">{item.time}</td>
                <td className="px-4 py-2">
                  {item.time > 0 ? ((item.km / item.time) * 60).toFixed(2) : 0} km/h
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GameCard>
  );
}

// Photos Management Component
function PhotosManagement() {
  return (
    <GameCard>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">📸 Quản lý ảnh kỷ niệm</h2>
      <p className="text-gray-600">Upload và quản lý ảnh kỷ niệm theo năm</p>
    </GameCard>
  );
}

// Weather Management Component
function WeatherManagement() {
  return (
    <GameCard>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">🌤️ Quản lý thời tiết</h2>
      <p className="text-gray-600">Nhập thông tin thời tiết theo ngày</p>
    </GameCard>
  );
}

