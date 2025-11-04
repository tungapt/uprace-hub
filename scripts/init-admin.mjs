// Script để tạo tài khoản admin đầu tiên
// Chạy: npm run init-admin hoặc node scripts/init-admin.mjs

import bcrypt from 'bcryptjs';
import XLSX from 'xlsx';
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

function getUsersData() {
  const filePath = path.join(DATA_DIR, 'users.xlsx');
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(worksheet);
}

function saveUsersData(users) {
  const filePath = path.join(DATA_DIR, 'users.xlsx');
  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(users);
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');
  XLSX.writeFile(workbook, filePath);
}

async function createAdmin() {
  try {
    console.log('🚀 Đang tạo tài khoản admin...');
    
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const admin = {
      id: Date.now().toString(),
      name: 'Admin',
      email: 'admin@uprace.com',
      employeeId: 'ADMIN001',
      password: hashedPassword,
      role: 'admin',
      avatar: '👑',
      createdAt: new Date().toISOString(),
    };
    
    const users = getUsersData();
    
    // Check if admin already exists
    const existingAdmin = users.find(u => u.role === 'admin' || u.email === admin.email);
    if (existingAdmin) {
      console.log('⚠️  Admin đã tồn tại!');
      console.log(`📧 Email hiện tại: ${existingAdmin.email}`);
      let updated = false;
      if (existingAdmin.email !== admin.email) {
        console.log('🔄 Đang cập nhật email admin sang admin@uprace.com ...');
        existingAdmin.email = admin.email;
        updated = true;
      }
      console.log('🔑 Đang đặt lại mật khẩu admin về admin123 ...');
      existingAdmin.password = await bcrypt.hash('admin123', 10);
      updated = true;
      if (updated) {
        saveUsersData(users);
        console.log('✅ Đã cập nhật thông tin admin.');
      }
      return;
    }
    
    users.push(admin);
    saveUsersData(users);
    
    console.log('✅ Tạo admin thành công!');
    console.log('📧 Email: admin@uprace.com');
    console.log('🔑 Password: admin123');
    console.log('⚠️  Vui lòng đổi mật khẩu sau khi đăng nhập!');
  } catch (error) {
    console.error('❌ Lỗi khi tạo admin:', error);
  }
}

createAdmin();

