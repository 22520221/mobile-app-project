# Reading App – Web Admin

## 1. Giới thiệu

Web Admin là hệ thống quản trị dành cho quản trị viên của ứng dụng đọc sách Reading App. Hệ thống hỗ trợ quản lý sách điện tử EPUB, danh mục sách, người dùng và lịch sử đọc sách.

Web Admin được xây dựng bằng React và Vite, giao tiếp với Backend thông qua REST API. Backend sử dụng Node.js, Express và Microsoft SQL Server để xử lý nghiệp vụ và lưu trữ dữ liệu.

Tài liệu này hướng dẫn từng bước cài đặt, cấu hình, khởi chạy, kiểm thử và triển khai Web Admin nhằm bảo đảm khả năng tái tạo hệ thống từ mã nguồn.

## 2. Các chức năng đã triển khai

### 2.1. Xác thực và phân quyền

- Đăng nhập bằng Email và mật khẩu.
- Xác thực thông qua JSON Web Token (JWT).
- Chỉ cho phép tài khoản có Role là admin truy cập hệ thống quản trị.
- Bảo vệ các trang quản trị bằng ProtectedRoute.
- Lưu thông tin phiên đăng nhập trong sessionStorage.
- Đăng xuất khỏi hệ thống.

### 2.2. Dashboard

- Thống kê tổng số sách.
- Thống kê tổng số danh mục.
- Thống kê tổng số người dùng.
- Thống kê lịch sử đọc.
- Hiển thị biểu đồ thống kê hoạt động đọc dựa trên dữ liệu lịch sử đọc.
- Hiển thị các bản ghi lịch sử đọc gần đây.

### 2.3. Quản lý sách

- Hiển thị danh sách sách.
- Tìm kiếm và lọc sách.
- Xem thông tin sách.
- Thêm sách mới.
- Cập nhật thông tin sách.
- Xóa sách.
- Upload file EPUB.
- Thay thế file EPUB.
- Tải xuống file EPUB.

### 2.4. Quản lý danh mục

- Hiển thị danh sách danh mục.
- Tìm kiếm danh mục.
- Thêm danh mục.
- Cập nhật danh mục.
- Xóa danh mục.

### 2.5. Quản lý người dùng

- Hiển thị danh sách người dùng.
- Tìm kiếm và lọc người dùng.
- Thêm tài khoản.
- Cập nhật thông tin tài khoản.
- Quản lý vai trò admin và user.
- Khóa hoặc mở khóa tài khoản.
- Xóa tài khoản.

### 2.6. Quản lý lịch sử đọc

- Hiển thị danh sách lịch sử đọc của người dùng.
- Hiển thị thông tin người dùng và sách tương ứng.
- Hiển thị vị trí đọc, phần trăm tiến độ và thời gian đọc gần nhất.
- Tìm kiếm và lọc lịch sử đọc.
- Thống kê dữ liệu lịch sử đọc.
- Xóa bản ghi lịch sử đọc.

## 3. Công nghệ sử dụng

| Công nghệ | Phiên bản tham chiếu | Mục đích |
|---|---|---|
| Node.js | 24.12.0 | Môi trường thực thi |
| npm | 11.6.2 | Quản lý dependencies |
| React | 19.3.1 | Xây dựng giao diện |
| React DOM | 19.3.1 | Render giao diện |
| Vite | 8.3.6 | Development server và build |
| React Router DOM | 7.18.5 | Điều hướng |
| Lucide React | 1.70.0 | Biểu tượng giao diện |
| Recharts | 3.10.1 | Biểu đồ thống kê |
| ESLint | 10.14.0 | Kiểm tra mã nguồn |
| JavaScript, JSX, CSS | — | Phát triển giao diện |
| REST API | — | Giao tiếp với Backend |
| JWT | — | Xác thực và phân quyền |

Các phiên bản trên được ghi nhận từ môi trường phát triển của dự án. Sử dụng package-lock.json và lệnh npm ci để cài đặt dependencies theo phiên bản đã được khóa.

## 4. Kiến trúc hệ thống

```text
+---------------------------+
|    Admin Web Browser      |
+-------------+-------------+
              |
              v
+---------------------------+
|     React + Vite          |
|     Web Admin             |
+-------------+-------------+
              |
              | REST API / JWT
              v
+---------------------------+
|     Node.js + Express     |
|     Backend API           |
|     Port: 3000            |
+-------------+-------------+
              |
       +------+------+
       |             |
       v             v
+-------------+  +-------------+
| SQL Server  |  | Local EPUB  |
| ReadingAppDB|  | uploads/    |
+-------------+  +-------------+
```

Web Admin không kết nối trực tiếp đến SQL Server. Mọi thao tác truy xuất và cập nhật dữ liệu đều được thực hiện thông qua Backend API.

## 5. Cấu trúc thư mục

