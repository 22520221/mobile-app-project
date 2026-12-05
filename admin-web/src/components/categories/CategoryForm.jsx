import { useState } from 'react'

export default function CategoryForm({
  category = null,
  onSubmit,
  onCancel,
}) {
  const [categoryName, setCategoryName] = useState(
    category?.CategoryName || ''
  )

  const [description, setDescription] = useState(
    category?.Description || ''
  )

  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (submitting) return

    setFormError('')

    const name = categoryName.trim()

    if (!name) {
      setFormError('Vui lòng nhập tên danh mục.')
      return
    }

    if (name.length > 100) {
      setFormError(
        'Tên danh mục không được vượt quá 100 ký tự.'
      )
      return
    }

    const payload = {
      CategoryName: name,
      Description: description.trim() || null,
    }

    try {
      setSubmitting(true)

      await onSubmit(payload)
    } catch (error) {
      setFormError(
        error.message || 'Không thể lưu danh mục.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      className="category-form"
      onSubmit={handleSubmit}
    >
      {formError && (
        <div className="category-form-error">
          {formError}
        </div>
      )}

      <div className="category-form-group">
        <label htmlFor="categoryName">
          Tên danh mục <span>*</span>
        </label>

        <input
          id="categoryName"
          type="text"
          value={categoryName}
          onChange={(event) =>
            setCategoryName(event.target.value)
          }
          placeholder="Nhập tên danh mục"
          maxLength={100}
          disabled={submitting}
          required
        />
      </div>

      <div className="category-form-group">
        <label htmlFor="categoryDescription">
          Mô tả
        </label>

        <textarea
          id="categoryDescription"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          placeholder="Nhập mô tả danh mục"
          rows={5}
          disabled={submitting}
        />
      </div>

      <div className="category-form-actions">
        <button
          type="button"
          className="category-cancel-button"
          onClick={onCancel}
          disabled={submitting}
        >
          Hủy
        </button>

        <button
          type="submit"
          className="category-save-button"
          disabled={submitting}
        >
          {submitting
            ? 'Đang lưu...'
            : category
              ? 'Cập nhật'
              : 'Thêm danh mục'}
        </button>
      </div>
    </form>
  )
}