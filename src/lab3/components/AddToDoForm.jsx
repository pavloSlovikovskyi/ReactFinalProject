import React, { useState } from 'react';

function AddToDoForm({ onAddTodo }) {
  const [newTodoText, setNewTodoText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    onAddTodo(newTodoText);
    setNewTodoText('');
  };

  return (
    <form
      className="flex w-full mb-6 relative shadow-sm rounded-lg overflow-hidden group"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        value={newTodoText}
        onChange={(e) => setNewTodoText(e.target.value)}
        placeholder="Add new task..."
        className="flex-grow px-5 py-3 
                   bg-white dark:bg-slate-800 
                   text-slate-900 dark:text-white 
                   placeholder-slate-400 
                   focus:outline-none focus:ring-2 focus:ring-blue-500/50 z-10 transition-all"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 font-semibold transition-colors z-20"
      >
        Add
      </button>
    </form>
  );
}

export default React.memo(AddToDoForm);