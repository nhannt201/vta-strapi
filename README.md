# 🚀 Bắt đầu với Strapi

## 📋 Hướng dẫn cài đặt và cấu hình

### Cài đặt Strapi

1. Clone dự án từ repository:
```
git clone <repository-url>
cd vta-strapi
```

2. Cài đặt các dependencies:
```
npm install
# hoặc
yarn install
```

### Cấu hình cơ sở dữ liệu MySQL

1. Đảm bảo bạn đã cài đặt MySQL trên máy của mình hoặc có thông tin kết nối đến MySQL server.

2. Tạo file `.env` tại thư mục gốc dự án và cấu hình các biến môi trường sau:
```
HOST=0.0.0.0
PORT=1337
APP_KEYS=mật-khẩu-ngẫu-nhiên-1,mật-khẩu-ngẫu-nhiên-2
API_TOKEN_SALT=mật-khẩu-ngẫu-nhiên
ADMIN_JWT_SECRET=mật-khẩu-ngẫu-nhiên
JWT_SECRET=mật-khẩu-ngẫu-nhiên

# Cấu hình Database
DATABASE_CLIENT=mysql
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=tên_database
DATABASE_USERNAME=tên_người_dùng
DATABASE_PASSWORD=mật_khẩu
DATABASE_SSL=false
```

3. Cấu hình MySQL đã được thiết lập trong file `config/database.ts`. Bạn có thể kiểm tra lại file này để xem cấu hình chi tiết.

## 🔧 Các lệnh cơ bản

### `develop`

Khởi động ứng dụng Strapi với chế độ tự động tải lại (autoReload). [Tìm hiểu thêm](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```
npm run develop
# hoặc
yarn develop
```

### `start`

Khởi động ứng dụng Strapi mà không có chế độ tự động tải lại. [Tìm hiểu thêm](https://docs.strapi.io/dev-docs/cli#strapi-start)

```
npm run start
# hoặc
yarn start
```

### `build`

Xây dựng bảng điều khiển quản trị. [Tìm hiểu thêm](https://docs.strapi.io/dev-docs/cli#strapi-build)

```
npm run build
# hoặc
yarn build
```

## 👥 Hướng dẫn quản lý phân quyền người dùng

### Tạo các vai trò (roles) mới

Strapi mặc định có 2 vai trò: 'Authenticated' và 'Public'. Để thêm các vai trò mới (admin, editor, collaborator), hãy làm theo các bước sau:

1. Đăng nhập vào trang quản trị Strapi (http://localhost:1337/admin)
2. Điều hướng đến **Settings** > **USERS & PERMISSIONS PLUGIN** > **Roles**
3. Nhấp vào nút **Add new role**
4. Tạo các vai trò mới:

   a. **Admin**:
   - Name: Admin
   - Description: Vai trò quản trị viên với toàn quyền truy cập

   b. **Editor**:
   - Name: Editor
   - Description: Vai trò biên tập viên có thể quản lý nội dung

   c. **Collaborator**:
   - Name: Collaborator
   - Description: Vai trò cộng tác viên có quyền truy cập hạn chế

5. Sau khi tạo xong, cho mỗi vai trò, cấu hình các quyền phù hợp bằng cách chọn vai trò và thiết lập các quyền trong tab **Permissions**.

### Thiết lập quyền cho từng vai trò

1. **Admin**: Cấp toàn quyền trên tất cả các chức năng (đánh dấu tất cả các hộp kiểm)

2. **Editor**:
   - Content-Type Builder: Chỉ quyền đọc
   - Collection Types và Single Types: Quyền create, read, update (không có quyền delete)
   - Media Library: Toàn quyền

3. **Collaborator**:
   - Collection Types và Single Types: Chỉ quyền read và create (draft)
   - Media Library: Quyền upload và read

### Thiết lập vai trò mặc định cho người dùng mới

Để thiết lập 'Collaborator' là vai trò mặc định cho người dùng mới:

1. Đăng nhập vào trang quản trị Strapi
2. Điều hướng đến **Settings** > **USERS & PERMISSIONS PLUGIN** > **Advanced Settings**
3. Tìm tùy chọn **Default role for authenticated users**
4. Chọn **Collaborator** từ danh sách thả xuống
5. Lưu cấu hình

## ⚙️ Triển khai

Strapi cung cấp nhiều tùy chọn triển khai khác nhau cho dự án của bạn, bao gồm cả [Strapi Cloud](https://cloud.strapi.io). Xem [phần triển khai của tài liệu](https://docs.strapi.io/dev-docs/deployment) để tìm giải pháp phù hợp nhất với trường hợp của bạn.

```
yarn strapi deploy
```

## 📚 Tài liệu tham khảo

- [Trung tâm tài nguyên](https://strapi.io/resource-center) - Trung tâm tài nguyên Strapi.
- [Tài liệu Strapi](https://docs.strapi.io) - Tài liệu chính thức của Strapi.
- [Hướng dẫn Strapi](https://strapi.io/tutorials) - Danh sách các hướng dẫn được tạo bởi nhóm chính và cộng đồng.

## ✨ Cộng đồng

- [Discord](https://discord.strapi.io) - Tham gia trò chuyện với cộng đồng Strapi.
- [Forum](https://forum.strapi.io/) - Nơi thảo luận, đặt câu hỏi và tìm câu trả lời.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - Danh sách các tài nguyên liên quan đến Strapi.
