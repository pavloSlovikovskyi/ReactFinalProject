import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Lab2 from './pages/Lab2'
import Lab3 from './pages/Lab3'
import TodoMUIPage from './pages/TodoMUIPage'

function AppRoutes()
{
    return(
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lab2" element={<Lab2 />} />
            <Route path="/lab3" element={<Lab3 />} />
            <Route path="/todo-list" element={<TodoMUIPage />} /> 
          </Routes>
    )
}
export default AppRoutes