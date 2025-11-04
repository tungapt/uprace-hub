import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const PHOTOS_DIR = path.join(process.cwd(), 'private/photos');
const PHOTOS_DATA_FILE = path.join(PHOTOS_DIR, 'photos.json');

// Ensure directory exists
if (!fs.existsSync(PHOTOS_DIR)) {
  fs.mkdirSync(PHOTOS_DIR, { recursive: true });
}

function getPhotosData() {
  if (!fs.existsSync(PHOTOS_DATA_FILE)) {
    return [];
  }
  try {
    const data = fs.readFileSync(PHOTOS_DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function savePhotosData(photos) {
  fs.writeFileSync(PHOTOS_DATA_FILE, JSON.stringify(photos, null, 2));
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get('year');
    
    let photos = getPhotosData();
    
    if (year) {
      photos = photos.filter((photo) => {
        const photoYear = new Date(photo.date).getFullYear();
        return photoYear === parseInt(year);
      });
    }

    return NextResponse.json({ photos });
  } catch (error) {
    console.error('Error fetching photos:', error);
    return NextResponse.json({ photos: [] }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const description = formData.get('description');
    const year = formData.get('year');

    if (!file) {
      return NextResponse.json(
        { success: false, message: 'Không có file được upload' },
        { status: 400 }
      );
    }

    // Save file
    const fileId = Date.now().toString();
    const filePath = path.join(PHOTOS_DIR, `${fileId}.jpg`);
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(filePath, buffer);

    // Save photo data
    const photos = getPhotosData();
    const newPhoto = {
      id: fileId,
      description: description || '',
      date: new Date().toISOString(),
      year: year || new Date().getFullYear(),
      path: filePath,
    };

    photos.push(newPhoto);
    savePhotosData(photos);

    return NextResponse.json({ success: true, photo: newPhoto });
  } catch (error) {
    console.error('Error uploading photo:', error);
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra khi upload ảnh' },
      { status: 500 }
    );
  }
}


