import * as XLSX from 'xlsx';
import ExcelJS from 'exceljs';
import fs from 'fs';
import path from 'path';

const DEFAULT_DATA_DIR = path.join(process.cwd(), 'private');
function resolveDataDir(preferredFile = 'users.xlsx') {
  const candidates = [
    DEFAULT_DATA_DIR,
    path.resolve('private'),
    path.join(process.cwd(), '..', 'private'),
  ];
  for (const dir of candidates) {
    try {
      if (fs.existsSync(dir)) {
        const f = path.join(dir, preferredFile);
        if (fs.existsSync(f)) return dir;
      }
    } catch {}
  }
  return DEFAULT_DATA_DIR;
}
const DATA_DIR = resolveDataDir();

// Đảm bảo thư mục tồn tại
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Đọc dữ liệu từ Excel
export function readExcelFile(filePath) {
  // Prefer buffer read to avoid Windows file lock
  try {
    const buffer = fs.readFileSync(filePath);
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames.find(name => name.toLowerCase() === 'users' || name.toLowerCase() === 'sheet1') || workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    return data;
  } catch (bufferErr) {
    try {
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames.find(name => name.toLowerCase() === 'users' || name.toLowerCase() === 'sheet1') || workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet);
      return data;
    } catch (err) {
      try {
        const tmpDir = fs.mkdtempSync(path.join(process.cwd(), 'tmp-xlsx-'));
        const tmpFile = path.join(tmpDir, path.basename(filePath));
        fs.copyFileSync(filePath, tmpFile);
        const workbook = XLSX.readFile(tmpFile);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(worksheet);
        try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
        return data;
      } catch (finalErr) {
        console.error('Error reading Excel file:', finalErr);
        return [];
      }
    }
  }
}

// Ghi dữ liệu vào Excel
export function writeExcelFile(data, filePath, sheetName = 'Sheet1') {
  try {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, filePath);
    return true;
  } catch (error) {
    console.error('Error writing Excel file:', error);
    return false;
  }
}

// Đọc dữ liệu người dùng
export function getUsersData() {
  const filePath = path.join(DATA_DIR, 'users.xlsx');
  if (!fs.existsSync(filePath)) {
    console.warn(`[users.xlsx] not found at: ${filePath}`);
    return [];
  }
  return readExcelFile(filePath);
}

// Ghi dữ liệu người dùng
export function saveUsersData(users) {
  const filePath = path.join(DATA_DIR, 'users.xlsx');
  return writeExcelFile(users, filePath);
}

// Đọc dữ liệu chạy bộ
export function getRunningData() {
  const filePath = path.join(DATA_DIR, 'running_data.xlsx');
  if (!fs.existsSync(filePath)) {
    return [];
  }
  return readExcelFile(filePath);
}

// Ghi dữ liệu chạy bộ
export function saveRunningData(data) {
  const filePath = path.join(DATA_DIR, 'running_data.xlsx');
  return writeExcelFile(data, filePath);
}

// Đọc dữ liệu danh hiệu
export function getBadgesData() {
  const filePath = path.join(DATA_DIR, 'badges.xlsx');
  if (!fs.existsSync(filePath)) {
    return [];
  }
  return readExcelFile(filePath);
}

// Ghi dữ liệu danh hiệu
export function saveBadgesData(badges) {
  const filePath = path.join(DATA_DIR, 'badges.xlsx');
  return writeExcelFile(badges, filePath);
}

// Đọc dữ liệu thời tiết
export function getWeatherData() {
  const filePath = path.join(DATA_DIR, 'weather.xlsx');
  if (!fs.existsSync(filePath)) {
    return [];
  }
  return readExcelFile(filePath);
}

// Ghi dữ liệu thời tiết
export function saveWeatherData(weather) {
  const filePath = path.join(DATA_DIR, 'weather.xlsx');
  return writeExcelFile(weather, filePath);
}

// Xử lý upload file Excel (for server-side)
export function processExcelUploadFromBuffer(buffer) {
  try {
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    return jsonData;
  } catch (error) {
    console.error('Error processing Excel:', error);
    throw error;
  }
}

// Xử lý upload file Excel (for client-side)
export function processExcelUpload(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

// Tính toán thống kê
export function calculateStats(runningData, userId) {
  const userData = runningData.filter(d => d.userId === userId);
  
  const totalKm = userData.reduce((sum, d) => sum + (parseFloat(d.km) || 0), 0);
  const totalTime = userData.reduce((sum, d) => sum + (parseFloat(d.time) || 0), 0);
  const avgSpeed = totalTime > 0 ? (totalKm / totalTime) * 60 : 0; // km/h
  
  // Tính theo ngày
  const byDate = {};
  userData.forEach(d => {
    const date = d.date;
    if (!byDate[date]) {
      byDate[date] = { km: 0, time: 0 };
    }
    byDate[date].km += parseFloat(d.km) || 0;
    byDate[date].time += parseFloat(d.time) || 0;
  });
  
  // Tính theo tuần
  const byWeek = {};
  userData.forEach(d => {
    const date = new Date(d.date);
    const week = getWeekNumber(date);
    const weekKey = `${date.getFullYear()}-W${week}`;
    if (!byWeek[weekKey]) {
      byWeek[weekKey] = { km: 0, time: 0 };
    }
    byWeek[weekKey].km += parseFloat(d.km) || 0;
    byWeek[weekKey].time += parseFloat(d.time) || 0;
  });
  
  return {
    totalKm,
    totalTime,
    avgSpeed: avgSpeed.toFixed(2),
    byDate,
    byWeek,
    totalRuns: userData.length
  };
}

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

