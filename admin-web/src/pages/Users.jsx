
import { useEffect, useMemo, useState } from 'react'

import {
  Users as UsersIcon,
  UserCheck,
  UserX,
  Plus,
  Search,
  RefreshCw,
  X,
} from 'lucide-react'

import UserTable from '../components/users/UserTable'
import UserForm from '../components/users/UserForm'

import {
  getUsers,
  createUser,
  updateUser,
  updateUserStatus,
  deleteUser,
} from '../services/usersService'

import { getCurrentUser } from '../services/api'

import './Users.css'

function Users() {
  const [users, setUsers] = useState([])
  const [keyword, setKeyword] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState(null)

  const [deletingId, setDeletingId] = useState(null)
  const [updatingId, setUpdatingId] = useState(null)

  const currentUser = getCurrentUser()

  const currentUserId =
    currentUser?.UserID ?? currentUser?.userId ?? null

  const isCurrentUser = (user) =>
    currentUserId !== null &&
    Number(user.UserID) === Number(currentUserId)

  const isBusy =
    deletingId !== null || updatingId !== null

  // Lay danh sach nguoi dung
  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getUsers()

      if (!Array.isArray(response?.data)) {
        throw new Error(
          'Dữ liệu người dùng không hợp lệ.'
        )
      }

      setUsers(response.data)
    } catch (error) {
      setError(
        error.message ||
        'Không thể tải danh sách người dùng.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Tim kiem va loc nguoi dung
  const filteredUsers = useMemo(() => {
    const search = keyword.trim().toLowerCase()

    return users.filter((user) => {
      const matchesKeyword =
        !search ||
        (user.FullName || '')
          .toLowerCase()
          .includes(search) ||
        (user.Email || '')
          .toLowerCase()
          .includes(search)

      const matchesRole =
        !roleFilter || user.Role === roleFilter

      const matchesStatus =
        !statusFilter ||
        String(user.IsActive) === statusFilter

      return (
        matchesKeyword &&
        matchesRole &&
        matchesStatus
      )
    })
  }, [users, keyword, roleFilter, statusFilter])

  // Thong ke nguoi dung
  const totalUsers = users.length

  const activeUsers = users.filter(
    (user) => user.IsActive
  ).length

  const inactiveUsers = totalUsers - activeUsers

  // Mo form them nguoi dung
  const handleAdd = () => {
    setSuccess('')
    setEditingUser(null)
    setShowForm(true)
  }

  // Mo form chinh sua
  const handleEdit = (user) => {
    setSuccess('')
    setEditingUser(user)
    setShowForm(true)
  }

  // Dong form
  const handleCloseForm = () => {
    setShowForm(false)
    setEditingUser(null)
  }

  // Them hoac cap nhat nguoi dung
  const handleSubmit = async (payload) => {
    if (editingUser) {
      if (isCurrentUser(editingUser)) {
        payload = {
          ...payload,
          Role: editingUser.Role,
          IsActive: editingUser.IsActive,
        }
      }

      await updateUser(editingUser.UserID, payload)

      setSuccess(
        'Cập nhật người dùng thành công.'
      )
    } else {
      await createUser(payload)

      setSuccess(
        'Thêm người dùng thành công.'
      )
    }

    handleCloseForm()
    await fetchUsers()
  }

  // Khoa hoac mo khoa tai khoan
  const handleToggleStatus = async (user) => {
    if (currentUserId === null || isCurrentUser(user)) {
      window.alert(
        'Không thể thực hiện thao tác này.'
      )
      return
    }

    if (isBusy) return

    const nextStatus = !user.IsActive

    const action = nextStatus
      ? 'mở khóa'
      : 'khóa'

    const confirmed = window.confirm(
      `Bạn có chắc muốn ${action} tài khoản "${user.FullName}" không?`
    )

    if (!confirmed) return

    try {
      setUpdatingId(user.UserID)
      setSuccess('')

      await updateUserStatus(user, nextStatus)

      setSuccess(
        nextStatus
          ? 'Mở khóa tài khoản thành công.'
          : 'Khóa tài khoản thành công.'
      )

      await fetchUsers()
    } catch (error) {
      window.alert(
        error.message ||
        'Không thể thay đổi trạng thái tài khoản.'
      )
    } finally {
      setUpdatingId(null)
    }
  }

  // Xoa nguoi dung
  const handleDelete = async (user) => {
    if (currentUserId === null || isCurrentUser(user)) {
      window.alert(
        'Không thể thực hiện thao tác này.'
      )
      return
    }

    if (isBusy) return

    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa người dùng "${user.FullName}" không?`
    )

    if (!confirmed) return

    try {
      setDeletingId(user.UserID)
      setSuccess('')

      await deleteUser(user.UserID)

      setSuccess(
        'Xóa người dùng thành công.'
      )

      await fetchUsers()
    } catch (error) {
      window.alert(
        error.message ||
        'Không thể xóa người dùng.'
      )
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="users-page">
      <div className="users-page-header">
        <div>
          <h1>Quản lý người dùng</h1>

          <p>
            Quản lý tài khoản người dùng trong hệ thống
          </p>
        </div>

        <div className="users-header-actions">
          <button
            type="button"
            className="users-refresh-button"
            onClick={fetchUsers}
            disabled={loading || isBusy}
          >
            <RefreshCw size={18} />
            Làm mới
          </button>

          <button
            type="button"
            className="users-add-button"
            onClick={handleAdd}
            disabled={isBusy || loading}
          >
            <Plus size={18} />
            Thêm người dùng
          </button>
        </div>
      </div>

      {success && (
        <div className="users-success-message">
          {success}
        </div>
      )}

      {currentUserId === null && (
        <div className="users-error-message">
          Không xác định được tài khoản đang đăng nhập.
          Các thao tác chỉnh sửa, khóa và xóa sẽ bị hạn chế.
        </div>
      )}

      <div className="users-stats-grid">
        <div className="users-stat-card">
          <div className="users-stat-icon users-stat-total">
            <UsersIcon size={24} />
          </div>

          <div>
            <p>Tổng người dùng</p>
            <h2>{totalUsers}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon users-stat-active">
            <UserCheck size={24} />
          </div>

          <div>
            <p>Đang hoạt động</p>
            <h2>{activeUsers}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon users-stat-inactive">
            <UserX size={24} />
          </div>

          <div>
            <p>Đã khóa</p>
            <h2>{inactiveUsers}</h2>
          </div>
        </div>
      </div>

      <section className="users-list-section">
        <div className="users-list-heading">
          <h2>Danh sách người dùng</h2>

          <span>
            Hiển thị {filteredUsers.length}/{totalUsers} người dùng
          </span>
        </div>

        <div className="users-filter-bar">
          <div className="users-search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Tìm theo họ tên hoặc email..."
              value={keyword}
              onChange={(event) =>
                setKeyword(event.target.value)
              }
            />
          </div>

          <select
            className="users-filter-select"
            value={roleFilter}
            onChange={(event) =>
              setRoleFilter(event.target.value)
            }
          >
            <option value="">Tất cả vai trò</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </select>

          <select
            className="users-filter-select"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="">Tất cả trạng thái</option>
            <option value="true">Hoạt động</option>
            <option value="false">Đã khóa</option>
          </select>
        </div>

        {loading ? (
          <div className="users-loading">
            Đang tải danh sách người dùng...
          </div>
        ) : error ? (
          <div className="users-error-message">
            {error}
          </div>
        ) : (
          <UserTable
            users={filteredUsers}
            onEdit={(user) => {
              if (currentUserId !== null) {
                handleEdit(user)
              } else {
                window.alert(
                  'Không xác định được tài khoản đang đăng nhập.'
                )
              }
            }}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
            currentUserId={currentUserId}
            deletingId={deletingId}
            updatingId={updatingId}
          />
        )}
      </section>

      {showForm && (
        <div className="user-modal-overlay">
          <div className="user-modal">
            <div className="user-modal-header">
              <h2>
                {editingUser
                  ? 'Chỉnh sửa người dùng'
                  : 'Thêm người dùng'}
              </h2>

              <button
                type="button"
                className="user-modal-close"
                aria-label="Đóng biểu mẫu"
                onClick={handleCloseForm}
              >
                <X size={22} />
              </button>
            </div>

            <UserForm
              key={editingUser?.UserID ?? 'new'}
              user={editingUser}
              currentUserId={currentUserId}
              onSubmit={handleSubmit}
              onCancel={handleCloseForm}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Users
