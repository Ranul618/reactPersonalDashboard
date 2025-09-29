import React, { useState, useEffect } from 'react';
import { ThemeToggle } from './components/ThemeToggle';
import { BackgroundChanger } from './components/BackgroundChanger';
import { ClockWidget } from './components/ClockWidget';
import { WeatherWidget } from './components/WeatherWidget';
import { TodoList } from './components/TodoList';
import { NoteTaking } from './components/NoteTaking';
import { BookmarkManager } from './components/BookmarkManager';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Todo, Note, Bookmark, ClockSettings } from './types';

function App() {
  const [isDark, setIsDark] = useLocalStorage('darkMode', false);
  const [backgroundUrl, setBackgroundUrl] = useLocalStorage(
    'backgroundUrl',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop'
  );
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [notes, setNotes] = useLocalStorage<Note[]>('notes', []);
  const [bookmarks, setBookmarks] = useLocalStorage<Bookmark[]>('bookmarks', []);
  const [clockSettings, setClockSettings] = useLocalStorage<ClockSettings>('clockSettings', {
    format24h: false,
    showSeconds: true,
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const addNote = (title: string, content: string) => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title,
      content,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes([newNote, ...notes]);
  };

  const updateNote = (id: string, title: string, content: string) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, title, content, updatedAt: new Date() } : note
    ));
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const addBookmark = (title: string, url: string) => {
    const newBookmark: Bookmark = {
      id: crypto.randomUUID(),
      title,
      url: url.startsWith('http') ? url : `https://${url}`,
      createdAt: new Date(),
    };
    setBookmarks([newBookmark, ...bookmarks]);
  };

  const deleteBookmark = (id: string) => {
    setBookmarks(bookmarks.filter(bookmark => bookmark.id !== id));
  };

  return (
    <div 
      className="min-h-screen transition-colors duration-300 relative overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50"></div>
      
      {/* Controls */}
      <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
      <BackgroundChanger onBackgroundChange={setBackgroundUrl} />
      
      {/* Main content */}
      <div className="relative z-10 min-h-screen p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Top row - Clock and Weather */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ClockWidget 
              settings={clockSettings} 
              onSettingsChange={setClockSettings} 
            />
            <WeatherWidget />
          </div>
          
          {/* Main content grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <TodoList 
              todos={todos}
              onAddTodo={addTodo}
              onToggleTodo={toggleTodo}
              onDeleteTodo={deleteTodo}
            />
            
            <NoteTaking 
              notes={notes}
              onAddNote={addNote}
              onUpdateNote={updateNote}
              onDeleteNote={deleteNote}
            />
            
            <BookmarkManager 
              bookmarks={bookmarks}
              onAddBookmark={addBookmark}
              onDeleteBookmark={deleteBookmark}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;