```text
admin-web/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── books/
│   │   │   ├── BookForm.jsx
│   │   │   └── BookTable.jsx
│   │   ├── categories/
│   │   │   ├── CategoryForm.jsx
│   │   │   └── CategoryTable.jsx
│   │   ├── reading-history/
│   │   │   └── ReadingHistoryTable.jsx
│   │   ├── users/
│   │   │   ├── UserForm.jsx
│   │   │   └── UserTable.jsx
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── sidebar.jsx
│   │   ├── sidebar.css
│   │   └── ProtectedRoute.jsx
│   ├── layouts/
│   │   ├── AdminLayout.jsx
│   │   └── AdminLayout.css
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Books.jsx
│   │   ├── Categories.jsx
│   │   ├── Users.jsx
│   │   ├── ReadingHistory.jsx
│   │   └── Các file CSS tương ứng
│   ├── services/
│   │   ├── api.js
│   │   ├── booksService.js
│   │   ├── categoriesService.js
│   │   ├── usersService.js
│   │   └── readingHistoryService.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

Trong đó:

- `components/`: chứa các thành phần giao diện có thể tái sử dụng.
- `layouts/`: chứa bố cục chung của trang quản trị.
- `pages/`: chứa các trang chức năng.
- `services/`: chứa các hàm giao tiếp với Backend API.
- `App.jsx`: khai báo các tuyến đường của ứng dụng.
- `ProtectedRoute.jsx`: kiểm tra quyền truy cập trang quản trị.
- `.env.example`: cấu hình môi trường mẫu.
- `package-lock.json`: lưu phiên bản dependencies phục vụ tái tạo.
- `vite.config.js`: cấu hình Vite.

## 6. Yêu cầu môi trường

Trước khi cài đặt, cần chuẩn bị:

- Git.
- Node.js và npm.
- Microsoft SQL Server 2022 hoặc môi trường SQL Server tương thích với Backend.
- SQL Server Management Studio (SSMS) hoặc sqlcmd.
- Trình duyệt Chrome, Edge hoặc Firefox.
- Trình soạn thảo mã nguồn, ví dụ Visual Studio Code.

Khuyến nghị sử dụng Node.js 24.12.0 và npm 11.6.2 để tương đồng với môi trường phát triển.

Vite 8.3.6 khai báo yêu cầu Node.js:

```text
^20.19.0 || >=22.12.0
```

Tuy nhiên, các dependencies khác có thể có yêu cầu riêng. Nên sử dụng Node.js 24.12.0 để hạn chế khác biệt môi trường.

Kiểm tra các công cụ đã được cài đặt:

```cmd
git --version
node -v
npm -v
```

## 7. Tải mã nguồn từ GitHub

Mở Command Prompt hoặc Terminal tại thư mục muốn lưu dự án.

Clone repository tổng cùng Backend submodule:

```cmd
git clone --recurse-submodules https://github.com/22520221/mobile-app-project.git
```

Di chuyển vào thư mục dự án:

```cmd
cd mobile-app-project
```

Kiểm tra Backend submodule:

```cmd
git submodule status
```

Nếu đã clone repository nhưng chưa tải Backend submodule, thực hiện:

```cmd
git submodule update --init --recursive
```

Sau khi hoàn thành, dự án có các thư mục chính:

```text
mobile-app-project/
├── backend/
└── admin-web/
```

Repository tổng:

https://github.com/22520221/mobile-app-project

Repository Backend:

https://github.com/22520221/reading-app-backend

## 8. Khởi tạo Backend và Database

Web Admin phụ thuộc vào Backend API. Vì vậy, cần hoàn thành cài đặt Backend và Database trước khi chạy Web Admin.

### Bước 1. Di chuyển vào thư mục Backend

```cmd
cd backend
```

### Bước 2. Đọc hướng dẫn Backend

Tham khảo tài liệu:

[Backend README.md](../backend/README.md)

Hoặc truy cập repository Backend trên GitHub.

### Bước 3. Khởi tạo Database

Thực hiện theo thứ tự các script SQL được cung cấp trong thư mục database:

```text
database/
├── 01_create_database.sql
├── 02_create_tables.sql
└── 03_seed_data.sql
```

Quy trình:

1. Kết nối SQL Server bằng SSMS hoặc sqlcmd.
2. Chạy 01_create_database.sql để tạo ReadingAppDB.
3. Chạy 02_create_tables.sql để tạo các bảng và ràng buộc.
4. Tạo thư mục uploads trong Backend.
5. Sao chép các file EPUB mẫu từ sample-data vào uploads.
6. Chạy 03_seed_data.sql để khởi tạo dữ liệu mẫu.

Trên Windows CMD, tại thư mục Backend:

```cmd
if not exist uploads mkdir uploads
copy /-Y sample-data\*.epub uploads\
```

Các script khởi tạo được thiết kế cho môi trường Database mới. Không chạy lại script seed trên Database đang chứa dữ liệu thực tế.

Sau khi khởi tạo thành công, dữ liệu mẫu ban đầu bao gồm:

| Thành phần | Số lượng |
|---|---:|
| Người dùng | 2 |
| Danh mục | 3 |
| Sách | 3 |
| Lịch sử đọc | 2 |
| File EPUB mẫu | 3 |

### Bước 4. Cài đặt dependencies Backend

```cmd
npm ci
```

### Bước 5. Cấu hình môi trường Backend

Tạo file .env từ file mẫu:

```cmd
copy /-Y .env.example .env
```

Mở file:

```cmd
notepad .env
```

Cấu hình các biến kết nối SQL Server và JWT theo hướng dẫn trong Backend README.

Ví dụ:

```dotenv
PORT=3000
DB_SERVER=localhost
DB_PORT=1433
DB_NAME=ReadingAppDB
DB_USER=sa
DB_PASSWORD=your_sql_server_password
JWT_SECRET=replace_with_your_random_secret
JWT_EXPIRES_IN=1h
```

Thay DB_PASSWORD bằng mật khẩu SQL Server thực tế và tạo JWT_SECRET riêng.

Có thể tạo JWT_SECRET bằng lệnh:

```cmd
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

