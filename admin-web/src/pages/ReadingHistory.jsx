
import { useEffect, useMemo, useState } from 'react'

import {
  History,
  Users,
  BookOpen,
  Search,
  RefreshCw,
} from 'lucide-react'

import ReadingHistoryTable from '../components/reading-history/ReadingHistoryTable'

import {
  getReadingHistory,
  deleteReadingHistory,
} from '../services/readingHistoryService'

import './ReadingHistory.css'

function ReadingHistory() {
  const [histories, setHistories] = useState([])
  const [keyword, setKeyword] = useState('')
  const [progressFilter, setProgressFilter] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [deletingId, setDeletingId] = useState(null)

  // Lay danh sach lich su doc
  const fetchHistories = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getReadingHistory()

      if (!Array.isArray(response?.data)) {
        throw new Error(
          'Dữ liệu lịch sử đọc không hợp lệ.'
        )
      }

      setHistories(response.data)
    } catch (error) {
      setError(
        error.message ||
        'Không thể tải danh sách lịch sử đọc.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHistories()
  }, [])

  // Thong ke lich su doc
  const totalHistories = histories.length

  const totalReaders = useMemo(() => {
    return new Set(
      histories.map((history) => history.UserID)
    ).size
  }, [histories])

  const totalBooks = useMemo(() => {
    return new Set(
      histories.map((history) => history.BookID)
    ).size
  }, [histories])

  // Tim kiem va loc lich su doc
  const filteredHistories = useMemo(() => {
    const search = keyword.trim().toLowerCase()

    return histories.filter((history) => {
      const matchesKeyword =
        !search ||
        (history.FullName || '')
          .toLowerCase()
          .includes(search) ||
        (history.Title || '')
          .toLowerCase()
          .includes(search)

      const progress = Number(
        history.ProgressPercent
      )

      let matchesProgress = true

      if (progressFilter === 'not-started') {
        matchesProgress = progress === 0
      } else if (progressFilter === 'reading') {
        matchesProgress =
          progress > 0 && progress < 100
      } else if (progressFilter === 'completed') {
        matchesProgress = progress === 100
      }

      return matchesKeyword && matchesProgress
    })
  }, [histories, keyword, progressFilter])

  // Xoa lich su doc
  const handleDelete = async (history) => {
    if (deletingId !== null || loading) return

    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa lịch sử đọc của "${history.FullName}" đối với sách "${history.Title}" không?\n\nTiến độ đọc đã lưu của bản ghi này sẽ bị xóa.`
    )

    if (!confirmed) return

    try {
      setDeletingId(history.HistoryID)
      setSuccess('')

      await deleteReadingHistory(
        history.HistoryID
      )

      setSuccess(
        'Xóa lịch sử đọc thành công.'
      )

      await fetchHistories()
    } catch (error) {
      window.alert(
        error.message ||
        'Không thể xóa lịch sử đọc.'
      )
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="history-page">
      {/* Tieu de trang */}
      <div className="history-page-header">
        <div>
          <h1>Quản lý lịch sử đọc</h1>

          <p>
            Theo dõi hoạt động đọc sách của người dùng
          </p>
        </div>

        <div className="history-header-actions">
          <button
            type="button"
            className="history-refresh-button"
            onClick={fetchHistories}
            disabled={
              loading || deletingId !== null
            }
          >
            <RefreshCw size={18} />
            Làm mới
          </button>
        </div>
      </div>

      {/* Thong bao thanh cong */}
      {success && (
        <div className="history-success-message">
          {success}
        </div>
      )}

      {/* Thong ke */}
      <div className="history-stats-grid">
        <div className="history-stat-card">
          <div className="history-stat-icon history-stat-total">
            <History size={24} />
          </div>

          <div>
            <p>Tổng lịch sử đọc</p>
            <h2>{totalHistories}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon history-stat-readers">
            <Users size={24} />
          </div>

          <div>
            <p>Người đã đọc</p>
            <h2>{totalReaders}</h2>
          </div>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-icon history-stat-books">
            <BookOpen size={24} />
          </div>

          <div>
            <p>Sách đã đọc</p>
            <h2>{totalBooks}</h2>
          </div>
        </div>
      </div>

      {/* Danh sach lich su doc */}
      <section className="history-list-section">
        <div className="history-list-heading">
          <h2>Danh sách lịch sử đọc</h2>

          <span>
            Hiển thị {filteredHistories.length}/{totalHistories} bản ghi
          </span>
        </div>

        {/* Tim kiem va bo loc */}
        <div className="history-filter-bar">
          <div className="history-search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Tìm theo người dùng hoặc tên sách..."
              value={keyword}
              onChange={(event) =>
                setKeyword(event.target.value)
              }
            />
          </div>

          <select
            className="history-filter-select"
            value={progressFilter}
            onChange={(event) =>
              setProgressFilter(event.target.value)
            }
          >
            <option value="">
              Tất cả tiến độ
            </option>

            <option value="not-started">
              Chưa bắt đầu
            </option>

            <option value="reading">
              Đang đọc
            </option>

            <option value="completed">
              Đã hoàn thành
            </option>
          </select>
        </div>

        {/* Loading, error va bang du lieu */}
        {loading ? (
          <div className="history-loading">
            Đang tải danh sách lịch sử đọc...
          </div>
        ) : error ? (
          <div className="history-error-message">
            {error}
          </div>
        ) : (
          <ReadingHistoryTable
            histories={filteredHistories}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        )}
      </section>
    </div>
  )
}

export default ReadingHistory
