import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import AdminLayout from './layouts/AdminLayout'
import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

function PlaceholderPage({ title }) {
  return (
    <div className="placeholder-page">
      <h1>{title}</h1>
      <p>Chức năng này sẽ được xây dựng ở các bước tiếp theo.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/books" element={<Books />} />
            <Route
              path="/categories"
              element={<PlaceholderPage title="Quản lý danh mục" />}
            />
            <Route
              path="/users"
              element={<PlaceholderPage title="Quản lý người dùng" />}
            />
            <Route
              path="/reading-history"
              element={<PlaceholderPage title="Lịch sử đọc" />}
            />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App