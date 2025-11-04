// Màu sắc game
export const GAME_COLORS = {
  primary: '#FF6B6B',
  secondary: '#4ECDC4',
  accent: '#FFE66D',
  dark: '#1A1A2E',
  light: '#F5F5F5',
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

// Danh hiệu mặc định
export const DEFAULT_BADGES = [
  {
    id: 'first_km',
    name: 'Bước đầu tiên',
    description: 'Hoàn thành 1km đầu tiên',
    condition: { km: 1 },
    icon: '🏃',
    color: GAME_COLORS.primary,
  },
  {
    id: 'marathon',
    name: 'Marathon',
    description: 'Hoàn thành 42km',
    condition: { km: 42 },
    icon: '🏅',
    color: GAME_COLORS.gold,
  },
  {
    id: 'speed_demon',
    name: 'Tốc độ',
    description: 'Đạt tốc độ trung bình > 10km/h',
    condition: { speed: 10 },
    icon: '⚡',
    color: GAME_COLORS.accent,
  },
  {
    id: 'weekly_warrior',
    name: 'Chiến binh tuần',
    description: 'Chạy 5 ngày trong tuần',
    condition: { daysPerWeek: 5 },
    icon: '🗡️',
    color: GAME_COLORS.secondary,
  },
];

// Điều kiện thời tiết
export const WEATHER_CONDITIONS = [
  { value: 'sunny', label: 'Nắng', icon: '☀️' },
  { value: 'cloudy', label: 'Nhiều mây', icon: '☁️' },
  { value: 'rainy', label: 'Mưa', icon: '🌧️' },
  { value: 'stormy', label: 'Bão', icon: '⛈️' },
  { value: 'hot', label: 'Nắng nóng', icon: '🔥' },
  { value: 'cold', label: 'Lạnh', icon: '❄️' },
];

