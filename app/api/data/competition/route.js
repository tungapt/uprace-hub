import { NextResponse } from 'next/server';
import { getRunningData, saveRunningData, getBadgesData } from '@/app/lib/excel';

export async function POST(request) {
  try {
    const body = await request.json();
    const { participantName, km, time, date } = body;

    // Add new running record
    const runningData = getRunningData();
    const newRecord = {
      id: Date.now().toString(),
      userName: participantName,
      km: parseFloat(km),
      time: parseFloat(time),
      date: date,
      createdAt: new Date().toISOString(),
    };

    runningData.push(newRecord);
    // saveRunningData(runningData); // Uncomment when ready to save

    // Check for badges
    const badges = getBadgesData();
    const suggestedBadge = badges.find((badge) => {
      if (badge.condition.km && parseFloat(km) >= badge.condition.km) {
        return true;
      }
      if (badge.condition.speed) {
        const speed = (parseFloat(km) / (parseFloat(time) / 60));
        if (speed >= badge.condition.speed) {
          return true;
        }
      }
      return false;
    });

    return NextResponse.json({
      success: true,
      suggestedBadge: suggestedBadge || null,
    });
  } catch (error) {
    console.error('Error submitting competition:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'recent';
    const limit = parseInt(searchParams.get('limit')) || 10;

    const runningData = getRunningData();

    let results = [];
    if (type === 'recent') {
      results = runningData
        .sort((a, b) => {
          const dateA = new Date(a.date || a.createdAt);
          const dateB = new Date(b.date || b.createdAt);
          return dateB - dateA;
        })
        .slice(0, limit)
        .map(item => ({
          participantName: item.userName || item.participantName,
          km: item.km,
          time: item.time,
          date: item.date || item.createdAt,
        }));
    }

    return NextResponse.json({ results });
  } catch (error) {
    console.error('Error fetching competition results:', error);
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}

