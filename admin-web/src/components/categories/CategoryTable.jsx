import { FolderOpen, Pencil, Trash2 } from 'lucide-react'

export default function CategoryTable({
  categories = [],
  onEdit,
  onDelete,
  deletingId = null,
}) {
  return (
    <div className="category-table-wrapper">
      <table className="category-table">
        <thead>
          <tr>
            <th>Mã danh mục</th>
            <th>Tên danh mục</th>
            <th>Mô tả</th>
            <th>Ngày tạo</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan={5} className="category-empty">
                Không tìm thấy danh mục nào.
              </td>
            </tr>
          ) : (
            categories.map((category) => (
              <tr key={category.CategoryID}>
                <td>#{category.CategoryID}</td>

                <td>
                  <div className="category-name">
                    <div className="category-icon">
                      <FolderOpen size={18} />
                    </div>

                    <span>{category.CategoryName}</span>
                  </div>
                </td>

                <td className="category-description">
                  {category.Description || 'Chưa có mô tả'}
                </td>

                <td>
                  {category.CreatedAt
                    ? new Date(
                        category.CreatedAt
                      ).toLocaleDateString('vi-VN')
                    : '—'}
                </td>

                <td>
                  <div className="category-actions">
                    <button
                      type="button"
                      className="category-edit-button"
                      title="Chỉnh sửa danh mục"
                      aria-label="Chỉnh sửa danh mục"
                      disabled={
                        deletingId === category.CategoryID
                      }
                      onClick={() => onEdit(category)}
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      className="category-delete-button"
                      title="Xóa danh mục"
                      aria-label="Xóa danh mục"
                      disabled={deletingId !== null}
                      onClick={() => onDelete(category)}
                    >
                      {deletingId === category.CategoryID ? (
                        '...'
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}