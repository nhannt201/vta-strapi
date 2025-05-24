#!/bin/bash

# Script to check and start MySQL container for development
# This script works on Unix-like systems (Linux/macOS)

set -e

# Configuration
CONTAINER_NAME="vta-strapi-mysql-dev"
COMPOSE_FILE="docker-compose.dev.yml"
MAX_WAIT=60

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

check_docker() {
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}❌ Docker không được cài đặt hoặc không chạy!${NC}"
        echo "Vui lòng cài đặt Docker và đảm bảo nó đang chạy."
        exit 1
    fi
}

check_docker_compose() {
    if ! docker compose version &> /dev/null; then
        echo -e "${RED}❌ Docker Compose không khả dụng!${NC}"
        echo "Vui lòng cài đặt Docker Compose."
        exit 1
    fi
}

container_exists() {
    docker ps -a --filter "name=$CONTAINER_NAME" --format "{{.Names}}" | grep -q "^$CONTAINER_NAME$"
}

container_running() {
    docker ps --filter "name=$CONTAINER_NAME" --format "{{.Names}}" | grep -q "^$CONTAINER_NAME$"
}

wait_for_mysql() {
    echo "⏳ Đang chờ MySQL sẵn sàng..."
    waited=0
    
    while [ $waited -lt $MAX_WAIT ]; do
        if docker inspect --format='{{.State.Health.Status}}' $CONTAINER_NAME 2>/dev/null | grep -q "healthy"; then
            echo -e "${GREEN}✅ MySQL đã sẵn sàng!${NC}"
            return 0
        fi
        
        sleep 2
        waited=$((waited + 2))
        echo "   Đợi... ($waited/$MAX_WAIT giây)"
    done
    
    echo -e "${YELLOW}⚠️ Timeout chờ MySQL sẵn sàng, nhưng container đã khởi động.${NC}"
    return 1
}

start_mysql() {
    echo -e "${CYAN}🚀 Bắt đầu kiểm tra MySQL container...${NC}"
    
    # Check if Docker is available
    check_docker
    check_docker_compose
    
    if container_running; then
        echo -e "${GREEN}✅ MySQL container đã đang chạy!${NC}"
        return
    fi
    
    if container_exists && ! container_running; then
        echo "🔄 MySQL container tồn tại nhưng đã dừng, đang khởi động lại..."
        docker start $CONTAINER_NAME > /dev/null
        wait_for_mysql
        echo -e "${GREEN}✅ MySQL container đã được khởi động lại!${NC}"
    else
        echo "📦 Tạo mới MySQL container từ docker-compose..."
        docker compose -f $COMPOSE_FILE up -d
        wait_for_mysql
        echo -e "${GREEN}✅ MySQL container đã được tạo và khởi động!${NC}"
    fi
    
    # Show connection info
    echo ""
    echo -e "${CYAN}📋 Thông tin kết nối MySQL:${NC}"
    echo "   Host: localhost"
    echo "   Port: 3306"
    echo "   Database: vta_strapi_dev"
    echo "   Username: strapi_dev"
    echo "   Password: strapi123"
    echo "   Root Password: root123"
    echo ""
}

stop_mysql() {
    echo -e "${CYAN}🛑 Đang dừng MySQL container...${NC}"
    
    if container_running; then
        docker stop $CONTAINER_NAME > /dev/null
        echo -e "${GREEN}✅ MySQL container đã được dừng!${NC}"
    else
        echo -e "${YELLOW}⚠️ MySQL container không đang chạy.${NC}"
    fi
}

show_status() {
    echo -e "${CYAN}📊 Trạng thái MySQL container:${NC}"
    
    if container_exists; then
        if container_running; then
            echo -e "${GREEN}✅ Container tồn tại và đang chạy${NC}"
            health=$(docker inspect --format='{{.State.Health.Status}}' $CONTAINER_NAME 2>/dev/null || echo "không xác định")
            echo "   Health Status: $health"
        else
            echo -e "${YELLOW}⚠️ Container tồn tại nhưng đã dừng${NC}"
        fi
    else
        echo -e "${RED}❌ Container không tồn tại${NC}"
    fi
}

# Main execution
ACTION=${1:-start}

case $ACTION in
    start)
        start_mysql
        ;;
    stop)
        stop_mysql
        ;;
    status)
        show_status
        ;;
    restart)
        stop_mysql
        sleep 2
        start_mysql
        ;;
    *)
        echo "Cách sử dụng: $0 [start|stop|status|restart]"
        echo "  start   - Kiểm tra và khởi động MySQL container (mặc định)"
        echo "  stop    - Dừng MySQL container"
        echo "  status  - Hiển thị trạng thái container"
        echo "  restart - Khởi động lại container"
        exit 1
        ;;
esac
