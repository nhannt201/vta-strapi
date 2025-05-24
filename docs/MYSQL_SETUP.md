# MySQL Development Setup

Hệ thống này tự động kiểm tra và khởi động MySQL container cho development trước khi chạy Strapi.

## Cấu hình MySQL Development

### Thông tin kết nối
- **Host**: localhost
- **Port**: 3306
- **Database**: vta_strapi_dev
- **Username**: strapi_dev
- **Password**: strapi123
- **Root Password**: root123

### Files quan trọng
- `docker-compose.dev.yml` - Cấu hình Docker Compose cho MySQL development
- `.env.development` - Environment variables cho development
- `scripts/mysql-dev.js` - Script Node.js để quản lý MySQL container
- `scripts/mysql-dev.ps1` - Script PowerShell cho Windows
- `scripts/mysql-dev.sh` - Script Bash cho Linux/macOS

## Cách sử dụng

### Chạy development với MySQL tự động
```bash
yarn dev
```
Script này sẽ:
1. Kiểm tra Docker có đang chạy không
2. Kiểm tra MySQL container có tồn tại không
3. Tạo hoặc khởi động MySQL container nếu cần
4. Chờ MySQL sẵn sàng
5. Khởi động Strapi development server

### Quản lý MySQL container riêng biệt

#### Khởi động MySQL
```bash
yarn mysql:start
```

#### Dừng MySQL
```bash
yarn mysql:stop
```

#### Kiểm tra trạng thái
```bash
yarn mysql:status
```

#### Khởi động lại MySQL
```bash
yarn mysql:restart
```

### Sử dụng script trực tiếp

#### Node.js (cross-platform)
```bash
node scripts/mysql-dev.js [start|stop|status|restart]
```

#### PowerShell (Windows)
```powershell
.\scripts\mysql-dev.ps1 [start|stop|status|restart]
```

#### Bash (Linux/macOS)
```bash
./scripts/mysql-dev.sh [start|stop|status|restart]
```

## Yêu cầu hệ thống

1. **Docker Desktop** phải được cài đặt và đang chạy
2. **Docker Compose** (thường đi kèm với Docker Desktop)
3. **Node.js** (để chạy script quản lý)

## Troubleshooting

### Container không khởi động được
1. Kiểm tra Docker có đang chạy không:
   ```bash
   docker --version
   ```

2. Kiểm tra port 3306 có bị chiếm không:
   ```bash
   netstat -an | grep 3306
   ```

3. Xem logs của container:
   ```bash
   docker logs vta-strapi-mysql-dev
   ```

### Reset hoàn toàn MySQL data
```bash
# Dừng container
yarn mysql:stop

# Xóa container và volume
docker rm vta-strapi-mysql-dev
docker volume rm vta-strapi_mysql_dev_data

# Khởi động lại
yarn mysql:start
```

### Kết nối từ MySQL client
Bạn có thể kết nối từ MySQL Workbench, phpMyAdmin, hoặc command line:
```bash
mysql -h localhost -P 3306 -u strapi_dev -p
# Password: strapi123
```

## Lưu ý

- MySQL data được lưu trong Docker volume `vta-strapi_mysql_dev_data`
- Container sẽ tự động khởi động lại khi Docker Desktop restart
- Để thay đổi cấu hình database, chỉnh sửa file `.env.development` và `docker-compose.dev.yml`
