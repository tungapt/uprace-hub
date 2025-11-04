'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.user) {
          setIsLoggedIn(true);
          setUser(data.user);
        }
      })
      .catch(err => console.error('Error fetching user:', err));
  }, []);

  const handleLogout = () => {
    fetch('/api/auth/logout', { method: 'POST' })
      .catch(() => {})
      .finally(() => {
        setIsLoggedIn(false);
        window.location.href = '/login';
      });
  };

  const navLinks = [
    { href: '/', label: 'Trang chủ', icon: '🏠' },
    { href: '/about', label: 'Giới thiệu', icon: '📖' },
    { href: '/leaderboard', label: 'Bảng xếp hạng', icon: '🏆' },
    { href: '/gallery', label: 'Thư viện ảnh', icon: '📸' },
    { href: '/competition', label: 'So tài', icon: '⚔️' },
  ];

  if (isLoggedIn) {
    navLinks.push({ href: '/profile', label: 'Trang cá nhân', icon: '👤' });
  }

  return (
    <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="text-3xl animate-bounce">🏃</span>
            <h1 className="text-2xl font-bold text-white drop-shadow-lg group-hover:scale-105 transition-transform">
              UPRACE HUB
            </h1>
          </Link>

          <nav className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-bold text-white transition-all duration-300 ${
                  pathname === link.href
                    ? 'bg-white/30 shadow-lg scale-105'
                    : 'hover:bg-white/20 hover:scale-105'
                }`}
              >
                <span className="mr-2">{link.icon}</span>
                {link.label}
              </Link>
            ))}
            {isLoggedIn && user?.role === 'admin' && (
              <>
                <Link
                  href="/admin"
                  className="px-4 py-2 rounded-lg font-bold text-yellow-300 bg-yellow-600/30 hover:bg-yellow-600/50 transition-all duration-300"
                >
                  <span className="mr-2">⚙️</span>
                  Quản trị
                </Link>
                <Link
                  href="/data-entry"
                  className="px-4 py-2 rounded-lg font-bold text-blue-300 bg-blue-600/30 hover:bg-blue-600/50 transition-all duration-300"
                >
                  <span className="mr-2">📊</span>
                  Nhập dữ liệu
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <span className="text-white font-semibold">👤 {user?.name || 'User'}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="px-6 py-2 bg-white text-purple-600 font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Đăng nhập
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

