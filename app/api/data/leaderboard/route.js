import { NextResponse } from 'next/server';
import { getRunningData, getUsersData, getBadgesData, calculateStats } from '@/app/lib/excel';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = parseInt(searchParams.get('year')) || new Date().getFullYear();
    const sortBy = searchParams.get('sortBy') || 'totalKm';

    const runningData = getRunningData();
    const users = getUsersData();
    const badges = getBadgesData();

    // Filter by year
    const yearData = runningData.filter((d) => {
      const dataYear = new Date(d.date).getFullYear();
      return dataYear === year;
    });

    // Group by user
    const userStats = {};
    users.forEach((user) => {
      const userRuns = yearData.filter(
        (d) => d.userId === user.id || d.userName === user.name
      );
      const stats = calculateStats(userRuns, user.id);
      userStats[user.id] = {
        ...user,
        ...stats,
        badges: user.badges || [],
      };
    });

    // Convert to array and sort
    let leaderboard = Object.values(userStats);

    if (sortBy === 'totalKm') {
      leaderboard.sort((a, b) => b.totalKm - a.totalKm);
    } else if (sortBy === 'badges') {
      leaderboard.sort((a, b) => (b.badges?.length || 0) - (a.badges?.length || 0));
    } else if (sortBy === 'speed') {
      leaderboard.sort((a, b) => parseFloat(b.avgSpeed) - parseFloat(a.avgSpeed));
    }

    return NextResponse.json({ users: leaderboard });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json({ users: [] }, { status: 500 });
  }
}

