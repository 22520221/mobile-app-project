
import { useState } from 'react'

function UserForm({
  user = null,
  currentUserId = null,
  onSubmit,
  onCancel,
}) {
  const isEditing = user !== null

  const isCurrentUser =
    isEditing &&
    currentUserId !== null &&
    Number(user.UserID) === Number(currentUserId)

  const [fullName, setFullName] = useState(
    user?.FullName ?? ''
  )

  const [email, setEmail] = useState(
    user?.Email ?? ''
  )

  const [password, setPassword] = useState('')

  const [role, setRole] = useState(
    user?.Role ?? 'user'
  )

  const [isActive, setIsActive] = useState(
    user?.IsActive ?? true
  )

  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')

    if (!fullName.trim() || fullName.trim().length > 150) {
      setFormError('Họ và tên phải có từ 1 đến 150 ký tự.')
      return
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      email.trim().length > 255
    ) {
      setFormError('Email không hợp lệ.')
      return
    }

    if (
      (!isEditing || password !== '') &&
      (password.length < 8 || password.length > 72)
    ) {
      setFormError('Mật khẩu phải có từ 8 đến 72 ký tự.')
      return
    }

    const payload = {
      FullName: fullName.trim(),
      Email: email.trim().toLowerCase(),
      Role: isCurrentUser ? user.Role : role,
      IsActive: isCurrentUser ? user.IsActive : isActive,
    }

    if (password !== '') {
      payload.Password = password
    }

    try {
      setSubmitting(true)

      await onSubmit(payload)
    } catch (error) {
      setFormError(
        error.message || 'Không thể lưu người dùng.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      className="user-form"
      onSubmit={handleSubmit}
    >
      {formError && (
        <div className="user-form-error">
          {formError}
        </div>
      )}

      <div className="user-form-group">
        <label htmlFor="user-full-name">
          Họ và tên *
        </label>

        <input
          id="user-full-name"
          type="text"
          value={fullName}
          onChange={(event) =>
            setFullName(event.target.value)
          }
          placeholder="Nhập họ và tên"
          maxLength={150}
          required
          disabled={submitting}
        />
      </div>

      <div className="user-form-group">
        <label htmlFor="user-email">
          Email *
        </label>

        <input
          id="user-email"
          type="email"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          placeholder="Nhập địa chỉ email"
          maxLength={255}
          required
          disabled={submitting}
        />
      </div>

      <div className="user-form-group">
        <label htmlFor="user-password">
          {isEditing ? 'Mật khẩu mới' : 'Mật khẩu *'}
        </label>

        <input
          id="user-password"
          type="password"
          value={password}
          onChange={(event) =>
            setPassword(event.target.value)
          }
          placeholder={
            isEditing
              ? 'Để trống nếu không đổi mật khẩu'
              : 'Nhập mật khẩu'
          }
          minLength={8}
          maxLength={72}
          required={!isEditing}
          autoComplete="new-password"
          disabled={submitting}
        />

        <small className="user-form-hint">
          {isEditing
            ? 'Để trống để giữ nguyên mật khẩu hiện tại.'
            : 'Mật khẩu phải có từ 8 đến 72 ký tự.'}
        </small>
      </div>

      <div className="user-form-group">
        <label htmlFor="user-role">
          Vai trò *
        </label>

        <select
          id="user-role"
          value={role}
          onChange={(event) =>
            setRole(event.target.value)
          }
          disabled={submitting || isCurrentUser}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="user-form-group">
        <label htmlFor="user-active">
          Trạng thái tài khoản
        </label>

        <select
          id="user-active"
          value={String(isActive)}
          onChange={(event) =>
            setIsActive(event.target.value === 'true')
          }
          disabled={submitting || isCurrentUser}
        >
          <option value="true">Hoạt động</option>
          <option value="false">Đã khóa</option>
        </select>
      </div>

      {isCurrentUser && (
        <div className="user-form-notice">
          Bạn không thể tự thay đổi vai trò hoặc
          khóa tài khoản đang đăng nhập.
        </div>
      )}

      <div className="user-form-actions">
        <button
          type="button"
          className="user-cancel-button"
          onClick={onCancel}
          disabled={submitting}
        >
          Hủy
        </button>

        <button
          type="submit"
          className="user-save-button"
          disabled={submitting}
        >
          {submitting
            ? 'Đang lưu...'
            : isEditing
              ? 'Lưu thay đổi'
              : 'Thêm người dùng'}
        </button>
      </div>
    </form>
  )
}

export default UserForm
