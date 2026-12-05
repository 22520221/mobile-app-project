
import {
  Users,
  Pencil,
  Trash2,
  Lock,
  Unlock,
} from 'lucide-react'

function UserTable({
  users = [],
  onEdit,
  onDelete,
  onToggleStatus,
  currentUserId = null,
  deletingId = null,
  updatingId = null,
}) {
  const formatDate = (value) => {
    if (!value) return '—'

    const date = new Date(value)

    return Number.isNaN(date.getTime())
      ? '—'
      : date.toLocaleDateString('vi-VN')
  }

  const isBusy =
    deletingId !== null || updatingId !== null

  return (
    <div className="user-table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Họ và tên</th>
            <th>Email</th>
            <th>Vai trò</th>
            <th>Trạng thái</th>
            <th>Ngày tạo</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={7}>
                <div className="user-empty-state">
                  <Users size={36} />
                  <p>Không tìm thấy người dùng.</p>
                </div>
              </td>
            </tr>
          ) : (
            users.map((user) => {
              const isCurrentUser =
                currentUserId !== null &&
                Number(user.UserID) === Number(currentUserId)

              return (
                <tr key={user.UserID}>
                  <td>#{user.UserID}</td>

                  <td>
                    <div className="user-name">
                      {user.FullName}
                    </div>

                    {isCurrentUser && (
                      <span className="user-current-label">
                        Tài khoản của bạn
                      </span>
                    )}
                  </td>

                  <td>{user.Email}</td>

                  <td>
                    <span
                      className={`user-role-badge ${
                        user.Role === 'admin'
                          ? 'user-role-admin'
                          : 'user-role-member'
                      }`}
                    >
                      {user.Role === 'admin' ? 'Admin' : 'User'}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`user-status-badge ${
                        user.IsActive
                          ? 'user-status-active'
                          : 'user-status-inactive'
                      }`}
                    >
                      {user.IsActive ? 'Hoạt động' : 'Đã khóa'}
                    </span>
                  </td>

                  <td>{formatDate(user.CreatedAt)}</td>

                  <td>
                    <div className="user-actions">
                      <button
                        type="button"
                        className="user-edit-button"
                        title="Chỉnh sửa người dùng"
                        aria-label="Chỉnh sửa người dùng"
                        disabled={isBusy}
                        onClick={() => onEdit(user)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="user-lock-button"
                        title={
                          isCurrentUser
                            ? 'Không thể tự khóa tài khoản'
                            : user.IsActive
                              ? 'Khóa tài khoản'
                              : 'Mở khóa tài khoản'
                        }
                        aria-label={
                          user.IsActive
                            ? 'Khóa tài khoản'
                            : 'Mở khóa tài khoản'
                        }
                        disabled={isCurrentUser || isBusy}
                        onClick={() => onToggleStatus(user)}
                      >
                        {updatingId === user.UserID ? (
                          '...'
                        ) : user.IsActive ? (
                          <Lock size={16} />
                        ) : (
                          <Unlock size={16} />
                        )}
                      </button>

                      <button
                        type="button"
                        className="user-delete-button"
                        title={
                          isCurrentUser
                            ? 'Không thể tự xóa tài khoản'
                            : 'Xóa người dùng'
                        }
                        aria-label="Xóa người dùng"
                        disabled={isCurrentUser || isBusy}
                        onClick={() => onDelete(user)}
                      >
                        {deletingId === user.UserID ? (
                          '...'
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable
