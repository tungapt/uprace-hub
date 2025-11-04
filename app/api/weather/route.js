import { NextResponse } from 'next/server';
import { getWeatherData, saveWeatherData } from '@/app/lib/excel';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const year = searchParams.get('year');

    let weather = getWeatherData();

    if (date) {
      weather = weather.filter((w) => w.date === date);
    }

    if (year) {
      weather = weather.filter((w) => {
        const weatherYear = new Date(w.date).getFullYear();
        return weatherYear === parseInt(year);
      });
    }

    return NextResponse.json({ weather });
  } catch (error) {
    console.error('Error fetching weather:', error);
    return NextResponse.json({ weather: [] }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { date, condition, temperature, description } = body;

    if (!date || !condition) {
      return NextResponse.json(
        { success: false, message: 'Vui lòng nhập đầy đủ thông tin' },
        { status: 400 }
      );
    }

    const weather = getWeatherData();
    
    // Check if weather for this date already exists
    const existingIndex = weather.findIndex((w) => w.date === date);
    
    const weatherEntry = {
      date,
      condition,
      temperature: temperature || null,
      description: description || '',
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      weather[existingIndex] = weatherEntry;
    } else {
      weather.push(weatherEntry);
    }

    saveWeatherData(weather);

    return NextResponse.json({ success: true, weather: weatherEntry });
  } catch (error) {
    console.error('Error saving weather:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra khi lưu thời tiết' },
      { status: 500 }
    );
  }
}


