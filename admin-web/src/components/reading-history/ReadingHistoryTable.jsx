
import {
  History,
  Trash2,
} from 'lucide-react'

// Dinh dang thoi gian
function formatDate(value) {
  if (!value) return '—'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return date.toLocaleString('vi-VN')
}

// Chuan hoa tien do doc
function normalizeProgress(value) {
  const progress = Number(value)

  if (!Number.isFinite(progress)) {
    return 0
  }

  return Math.min(100, Math.max(0, progress))
}

// Hien thi thanh tien do doc
function ReadingProgress({ value }) {
  const progress = normalizeProgress(value)

  let status = 'Đang đọc'
  let statusClass = 'history-progress-reading'

  if (progress === 0) {
    status = 'Chưa bắt đầu'
    statusClass = 'history-progress-not-started'
  } else if (progress === 100) {
    status = 'Đã hoàn thành'
    statusClass = 'history-progress-completed'
  }

  return (
    <div className="history-progress">
      <div className="history-progress-heading">
        <span className="history-progress-percent">
          {progress}%
        </span>

        <span
          className={`history-progress-label ${statusClass}`}
        >
          {status}
        </span>
      </div>

      <div
        className="history-progress-track"
        role="progressbar"
        aria-label="Tiến độ đọc"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className={`history-progress-fill ${statusClass}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

function ReadingHistoryTable({
  histories = [],
  onDelete,
  deletingId = null,
}) {
  return (
    <div className="history-table-wrapper">
      <table className="history-table">
        <thead>
          <tr>
            <th>Mã lịch sử</th>
            <th>Người dùng</th>
            <th>Sách</th>
            <th>Vị trí đọc</th>
            <th>Tiến độ</th>
            <th>Lần đọc gần nhất</th>
            <th>Thao tác</th>
          </tr>
        </thead>

        <tbody>
          {histories.length === 0 ? (
            <tr>
              <td colSpan={7}>
                <div className="history-empty-state">
                  <History size={36} />

                  <p>
                    Không tìm thấy lịch sử đọc.
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            histories.map((history) => (
              <tr key={history.HistoryID}>
                {/* Ma lich su */}
                <td>
                  #{history.HistoryID}
                </td>

                {/* Nguoi dung */}
                <td>
                  <div className="history-user-info">
                    <span className="history-user-name">
                      {history.FullName || 'Không xác định'}
                    </span>

                    <span className="history-user-id">
                      User ID: {history.UserID}
                    </span>
                  </div>
                </td>

                {/* Sach */}
                <td>
                  <div className="history-book-info">
                    <span className="history-book-title">
                      {history.Title || 'Không xác định'}
                    </span>

                    <span className="history-book-author">
                      {history.Author || 'Chưa có tác giả'}
                    </span>

                    <span className="history-book-id">
                      Book ID: {history.BookID}
                    </span>
                  </div>
                </td>

                {/* Vi tri doc */}
                <td>
                  <span className="history-position">
                    {history.LastReadPosition ?? '—'}
                  </span>
                </td>

                {/* Tien do doc */}
                <td>
                  <ReadingProgress
                    value={history.ProgressPercent}
                  />
                </td>

                {/* Thoi gian doc gan nhat */}
                <td>
                  <span className="history-last-read">
                    {formatDate(history.LastReadAt)}
                  </span>
                </td>

                {/* Thao tac */}
                <td>
                  <div className="history-actions">
                    <button
                      type="button"
                      className="history-delete-button"
                      title="Xóa lịch sử đọc"
                      aria-label={`Xóa lịch sử đọc ${history.HistoryID}`}
                      disabled={deletingId !== null}
                      onClick={() => onDelete(history)}
                    >
                      {deletingId === history.HistoryID ? (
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

export default ReadingHistoryTable
