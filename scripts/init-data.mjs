// Script để tạo file Excel với dữ liệu mẫu
// Chạy: npm run init-data hoặc node scripts/init-data.mjs

import bcrypt from 'bcryptjs';
import * as XLSX from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '..', 'private');

// Đảm bảo thư mục tồn tại
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function saveUsersData(users) {
  const filePath = path.join(DATA_DIR, 'users.xlsx');
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(users);
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');
  XLSX.writeFile(workbook, filePath);
  console.log(`✅ Đã tạo file: ${filePath}`);
}

function saveRunningData(data) {
  const filePath = path.join(DATA_DIR, 'running_data.xlsx');
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(data);
  XLSX.utils.book_append_sheet(workbook, worksheet, 'RunningData');
  XLSX.writeFile(workbook, filePath);
  console.log(`✅ Đã tạo file: ${filePath}`);
}

function saveBadgesData(badges) {
  const filePath = path.join(DATA_DIR, 'badges.xlsx');
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(badges);
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Badges');
  XLSX.writeFile(workbook, filePath);
  console.log(`✅ Đã tạo file: ${filePath}`);
}

async function initData() {
  try {
    console.log('🚀 Đang tạo dữ liệu mẫu...\n');

    // Hash passwords
    const adminPassword = await bcrypt.hash('ADMIN001', 10);
    const userPassword = await bcrypt.hash('123456', 10);

    // Tạo users
    const users = [
      {
        id: '1',
        name: 'Admin',
        email: 'admin@company.com',
        employeeId: 'ADMIN001',
        password: adminPassword,
        role: 'admin',
        avatar: '👑',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@company.com',
        employeeId: 'EMP001',
        password: userPassword,
        role: 'user',
        avatar: '🏃',
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        name: 'Trần Thị B',
        email: 'tranthib@company.com',
        employeeId: 'EMP002',
        password: userPassword,
        role: 'user',
        avatar: '👩',
        createdAt: new Date().toISOString(),
      },
      {
        id: '4',
        name: 'Lê Văn C',
        email: 'levanc@company.com',
        employeeId: 'EMP003',
        password: userPassword,
        role: 'user',
        avatar: '👨',
        createdAt: new Date().toISOString(),
      },
      {
        id: '5',
        name: 'Phạm Thị D',
        email: 'phamthid@company.com',
        employeeId: 'EMP004',
        password: userPassword,
        role: 'user',
        avatar: '🏃‍♀️',
        createdAt: new Date().toISOString(),
      },
    ];

    saveUsersData(users);
    console.log(`📊 Đã tạo ${users.length} người dùng\n`);

    // Tạo dữ liệu chạy bộ mẫu
    const today = new Date();
    const runningData = [];
    
    // Tạo dữ liệu cho 30 ngày gần đây
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      // User 2 (Nguyễn Văn A) - chạy thường xuyên
      if (i % 2 === 0) {
        runningData.push({
          id: `run-${i}-1`,
          userId: '2',
          userName: 'Nguyễn Văn A',
          km: (3 + Math.random() * 2).toFixed(1),
          time: (20 + Math.random() * 10).toFixed(1),
          date: dateStr,
          createdAt: new Date().toISOString(),
        });
      }

      // User 3 (Trần Thị B) - chạy 3 lần/tuần
      if (i % 3 === 0) {
        runningData.push({
          id: `run-${i}-2`,
          userId: '3',
          userName: 'Trần Thị B',
          km: (4 + Math.random() * 2).toFixed(1),
          time: (25 + Math.random() * 10).toFixed(1),
          date: dateStr,
          createdAt: new Date().toISOString(),
        });
      }

      // User 4 (Lê Văn C) - chạy ít
      if (i % 5 === 0) {
        runningData.push({
          id: `run-${i}-3`,
          userId: '4',
          userName: 'Lê Văn C',
          km: (2 + Math.random() * 1).toFixed(1),
          time: (15 + Math.random() * 5).toFixed(1),
          date: dateStr,
          createdAt: new Date().toISOString(),
        });
      }

      // User 5 (Phạm Thị D) - chạy marathon
      if (i === 0 || i === 7 || i === 14) {
        runningData.push({
          id: `run-${i}-4`,
          userId: '5',
          userName: 'Phạm Thị D',
          km: (5 + Math.random() * 3).toFixed(1),
          time: (30 + Math.random() * 15).toFixed(1),
          date: dateStr,
          createdAt: new Date().toISOString(),
        });
      }
    }

    saveRunningData(runningData);
    console.log(`📊 Đã tạo ${runningData.length} bản ghi chạy bộ\n`);

    // Tạo danh hiệu mặc định
    const badges = [
      {
        id: 'first_km',
        name: 'Bước đầu tiên',
        description: 'Hoàn thành 1km đầu tiên',
        icon: '🏃',
        condition: JSON.stringify({ km: 1 }),
        color: 'from-yellow-400 to-orange-500',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'marathon',
        name: 'Marathon',
        description: 'Hoàn thành 42km',
        icon: '🏅',
        condition: JSON.stringify({ km: 42 }),
        color: 'from-yellow-400 to-orange-500',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'speed_demon',
        name: 'Tốc độ',
        description: 'Đạt tốc độ trung bình > 10km/h',
        icon: '⚡',
        condition: JSON.stringify({ speed: 10 }),
        color: 'from-yellow-400 to-orange-500',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'weekly_warrior',
        name: 'Chiến binh tuần',
        description: 'Chạy 5 ngày trong tuần',
        icon: '🗡️',
        condition: JSON.stringify({ daysPerWeek: 5 }),
        color: 'from-yellow-400 to-orange-500',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'distance_10',
        name: 'Chặng đường 10km',
        description: 'Hoàn thành 10km',
        icon: '🎯',
        condition: JSON.stringify({ km: 10 }),
        color: 'from-blue-400 to-blue-600',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'distance_21',
        name: 'Bán Marathon',
        description: 'Hoàn thành 21km',
        icon: '🥇',
        condition: JSON.stringify({ km: 21 }),
        color: 'from-purple-400 to-purple-600',
        createdAt: new Date().toISOString(),
      },
    ];

    saveBadgesData(badges);
    console.log(`🏅 Đã tạo ${badges.length} danh hiệu\n`);

    console.log('✅ Hoàn tất! Dữ liệu mẫu đã được tạo.\n');
    console.log('📋 Thông tin đăng nhập:');
    console.log('   👑 Admin:');
    console.log('      Email: admin@company.com');
    console.log('      Mật khẩu: ADMIN001');
    console.log('   👤 Users:');
    console.log('      Email: nguyenvana@company.com, tranthib@company.com, ...');
    console.log('      Mật khẩu: 123456');
  } catch (error) {
    console.error('❌ Lỗi khi tạo dữ liệu:', error);
  }
}

initData();