DB_PORT phải tương ứng với cổng TCP thực tế của SQL Server. SQL Server Express có thể sử dụng cổng động thay vì cổng 1433.

### Bước 6. Khởi chạy Backend

```cmd
npm start
```

Giữ cửa sổ CMD này hoạt động trong suốt quá trình sử dụng Web Admin.

### Bước 7. Kiểm tra Backend

Mở một cửa sổ CMD khác và thực hiện:

```cmd
curl http://localhost:3000/api/health
```

```cmd
curl http://localhost:3000/api/health/db
```

Cả hai API phải trả về kết quả thành công.

Nếu Backend chưa hoạt động hoặc chưa kết nối được Database, cần xử lý lỗi trước khi tiếp tục cài đặt Web Admin.

## 9. Cài đặt Web Admin

### Bước 1. Mở cửa sổ CMD mới

Di chuyển vào thư mục admin-web thuộc repository đã clone.

Ví dụ, nếu đang đứng tại thư mục gốc mobile-app-project:

```cmd
cd admin-web
```

### Bước 2. Cài đặt dependencies

```cmd
npm ci
```

Lệnh này cài đặt các dependencies dựa trên package-lock.json.

Không cần cài đặt React hoặc Vite toàn cục.

### Bước 3. Kiểm tra dependencies

```cmd
npm ls --depth=0
```

Nếu quá trình cài đặt thành công, thư mục node_modules sẽ được tạo.

Không cần đưa node_modules lên GitHub vì thư mục này có thể được tái tạo bằng npm ci.

## 10. Cấu hình kết nối Backend API

### Bước 1. Tạo file môi trường

Tại thư mục admin-web:

```cmd
copy /-Y .env.example .env
```

Nếu file .env đã tồn tại, kiểm tra nội dung trước khi quyết định ghi đè.

### Bước 2. Kiểm tra cấu hình

```cmd
notepad .env
```

Khi chạy Backend trên máy local, sử dụng:

```dotenv
VITE_API_BASE_URL=http://localhost:3000/api
```

Khi Web Admin và Backend được triển khai cùng tên miền thông qua Nginx reverse proxy, sử dụng:

```dotenv
VITE_API_BASE_URL=/api
```

Khi sử dụng Backend trên máy chủ khác, cấu hình URL tương ứng:

```dotenv
VITE_API_BASE_URL=http://SERVER_IP/api
```

Thay SERVER_IP bằng địa chỉ máy chủ thực tế. URL phải phù hợp với cổng và cấu hình reverse proxy của Backend.

Không thêm dấu gạch chéo ở cuối URL.

### Bước 3. Cơ chế sử dụng biến môi trường

