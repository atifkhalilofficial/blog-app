import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './auth/LoginPage'
import Register from './auth/Register'
import Post from './pages/Post'
import CreatePost from './pages/CreatePost'
import EditPost from './pages/EditPost'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to='/login' />
}

const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to='/login' />
  if (user.role !== 'admin') return <Navigate to='/' />
  return children
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Post />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<Register />} />
        <Route path='/create' element={<PrivateRoute><CreatePost /></PrivateRoute>} />
        <Route path='/edit/:id' element={<PrivateRoute><EditPost /></PrivateRoute>} />
        <Route path='/dashboard' element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
        <Route path='/admin' element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App