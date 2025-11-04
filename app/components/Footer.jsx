export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">🏃 UPRACE HUB</h3>
            <p className="text-gray-400">
              Nền tảng tổ chức sự kiện chạy bộ nội bộ công ty với giao diện game hóa.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white transition-colors">Trang chủ</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">Giới thiệu</a></li>
              <li><a href="/leaderboard" className="hover:text-white transition-colors">Bảng xếp hạng</a></li>
              <li><a href="/gallery" className="hover:text-white transition-colors">Thư viện ảnh</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Thông tin</h3>
            <p className="text-gray-400">
              © 2025 UPRACE HUB. Tất cả quyền được bảo lưu.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


