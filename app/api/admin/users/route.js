import { NextResponse } from 'next/server';
import { getUsersData, saveUsersData, getRunningData } from '@/app/lib/excel';
import { verifyToken, hashPassword } from '@/app/lib/auth';

export async function GET(request) {
  try {
    // Check admin auth
    const token = request.cookies.get('token')?.value;
    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const users = getUsersData();
    const runningData = getRunningData();

    // Add total km to each user
    const usersWithStats = users.map((user) => {
      const userRuns = runningData.filter(
        (d) => d.userId === user.id || d.userName === user.name
      );
      const totalKm = userRuns.reduce((sum, d) => sum + (parseFloat(d.km) || 0), 0);
      return {
        ...user,
        totalKm,
      };
    });

    return NextResponse.json({ users: usersWithStats });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ users: [] }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    // Check admin auth
    const token = request.cookies.get('token')?.value;
    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, email, employeeId, password, role } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: 'Vui lòng nhập đầy đủ thông tin' },
        { status: 400 }
      );
    }

    const users = getUsersData();

    // Check if user exists
    if (users.find((u) => u.email === email)) {
      return NextResponse.json(
        { success: false, message: 'Email đã tồn tại' },
        { status: 400 }
      );
    }

    // Create new user
    const hashedPassword = await hashPassword(password);
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      employeeId: employeeId || '',
      password: hashedPassword,
      role: role || 'user',
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsersData(users);

    return NextResponse.json({
      success: true,
      user: {
        ...newUser,
        password: undefined, // Don't send password back
      },
    });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra khi tạo người dùng' },
      { status: 500 }
    );
  }
}

