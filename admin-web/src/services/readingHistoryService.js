
import { apiRequest } from './api'

// GET: Lay danh sach lich su doc
export async function getReadingHistory() {
  return apiRequest('/reading-history', {
    method: 'GET',
  })
}

// GET: Lay chi tiet lich su doc
export async function getReadingHistoryById(id) {
  return apiRequest(`/reading-history/${id}`, {
    method: 'GET',
  })
}

// DELETE: Xoa lich su doc
export async function deleteReadingHistory(id) {
  return apiRequest(`/reading-history/${id}`, {
    method: 'DELETE',
  })
}
