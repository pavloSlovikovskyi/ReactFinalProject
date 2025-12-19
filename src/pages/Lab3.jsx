import AddToDoForm from '../lab3/components/AddToDoForm.jsx'
import ToDoListItem from '../lab3/components/ToDoListItem.jsx'
import { useState } from 'react'

function Lab3() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Analyze market trends', completed: false },
    { id: 2, text: 'Draft project proposal', completed: true },
    { id: 3, text: 'Review React documentation', completed: false },
  ])

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false }
    setTodos([...todos, newTodo])
  }

  const toggleComplete = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    ))
  }

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="max-w-xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Simple To-Do
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Local State Management (Lab 3)
        </p>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <AddToDoForm onAddTodo={addTodo} />
        
        <div className="mb-4 text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Tasks ({activeCount} remaining)
        </div>

        <ul className="space-y-0">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <ToDoListItem
                key={todo.id}
                todo={todo}
                onToggleComplete={() => toggleComplete(todo.id)}
                onRemoveTodo={() => removeTodo(todo.id)}
              />
            ))
          ) : (
            <div className="text-center py-10 text-slate-400">
              <p>No tasks yet. Add one above!</p>
            </div>
          )}
        </ul>
      </div>
    </div>
  )
}

export default Lab3