import { useEffect, useState } from 'react'

function BookForm({
  book,
  categories,
  onSubmit,
  onCancel,
  saving,
}) {
  const [formData, setFormData] = useState({
    Title: '',
    Author: '',
    Description: '',
    CategoryID: '',
    Language: '',
  })

  const [formError, setFormError] = useState('')

  // Cập nhật dữ liệu khi mở form thêm hoặc sửa sách
  useEffect(() => {
    if (book) {
      setFormData({
        Title: book.Title || '',
        Author: book.Author || '',
        Description: book.Description || '',
        CategoryID: book.CategoryID
          ? String(book.CategoryID)
          : '',
        Language: book.Language || '',
      })
    } else {
      setFormData({
        Title: '',
        Author: '',
        Description: '',
        CategoryID: '',
        Language: '',
      })
    }

    setFormError('')
  }, [book])

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    if (!formData.Title.trim()) {
      setFormError('Vui lòng nhập tên sách.')
      return
    }

    const payload = {
      Title: formData.Title.trim(),
      Author: formData.Author.trim(),
      Description: formData.Description.trim(),
      CategoryID: formData.CategoryID
        ? Number(formData.CategoryID)
        : null,
      Language: formData.Language.trim(),
    }

    try {
      await onSubmit(payload)
    } catch (error) {
      setFormError(error.message || 'Không thể lưu thông tin sách.')
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <div className="book-form-group">
        <label htmlFor="book-title">
          Tên sách <span>*</span>
        </label>

        <input
          id="book-title"
          name="Title"
          type="text"
          value={formData.Title}
          onChange={handleChange}
          placeholder="Nhập tên sách..."
          maxLength={250}
          required
        />
      </div>

      <div className="book-form-group">
        <label htmlFor="book-author">Tác giả</label>

        <input
          id="book-author"
          name="Author"
          type="text"
          value={formData.Author}
          onChange={handleChange}
          placeholder="Nhập tên tác giả..."
          maxLength={200}
        />
      </div>

      <div className="book-form-group">
        <label htmlFor="book-category">Danh mục</label>

        <select
          id="book-category"
          name="CategoryID"
          value={formData.CategoryID}
          onChange={handleChange}
        >
          <option value="">Chưa phân loại</option>

          {categories.map((category) => (
            <option
              key={category.CategoryID}
              value={String(category.CategoryID)}
            >
              {category.CategoryName}
            </option>
          ))}
        </select>
      </div>

      <div className="book-form-group">
        <label htmlFor="book-language">Ngôn ngữ</label>

        <input
          id="book-language"
          name="Language"
          type="text"
          value={formData.Language}
          onChange={handleChange}
          placeholder="Ví dụ: vi, en..."
          maxLength={10}
        />
      </div>

      <div className="book-form-group">
        <label htmlFor="book-description">Mô tả</label>

        <textarea
          id="book-description"
          name="Description"
          value={formData.Description}
          onChange={handleChange}
          placeholder="Nhập mô tả sách..."
          rows={4}
        />
      </div>

      {formError && (
        <p className="book-form-error">{formError}</p>
      )}

      <div className="book-form-actions">
        <button
          type="button"
          className="book-form-cancel"
          onClick={onCancel}
          disabled={saving}
        >
          Hủy
        </button>

        <button
          type="submit"
          className="book-form-submit"
          disabled={saving}
        >
          {saving
            ? 'Đang lưu...'
            : book
              ? 'Cập nhật sách'
              : 'Thêm sách'}
        </button>
      </div>
    </form>
  )
}

export default BookForm
