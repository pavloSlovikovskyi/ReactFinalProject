import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider, useSelector } from 'react-redux'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import App from './App.jsx'
import './index.css'
import { store } from './store.js'

function ThemedApp() {
  const mode = useSelector((state) => state.theme.mode)

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'dark'
            ? {
                background: {
                  default: '#121212', // більш м’який темний фон
                  paper: '#1e1e1e',   // фон карток/панелей
                },
                text: {
                  primary: '#ffffff',
                  secondary: 'rgba(255,255,255,0.7)',
                },
              }
            : {
                // світла тема — залишаємо дефолт MUI
                background: {
                  default: '#f3f4f6', // можна підлаштувати під твій bg-gray-100
                  paper: '#ffffff',
                },
              }),
        },
      }),
    [mode],
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  )
}


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemedApp />
    </Provider>
  </React.StrictMode>,
)
