import React from 'react';

function ToDoListItem({
  todo,
  onToggleComplete,
  onRemoveTodo,
  onStartEditing,
  isEditing,
  editValue,
  onEditValueChange,
  onSaveEdit,
}) {
  return (
    <li className="flex items-center justify-between p-4 mb-3 
                   bg-white dark:bg-slate-800 
                   border border-slate-200 dark:border-slate-700 
                   rounded-xl shadow-sm hover:shadow-md transition-all">
      
      <div className="flex items-center space-x-4 overflow-hidden">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggleComplete}
          className="w-5 h-5 cursor-pointer accent-blue-600 rounded focus:ring-0"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={onEditValueChange}
            onBlur={onSaveEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSaveEdit();
            }}
            className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white px-2 py-1 rounded focus:outline-none border border-blue-500"
            autoFocus
          />
        ) : (
          <span
            className={`text-base truncate transition-all duration-300 ${
              todo.completed 
                ? 'line-through text-slate-400 decoration-slate-400' 
                : 'text-slate-700 dark:text-slate-200'
            }`}
          >
            {todo.todo || todo.text}
          </span>
        )}
      </div>

      <div className="flex space-x-2 shrink-0">
        {isEditing ? (
          <button
            onClick={onSaveEdit}
            className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-3 py-1 rounded-md transition"
          >
            Save
          </button>
        ) : (
           onStartEditing && (
            <button
              className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-700 px-3 py-1 rounded-md transition"
              onClick={onStartEditing}
            >
              Edit
            </button>
           )
        )}
        <button
          className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded-md transition"
          onClick={onRemoveTodo}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default React.memo(ToDoListItem);