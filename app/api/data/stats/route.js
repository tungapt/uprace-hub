import { NextResponse } from 'next/server';
import { getRunningData, getUsersData } from '@/app/lib/excel';

export async function GET() {
  try {
    const runningData = getRunningData();
    const users = getUsersData();

    const totalKm = runningData.reduce((sum, d) => sum + (parseFloat(d.km) || 0), 0);
    const totalRuns = runningData.length;
    const totalParticipants = users.length;

    // Count active users (users with running data)
    const userIds = new Set(runningData.map(d => d.userId || d.userName));
    const activeUsers = userIds.size;

    return NextResponse.json({
      totalParticipants,
      totalKm,
      totalRuns,
      activeUsers,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      {
        totalParticipants: 0,
        totalKm: 0,
        totalRuns: 0,
        activeUsers: 0,
      },
      { status: 500 }
    );
  }
}


