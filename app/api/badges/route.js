import { NextResponse } from 'next/server';
import { getBadgesData, saveBadgesData } from '@/app/lib/excel';
import { DEFAULT_BADGES } from '@/app/utils/constants';

export async function GET() {
  try {
    let badges = getBadgesData();
    
    // If no badges exist, initialize with default badges
    if (badges.length === 0) {
      badges = DEFAULT_BADGES;
      saveBadgesData(badges);
    }

    return NextResponse.json({ badges });
  } catch (error) {
    console.error('Error fetching badges:', error);
    return NextResponse.json({ badges: DEFAULT_BADGES }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const badges = getBadgesData();
    
    const newBadge = {
      id: body.id || Date.now().toString(),
      name: body.name,
      description: body.description,
      icon: body.icon || '🏅',
      condition: body.condition,
      color: body.color || 'from-yellow-400 to-orange-500',
    };

    badges.push(newBadge);
    saveBadgesData(badges);

    return NextResponse.json({ success: true, badge: newBadge });
  } catch (error) {
    console.error('Error creating badge:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra khi tạo danh hiệu' },
      { status: 500 }
    );
  }
}


