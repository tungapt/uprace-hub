import { NextResponse } from 'next/server';
import { authenticateUser } from '@/app/lib/auth';

export async function POST(request) {
  try {
    const body = await request.json();
    const { emailOrEmployeeId, password } = body;

    console.log('Login attempt:', { emailOrEmployeeId, passwordLength: password?.length });

    if (!emailOrEmployeeId || !password) {
      return NextResponse.json(
        { success: false, message: 'Vui lòng nhập đầy đủ thông tin' },
        { status: 400 }
      );
    }

    const result = await authenticateUser(emailOrEmployeeId, password);
    console.log('Auth result:', { success: result.success, message: result.message });

    if (result.success) {
      const response = NextResponse.json({
        success: true,
        user: {
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
          role: result.user.role,
        },
        token: result.token,
      });

      // Set cookie
      response.cookies.set('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60, // 7 days
      });

      return response;
    } else {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra khi đăng nhập', error: error.message },
      { status: 500 }
    );
  }
}

