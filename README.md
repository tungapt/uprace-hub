# 🏃 UPRACE HUB

Nền tảng tổ chức sự kiện chạy bộ nội bộ công ty với giao diện game hóa.

## 🎮 Tính năng

- **Bảng xếp hạng**: Theo dõi thành tích và cạnh tranh lành mạnh
- **Danh hiệu**: Thu thập danh hiệu khi đạt mục tiêu
- **Thư viện ảnh**: Lưu giữ những khoảnh khắc đáng nhớ
- **So tài**: Thi đấu và so sánh kết quả
- **Quản trị**: Quản lý người dùng, danh hiệu, dữ liệu, ảnh và thời tiết
- **Nhập dữ liệu**: Upload file Excel để import dữ liệu chạy bộ

## 🚀 Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy development server:
```bash
npm run dev
```

3. Mở trình duyệt tại [http://localhost:3000](http://localhost:3000)

## 📁 Cấu trúc dự án

```
uprace-hub/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication
│   │   ├── admin/        # Admin functions
│   │   ├── data/         # Running data
│   │   ├── badges/       # Badges management
│   │   ├── photos/       # Photos management
│   │   └── weather/      # Weather management
│   ├── components/       # React components
│   ├── lib/              # Utility libraries
│   ├── utils/            # Helper functions
│   └── [pages]/          # Next.js pages
├── private/              # Private data storage
│   ├── uploads/          # Uploaded files
│   └── photos/           # Photo files
└── public/               # Static files
```

## 🔐 Đăng nhập

- Admin có thể tạo tài khoản mới từ trang quản trị
- Người dùng đăng nhập bằng email hoặc mã nhân viên + mật khẩu
- Không có chức năng đăng ký công khai

## 📊 Dữ liệu

- Dữ liệu được lưu trong file Excel trong thư mục `private/`
- Các file Excel:
  - `users.xlsx`: Danh sách người dùng
  - `running_data.xlsx`: Dữ liệu chạy bộ
  - `badges.xlsx`: Danh sách danh hiệu
  - `weather.xlsx`: Dữ liệu thời tiết

## 🛠️ Công nghệ

- **Next.js 16**: Framework React
- **Tailwind CSS**: Styling
- **XLSX/ExcelJS**: Xử lý file Excel
- **bcryptjs**: Hash mật khẩu
- **jsonwebtoken**: JWT authentication

## 📝 Ghi chú

- Đảm bảo thư mục `private` tồn tại và có quyền ghi
- Tạo tài khoản admin đầu tiên bằng cách chỉnh sửa file `private/users.xlsx` hoặc sử dụng API
- File Excel upload cần có các cột: Ngày, Người dùng, Km, Thời gian

## 🎨 Giao diện

Giao diện được thiết kế với phong cách game hóa:
- Màu sắc nổi bật (gradient purple-pink-red)
- Font chữ đậm, dễ đọc
- Hiệu ứng động nhẹ (hover, scale, animations)
- Thẻ game cho bảng xếp hạng
- Huy hiệu cho danh hiệu

## 📄 License

MIT
