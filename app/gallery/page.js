'use client';

import { useState, useEffect } from 'react';
import GameCard from '../components/GameCard';

export default function GalleryPage() {
  const [photos, setPhotos] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [years, setYears] = useState([]);

  useEffect(() => {
    fetchPhotos();
  }, [selectedYear]);

  const fetchPhotos = async () => {
    try {
      const response = await fetch(`/api/photos?year=${selectedYear}`);
      const data = await response.json();
      setPhotos(data.photos || []);
      
      // Get available years
      const yearsResponse = await fetch('/api/photos/years');
      const yearsData = await yearsResponse.json();
      setYears(yearsData.years || []);
    } catch (error) {
      console.error('Error fetching photos:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            📸 Thư viện ảnh
          </h1>
        </div>

        {/* Year Filter */}
        <div className="mb-8 flex justify-center">
          <div className="flex space-x-2 bg-white p-2 rounded-lg shadow-lg">
            {years.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-6 py-2 rounded-lg font-bold transition-all duration-300 ${
                  selectedYear === year
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Grid */}
        {photos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, idx) => (
              <GameCard key={idx} className="overflow-hidden">
                <div className="relative aspect-video bg-gray-200 rounded-lg mb-4 overflow-hidden">
                  <img
                    src={`/api/photos/${photo.id}/image`}
                    alt={photo.description || 'Photo'}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                {photo.description && (
                  <p className="text-gray-700 font-semibold">{photo.description}</p>
                )}
                {photo.date && (
                  <p className="text-sm text-gray-500 mt-2">
                    📅 {new Date(photo.date).toLocaleDateString('vi-VN')}
                  </p>
                )}
              </GameCard>
            ))}
          </div>
        ) : (
          <GameCard>
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📷</div>
              <p className="text-xl text-gray-600">Chưa có ảnh nào cho năm {selectedYear}</p>
            </div>
          </GameCard>
        )}
      </div>
    </div>
  );
}


