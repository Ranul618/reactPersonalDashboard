import React, { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import { ClockSettings } from '../types';

interface ClockWidgetProps {
  settings: ClockSettings;
  onSettingsChange: (settings: ClockSettings) => void;
}

export function ClockWidget({ settings, onSettingsChange }: ClockWidgetProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: !settings.format24h,
    };

    if (settings.showSeconds) {
      options.second = '2-digit';
    }

    return date.toLocaleTimeString('en-US', options);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="relative bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 dark:border-gray-700/50 shadow-lg z-[1]">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Clock</h2>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-1 rounded-lg hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
        >
          <Settings className="w-4 h-4 text-white/70" />
        </button>
      </div>

      <div className="text-center">
        <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono">
          {formatTime(currentTime)}
        </div>
        <div className="text-sm text-white/70">
          {formatDate(currentTime)}
        </div>
      </div>

      {showSettings && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-lg p-4 border border-gray-200 dark:border-gray-700 shadow-xl z-[100]">
          <div className="space-y-3">
            <label className="flex items-center space-x-2 text-gray-800 dark:text-white">
              <input
                type="checkbox"
                checked={settings.format24h}
                onChange={(e) =>
                  onSettingsChange({ ...settings, format24h: e.target.checked })
                }
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm">24-hour format</span>
            </label>
            <label className="flex items-center space-x-2 text-gray-800 dark:text-white">
              <input
                type="checkbox"
                checked={settings.showSeconds}
                onChange={(e) =>
                  onSettingsChange({ ...settings, showSeconds: e.target.checked })
                }
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm">Show seconds</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}