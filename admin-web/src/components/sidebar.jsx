import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  Tags,
  Users,
  History,
  Library,
} from 'lucide-react'
import './sidebar.css'

const menuItems = [
  {
    title: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Quản lý sách',
    path: '/books',
    icon: BookOpen,
  },
  {
    title: 'Danh mục',
    path: '/categories',
    icon: Tags,
  },
  {
    title: 'Người dùng',
    path: '/users',
    icon: Users,
  },
  {
    title: 'Lịch sử đọc',
    path: '/reading-history',
    icon: History,
  },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Library size={25} />
        </div>

        <div>
          <h2>Reading Admin</h2>
          <span>Library Management</span>
        </div>
      </div>

      <div className="sidebar-section-title">
        MENU CHÍNH
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-line" />
        <p>Reading App Admin</p>
        <span>Version 1.0.0</span>
      </div>
    </aside>
  )
}

export default Sidebar