Trong src/services/api.js:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
```

Các service sử dụng API_BASE_URL để tạo URL gửi yêu cầu đến Backend.

Cấu hình Vite hiện tại không khai báo proxy cho môi trường phát triển. Vì vậy, khi chạy local, cần sử dụng URL Backend đầy đủ thay vì chỉ sử dụng /api.

Nếu tồn tại file .env.development.local, giá trị trong file này có thể ghi đè cấu hình tương ứng trong .env khi chạy npm run dev.

Sau khi thay đổi biến môi trường, cần khởi động lại development server hoặc build lại ứng dụng.

Lưu ý: các biến có tiền tố VITE_ được đưa vào mã nguồn phía trình duyệt. Không lưu mật khẩu Database, JWT_SECRET hoặc thông tin bí mật trong các biến này.

## 11. Khởi chạy Web Admin

Tại thư mục admin-web, chạy:

```cmd
npm run dev
```

Vite sẽ khởi động development server.

Địa chỉ mặc định:

```text
http://localhost:5173
```

Nếu cổng 5173 đang được sử dụng, Vite có thể chọn cổng khác. Sử dụng địa chỉ Local được hiển thị trong Terminal.

Mở trình duyệt và truy cập địa chỉ tương ứng.

Khi chưa đăng nhập, ứng dụng sẽ chuyển hướng đến trang:

```text
http://localhost:5173/login
```

Trong quá trình chạy local, cần duy trì hai cửa sổ Terminal:

| Terminal | Thư mục | Lệnh |
|---|---|---|
| Terminal 1 | backend | npm start |
| Terminal 2 | admin-web | npm run dev |

## 12. Tài khoản đăng nhập mẫu

Nếu đã chạy script 03_seed_data.sql trên Database mới, có thể sử dụng các tài khoản mẫu sau:

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Admin | admin@example.com | Admin@123 |
| User | user@example.com | User@123 |

Tài khoản Admin được phép truy cập Web Admin.

Tài khoản User không được phép truy cập Web Admin và được sử dụng để kiểm thử phân quyền.

Các tài khoản trên chỉ phục vụ môi trường kiểm thử và trình diễn đồ án. Không sử dụng mật khẩu mẫu trên hệ thống thực tế được công khai qua Internet.

## 13. Hướng dẫn sử dụng và kiểm thử chức năng

Nên thực hiện các thao tác thêm, sửa và xóa trên Database kiểm thử hoặc dữ liệu được tạo riêng cho quá trình kiểm thử.

### 13.1. Đăng nhập và phân quyền

Truy cập trang /login.

Các trường hợp kiểm thử:

1. Đăng nhập bằng tài khoản Admin hợp lệ.
2. Kiểm tra chuyển hướng đến Dashboard.
3. Đăng xuất.
4. Đăng nhập bằng mật khẩu không chính xác.
5. Đăng nhập bằng tài khoản User.
6. Truy cập trực tiếp /books khi chưa đăng nhập.
7. Kiểm tra phiên đăng nhập khi tải lại trang.

Kết quả mong đợi:

- Admin đăng nhập thành công.
- Tài khoản sai thông tin bị từ chối.
- Tài khoản User không được phép truy cập trang quản trị.
- Người chưa đăng nhập được chuyển hướng về /login.

### 13.2. Dashboard

Đường dẫn:

```text
/
```

Sau khi đăng nhập, kiểm tra:

- Tổng số sách.
- Tổng số danh mục.
- Tổng số người dùng.
- Tổng số bản ghi lịch sử đọc.
- Biểu đồ thống kê.
- Danh sách lịch sử đọc gần đây.

Với Database mẫu mới khởi tạo, số lượng ban đầu tương ứng là 3 sách, 3 danh mục, 2 người dùng và 2 bản ghi lịch sử đọc.

Số liệu có thể thay đổi sau khi thực hiện các thao tác kiểm thử.

Lưu ý: thống kê lịch sử đọc dựa trên các bản ghi ReadingHistory hiện có, không phải hệ thống ghi nhận toàn bộ các phiên đọc độc lập.

### 13.3. Quản lý sách

Đường dẫn:

```text
/books
```

Thực hiện:

1. Mở trang quản lý sách.
2. Kiểm tra danh sách sách mẫu.
3. Tìm kiếm sách theo tên.
4. Lọc sách theo danh mục.
5. Thêm một sách kiểm thử.
6. Cập nhật thông tin sách vừa tạo.
7. Upload một file EPUB hợp lệ.
8. Kiểm tra thông tin file sau khi upload.
9. Tải xuống file EPUB.
10. Thay thế file EPUB bằng một file mẫu khác.
11. Xóa sách kiểm thử.

Có thể sử dụng các file EPUB trong backend/sample-data để kiểm thử.

Thông tin sách được lưu trong bảng Books. File EPUB được lưu trong thư mục uploads của Backend.

### 13.4. Quản lý danh mục

Đường dẫn:

```text
/categories
```

Thực hiện:

1. Kiểm tra danh sách danh mục mẫu.
2. Thêm danh mục có tên Danh mục kiểm thử.
3. Tìm kiếm danh mục vừa tạo.
4. Cập nhật tên hoặc mô tả.
5. Tải lại trang để kiểm tra dữ liệu đã được lưu.
6. Xóa danh mục kiểm thử.

Không xóa các danh mục mẫu hoặc danh mục đang được sử dụng nếu không cần thiết.

### 13.5. Quản lý người dùng

Đường dẫn:

```text
/users
```

Thực hiện:

1. Kiểm tra danh sách người dùng.
2. Thêm một tài khoản kiểm thử có Role là user.
3. Tìm kiếm tài khoản vừa tạo.
4. Cập nhật thông tin tài khoản.
5. Khóa tài khoản.
6. Kiểm tra trạng thái tài khoản.
7. Mở khóa tài khoản.
8. Xóa tài khoản kiểm thử.

Sử dụng Email chưa tồn tại trong Database.

Không xóa, khóa hoặc thay đổi vai trò của tài khoản Admin đang sử dụng.

### 13.6. Quản lý lịch sử đọc

Đường dẫn:

```text
/reading-history
```

Thực hiện:

1. Kiểm tra danh sách lịch sử đọc.
2. Kiểm tra thông tin người dùng và sách.
3. Kiểm tra vị trí đọc và phần trăm tiến độ.
4. Kiểm tra thời gian đọc gần nhất.
5. Thực hiện tìm kiếm và lọc.
6. Kiểm tra các số liệu thống kê.
7. Kiểm tra thao tác xóa trên bản ghi lịch sử đọc dành riêng cho kiểm thử.

Web Admin hiện hỗ trợ xem và xóa lịch sử đọc. Việc tạo và cập nhật tiến độ đọc được thực hiện thông qua Backend API hoặc ứng dụng Android.

## 14. Danh sách API sử dụng

Các endpoint dưới đây được khai báo hoặc sử dụng trong các service của Web Admin.

### 14.1. Xác thực

| Method | Endpoint | Chức năng |
|---|---|---|
| POST | /api/auth/login | Đăng nhập |

### 14.2. Quản lý sách

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/books | Lấy danh sách sách |
| GET | /api/books/:id | Lấy chi tiết sách |
| POST | /api/books | Thêm sách |
| PUT | /api/books/:id | Cập nhật sách |
| DELETE | /api/books/:id | Xóa sách |
| POST | /api/books/:id/epub | Upload hoặc thay thế EPUB |
| GET | /api/books/:id/download | Tải EPUB |

API upload EPUB sử dụng multipart/form-data với tên trường là epub.

### 14.3. Quản lý danh mục

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/categories | Lấy danh sách danh mục |
| GET | /api/categories/:id | Lấy chi tiết danh mục |
| POST | /api/categories | Thêm danh mục |
| PUT | /api/categories/:id | Cập nhật danh mục |
| DELETE | /api/categories/:id | Xóa danh mục |

### 14.4. Quản lý người dùng

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/users | Lấy danh sách người dùng |
| GET | /api/users/:id | Lấy chi tiết người dùng |
| POST | /api/users | Thêm người dùng |
| PUT | /api/users/:id | Cập nhật thông tin và trạng thái |
| DELETE | /api/users/:id | Xóa người dùng |

### 14.5. Quản lý lịch sử đọc

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/reading-history | Lấy danh sách lịch sử đọc |
| GET | /api/reading-history/:id | Lấy chi tiết lịch sử đọc |
| DELETE | /api/reading-history/:id | Xóa lịch sử đọc |

### 14.6. Xác thực API

Sau khi đăng nhập thành công, JWT và thông tin người dùng được lưu trong sessionStorage với hai khóa:

```text
admin_token
admin_user
```

Các API yêu cầu xác thực được gọi kèm header:

```http
Authorization: Bearer <JWT_TOKEN>
```

Hàm apiRequest trong src/services/api.js chịu trách nhiệm bổ sung token khi gửi yêu cầu.

ProtectedRoute kiểm tra sự tồn tại của token và vai trò người dùng ở phía giao diện. Việc xác thực JWT và kiểm tra quyền truy cập API phải được thực hiện tại Backend.

## 15. Build và triển khai Web Admin

### 15.1. Build trên máy local

Đảm bảo file môi trường chứa địa chỉ Backend phù hợp.

Tại thư mục admin-web:

```cmd
npm run build
```

Sau khi build thành công, Vite tạo thư mục:

```text
dist/
```

Thư mục này chứa các file HTML, CSS, JavaScript và tài nguyên tĩnh phục vụ triển khai.

### 15.2. Kiểm tra bản build

```cmd
npm run preview
```

Địa chỉ mặc định:

```text
http://localhost:4173
```

Sử dụng địa chỉ thực tế được hiển thị trong Terminal.

Backend vẫn phải hoạt động để Web Admin có thể truy xuất dữ liệu.

Lệnh npm run preview chỉ phục vụ kiểm tra bản build, không thay thế web server triển khai thực tế.

### 15.3. Triển khai trên VPS

Kiến trúc triển khai:

```text
Internet
   |
   v
