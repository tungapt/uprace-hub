'use client';

import GameCard from '../components/GameCard';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🎮 Về UPRACE HUB
          </h1>
        </div>

        <GameCard className="mb-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">🎯 Mục tiêu</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            UPRACE HUB là nền tảng tổ chức sự kiện chạy bộ nội bộ công ty với giao diện game hóa,
            giúp nhân viên có động lực và hứng thú hơn trong việc rèn luyện sức khỏe.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Chúng tôi tin rằng việc game hóa sẽ giúp mọi người có thêm động lực để duy trì thói quen
            chạy bộ hàng ngày, tạo ra một cộng đồng tích cực và khỏe mạnh.
          </p>
        </GameCard>

        <GameCard className="mb-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">🏅 Tính năng</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg">
              <div className="text-3xl mb-2">📊</div>
              <h3 className="font-bold text-lg mb-2">Bảng xếp hạng</h3>
              <p className="text-gray-700">Theo dõi thành tích và cạnh tranh lành mạnh</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-100 to-green-200 rounded-lg">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="font-bold text-lg mb-2">Danh hiệu</h3>
              <p className="text-gray-700">Thu thập danh hiệu khi đạt mục tiêu</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg">
              <div className="text-3xl mb-2">📸</div>
              <h3 className="font-bold text-lg mb-2">Thư viện ảnh</h3>
              <p className="text-gray-700">Lưu giữ những khoảnh khắc đáng nhớ</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg">
              <div className="text-3xl mb-2">⚔️</div>
              <h3 className="font-bold text-lg mb-2">So tài</h3>
              <p className="text-gray-700">Thi đấu và so sánh kết quả</p>
            </div>
          </div>
        </GameCard>

        <GameCard>
          <h2 className="text-3xl font-bold mb-4 text-gray-800">🚀 Bắt đầu</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Để bắt đầu tham gia, bạn cần đăng nhập bằng email hoặc mã nhân viên.
            Nếu chưa có tài khoản, vui lòng liên hệ admin để được tạo tài khoản.
          </p>
          <div className="mt-6">
            <a
              href="/login"
              className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:scale-105 transition-all duration-300"
            >
              Đăng nhập ngay
            </a>
          </div>
        </GameCard>
      </div>
    </div>
  );
}


