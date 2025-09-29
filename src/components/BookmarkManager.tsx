import React, { useState } from 'react';
import { Plus, ExternalLink, Trash2, Bookmark } from 'lucide-react';
import { Bookmark as BookmarkType } from '../types';

interface BookmarkManagerProps {
  bookmarks: BookmarkType[];
  onAddBookmark: (title: string, url: string) => void;
  onDeleteBookmark: (id: string) => void;
}

export function BookmarkManager({ bookmarks, onAddBookmark, onDeleteBookmark }: BookmarkManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim() && newUrl.trim()) {
      onAddBookmark(newTitle.trim(), newUrl.trim());
      setNewTitle('');
      setNewUrl('');
      setIsAdding(false);
    }
  };

  const getFaviconUrl = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
    } catch {
      return null;
    }
  };

  return (
    <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 dark:border-gray-700/50 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Bookmarks</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="p-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 bg-white/10 dark:bg-black/10 rounded-lg border border-white/20 dark:border-gray-700/30">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Bookmark title..."
            className="w-full mb-3 px-3 py-2 bg-white/20 dark:bg-black/20 text-white placeholder-white/50 rounded border border-white/30 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full mb-3 px-3 py-2 bg-white/20 dark:bg-black/20 text-white placeholder-white/50 rounded border border-white/30 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setNewTitle('');
                setNewUrl('');
              }}
              className="px-3 py-2 text-white/70 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              Add
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {bookmarks.map((bookmark) => (
          <div
            key={bookmark.id}
            className="flex items-center space-x-3 p-3 bg-white/10 dark:bg-black/10 rounded-lg border border-white/20 dark:border-gray-700/30 hover:bg-white/20 dark:hover:bg-black/20 transition-colors group"
          >
            <div className="flex-shrink-0">
              {getFaviconUrl(bookmark.url) ? (
                <img
                  src={getFaviconUrl(bookmark.url)!}
                  alt=""
                  className="w-5 h-5"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).nextElementSibling!.classList.remove('hidden');
                  }}
                />
              ) : null}
              <Bookmark className="w-5 h-5 text-purple-400 hidden" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-medium truncate">{bookmark.title}</div>
              <div className="text-white/60 text-xs truncate">{bookmark.url}</div>
            </div>
            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <a
                href={bookmark.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => onDeleteBookmark(bookmark.id)}
                className="p-1 text-red-400 hover:text-red-300 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {bookmarks.length === 0 && (
        <p className="text-center text-white/50 py-8">No bookmarks yet. Add your favorite sites!</p>
      )}
    </div>
  );
}