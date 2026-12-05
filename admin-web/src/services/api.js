const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

// Lấy JWT token đã lưu
export function getToken() {
  return sessionStorage.getItem('admin_token')
}

// Lấy thông tin Admin đã đăng nhập
export function getCurrentUser() {
  const user = sessionStorage.getItem('admin_user')

  return user ? JSON.parse(user) : null
}

// Đăng nhập
export async function login(Email, Password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      Email,
      Password,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Đăng nhập thất bại')
  }

  // Chỉ cho phép tài khoản Admin truy cập Web Admin
  if (data.user?.Role !== 'admin') {
    throw new Error('Tài khoản không có quyền truy cập Admin')
  }

  // Lưu JWT và thông tin tài khoản trong phiên trình duyệt
  sessionStorage.setItem('admin_token', data.token)
  sessionStorage.setItem('admin_user', JSON.stringify(data.user))

  return data
}

// Hàm gọi API dùng chung
export async function apiRequest(endpoint, options = {}) {
  const token = getToken()
  const isFormData = options.body instanceof FormData

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,

    headers: {
      ...(options.body && !isFormData
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...options.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    if (response.status === 413) {
      throw new Error('File vượt quá dung lượng cho phép của server')
    }

    throw new Error(data?.message || 'Lỗi khi gọi API')
  }

  return data
}

// Tạo đường dẫn API để tải file
export function getApiUrl(endpoint) {
  return `${API_BASE_URL}${endpoint}`
}

// Đăng xuất
export function logout() {
  sessionStorage.removeItem('admin_token')
  sessionStorage.removeItem('admin_user')
}