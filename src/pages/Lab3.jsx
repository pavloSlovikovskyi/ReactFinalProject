import AddToDoForm from '../lab3/components/AddToDoForm.jsx'
import ToDoListItem from '../lab3/components/ToDoListItem.jsx'
import { useState } from 'react'

function Lab3() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Buy bread', completed: false },
    { id: 2, text: 'Complete lab 3 React', completed: true },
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

  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-center text-white mb-4">
        To Do List React Lab3
      </h1>
      <AddToDoForm onAddTodo={addTodo} />
      <ul className="space-y-2">
        {todos.map((todo) => (
          <ToDoListItem
            key={todo.id}
            todo={todo}
            onToggleComplete={() => toggleComplete(todo.id)}
            onRemoveTodo={() => removeTodo(todo.id)}
          />
        ))}
      </ul>
    </div>
  )
}

export default Lab3
