import { useState, useCallback } from 'react'
import useReduxTodos from '../hooks/useReduxTodos'
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  List,
  ListItem,
  ListItemText,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import SaveIcon from '@mui/icons-material/Save'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import AddIcon from '@mui/icons-material/Add'

function TodoMUIPage() {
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
    <Box
      maxWidth={600}
      mx="auto"
      display="flex"
      flexDirection="column"
      gap={2}
    >
      <Typography variant="h4" fontWeight={700} color="primary" mb={2}>
        To Do List React Lab4-6 (MUI + Redux + hook)
      </Typography>

      {/* Add form */}
      <Card sx={{ bgcolor: 'background.paper' }}>
        <CardContent>
          <Stack direction="row" spacing={2}>
            <TextField
              fullWidth
              size="small"
              label="Add new task"
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={onAddClick}
            >
              Add
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* Search + pagination controls */}
      <Card sx={{ bgcolor: 'background.paper' }}>
        <CardContent>
          <Stack spacing={2}>
            <TextField
              fullWidth
              size="small"
              label="Search task"
              value={searchTerm}
              onChange={handleSearchChange}
            />

            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="space-between"
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<ArrowBackIcon />}
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  onClick={goToNextPage}
                  disabled={isLastPage}
                >
                  Next
                </Button>
              </Stack>

              <Typography variant="body2">
                Page {currentPage} | Total: {totalTodos}
              </Typography>

              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel id="limit-label">Per page</InputLabel>
                <Select
                  labelId="limit-label"
                  value={limit}
                  label="Per page"
                  onChange={handleLimitChange}
                >
                  {[5, 10, 20].map((n) => (
                    <MenuItem key={n} value={n}>
                      {n} per page
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Loading / error */}
      {isLoading && (
        <Typography align="center" color="text.secondary">
          Loading...
        </Typography>
      )}
      {error && (
        <Typography align="center" color="error">
          {error}
        </Typography>
      )}

      {/* List */}
      <Card sx={{ bgcolor: 'background.paper' }}>
        <CardContent>
          <List sx={{ width: '100%' }}>
            {todos.map((todo) => (
              <ListItem
                key={todo.id}
                divider
                secondaryAction={
                  <Stack direction="row" spacing={1}>
                    {editId === todo.id ? (
                      <IconButton
                        edge="end"
                        color="success"
                        onClick={() => saveEdit(todo.id)}
                      >
                        <SaveIcon />
                      </IconButton>
                    ) : (
                      <IconButton
                        edge="end"
                        color="warning"
                        onClick={() => startEditing(todo.id, todo.todo)}
                      >
                        <EditIcon />
                      </IconButton>
                    )}
                    <IconButton
                      edge="end"
                      color="error"
                      onClick={() => handleDeleteTodo(todo.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Stack>
                }
              >
                <Checkbox
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                />
                {editId === todo.id ? (
                  <TextField
                    size="small"
                    value={editValue}
                    onChange={handleEditValueChange}
                    onBlur={() => saveEdit(todo.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(todo.id)
                    }}
                    autoFocus
                  />
                ) : (
                  <ListItemText
                    primary={todo.todo}
                    sx={{
                      textDecoration: todo.completed ? 'line-through' : 'none',
                      opacity: todo.completed ? 0.4 : 1,
                    }}
                  />
                )}
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  )
}

export default TodoMUIPage
