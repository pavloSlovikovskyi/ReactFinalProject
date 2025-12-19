import Layout from './Layout.jsx'
import AppRoutes from './AppRoutes.jsx'
import ThemeProvider from './providers/ThemeProvider.jsx'

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <AppRoutes />
      </Layout>
    </ThemeProvider>
  )
}

export default App
