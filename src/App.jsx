import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import JwtCallback from './pages/JwtCallback'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/callback" element={<JwtCallback />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
