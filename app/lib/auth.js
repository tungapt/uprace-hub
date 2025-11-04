import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getUsersData } from './excel';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Tạo token
export function generateToken(user) {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Xác thực token
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// Hash mật khẩu
export async function hashPassword(password) {
  return await bcrypt.hash(password, 10);
}

// So sánh mật khẩu
export async function comparePassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}

// Xác thực người dùng
export async function authenticateUser(emailOrEmployeeId, password) {
  try {
    const users = getUsersData();
    console.log('Total users found:', users.length);
    console.log('Looking for:', emailOrEmployeeId);
    
    if (users.length === 0) {
      console.error('No users found in database');
      return { success: false, message: 'Không tìm thấy người dùng trong hệ thống' };
    }
    
    const user = users.find(
      u => (u.email && u.email.toLowerCase() === emailOrEmployeeId.toLowerCase()) || 
           (u.employeeId && u.employeeId === emailOrEmployeeId)
    );
    
    if (!user) {
      console.log('User not found. Available emails:', users.map(u => u.email));
      return { success: false, message: 'Người dùng không tồn tại' };
    }
    
    console.log('User found:', { id: user.id, email: user.email, employeeId: user.employeeId });
    console.log('Comparing password...');
    
    const isValid = await comparePassword(password, user.password);
    console.log('Password valid:', isValid);
    
    if (!isValid) {
      return { success: false, message: 'Mật khẩu không đúng' };
    }
    
    const token = generateToken(user);
    return { success: true, user, token };
  } catch (error) {
    console.error('Authentication error:', error);
    return { success: false, message: 'Có lỗi xảy ra khi xác thực: ' + error.message };
  }
}

// Kiểm tra quyền admin
export function isAdmin(user) {
  return user?.role === 'admin';
}

