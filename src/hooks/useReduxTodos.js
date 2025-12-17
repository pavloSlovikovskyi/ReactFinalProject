import { useEffect, useMemo, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchTodos,
  setSearchTerm,
  setLimit,
  setCurrentPage,
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodoTitle,
} from '../features/todos/todosSlice.js'

export default function useReduxTodos() {
  const dispatch = useDispatch()
  const { todos, isLoading, error, currentPage, limit, searchTerm } =
    useSelector((state) => state.todos)

  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  const filteredTodos = useMemo(
    () =>
      todos.filter((t) =>
        t.todo.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [todos, searchTerm],
  )

  const displayTodos = useMemo(() => {
    const startIdx = (currentPage - 1) * limit
    return filteredTodos.slice(startIdx, startIdx + limit)
  }, [filteredTodos, currentPage, limit])

  const totalTodos = todos.length

  const maxPage = useMemo(
    () => Math.max(1, Math.ceil(filteredTodos.length / limit || 1)),
    [filteredTodos.length, limit],
  )

  const isLastPage = useMemo(
    () => currentPage >= maxPage,
    [currentPage, maxPage],
  )

  const handleSearchChange = useCallback(
    (e) => {
      dispatch(setSearchTerm(e.target.value))
    },
    [dispatch],
  )

  const handleLimitChange = useCallback(
    (e) => {
      dispatch(setLimit(Number(e.target.value)))
    },
    [dispatch],
  )

  const goToNextPage = useCallback(() => {
    if (!isLastPage) {
      dispatch(setCurrentPage(currentPage + 1))
    }
  }, [dispatch, currentPage, isLastPage])

  const goToPrevPage = useCallback(() => {
    if (currentPage > 1) {
      dispatch(setCurrentPage(currentPage - 1))
    }
  }, [dispatch, currentPage])

  const handleAddTodo = useCallback(
    (text) => {
      dispatch(addTodo(text))
    },
    [dispatch],
  )

  const handleToggleTodo = useCallback(
    (id) => {
      dispatch(toggleTodo(id))
    },
    [dispatch],
  )

  const handleDeleteTodo = useCallback(
    (id) => {
      dispatch(deleteTodo(id))
    },
    [dispatch],
  )

  const handleSaveTitle = useCallback(
    (id, newTitle) => {
      dispatch(editTodoTitle({ id, newTitle }))
    },
    [dispatch],
  )

  return {
    todos: displayTodos,
    isLoading,
    error,
    currentPage,
    limit,
    searchTerm,
    totalTodos,
    isLastPage,
    handleSearchChange,
    handleLimitChange,
    goToNextPage,
    goToPrevPage,
    handleAddTodo,
    handleToggleTodo,
    handleDeleteTodo,
    handleSaveTitle,
  }
}
