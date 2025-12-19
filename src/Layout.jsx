import { Link, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from './features/theme/themeSlice.js'
import { IconButton } from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import CodeIcon from '@mui/icons-material/Code';

function Layout({ children }) {
  const dispatch = useDispatch()
  const mode = useSelector((state) => state.theme.mode)
  const location = useLocation();

  const isActive = (path) => location.pathname === path 
    ? "text-blue-600 dark:text-blue-400 font-semibold" 
    : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors";

  return (
    <div className="min-h-screen flex flex-col font-sans">
        
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <nav className="container mx-auto flex items-center justify-between py-4 px-6">
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                <CodeIcon className="text-blue-600 dark:text-blue-400" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-slate-100">
              Dev<span className="text-blue-600 dark:text-blue-400">Portfolio</span>
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/" className={isActive("/")}>Home</Link>
            <Link to="/lab2" className={isActive("/lab2")}>Lab 2</Link>
            <Link to="/lab3" className={isActive("/lab3")}>Lab 3</Link>
            <Link to="/todo-list" className={isActive("/todo-list")}>Lab 4 (MUI)</Link>
            
            <div className="border-l border-slate-300 dark:border-slate-700 pl-4 ml-2">
              <IconButton 
                onClick={() => dispatch(toggleTheme())} 
                color="inherit"
                className="text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-2 md:py-4">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 transition-colors duration-300">
        <div className="container mx-auto text-center text-sm text-slate-500 dark:text-slate-400">
          <p className="mb-2">© 2025 Student Project. All rights reserved.</p>
          <p className="opacity-75 text-xs">React SPA • Vite • Material UI • Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout