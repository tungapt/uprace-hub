import { NextResponse } from 'next/server';
import { processExcelUpload, getRunningData, saveRunningData } from '@/app/lib/excel';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const year = formData.get('year');

    if (!file) {
      return NextResponse.json(
        { success: false, message: 'Không có file được upload' },
        { status: 400 }
      );
    }

    // Process Excel file
    const buffer = Buffer.from(await file.arrayBuffer());
    const { processExcelUploadFromBuffer } = await import('@/app/lib/excel');
    const jsonData = processExcelUploadFromBuffer(buffer);

    // Transform data
    const runningData = getRunningData();
    const newRecords = jsonData.map((row, idx) => ({
      id: `${Date.now()}-${idx}`,
      userName: row['Người dùng'] || row['Nguoi dung'] || row['userName'],
      km: parseFloat(row['Km'] || row['km'] || row['KM'] || 0),
      time: parseFloat(row['Thời gian'] || row['Thoi gian'] || row['time'] || 0),
      date: row['Ngày'] || row['Ngay'] || row['date'] || new Date().toISOString().split('T')[0]),
      year: year || new Date().getFullYear(),
      createdAt: new Date().toISOString(),
    }));

    runningData.push(...newRecords);
    // saveRunningData(runningData); // Uncomment when ready to save

    // Calculate stats
    const stats = {
      totalRecords: newRecords.length,
      totalUsers: new Set(newRecords.map((r) => r.userName)).size,
      totalKm: newRecords.reduce((sum, r) => sum + r.km, 0),
    };

    return NextResponse.json({
      success: true,
      count: newRecords.length,
      stats,
    });
  } catch (error) {
    console.error('Error uploading data:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra khi upload file' },
      { status: 500 }
    );
  }
}

