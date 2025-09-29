import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';

interface BackgroundChangerProps {
  onBackgroundChange: (url: string) => void;
}

export function BackgroundChanger({ onBackgroundChange }: BackgroundChangerProps) {
  const [loading, setLoading] = useState(false);

  const changeBackground = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.unsplash.com/photos/random?query=landscape&orientation=landscape&w=1920&h=1080', {
        headers: {
          'Authorization': 'Client-ID your-unsplash-access-key' // Note: This would need a real Unsplash API key
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        onBackgroundChange(data.urls.full);
      } else {
        // Fallback to a curated list of landscape images
        const fallbackImages = [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
          'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1920&h=1080&fit=crop',
          'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1920&h=1080&fit=crop',
          'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop',
          'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1920&h=1080&fit=crop'
        ];
        const randomImage = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
        onBackgroundChange(randomImage);
      }
    } catch (error) {
      console.error('Error fetching background:', error);
      // Use fallback images on error
      const fallbackImages = [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
        'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1920&h=1080&fit=crop',
      ];
      const randomImage = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
      onBackgroundChange(randomImage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={changeBackground}
      disabled={loading}
      className="fixed top-4 right-20 z-50 p-3 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/30 dark:border-gray-700/50 hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 shadow-lg disabled:opacity-50"
      aria-label="Change background"
    >
      <RefreshCw className={`w-5 h-5 text-white ${loading ? 'animate-spin' : ''}`} />
    </button>
  );
}