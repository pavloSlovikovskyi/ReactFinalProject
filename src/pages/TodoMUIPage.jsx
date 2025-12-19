import { useState, useCallback, useMemo } from 'react'
import { useSelector } from 'react-redux'
import useReduxTodos from '../hooks/useReduxTodos'
import { Box, Stack, ThemeProvider, createTheme } from '@mui/material'

import TodoHeader from '../lab4/components/TodoHeader'
import TodoForm from '../lab4/components/TodoForm'
import TodoPaginationBar from '../lab4/components/TodoPaginationBar'
import TodoListMUI from '../lab4/components/TodoListMUI'

function TodoMUIPage() {
  const mode = useSelector((state) => state.theme.mode)

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: '#2563eb' },
          background: {
            paper: mode === 'dark' ? '#1e293b' : '#ffffff',
            default: mode === 'dark' ? '#0f172a' : '#f8fafc',
          },
          text: {
            primary: mode === 'dark' ? '#f1f5f9' : '#0f172a',
          },
        },
        shape: { borderRadius: 12 },
        typography: { fontFamily: 'inherit' },
      }),
    [mode],
  )

  const {
    todos,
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
  } = useReduxTodos()

  const [editId, setEditId] = useState(null)
  const [editValue, setEditValue] = useState('')
  const [newTodoText, setNewTodoText] = useState('')

  const startEditing = useCallback((id, value) => {
    setEditId(id)
    setEditValue(value)
  }, [])

  const saveEdit = useCallback(
    (id) => {
      if (editValue.trim()) {
        handleSaveTitle(id, editValue)
      }
      setEditId(null)
      setEditValue('')
    },
    [editValue, handleSaveTitle],
  )

  const handleEditValueChange = useCallback((e) => {
    setEditValue(e.target.value)
  }, [])

  const onAddClick = useCallback(() => {
    if (!newTodoText.trim()) return
    handleAddTodo(newTodoText)
    setNewTodoText('')
  }, [handleAddTodo, newTodoText])

  return (
    <ThemeProvider theme={muiTheme}>
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Box maxWidth="md" mx="auto" sx={{ pb: 4 }}>
          <TodoHeader />

          <Stack spacing={3}>
            <TodoForm
              newTodoText={newTodoText}
              setNewTodoText={setNewTodoText}
              searchTerm={searchTerm}
              handleSearchChange={handleSearchChange}
              onAddClick={onAddClick}
            />

            <TodoPaginationBar
              currentPage={currentPage}
              totalTodos={totalTodos}
              limit={limit}
              isLastPage={isLastPage}
              goToPrevPage={goToPrevPage}
              goToNextPage={goToNextPage}
              handleLimitChange={handleLimitChange}
            />

            <TodoListMUI
              todos={todos}
              isLoading={isLoading}
              error={error}
              editId={editId}
              editValue={editValue}
              handleEditValueChange={handleEditValueChange}
              startEditing={startEditing}
              saveEdit={saveEdit}
              handleToggleTodo={handleToggleTodo}
              handleDeleteTodo={handleDeleteTodo}
            />
          </Stack>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default TodoMUIPage
