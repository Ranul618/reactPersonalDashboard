import React from 'react';
import { Cloud, Droplets, Wind } from 'lucide-react';
import { useWeather } from '../hooks/useWeather';

export function WeatherWidget() {
  const { weather, loading, error } = useWeather();

  if (loading) {
    return (
      <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 dark:border-gray-700/50 shadow-lg">
        <div className="animate-pulse">
          <div className="h-4 bg-white/20 rounded mb-4"></div>
          <div className="h-8 bg-white/20 rounded mb-2"></div>
          <div className="h-4 bg-white/20 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 dark:border-gray-700/50 shadow-lg">
        <h2 className="text-lg font-semibold text-white mb-4">Weather</h2>
        <p className="text-white/70 text-sm">Unable to load weather data</p>
      </div>
    );
  }

  return (
    <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 dark:border-gray-700/50 shadow-lg">
      <h2 className="text-lg font-semibold text-white mb-4">Weather</h2>
      
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-3xl font-bold text-white">{weather.temperature}°C</div>
          <div className="text-sm text-white/70 capitalize">{weather.description}</div>
        </div>
        <div className="text-right">
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
            className="w-16 h-16"
          />
        </div>
      </div>

      <div className="text-sm text-white/70 mb-2">{weather.location}</div>

      <div className="flex justify-between text-xs text-white/60">
        <div className="flex items-center space-x-1">
          <Droplets className="w-3 h-3" />
          <span>{weather.humidity}%</span>
        </div>
        <div className="flex items-center space-x-1">
          <Wind className="w-3 h-3" />
          <span>{weather.windSpeed} m/s</span>
        </div>
      </div>
    </div>
  );
}