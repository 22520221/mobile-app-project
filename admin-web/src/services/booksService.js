
import { apiRequest, getApiUrl } from './api'

// Lấy danh sách sách
export function getBooks() {
  return apiRequest('/books')
}

// Lấy thông tin một quyển sách
export function getBookById(id) {
  return apiRequest(`/books/${id}`)
}

// Thêm sách
export function createBook(data) {
  return apiRequest('/books', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// Cập nhật sách
export function updateBook(id, data) {
  return apiRequest(`/books/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

// Xóa sách
export function deleteBook(id) {
  return apiRequest(`/books/${id}`, {
    method: 'DELETE',
  })
}

// Upload hoặc thay thế file EPUB
export function uploadBookEpub(id, file) {
  const formData = new FormData()

  formData.append('epub', file)

  return apiRequest(`/books/${id}/epub`, {
    method: 'POST',
    body: formData,
  })
}

// Lấy đường dẫn tải file EPUB
export function getBookDownloadUrl(id) {
  return getApiUrl(`/books/${id}/download`)
}
