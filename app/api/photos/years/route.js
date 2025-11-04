import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const PHOTOS_DATA_FILE = path.join(process.cwd(), 'private/photos/photos.json');

export async function GET() {
  try {
    if (!fs.existsSync(PHOTOS_DATA_FILE)) {
      return NextResponse.json({ years: [] });
    }

    const data = fs.readFileSync(PHOTOS_DATA_FILE, 'utf8');
    const photos = JSON.parse(data);

    const years = [...new Set(photos.map((photo) => {
      const year = photo.year || new Date(photo.date).getFullYear();
      return parseInt(year);
    }))].sort((a, b) => b - a);

    return NextResponse.json({ years });
  } catch (error) {
    console.error('Error fetching years:', error);
    return NextResponse.json({ years: [] }, { status: 500 });
  }
}


