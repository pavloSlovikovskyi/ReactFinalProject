import { memo } from 'react'
import { Paper, Box, Typography, List } from '@mui/material'
import TaskItem from './TaskItem'

function TodoListMUI({
  todos, isLoading, error, editId, editValue,
  handleEditValueChange, startEditing, saveEdit,
  handleToggleTodo, handleDeleteTodo
}) {
  return (
    <Paper elevation={0} sx={{ overflow: 'hidden', border: 1, borderColor: 'divider' }}>
      {isLoading && (
        <Box p={4} textAlign="center">
          <Typography color="text.secondary">Loading tasks...</Typography>
        </Box>
      )}
      {error && (
        <Box p={4} textAlign="center">
          <Typography color="error">{error}</Typography>
        </Box>
      )}
      {!isLoading && !error && (
        <List disablePadding>
          {todos.map((todo) => (
            <TaskItem
              key={todo.id}
              todo={todo}
              editId={editId}
              editValue={editValue}
              startEditing={startEditing}
              saveEdit={saveEdit}
              handleEditValueChange={handleEditValueChange}
              handleToggleTodo={handleToggleTodo}
              handleDeleteTodo={handleDeleteTodo}
            />
          ))}
          {todos.length === 0 && (
            <Box p={4} textAlign="center">
              <Typography color="text.secondary">No tasks found.</Typography>
            </Box>
          )}
        </List>
      )}
    </Paper>
  )
}

export default memo(TodoListMUI)
