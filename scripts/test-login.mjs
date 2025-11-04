// Script để test đăng nhập và kiểm tra file Excel
import XLSX from 'xlsx';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '..', 'private');
const filePath = path.join(DATA_DIR, 'users.xlsx');

console.log('📂 File path:', filePath);
console.log('📁 File exists:', fs.existsSync(filePath));

if (!fs.existsSync(filePath)) {
  console.error('❌ File users.xlsx không tồn tại!');
  process.exit(1);
}

try {
  const workbook = XLSX.readFile(filePath);
  console.log('📊 Sheet names:', workbook.SheetNames);
  
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const users = XLSX.utils.sheet_to_json(worksheet);
  
  console.log('\n📋 Users found:', users.length);
  console.log('\n👥 User details:');
  users.forEach((user, idx) => {
    console.log(`\n${idx + 1}. ${user.name || 'No name'}`);
    console.log(`   ID: ${user.id}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Employee ID: ${user.employeeId}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Password (hashed): ${user.password ? user.password.substring(0, 20) + '...' : 'MISSING'}`);
  });
  
  // Test password comparison
  const admin = users.find(u => u.email === 'admin@company.com' || u.employeeId === 'ADMIN001');
  if (admin) {
    console.log('\n🔐 Testing password for admin:');
    console.log('   Password hash:', admin.password);
    const testPassword = 'ADMIN001';
    const isValid = await bcrypt.compare(testPassword, admin.password);
    console.log(`   Password "${testPassword}" is valid:`, isValid);
  } else {
    console.log('\n⚠️  Admin user not found!');
  }
  
} catch (error) {
  console.error('❌ Error reading file:', error);
}

