import { Navigate, Outlet } from 'react-router-dom'
import { getToken, getCurrentUser } from '../services/api'

function ProtectedRoute() {
  const token = getToken()
  const user = getCurrentUser()

  // Chưa đăng nhập hoặc không có thông tin tài khoản
  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  // Chỉ tài khoản Admin được truy cập
  if (user.Role !== 'admin') {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute