import React, { useState } from 'react';
import { Plus, CreditCard as Edit, Trash2, Save, X } from 'lucide-react';
import { Note } from '../types';

interface NoteTakingProps {
  notes: Note[];
  onAddNote: (title: string, content: string) => void;
  onUpdateNote: (id: string, title: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

export function NoteTaking({ notes, onAddNote, onUpdateNote, onDeleteNote }: NoteTakingProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleSaveNew = () => {
    if (newTitle.trim() && newContent.trim()) {
      onAddNote(newTitle.trim(), newContent.trim());
      setNewTitle('');
      setNewContent('');
      setIsCreating(false);
    }
  };

  const handleSaveEdit = (id: string) => {
    if (newTitle.trim() && newContent.trim()) {
      onUpdateNote(id, newTitle.trim(), newContent.trim());
      setEditingId(null);
      setNewTitle('');
      setNewContent('');
    }
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setNewTitle(note.title);
    setNewContent(note.content);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsCreating(false);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 dark:border-gray-700/50 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Notes</h2>
        <button
          onClick={() => setIsCreating(true)}
          className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {isCreating && (
        <div className="mb-4 p-4 bg-white/10 dark:bg-black/10 rounded-lg border border-white/20 dark:border-gray-700/30">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Note title..."
            className="w-full mb-3 px-3 py-2 bg-white/20 dark:bg-black/20 text-white placeholder-white/50 rounded border border-white/30 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Write your note here..."
            rows={4}
            className="w-full mb-3 px-3 py-2 bg-white/20 dark:bg-black/20 text-white placeholder-white/50 rounded border border-white/30 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
          />
          <div className="flex justify-end space-x-2">
            <button
              onClick={cancelEdit}
              className="px-3 py-1 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <button
              onClick={handleSaveNew}
              className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
            >
              <Save className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3 max-h-80 overflow-y-auto">
        {notes.map((note) => (
          <div
            key={note.id}
            className="p-4 bg-white/10 dark:bg-black/10 rounded-lg border border-white/20 dark:border-gray-700/30"
          >
            {editingId === note.id ? (
              <div>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full mb-3 px-3 py-2 bg-white/20 dark:bg-black/20 text-white placeholder-white/50 rounded border border-white/30 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  rows={4}
                  className="w-full mb-3 px-3 py-2 bg-white/20 dark:bg-black/20 text-white placeholder-white/50 rounded border border-white/30 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                />
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={cancelEdit}
                    className="px-3 py-1 text-white/70 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleSaveEdit(note.id)}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-white">{note.title}</h3>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => startEdit(note)}
                      className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteNote(note.id)}
                      className="p-1 text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-white/80 text-sm whitespace-pre-wrap">{note.content}</p>
                <div className="text-xs text-white/50 mt-2">
                  {new Date(note.updatedAt).toLocaleDateString()}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {notes.length === 0 && !isCreating && (
        <p className="text-center text-white/50 py-8">No notes yet. Create your first note!</p>
      )}
    </div>
  );
}