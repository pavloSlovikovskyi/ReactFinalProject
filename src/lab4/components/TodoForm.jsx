import { memo } from 'react'
import { Paper, Stack, TextField, Button, Divider } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'

function TodoForm({
  newTodoText,
  setNewTodoText,
  searchTerm,
  handleSearchChange,
  onAddClick,
}) {
  return (
    <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: 'divider' }}>
      <Stack spacing={2}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="What needs to be done?"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onAddClick()}
            InputProps={{
              startAdornment: <AddIcon color="action" sx={{ mr: 1 }} />,
            }}
          />
          <Button
            variant="contained"
            size="large"
            onClick={onAddClick}
            disabled={!newTodoText.trim()}
            sx={{ px: 4, whiteSpace: 'nowrap' }}
          >
            Add Task
          </Button>
        </Stack>

        <Divider sx={{ my: 1 }}>or search existing</Divider>

        <TextField
          fullWidth
          size="small"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
          }}
        />
      </Stack>
    </Paper>
  )
}


export default memo(TodoForm, (prev, next) => {
  return prev.searchTerm === next.searchTerm && 
         prev.newTodoText === next.newTodoText
})

