import { NextResponse } from 'next/server';
import { getRunningData, getUsersData } from '@/app/lib/excel';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get('year');
    const userId = searchParams.get('userId');
    const date = searchParams.get('date');

    let data = getRunningData();
    const users = getUsersData();

    // Filter by year
    if (year) {
      data = data.filter((d) => {
        const dataYear = new Date(d.date).getFullYear();
        return dataYear === parseInt(year);
      });
    }

    // Filter by user
    if (userId) {
      const user = users.find((u) => u.id === userId);
      if (user) {
        data = data.filter(
          (d) => d.userId === userId || d.userName === user.name
        );
      }
    }

    // Filter by date
    if (date) {
      data = data.filter((d) => d.date === date);
    }

    // Add user names
    const dataWithNames = data.map((item) => {
      const user = users.find(
        (u) => u.id === item.userId || u.name === item.userName
      );
      return {
        ...item,
        userName: user?.name || item.userName,
      };
    });

    return NextResponse.json({ data: dataWithNames });
  } catch (error) {
    console.error('Error fetching data:', error);
    return NextResponse.json({ data: [] }, { status: 500 });
  }
}


