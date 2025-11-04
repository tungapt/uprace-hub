import { NextResponse } from 'next/server';
import { getRunningData } from '@/app/lib/excel';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit')) || 10;

    const runningData = getRunningData();

    const results = runningData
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

    return NextResponse.json({ results });
  } catch (error) {
    console.error('Error fetching competition results:', error);
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}


