import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_URL = 'https://dummyjson.com/todos'

// thunk для початкового завантаження з API
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const res = await fetch(API_URL)
  const data = await res.json()
  return data.todos
})

const initialState = {
  todos: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  limit: 10,
  searchTerm: '',
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload
      state.currentPage = 1
    },
    setLimit(state, action) {
      state.limit = action.payload
      state.currentPage = 1
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload
    },
    addTodo(state, action) {
      const text = action.payload
      const newTodo = {
        id: Date.now(),
        todo: text,
        completed: false,
        userId: 1,
      }
      state.todos.push(newTodo)
    },
    deleteTodo(state, action) {
      const id = action.payload
      state.todos = state.todos.filter((t) => t.id !== id)
    },
    toggleTodo(state, action) {
      const id = action.payload
      const todo = state.todos.find((t) => t.id === id)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    editTodoTitle(state, action) {
      const { id, newTitle } = action.payload
      const todo = state.todos.find((t) => t.id === id)
      if (todo) {
        todo.todo = newTitle
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.isLoading = false
        state.todos = action.payload
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to load todos'
      })
  },
})

export const {
  setSearchTerm,
  setLimit,
  setCurrentPage,
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodoTitle,
} = todosSlice.actions

export default todosSlice.reducer
