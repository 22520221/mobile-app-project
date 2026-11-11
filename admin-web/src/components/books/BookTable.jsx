
import { BookOpen, Pencil, Trash2 } from 'lucide-react'

function BookTable({
  books,
  onEdit,
  onDelete,
  deletingId,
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
                  <button
                    type="button"
                    className="book-edit-button"
                    onClick={() => onEdit(book)}
                    title="Chỉnh sửa sách"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    className="book-delete-button"
                    onClick={() => onDelete(book)}
                    disabled={deletingId === book.BookID}
                    title="Xóa sách"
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
