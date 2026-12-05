import {
  BookOpen,
  Pencil,
  Trash2,
  Eye,
  Upload,
  Download,
} from 'lucide-react'

function BookTable({
  books,
  onEdit,
  onDelete,
  onView,
  onUpload,
  onDownload,
  deletingId,
  uploadingId,
}) {
  return (
    <div className="books-table-wrapper">
      <table className="books-table">
        <thead>
          <tr>
            <th>Mã sách</th>
            <th>Tên sách</th>
            <th>Tác giả</th>
            <th>Danh mục</th>
            <th>Ngôn ngữ</th>
            <th>File EPUB</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.BookID}>
              <td>
                <span className="book-id">#{book.BookID}</span>
              </td>

              <td>
                <div className="book-title-cell">
                  <div className="book-cover-placeholder">
                    <BookOpen size={19} />
                  </div>

                  <div className="book-title-info">
                    <strong>{book.Title}</strong>
                    <span>
                      {book.Description || 'Chưa có mô tả'}
                    </span>
                  </div>
                </div>
              </td>

              <td>{book.Author || 'Chưa cập nhật'}</td>

              <td>
                <span className="book-category">
                  {book.CategoryName || 'Chưa phân loại'}
                </span>
              </td>

              <td>{book.Language || '—'}</td>

              <td>
                {book.EpubOriginalName ? (
                  <span className="book-epub">
                    {book.EpubOriginalName}
                  </span>
                ) : (
                  <span className="book-no-epub">
                    Chưa có file
                  </span>
                )}
              </td>

              <td>
                <div className="book-actions">

                  {/* Xem chi tiết sách */}
                  <button
                    type="button"
                    className="book-view-button"
                    onClick={() => onView(book)}
                    disabled={!onView}
                    title="Xem chi tiết sách"
                    aria-label="Xem chi tiết sách"
                  >
                    <Eye size={16} />
                  </button>

                  {/* Upload hoặc thay thế EPUB */}
                  <button
                    type="button"
                    className="book-upload-button"
                    onClick={() => onUpload(book)}
                    disabled={
                      !onUpload ||
                      uploadingId != null ||
                      deletingId === book.BookID
                    }
                    title={
                      book.EpubStoragePath
                        ? 'Thay thế file EPUB'
                        : 'Upload file EPUB'
                    }
                    aria-label="Upload hoặc thay thế EPUB"
                  >
                    {uploadingId === book.BookID
                      ? '...'
                      : <Upload size={16} />}
                  </button>

                  {/* Tải xuống EPUB */}
                  <button
                    type="button"
                    className="book-download-button"
                    onClick={() => onDownload(book)}
                    disabled={
                      !onDownload ||
                      !book.EpubStoragePath ||
                      uploadingId === book.BookID ||
                      deletingId === book.BookID
                    }
                    title={
                      book.EpubStoragePath
                        ? 'Tải xuống EPUB'
                        : 'Sách chưa có file EPUB'
                    }
                    aria-label="Tải xuống EPUB"
                  >
                    <Download size={16} />
                  </button>

                  {/* Chỉnh sửa sách */}
                  <button
                    type="button"
                    className="book-edit-button"
                    onClick={() => onEdit(book)}
                    disabled={
                      uploadingId === book.BookID ||
                      deletingId === book.BookID
                    }
                    title="Chỉnh sửa sách"
                    aria-label="Chỉnh sửa sách"
                  >
                    <Pencil size={16} />
                  </button>

                  {/* Xóa sách */}
                  <button
                    type="button"
                    className="book-delete-button"
                    onClick={() => onDelete(book)}
                    disabled={
                      deletingId === book.BookID ||
                      uploadingId === book.BookID
                    }
                    title="Xóa sách"
                    aria-label="Xóa sách"
                  >
                    {deletingId === book.BookID
                      ? '...'
                      : <Trash2 size={16} />}
                  </button>

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BookTable
