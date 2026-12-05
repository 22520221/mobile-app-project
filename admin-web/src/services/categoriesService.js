import { apiRequest } from './api'

// GET: Lấy danh sách danh mục
export function getCategories() {
  return apiRequest('/categories')
}

// GET: Lấy chi tiết danh mục
export function getCategoryById(id) {
  return apiRequest(`/categories/${id}`)
}

// POST: Thêm danh mục
export function createCategory(category) {
  return apiRequest('/categories', {
    method: 'POST',
    body: JSON.stringify(category),
  })
}

// PUT: Cập nhật danh mục
export function updateCategory(id, category) {
  return apiRequest(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(category),
  })
}

// DELETE: Xóa danh mục
export function deleteCategory(id) {
  return apiRequest(`/categories/${id}`, {
    method: 'DELETE',
  })
}