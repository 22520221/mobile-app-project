import { apiRequest } from './api'

// GET: Lay danh sach nguoi dung
export function getUsers() {
  return apiRequest('/users')
}

// GET: Lay chi tiet nguoi dung
export function getUserById(id) {
  return apiRequest(`/users/${id}`)
}

// POST: Them nguoi dung
export function createUser(user) {
  return apiRequest('/users', {
    method: 'POST',
    body: JSON.stringify(user),
  })
}

// PUT: Cap nhat nguoi dung
export function updateUser(id, user) {
  return apiRequest(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(user),
  })
}

// PUT: Khoa hoac mo khoa tai khoan
export function updateUserStatus(user, isActive) {
  return updateUser(user.UserID, {
    FullName: user.FullName,
    Email: user.Email,
    Role: user.Role,
    IsActive: isActive,
  })
}

// DELETE: Xoa nguoi dung
export function deleteUser(id) {
  return apiRequest(`/users/${id}`, {
    method: 'DELETE',
  })
}