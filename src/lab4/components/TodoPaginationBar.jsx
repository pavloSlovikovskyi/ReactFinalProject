import { memo } from 'react'
import {
  Stack,
  Typography,
  Button,
  FormControl,
  Select,
  MenuItem,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

function TodoPaginationBar({
  currentPage,
  totalTodos,
  limit,
  isLastPage,
  goToPrevPage,
  goToNextPage,
  handleLimitChange,
}) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      justifyContent="space-between"
      alignItems="center"
      spacing={2}
      sx={{ px: 1 }}
    >
      <Typography variant="body2" color="text.secondary">
        Showing page <b>{currentPage}</b> (Total: {totalTodos})
      </Typography>

      <Stack direction="row" spacing={1} alignItems="center">
        <Button
          variant="outlined"
          size="small"
          startIcon={<ArrowBackIcon />}
          onClick={goToPrevPage}
          disabled={currentPage === 1}
        >
          Prev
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
        <FormControl size="small" sx={{ minWidth: 100, ml: 1 }}>
          <Select
            value={limit}
            onChange={handleLimitChange}
            displayEmpty
            inputProps={{ 'aria-label': 'Without label' }}
          >
            <MenuItem value={5}>5 / page</MenuItem>
            <MenuItem value={10}>10 / page</MenuItem>
            <MenuItem value={20}>20 / page</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Stack>
  )
}

export default memo(TodoPaginationBar)
