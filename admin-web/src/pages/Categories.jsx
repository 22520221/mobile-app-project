import { useEffect, useMemo, useState } from 'react'
import {
  FolderOpen,
  Plus,
  Search,
  RefreshCw,
  X,
} from 'lucide-react'

import CategoryTable from '../components/categories/CategoryTable'
import CategoryForm from '../components/categories/CategoryForm'

import './Categories.css'

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../services/categoriesService'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [keyword, setKeyword] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  // Lay danh sach danh muc
  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getCategories()

      if (!Array.isArray(response?.data)) {
        throw new Error('Dữ liệu danh mục không hợp lệ.')
      }

      setCategories(response.data)
    } catch (error) {
      setError(
        error.message || 'Không thể tải danh sách danh mục.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  // Tim kiem danh muc
  const filteredCategories = useMemo(() => {
    const search = keyword.trim().toLowerCase()

    return categories.filter((category) =>
      (category.CategoryName || '')
        .toLowerCase()
        .includes(search)
    )
  }, [categories, keyword])

  // Mo form them danh muc
  const handleAdd = () => {
    setEditingCategory(null)
    setSuccess('')
    setShowForm(true)
  }

  // Mo form chinh sua danh muc
  const handleEdit = (category) => {
    setEditingCategory(category)
    setSuccess('')
    setShowForm(true)
  }

  // Dong form
  const handleCloseForm = () => {
    setShowForm(false)
    setEditingCategory(null)
  }

  // Them hoac cap nhat danh muc
  const handleSubmit = async (payload) => {
    setSuccess('')

    if (editingCategory) {
      await updateCategory(
        editingCategory.CategoryID,
        payload
      )

      setSuccess('Cập nhật danh mục thành công!')
    } else {
      await createCategory(payload)

      setSuccess('Thêm danh mục thành công!')
    }

    handleCloseForm()
    await fetchCategories()
  }

  // Xoa danh muc
  const handleDelete = async (category) => {
    if (deletingId !== null) return

    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa danh mục "${category.CategoryName}" không?`
    )

    if (!confirmed) return

    try {
      setDeletingId(category.CategoryID)
      setError('')
      setSuccess('')

      await deleteCategory(category.CategoryID)

      setSuccess('Xóa danh mục thành công!')

      await fetchCategories()
    } catch (error) {
      window.alert(
        error.message || 'Không thể xóa danh mục.'
      )
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="categories-page">

      {/* Tieu de */}
      <div className="categories-header">
        <div>
          <h1>Quản lý danh mục</h1>
          <p>Quản lý các danh mục sách trong hệ thống</p>
        </div>

        <div className="categories-header-actions">
          <button
            type="button"
            className="category-refresh-button"
            onClick={fetchCategories}
            disabled={loading}
          >
            <RefreshCw size={18} />
            Làm mới
          </button>

          <button
            type="button"
            className="category-add-button"
            onClick={handleAdd}
          >
            <Plus size={18} />
            Thêm danh mục
          </button>
        </div>
      </div>

      {/* Thong ke */}
      <div className="categories-stats">
        <div className="category-stat-card">
          <div className="category-stat-icon">
            <FolderOpen size={24} />
          </div>

          <div>
            <p>Tổng số danh mục</p>
            <h2>{categories.length}</h2>
          </div>
        </div>
      </div>

      {/* Thong bao thanh cong */}
      {success && (
        <div className="category-success-message">
          {success}
        </div>
      )}

      {/* Tim kiem va danh sach */}
      <section className="categories-content">
        <div className="categories-toolbar">
          <div className="category-search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Tìm kiếm danh mục..."
              value={keyword}
              onChange={(event) =>
                setKeyword(event.target.value)
              }
            />
          </div>

          <span className="category-result-count">
            Hiển thị {filteredCategories.length}/
            {categories.length} danh mục
          </span>
        </div>

        {loading ? (
          <div className="category-loading">
            Đang tải danh sách danh mục...
          </div>
        ) : error ? (
          <div className="category-error-message">
            {error}
          </div>
        ) : (
          <CategoryTable
            categories={filteredCategories}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}
      </section>

      {/* Modal them va chinh sua */}
      {showForm && (
        <div className="category-modal-overlay">
          <div
            className="category-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-modal-title"
          >
            <div className="category-modal-header">
              <h2 id="category-modal-title">
                {editingCategory
                  ? 'Chỉnh sửa danh mục'
                  : 'Thêm danh mục'}
              </h2>

              <button
                type="button"
                className="category-modal-close"
                onClick={handleCloseForm}
                aria-label="Đóng"
              >
                <X size={22} />
              </button>
            </div>

            <CategoryForm
              key={editingCategory?.CategoryID ?? 'new'}
              category={editingCategory}
              onSubmit={handleSubmit}
              onCancel={handleCloseForm}
            />
          </div>
        </div>
      )}
    </div>
  )
}