import { Link, Route, Routes } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from './features/theme/themeSlice.js'
import { IconButton } from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'


function Layout({children}) {
    const dispatch = useDispatch()
  const mode = useSelector((state) => state.theme.mode)
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow">
        <nav className="container mx-auto flex items-center justify-between py-4 px-4">
          <div className="font-bold text-xl text-blue-700">
            Student Portfolio
          </div>
          <div className="flex gap-4">
            <Link to="/" className="text-gray-700 hover:text-blue-700">
              Home
            </Link>
            <Link to="/lab2" className="text-gray-700 hover:text-blue-700">
              Lab 2
            </Link>
            <Link to="/lab3" className="text-gray-700 hover:text-blue-700">
              Lab 3
            </Link>
            <Link to="/todo-list" className="text-gray-700 hover:text-blue-700">
              Lab 4 - end (MUI)
            </Link>
            <IconButton
  onClick={() => dispatch(toggleTheme())}
  color="inherit"
>
  {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
</IconButton>

          </div>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {
            children
        }
      </main>

      <footer className="bg-white border-t py-4 text-center text-sm text-gray-500">
        React SPA • Vite • MUI • Redux
      </footer>
    </div>
  )
}

export default Layout
