import { useEffect, useMemo, useRef, useState } from 'react'

import {
  BookOpen,
  Search,
  RefreshCw,
  Filter,
  AlertCircle,
  Plus,
} from 'lucide-react'

import { apiRequest } from '../services/api'

import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
  uploadBookEpub,
  getBookDownloadUrl,
} from '../services/booksService'

import BookTable from '../components/books/BookTable'
import BookForm from '../components/books/BookForm'

import './Books.css'

function Books() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [uploadingId, setUploadingId] = useState(null)
  const [detailBook, setDetailBook] = useState(null)

  const epubInputRef = useRef(null)
  const uploadTargetRef = useRef(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [selectedBook, setSelectedBook] = useState(null)

  // Tải sách và danh mục
  async function fetchBooks() {
    try {
      setLoading(true)
      setError('')

      const [booksResponse, categoriesResponse] = await Promise.all([
        getBooks(),
        apiRequest('/categories'),
      ])

      if (!Array.isArray(booksResponse?.data)) {
        throw new Error('Dữ liệu sách từ Backend không hợp lệ.')
      }

      if (!Array.isArray(categoriesResponse?.data)) {
        throw new Error('Dữ liệu danh mục từ Backend không hợp lệ.')
      }

      setBooks(booksResponse.data)
      setCategories(categoriesResponse.data)
    } catch (err) {
      setError(err.message || 'Không thể tải danh sách sách.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  // Tìm kiếm và lọc sách
  const filteredBooks = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase()

    return books.filter((book) => {
      const matchesSearch =
        !keyword ||
        (book.Title || '').toLowerCase().includes(keyword) ||
        (book.Author || '').toLowerCase().includes(keyword)

      const matchesCategory =
        selectedCategory === 'all' ||
        String(book.CategoryID ?? '') === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [books, searchTerm, selectedCategory])

  // Mở form thêm sách
  function handleAdd() {
    setSelectedBook(null)
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  // Mở form sửa sách
  function handleEdit(book) {
    setSelectedBook(book)
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  // Đóng form
  function handleCloseForm() {
    if (saving) return

    setShowForm(false)
    setSelectedBook(null)
  }

  // Thêm hoặc cập nhật sách
  async function handleSubmit(payload) {
    try {
      setSaving(true)
      setError('')

      if (selectedBook) {
        await updateBook(selectedBook.BookID, payload)
        setSuccess('Cập nhật sách thành công.')
      } else {
        await createBook(payload)
        setSuccess('Thêm sách thành công.')
      }

      setShowForm(false)
      setSelectedBook(null)

      await fetchBooks()
    } catch (err) {
      throw err
    } finally {
      setSaving(false)
    }
  }

  // Xóa sách
  async function handleDelete(book) {
    const confirmed = window.confirm(
      `Bạn có chắc chắn muốn xóa sách "${book.Title}" không?`
    )

    if (!confirmed) return

    try {
      setDeletingId(book.BookID)
      setError('')
      setSuccess('')

      await deleteBook(book.BookID)

      setSuccess('Xóa sách thành công.')
      await fetchBooks()
    } catch (err) {
      setError(err.message || 'Không thể xóa sách.')
    } finally {
      setDeletingId(null)
    }
  }


// Xem chi tiết sách
function handleView(book) {
  setDetailBook(book)
}

// Đóng cửa sổ chi tiết
function handleCloseDetail() {
  setDetailBook(null)
}

// Mở trình chọn file EPUB
function handleUpload(book) {
  if (uploadingId !== null) return

  uploadTargetRef.current = book

  if (epubInputRef.current) {
    epubInputRef.current.value = ''
    epubInputRef.current.click()
  }
}

// Xử lý file EPUB được chọn
async function handleEpubFileChange(event) {
  const file = event.target.files?.[0]
  const book = uploadTargetRef.current

  event.target.value = ''
  uploadTargetRef.current = null

  if (!file || !book || uploadingId !== null) return

  // Kiểm tra định dạng file
  if (!file.name.toLowerCase().endsWith('.epub')) {
    window.alert('Vui lòng chọn file có định dạng EPUB.')
    return
  }

  // Giới hạn dung lượng phù hợp với Nginx hiện tại
  const maxFileSize = 900 * 1024

  if (file.size > maxFileSize) {
    window.alert('Vui lòng chọn file EPUB không vượt quá 900 KiB.')
    return
  }

  if (file.size === 0) {
    window.alert('File EPUB không có dữ liệu.')
    return
  }

  // Xác nhận nếu sách đã có EPUB
  if (book.EpubStoragePath) {
    const confirmed = window.confirm(
      `Bạn có muốn thay thế file EPUB của sách "${book.Title}" không?`
    )

    if (!confirmed) return
  }

  try {
    setUploadingId(book.BookID)
    setError('')
    setSuccess('')

    await uploadBookEpub(book.BookID, file)

    setSuccess(
      book.EpubStoragePath
        ? 'Thay thế file EPUB thành công.'
        : 'Upload file EPUB thành công.'
    )

    await fetchBooks()
  } catch (err) {
    window.alert(
      err.message || 'Không thể upload file EPUB.'
    )
  } finally {
    setUploadingId(null)
  }
}

// Tải xuống file EPUB
function handleDownload(book) {
  if (!book.EpubStoragePath) {
    window.alert('Sách chưa có file EPUB.')
    return
  }

  const downloadUrl = getBookDownloadUrl(book.BookID)

  const link = document.createElement('a')

  link.href = downloadUrl
  link.target = '_blank'
  link.rel = 'noopener noreferrer'

  document.body.appendChild(link)
  link.click()
  link.remove()
}

  return (
    <div className="books-page">
      <input
        ref={epubInputRef}
        type="file"
        accept=".epub,application/epub+zip"
        onChange={handleEpubFileChange}
        hidden
      />
      <div className="books-heading">
        <div>
          <h1>Quản lý sách</h1>
          <p>Quản lý danh sách sách trong thư viện.</p>
        </div>

        <div className="books-heading-actions">
          <button
            type="button"
            className="books-refresh-button"
            onClick={fetchBooks}
            disabled={loading}
          >
            <RefreshCw size={16} />
            {loading ? 'Đang tải...' : 'Làm mới'}
          </button>

          <button
            type="button"
            className="books-add-button"
            onClick={handleAdd}
          >
            <Plus size={17} />
            Thêm sách
          </button>
        </div>
      </div>

      <section className="books-summary">
        <div className="books-summary-icon">
          <BookOpen size={23} />
        </div>

        <div>
          <span>Tổng số sách</span>
          <strong>
            {loading ? '...' : books.length.toLocaleString('vi-VN')}
          </strong>
        </div>
      </section>

      <section className="books-content">
        <div className="books-toolbar">
          <div className="books-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Tìm theo tên sách hoặc tác giả..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="books-filter">
            <Filter size={17} />

            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              <option value="all">Tất cả danh mục</option>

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
        </div>

        <div className="books-table-heading">
          <div>
            <h2>Danh sách sách</h2>
            <p>
              Hiển thị {filteredBooks.length} / {books.length} sách
            </p>
          </div>
        </div>

        {error && (
          <div className="books-state books-error">
            <AlertCircle size={24} />
            <p>{error}</p>
            <button type="button" onClick={fetchBooks}>
              Thử tải lại
            </button>
          </div>
        )}

        {success && (
          <div className="books-success">
            {success}
          </div>
        )}

        {!error && loading ? (
          <div className="books-state">
            <RefreshCw size={25} className="books-loading-icon" />
            <p>Đang tải danh sách sách...</p>
          </div>
        ) : !error && filteredBooks.length === 0 ? (
          <div className="books-state">
            <BookOpen size={34} />
            <p>
              {books.length === 0
                ? 'Thư viện chưa có sách.'
                : 'Không tìm thấy sách phù hợp.'}
            </p>
          </div>
        ) : !error ? (
          <BookTable
            books={filteredBooks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={handleView}
            onUpload={handleUpload}
            onDownload={handleDownload}
            deletingId={deletingId}
            uploadingId={uploadingId}
          />
        ) : null}
      </section>  


{/* Cửa sổ chi tiết sách */}
{detailBook && (
  <div className="book-modal-overlay">
    <div className="book-modal">
      <div className="book-modal-heading">
        <div>
          <h2>Chi tiết sách</h2>
          <p>Thông tin sách trong thư viện.</p>
        </div>

        <button
          type="button"
          className="book-modal-close"
          onClick={handleCloseDetail}
          aria-label="Đóng"
        >
          ×
        </button>
      </div>

      <div className="book-detail-content">
        <div className="book-detail-row">
          <span>Mã sách</span>
          <strong>#{detailBook.BookID}</strong>
        </div>

        <div className="book-detail-row">
          <span>Tên sách</span>
          <strong>{detailBook.Title}</strong>
        </div>

        <div className="book-detail-row">
          <span>Tác giả</span>
          <strong>
            {detailBook.Author || 'Chưa cập nhật'}
          </strong>
        </div>

        <div className="book-detail-row">
          <span>Danh mục</span>
          <strong>
            {detailBook.CategoryName || 'Chưa phân loại'}
          </strong>
        </div>

        <div className="book-detail-row">
          <span>Ngôn ngữ</span>
          <strong>
            {detailBook.Language || 'Chưa cập nhật'}
          </strong>
        </div>

        <div className="book-detail-row">
          <span>File EPUB</span>
          <strong>
            {detailBook.EpubOriginalName || 'Chưa có file'}
          </strong>
        </div>

        <div className="book-detail-row">
          <span>Dung lượng</span>
          <strong>
            {detailBook.EpubSizeBytes != null
              ? `${(
                  Number(detailBook.EpubSizeBytes) / 1024
                ).toFixed(2)} KiB`
              : 'Chưa cập nhật'}
          </strong>
        </div>

        <div className="book-detail-row">
          <span>Ngày tạo</span>
          <strong>
            {detailBook.CreatedAt
              ? new Date(detailBook.CreatedAt)
                  .toLocaleString('vi-VN')
              : '—'}
          </strong>
        </div>

        <div className="book-detail-row">
          <span>Cập nhật lần cuối</span>
          <strong>
            {detailBook.UpdatedAt
              ? new Date(detailBook.UpdatedAt)
                  .toLocaleString('vi-VN')
              : '—'}
          </strong>
        </div>

        <div className="book-detail-description">
          <strong>Mô tả</strong>
          <p>
            {detailBook.Description || 'Chưa có mô tả.'}
          </p>
        </div>
      </div>

      <div className="book-form-actions">
        <button
          type="button"
          className="book-form-cancel"
          onClick={handleCloseDetail}
        >
          Đóng
        </button>

        {detailBook.EpubStoragePath && (
          <button
            type="button"
            className="book-form-submit"
            onClick={() => handleDownload(detailBook)}
          >
            Tải EPUB
          </button>
        )}
      </div>
    </div>
  </div>
)}

      {showForm && (
        <div className="book-modal-overlay">
          <div className="book-modal">
            <div className="book-modal-heading">
              <div>
                <h2>
                  {selectedBook ? 'Cập nhật sách' : 'Thêm sách mới'}
                </h2>
                <p>Nhập thông tin sách trong thư viện.</p>
              </div>

              <button
                type="button"
                className="book-modal-close"
                onClick={handleCloseForm}
                disabled={saving}
                aria-label="Đóng"
              >
                ×
              </button>
            </div>

            <BookForm
              book={selectedBook}
              categories={categories}
              onSubmit={handleSubmit}
              onCancel={handleCloseForm}
              saving={saving}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default Books
