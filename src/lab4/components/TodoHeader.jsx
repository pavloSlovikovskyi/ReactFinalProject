// src/lab4/components/TodoHeader.jsx
import { memo } from 'react'
import { Box, Chip, Typography } from '@mui/material'
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck'

function TodoHeader() {
  return (
    <Box mb={4} textAlign="center">
      <Chip
        icon={<PlaylistAddCheckIcon />}
        label="Redux + MUI Lab"
        color="primary"
        variant="outlined"
        sx={{ mb: 2 }}
      />
      <Typography variant="h3" component="h1" fontWeight={800} gutterBottom>
        Task Manager
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Advanced Todo App with Pagination, Search & Persistence
      </Typography>
    </Box>
  )
}

export default memo(TodoHeader)
