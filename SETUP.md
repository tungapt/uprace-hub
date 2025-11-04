# 🚀 Hướng dẫn Setup UPRACE HUB

## Bước 1: Cài đặt Dependencies

```bash
npm install
```

## Bước 2: Tạo tài khoản Admin đầu tiên

Có 2 cách để tạo tài khoản admin đầu tiên:

### Cách 1: Tạo file Excel thủ công

1. Tạo file `private/users.xlsx` với cấu trúc sau:

| id | name | email | employeeId | password | role | createdAt |
|----|------|-------|-------------|----------|------|-----------|
| 1 | Admin | admin@company.com | ADMIN001 | [hashed_password] | admin | 2025-01-01 |

**Lưu ý:** Mật khẩu cần được hash bằng bcrypt. Bạn có thể sử dụng script sau để hash password:

```javascript
// hash-password.js
const bcrypt = require('bcryptjs');
const password = 'your-password';
bcrypt.hash(password, 10).then(hash => console.log(hash));
```

Chạy: `node hash-password.js`

### Cách 2: Sử dụng API (khuyến nghị)

Sau khi chạy server, tạo file `init-admin.js` trong thư mục gốc:

```javascript
// init-admin.js
const bcrypt = require('bcryptjs');
const { saveUsersData } = require('./app/lib/excel');

async function createAdmin() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = {
    id: '1',
    name: 'Admin',
    email: 'admin@company.com',
    employeeId: 'ADMIN001',
    password: hashedPassword,
    role: 'admin',
    createdAt: new Date().toISOString(),
  };
  
  saveUsersData([admin]);
  console.log('Admin created successfully!');
  console.log('Email: admin@company.com');
  console.log('Password: admin123');
}

createAdmin();
```

## Bước 3: Khởi tạo dữ liệu mẫu (tùy chọn)

Tạo file Excel mẫu cho danh hiệu:

**File: `private/badges.xlsx`**

| id | name | description | icon | condition | color |
|----|------|-------------|------|-----------|-------|
| first_km | Bước đầu tiên | Hoàn thành 1km đầu tiên | 🏃 | {"km":1} | from-yellow-400 to-orange-500 |
| marathon | Marathon | Hoàn thành 42km | 🏅 | {"km":42} | from-yellow-400 to-orange-500 |
| speed_demon | Tốc độ | Đạt tốc độ > 10km/h | ⚡ | {"speed":10} | from-yellow-400 to-orange-500 |

## Bước 4: Chạy Development Server

```bash
npm run dev
```

Truy cập: http://localhost:3000

## Bước 5: Đăng nhập

- Email: `admin@company.com` (hoặc email bạn đã tạo)
- Password: `admin123` (hoặc mật khẩu bạn đã đặt)

## Cấu trúc File Excel

### users.xlsx
- id: ID duy nhất
- name: Tên người dùng
- email: Email đăng nhập
- employeeId: Mã nhân viên (tùy chọn)
- password: Mật khẩu đã hash (bcrypt)
- role: 'user' hoặc 'admin'
- avatar: Emoji hoặc URL avatar (tùy chọn)
- createdAt: Ngày tạo

### running_data.xlsx
- id: ID duy nhất
- userId: ID người dùng
- userName: Tên người dùng
- km: Số km đã chạy
- time: Thời gian (phút)
- date: Ngày chạy (YYYY-MM-DD)
- createdAt: Ngày tạo bản ghi

### badges.xlsx
- id: ID duy nhất
- name: Tên danh hiệu
- description: Mô tả
- icon: Emoji hoặc icon
- condition: Điều kiện (JSON string)
- color: Màu gradient (Tailwind classes)

### weather.xlsx
- date: Ngày (YYYY-MM-DD)
- condition: Điều kiện thời tiết (sunny, cloudy, rainy, etc.)
- temperature: Nhiệt độ (tùy chọn)
- description: Mô tả (tùy chọn)
- updatedAt: Ngày cập nhật

## Lưu ý

- Đảm bảo thư mục `private` có quyền ghi
- File Excel sẽ được tạo tự động khi có dữ liệu đầu tiên
- Mật khẩu phải được hash bằng bcrypt (không lưu plain text)
- JWT_SECRET nên được đặt trong file `.env.local` cho production

## Environment Variables

Tạo file `.env.local`:

```
JWT_SECRET=your-secret-key-here-change-in-production
```


