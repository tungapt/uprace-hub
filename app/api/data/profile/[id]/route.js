import { NextResponse } from 'next/server';
import { getUsersData, getRunningData, calculateStats } from '@/app/lib/excel';

export async function GET(request, { params }) {
  try {
    const userId = params.id;
    const users = getUsersData();
    const user = users.find((u) => u.id === userId || u.email === userId);

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Không tìm thấy người dùng' },
        { status: 404 }
      );
    }

    const runningData = getRunningData();
    const userRuns = runningData.filter(
      (d) => d.userId === user.id || d.userName === user.name
    );
    const stats = calculateStats(userRuns, user.id);

    return NextResponse.json({
      success: true,
      user: {
        ...user,
        badges: user.badges || [],
      },
      stats,
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const userId = params.id;
    const body = await request.json();
    const users = getUsersData();
    const userIndex = users.findIndex((u) => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Không tìm thấy người dùng' },
        { status: 404 }
      );
    }

    users[userIndex] = { ...users[userIndex], ...body };
    // Save users - this would need to be implemented
    // saveUsersData(users);

    return NextResponse.json({
      success: true,
      user: users[userIndex],
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra' },
      { status: 500 }
    );
  }
}


