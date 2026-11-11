import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, LockKeyhole, Mail } from 'lucide-react'
import { login } from '../services/api'
import './Login.css'

function Login() {
  const navigate = useNavigate()

  const [Email, setEmail] = useState('')
  const [Password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
      await login(Email.trim(), Password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Đăng nhập thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <BookOpen size={34} />
        </div>

        <h1>Reading Admin</h1>
        <p className="login-subtitle">
          Đăng nhập vào hệ thống quản lý thư viện
        </p>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="email">Email</label>
            <div className="login-input">
              <Mail size={18} />
              <input
                id="email"
                type="email"
                placeholder="Nhập email quản trị"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="password">Mật khẩu</label>
            <div className="login-input">
              <LockKeyhole size={18} />
              <input
                id="password"
                type="password"
                placeholder="Nhập mật khẩu"
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        <p className="login-footer">
          Reading App Management System
        </p>
      </div>
    </div>
  )
}

export default Login