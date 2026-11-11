import { useEffect, useState } from 'react'

import {
  BookOpen,
  Tags,
  Users,
  History,
  TrendingUp,
  Activity,
  Clock,
  RefreshCw,
} from 'lucide-react'

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

import { apiRequest } from '../services/api'
import './Dashboard.css'

const getArrayData = (response, name) => {
  if (!Array.isArray(response?.data)) {
    throw new Error(`Dữ liệu ${name} từ Backend không hợp lệ.`)
  }

  return response.data
}

// Tạo dữ liệu biểu đồ 7 ngày gần nhất
function buildChartData(histories) {
  const today = new Date()
  const dailyCounts = {}

  // Khởi tạo đủ 7 ngày, kể cả ngày không có lượt đọc
  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - (6 - index),
    )

    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-')

    dailyCounts[key] = 0

    return {
      key,
      date,
      label: date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
      }),
    }
  })

  // Đếm số bản ghi lịch sử đọc theo ngày
  histories.forEach((item) => {
    if (!item.LastReadAt) return

    const date = new Date(item.LastReadAt)

    if (Number.isNaN(date.getTime())) return

    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-')

    if (Object.prototype.hasOwnProperty.call(dailyCounts, key)) {
      dailyCounts[key] += 1
    }
  })

  return lastSevenDays.map((item) => ({
    date: item.label,
    reads: dailyCounts[item.key],
  }))
}

function formatDate(value) {
  if (!value) return 'Không xác định'

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Không xác định'
  }

  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const statisticConfig = [
  {
    key: 'books',
    title: 'Tổng số sách',
    description: 'Sách trong thư viện',
    icon: BookOpen,
    color: 'blue',
  },
  {
    key: 'categories',
    title: 'Danh mục',
    description: 'Danh mục sách',
    icon: Tags,
    color: 'purple',
  },
  {
    key: 'users',
    title: 'Người dùng',
    description: 'Tài khoản đã đăng ký',
    icon: Users,
    color: 'green',
  },
  {
    key: 'histories',
    title: 'Lượt đọc',
    description: 'Lịch sử đọc sách',
    icon: History,
    color: 'orange',
  },
]

function Dashboard() {
  const [statistics, setStatistics] = useState({
    books: 0,
    categories: 0,
    users: 0,
    histories: 0,
  })

  const [chartData, setChartData] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchDashboardData() {
    try {
      setLoading(true)
      setError('')

      const [
        booksResponse,
        categoriesResponse,
        usersResponse,
        historiesResponse,
      ] = await Promise.all([
        apiRequest('/books'),
        apiRequest('/categories'),
        apiRequest('/users'),
        apiRequest('/reading-history'),
      ])

      const books = getArrayData(booksResponse, 'sách')
      const categories = getArrayData(categoriesResponse, 'danh mục')
      const users = getArrayData(usersResponse, 'người dùng')
      const histories = getArrayData(historiesResponse, 'lịch sử đọc')

      setStatistics({
        books: books.length,
        categories: categories.length,
        users: users.length,
        histories: histories.length,
      })

      setChartData(buildChartData(histories))

      const sortedHistories = [...histories].sort((a, b) => {
        const dateA = new Date(a.LastReadAt || 0).getTime()
        const dateB = new Date(b.LastReadAt || 0).getTime()

        return dateB - dateA
      })

      setRecentActivities(sortedHistories.slice(0, 5))
    } catch (err) {
      setError(err.message || 'Không thể tải dữ liệu Dashboard.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Tổng quan hoạt động của hệ thống thư viện.</p>
        </div>

        <div className="dashboard-date">
          <Activity size={16} />
          <span>Tổng quan hệ thống</span>
        </div>
      </div>

      {error && (
        <div className="dashboard-error">
          <span>{error}</span>

          <button type="button" onClick={fetchDashboardData}>
            <RefreshCw size={15} />
            Thử lại
          </button>
        </div>
      )}

      <section className="statistics-grid">
        {statisticConfig.map((item) => {
          const Icon = item.icon

          return (
            <div className="stat-card" key={item.key}>
              <div className="stat-card-top">
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={22} />
                </div>

                <TrendingUp size={17} className="stat-trend" />
              </div>

              <div className="stat-value">
                {loading ? '...' : statistics[item.key].toLocaleString('vi-VN')}
              </div>

              <div className="stat-title">{item.title}</div>

              <div className="stat-description">
                {item.description}
              </div>
            </div>
          )
        })}
      </section>

      <section className="dashboard-panels">
        <div className="dashboard-panel chart-panel">
          <div className="panel-heading">
            <div>
              <h2>Thống kê hoạt động</h2>
              <p>Số lượt đọc sách trong 7 ngày gần nhất</p>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              Đang tải dữ liệu biểu đồ...
            </div>
          ) : error ? (
            <div className="dashboard-empty">
              <Activity size={32} />
              <p>Không thể tải dữ liệu biểu đồ.</p>
            </div>
          ) : (
            <>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="readingChartGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#3b82f6"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#3b82f6"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#e2e8f0"
                    />

                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      formatter={(value) => [`${value} lượt đọc`, 'Lượt đọc']}
                      labelStyle={{ color: '#1e293b' }}
                    />

                    <Area
                      type="monotone"
                      dataKey="reads"
                      stroke="#3b82f6"
                      strokeWidth={2.5}
                      fill="url(#readingChartGradient)"
                      activeDot={{ r: 5 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {statistics.histories === 0 && (
                <p className="chart-note">
                  Chưa có lịch sử đọc sách trong hệ thống.
                </p>
              )}
            </>
          )}
        </div>

        <div className="dashboard-panel activity-panel">
          <div className="panel-heading">
            <div>
              <h2>Hoạt động gần đây</h2>
              <p>5 lượt đọc sách mới nhất</p>
            </div>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              Đang tải hoạt động...
            </div>
          ) : error ? (
            <div className="dashboard-empty">
              <History size={32} />
              <p>Không thể tải hoạt động.</p>
            </div>
          ) : recentActivities.length === 0 ? (
            <div className="dashboard-empty">
              <History size={32} />
              <p>Chưa có dữ liệu hoạt động.</p>
            </div>
          ) : (
            <div className="activity-list">
              {recentActivities.map((item) => (
                <div className="activity-item" key={item.HistoryID}>
                  <div className="activity-icon">
                    <BookOpen size={17} />
                  </div>

                  <div className="activity-content">
                    <strong>{item.FullName || 'Người dùng'}</strong>

                    <p className="activity-book">
                      Đọc sách: {item.Title || 'Không xác định'}
                    </p>

                    <div className="activity-meta">
                      <span>
                        <Clock size={12} />
                        {formatDate(item.LastReadAt)}
                      </span>

                      <span className="activity-progress">
                        {Number(item.ProgressPercent || 0).toLocaleString(
                          'vi-VN',
                        )}% 
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="dashboard-refresh">
        <button
          type="button"
          onClick={fetchDashboardData}
          disabled={loading}
        >
          <RefreshCw size={15} />
          {loading ? 'Đang cập nhật...' : 'Làm mới dữ liệu'}
        </button>
      </div>
    </div>
  )
}

export default Dashboard