import React, { useState } from 'react';
import { Plus, Check, Trash2 } from 'lucide-react';
import { Todo } from '../types';

interface TodoListProps {
  todos: Todo[];
  onAddTodo: (text: string) => void;
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
}

export function TodoList({ todos, onAddTodo, onToggleTodo, onDeleteTodo }: TodoListProps) {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      onAddTodo(newTodo.trim());
      setNewTodo('');
    }
  };

  return (
    <div className="bg-white/10 dark:bg-black/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 dark:border-gray-700/50 shadow-lg">
      <h2 className="text-lg font-semibold text-white mb-4">Todo List</h2>
      
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 bg-white/20 dark:bg-black/20 text-white placeholder-white/50 rounded-lg border border-white/30 dark:border-gray-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
          />
          <button
            type="submit"
            className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </form>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center space-x-3 p-3 bg-white/10 dark:bg-black/10 rounded-lg border border-white/20 dark:border-gray-700/30"
          >
            <button
              onClick={() => onToggleTodo(todo.id)}
              className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center ${
                todo.completed
                  ? 'bg-green-500 border-green-500'
                  : 'border-white/50 hover:border-white/70'
              }`}
            >
              {todo.completed && <Check className="w-3 h-3 text-white" />}
            </button>
            <span
              className={`flex-1 text-white ${
                todo.completed ? 'line-through opacity-50' : ''
              }`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => onDeleteTodo(todo.id)}
              className="flex-shrink-0 p-1 text-red-400 hover:text-red-300 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {todos.length === 0 && (
        <p className="text-center text-white/50 py-8">No todos yet. Add one above!</p>
      )}
    </div>
  );
}