Nginx (Port 80/443)
   |
   +-- /       --> Web Admin dist/
   |
   +-- /api/   --> Backend localhost:3000
                       |
                       v
                   SQL Server
```

Điều kiện:

- VPS đã cài đặt Node.js và npm.
- Backend đã được cấu hình và đang hoạt động.
- SQL Server đã được khởi tạo.
- Nginx đã được cấu hình phục vụ Web Admin và chuyển tiếp API.

Ví dụ với dự án được lưu tại /root/mobile-app-project:

```bash
cd /root/mobile-app-project/admin-web
npm ci
VITE_API_BASE_URL=/api npm run build
```

Đường dẫn thư mục có thể thay đổi tùy theo môi trường triển khai.

Nginx cần phục vụ thư mục dist và hỗ trợ điều hướng của React Router.

Ví dụ cấu hình tham khảo:

```nginx
server {
    listen 80;
    server_name _;

    root /var/www/mobile-app-project/admin-web/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Thay đường dẫn root bằng vị trí thực tế của thư mục dist và bảo đảm Nginx có quyền đọc các file.

Nếu cần upload EPUB có dung lượng lớn, cấu hình giới hạn request body của Nginx phù hợp với giới hạn của Backend.

Sau khi thay đổi cấu hình Nginx trên môi trường mới:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Nếu chỉ cập nhật source code Web Admin trên VPS đã được cấu hình đúng, thông thường chỉ cần build lại thư mục dist, không cần cấu hình lại Nginx hoặc khởi động lại Backend.

### 15.4. Script triển khai tự động

Repository Backend cung cấp script:

```text
backend/deploy.sh
```

Script được xây dựng nhằm hỗ trợ tự động hóa việc chuẩn bị môi trường, SQL Server, Backend, Web Admin và Nginx.

Tham khảo:

[Backend deploy.sh](../backend/deploy.sh)

Script này chưa được xác nhận bằng một lần triển khai hoàn chỉnh trên VPS mới trong đợt xây dựng tài liệu này.

Cần đọc và kiểm tra cấu hình script trước khi thực thi. Không chạy trực tiếp trên VPS đang hoạt động vì có thể xảy ra xung đột container SQL Server hoặc thay đổi cấu hình Nginx, PM2 và thư mục triển khai hiện có.

## 16. Các lỗi thường gặp

### 16.1. Không tìm thấy lệnh npm

Nguyên nhân: Node.js chưa được cài đặt hoặc chưa được thêm vào PATH.

Kiểm tra:

```cmd
node -v
npm -v
```

Cài đặt Node.js phù hợp và mở lại Terminal.

### 16.2. Không tìm thấy Backend submodule

Thực hiện tại thư mục gốc dự án:

```cmd
git submodule update --init --recursive
```

### 16.3. Lỗi cài đặt dependencies

Kiểm tra phiên bản Node.js và npm:

```cmd
node -v
npm -v
```

Sử dụng phiên bản Node.js tương thích và chạy lại:

```cmd
npm ci
```

Không tự ý xóa package-lock.json hoặc nâng cấp dependencies vì có thể làm thay đổi môi trường tái tạo.

### 16.4. Failed to fetch hoặc không kết nối được API

Kiểm tra Backend có đang chạy hay không:

```cmd
curl http://localhost:3000/api/health
```

Kiểm tra file .env của Web Admin:

```dotenv
VITE_API_BASE_URL=http://localhost:3000/api
```

Kiểm tra thêm .env.development.local nếu tồn tại.

Sau khi thay đổi cấu hình, dừng và khởi chạy lại Vite.

### 16.5. Backend không kết nối được Database

Kiểm tra:

```cmd
curl http://localhost:3000/api/health/db
```

Nếu API báo lỗi, kiểm tra SQL Server, cổng TCP, tài khoản, mật khẩu và tên Database theo hướng dẫn Backend README.

### 16.6. Không đăng nhập được

Kiểm tra:

- Backend đang hoạt động.
- Database đã được khởi tạo.
- Script seed đã được thực hiện thành công.
- Email và mật khẩu chính xác.
- Tài khoản đang hoạt động.
- Tài khoản có Role là admin.

### 16.7. HTTP 401 hoặc 403

HTTP 401 thường liên quan đến thông tin xác thực không hợp lệ hoặc JWT đã hết hạn.

HTTP 403 thường liên quan đến quyền truy cập không phù hợp.

Thử đăng xuất và đăng nhập lại bằng tài khoản Admin hợp lệ.

### 16.8. Lỗi upload EPUB

Kiểm tra:

- File có định dạng EPUB hợp lệ.
- Backend có quyền ghi vào thư mục uploads.
- Dung lượng file không vượt quá giới hạn của giao diện, Backend hoặc Nginx.
- Sách tương ứng tồn tại trong Database.

### 16.9. Lỗi 404 khi tải lại trang trên VPS

Kiểm tra cấu hình Nginx có hỗ trợ React Router:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### 16.10. Web Admin vẫn gọi API cũ sau khi build

Kiểm tra biến VITE_API_BASE_URL trước khi chạy npm run build.

Các biến môi trường Vite được tích hợp vào bản build. Thay đổi file .env sau khi build không tự động cập nhật các file trong dist.

Cần build lại ứng dụng với cấu hình chính xác.

## 17. Kết quả kiểm thử khả năng tái tạo

Quá trình kiểm thử khả năng tái tạo Web Admin được thực hiện và hoàn thành vào ngày 07/12/2026 trên môi trường Windows, sử dụng thư mục kiểm thử độc lập và cơ sở dữ liệu `ReadingAppDB_Test`.

### 17.1. Môi trường kiểm thử

| Thành phần | Thông tin |
|---|---|
| Hệ điều hành | Windows |
| Node.js | v24.12.0 |
| npm | 11.6.2 |
| Vite | 8.3.6 |
| Database | Microsoft SQL Server 2022 Express |
| Tên cơ sở dữ liệu | ReadingAppDB_Test |
| Backend API | http://localhost:3000/api |
| Web Admin Development | http://localhost:5173 |
| Web Admin Preview | http://localhost:4173 |

### 17.2. Kiểm thử cài đặt độc lập

Web Admin được sao chép sang một thư mục kiểm thử riêng, không sử dụng lại thư mục `node_modules`, `dist` và các file cấu hình môi trường của dự án gốc.

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Kiểm tra môi trường kiểm thử | PASS |
| 2 | Sao chép source code sang thư mục độc lập | PASS |
| 3 | Cài đặt lại dependencies | PASS |
| 4 | Tạo file `.env` từ `.env.example` | PASS |
| 5 | Khởi chạy Backend và kiểm tra kết nối MSSQL | PASS |
| 6 | Khởi chạy Web Admin bằng `npm run dev` | PASS |
| 7 | Build Web Admin bằng `npm run build` | PASS |
| 8 | Kiểm tra bản build bằng `npm run preview` | PASS |

Kết quả:

- Hoàn thành 8/8 giai đoạn kiểm thử cài đặt độc lập.
- Kiểm tra thành công 14/14 dependencies trực tiếp.
- File `package-lock.json` không thay đổi sau khi cài đặt.
- Backend kết nối thành công với cơ sở dữ liệu kiểm thử.
- Web Admin đăng nhập và truy xuất dữ liệu thành công.

### 17.3. Kết quả build Web Admin

Lệnh thực hiện:

```bash
npm run build
```

Kết quả:

```text
✓ built in 1.25s
```

Cấu trúc thư mục đầu ra:

```text
dist/
├── assets/
│   ├── index-BDni9LLn.css
│   └── index-BJ1kalXq.js
├── favicon.svg
├── icons.svg
└── index.html
```

| Thành phần | Dung lượng |
|---|---:|
| index.html | 459 bytes |
| CSS bundle | 35.088 bytes |
| JavaScript bundle | 686.846 bytes |
| favicon.svg | 9.522 bytes |
| icons.svg | 5.031 bytes |
| Tổng dung lượng các file | 736.946 bytes |

Bản build chứa đúng địa chỉ Backend API `http://localhost:3000/api`.

Tên các file JavaScript và CSS có thể thay đổi trong những lần build tiếp theo.

### 17.4. Kiểm thử bản build

Bản build được khởi chạy bằng lệnh:

```bash
npm run preview
```

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Đăng nhập Admin | PASS |
| 2 | Hiển thị Dashboard | PASS |
| 3 | Hiển thị trang quản lý sách | PASS |
| 4 | Hiển thị trang quản lý danh mục | PASS |
| 5 | Hiển thị trang quản lý người dùng | PASS |
| 6 | Hiển thị trang quản lý lịch sử đọc | PASS |
| 7 | Tải lại trang và duy trì phiên đăng nhập | PASS |
| 8 | Đăng xuất | PASS |

**Kết quả: 8/8 trường hợp kiểm thử thành công.**

### 17.5. Kiểm thử chức năng Web Admin

#### A. Xác thực và phân quyền

| Mã kiểm thử | Nội dung | Kết quả |
|---|---|---|
| TC01 | Đăng nhập Admin hợp lệ | PASS |
| TC02 | Từ chối đăng nhập sai mật khẩu | PASS |
| TC03 | Từ chối tài khoản User truy cập Web Admin | PASS |
| TC04 | Bảo vệ trang quản trị khi chưa đăng nhập | PASS |
| TC05 | Duy trì phiên đăng nhập sau khi tải lại trang | PASS |

#### B. Quản lý sách và EPUB

| Mã kiểm thử | Nội dung | Kết quả |
|---|---|---|
| TC06 | Hiển thị danh sách sách mẫu | PASS |
| TC07 | Tìm kiếm sách | PASS |
| TC08 | Lọc sách theo danh mục | PASS |
| TC09 | Thêm sách mới | PASS |
| TC10 | Cập nhật thông tin sách | PASS |
| TC11 | Upload file EPUB | PASS |
| TC12 | Tải xuống file EPUB | PASS |
| TC13 | Thay thế file EPUB | PASS |
| TC14 | Xóa sách kiểm thử | PASS |
| TC15 | Tải lại trang và kiểm tra dữ liệu ban đầu | PASS |

#### C. Quản lý danh mục

| Mã kiểm thử | Nội dung | Kết quả |
|---|---|---|
| TC16 | Hiển thị danh sách danh mục | PASS |
| TC17 | Thêm danh mục mới | PASS |
| TC18 | Tìm kiếm danh mục | PASS |
| TC19 | Cập nhật danh mục | PASS |
| TC20 | Xóa danh mục kiểm thử | PASS |
| TC21 | Tải lại trang và kiểm tra dữ liệu ban đầu | PASS |

#### D. Quản lý người dùng

| Mã kiểm thử | Nội dung | Kết quả |
|---|---|---|
| TC22 | Hiển thị danh sách người dùng | PASS |
| TC23 | Thêm người dùng mới | PASS |
| TC24 | Tìm kiếm người dùng | PASS |
| TC25 | Cập nhật thông tin người dùng | PASS |
| TC26 | Khóa tài khoản | PASS |
| TC27 | Duy trì trạng thái khóa sau khi tải lại trang | PASS |
| TC28 | Mở khóa tài khoản | PASS |
| TC29 | Xóa người dùng kiểm thử | PASS |
| TC30 | Tải lại trang và kiểm tra dữ liệu ban đầu | PASS |

#### E. Quản lý lịch sử đọc

| Mã kiểm thử | Nội dung | Kết quả |
|---|---|---|
| TC31 | Hiển thị danh sách lịch sử đọc | PASS |
| TC32 | Hiển thị đúng thông tin thống kê | PASS |
| TC33 | Tìm kiếm lịch sử đọc | PASS |
| TC34 | Lọc lịch sử đọc | PASS |
| TC35 | Hiển thị đúng tiến độ đọc | PASS |
| TC36 | Hiển thị hộp thoại xác nhận xóa | PASS |
| TC37 | Hủy thao tác xóa | PASS |
| TC38 | Duy trì dữ liệu sau khi tải lại trang | PASS |
| TC39 | Dashboard hiển thị đúng số liệu | PASS |

### 17.6. Tổng hợp kết quả

| Nhóm chức năng | Thành công | Tổng số | Tỷ lệ |
|---|---:|---:|---:|
| Xác thực và phân quyền | 5 | 5 | 100% |
| Quản lý sách và EPUB | 10 | 10 | 100% |
| Quản lý danh mục | 6 | 6 | 100% |
| Quản lý người dùng | 9 | 9 | 100% |
| Quản lý lịch sử đọc | 9 | 9 | 100% |
| **Tổng cộng** | **39** | **39** | **100%** |

Dữ liệu hiển thị sau khi hoàn thành kiểm thử:

| Thành phần | Số lượng |
|---|---:|
| Sách | 3 |
| Danh mục | 3 |
| Người dùng | 2 |
| Lịch sử đọc | 3 |

Các bản ghi sách, danh mục và người dùng được tạo tạm thời trong quá trình kiểm thử đã được xóa sau khi hoàn thành.

### 17.7. Phạm vi và giới hạn kiểm thử

- Quá trình kiểm thử sử dụng bản sao source code local, chưa thực hiện kiểm thử bằng cách clone lại toàn bộ repository từ GitHub.
- Sử dụng cơ sở dữ liệu kiểm thử độc lập, không sử dụng dữ liệu thực tế trên VPS.
- Không thực hiện xóa thật bản ghi lịch sử đọc nhằm giữ nguyên dữ liệu mẫu phục vụ trình diễn.
- Không kiểm thử toàn bộ các trường hợp ngoại lệ, tải lớn, bảo mật nâng cao hoặc truy cập đồng thời.
- Chưa kiểm thử việc thu hồi JWT đã cấp khi tài khoản bị khóa.
- Có thể còn file EPUB dư trong thư mục lưu trữ kiểm thử sau khi thay thế hoặc xóa sách.
- Chưa tối ưu dung lượng JavaScript bundle.
- Vite Preview chỉ được sử dụng để kiểm tra bản build, không thay thế máy chủ triển khai thực tế.
- Script triển khai tự động `backend/deploy.sh` chưa được kiểm thử hoàn chỉnh trên VPS mới.

### 17.8. Kết luận kiểm thử

Web Admin đã hoàn thành 8/8 giai đoạn kiểm thử cài đặt độc lập, 8/8 trường hợp kiểm thử bản build và 39/39 trường hợp kiểm thử chức năng theo phạm vi đã xác định.

Kết quả cho thấy Web Admin có thể được cài đặt, cấu hình, khởi chạy và build lại trong môi trường kiểm thử độc lập, đồng thời kết nối và thực hiện các nghiệp vụ quản trị chính thông qua Backend API và Microsoft SQL Server.

Hệ thống đáp ứng yêu cầu tái tạo và trình diễn các chức năng Web Admin trong phạm vi đồ án.

## 18. Phạm vi và giới hạn

- Hệ thống được xây dựng phục vụ đồ án phát triển ứng dụng di động.
- Web Admin phụ thuộc vào Backend API và Database.
- Dữ liệu mẫu phục vụ tái tạo chức năng, không phải toàn bộ dữ liệu đang lưu trên VPS.
- File EPUB được quản lý bởi Backend, không lưu trực tiếp trong Web Admin.
- Phiên đăng nhập phía trình duyệt được quản lý bằng sessionStorage.
- ProtectedRoute chưa chủ động kiểm tra thời hạn JWT.
- Khi JWT hết hạn, người dùng có thể cần đăng xuất và đăng nhập lại.
- Các chức năng chưa triển khai không thuộc phạm vi tái tạo hiện tại.
- Cấu hình triển khai tham khảo không đại diện cho một hệ thống production đã được kiểm định bảo mật.

## 19. Tổng kết

Web Admin có thể được tái tạo từ source code, package-lock.json, cấu hình môi trường mẫu và các tài liệu cài đặt Backend.

Quy trình tổng quát:

```text
Clone repository
       |
       v
Khoi tao SQL Server va Database
       |
       v
Khoi tao du lieu va EPUB mau
       |
       v
Cai dat va khoi chay Backend
       |
       v
Cai dat dependencies Web Admin
       |
       v
Cau hinh Backend API
       |
       v
Khoi chay Web Admin
       |
       v
Dang nhap va kiem thu chuc nang
       |
       v
Build va trien khai
```

Việc cung cấp mã nguồn, script Database, dữ liệu mẫu, cấu hình môi trường và tài liệu hướng dẫn giúp người sử dụng có thể tái tạo môi trường phục vụ kiểm thử và trình diễn đồ án mà không phụ thuộc vào VPS hiện tại.
