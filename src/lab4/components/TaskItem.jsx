import { memo } from 'react'
import {
  ListItem, ListItemText, Checkbox, TextField, IconButton, Stack
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import SaveIcon from '@mui/icons-material/Save'
import DeleteIcon from '@mui/icons-material/Delete'

const TaskItem = memo(({ 
  todo, editId, editValue, 
  startEditing, saveEdit, handleEditValueChange,
  handleToggleTodo, handleDeleteTodo 
}) => {
  return (
    <ListItem
      divider
      sx={{ 
        bgcolor: todo.completed ? 'action.hover' : 'transparent',
        transition: 'background-color 0.2s'
      }}
      secondaryAction={
        <Stack direction="row" spacing={0.5}>
          {editId === todo.id ? (
            <IconButton edge="end" color="primary" onClick={() => saveEdit(todo.id)}>
              <SaveIcon />
            </IconButton>
          ) : (
            <IconButton edge="end" color="default" onClick={() => startEditing(todo.id, todo.todo)}>
              <EditIcon />
            </IconButton>
          )}
          <IconButton edge="end" color="error" onClick={() => handleDeleteTodo(todo.id)}>
            <DeleteIcon />
          </IconButton>
        </Stack>
      }
    >
      <Checkbox
        checked={todo.completed}
        onChange={() => handleToggleTodo(todo.id)}
        color="primary"
      />
      {editId === todo.id ? (
        <TextField
          fullWidth
          variant="standard"
          value={editValue}
          onChange={handleEditValueChange}
          onBlur={() => saveEdit(todo.id)}
          onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
          autoFocus
        />
      ) : (
        <ListItemText
          primary={todo.todo}
          primaryTypographyProps={{
            sx: {
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.completed ? 'text.disabled' : 'text.primary',
              fontWeight: todo.completed ? 400 : 500,
            }
          }}
        />
      )}
    </ListItem>
  )
})

TaskItem.displayName = 'TaskItem'
export default TaskItem
