import { useNavigate } from 'react-router-dom'
import { Search, Bell, LogOut } from 'lucide-react'
import { getCurrentUser, logout } from '../services/api'
import './Header.css'

function Header() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  const displayName = user?.FullName || 'Administrator'
  const avatar = displayName.charAt(0).toUpperCase()

  return (
    <header className="admin-header">
      <div className="header-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Tìm kiếm sách, người dùng..."
        />
        <span className="search-shortcut">Search</span>
      </div>

      <div className="header-actions">
        <button className="notification-button" type="button">
          <Bell size={20} />
        </button>

        <div className="header-divider"></div>

        <div className="admin-profile">
          <div className="admin-avatar">{avatar}</div>

          <div className="admin-info">
            <strong>{displayName}</strong>
            <span>{user?.Email || 'Quản trị viên'}</span>
          </div>
        </div>

        <button
          className="logout-button"
          type="button"
          onClick={handleLogout}
          title="Đăng xuất"
        >
          <LogOut size={18} />
          <span>Đăng xuất</span>
        </button>
      </div>
    </header>
  )
}

export default Header