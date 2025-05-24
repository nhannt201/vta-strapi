#!/usr/bin/env pwsh

# Script to check and start MySQL container for development
param(
    [string]$Action = "start"
)

$ErrorActionPreference = "Stop"

# Configuration
$CONTAINER_NAME = "vta-strapi-mysql-dev"
$COMPOSE_FILE = "docker-compose.dev.yml"
$MAX_WAIT = 60

function Write-ColorOutput($ForegroundColor) {
    # This function exists to handle color output in cross-platform PowerShell
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) {
        Write-Output $args
    } else {
        $input | Write-Output
    }
    $host.UI.RawUI.ForegroundColor = $fc
}

function Check-Docker {
    try {
        docker --version | Out-Null
        return $true
    }
    catch {
        Write-ColorOutput Red "❌ Docker không được cài đặt hoặc không chạy!"
        Write-Output "Vui lòng cài đặt Docker Desktop và đảm bảo nó đang chạy."
        exit 1
    }
}

function Check-DockerCompose {
    try {
        docker compose version | Out-Null
        return $true
    }
    catch {
        Write-ColorOutput Red "❌ Docker Compose không khả dụng!"
        Write-Output "Vui lòng cài đặt Docker Compose."
        exit 1
    }
}

function Check-Container-Exists {
    try {
        $result = docker ps -a --filter "name=$CONTAINER_NAME" --format "table {{.Names}}" | Select-String $CONTAINER_NAME
        return $null -ne $result
    }
    catch {
        return $false
    }
}

function Check-Container-Running {
    try {
        $result = docker ps --filter "name=$CONTAINER_NAME" --format "table {{.Names}}" | Select-String $CONTAINER_NAME
        return $null -ne $result
    }
    catch {
        return $false
    }
}

function Wait-For-MySQL {
    Write-Output "⏳ Đang chờ MySQL sẵn sàng..."
    $waited = 0
    
    while ($waited -lt $MAX_WAIT) {
        try {
            $health = docker inspect --format='{{.State.Health.Status}}' $CONTAINER_NAME 2>$null
            if ($health -eq "healthy") {
                Write-ColorOutput Green "✅ MySQL đã sẵn sàng!"
                return $true
            }
        }
        catch {
            # Container might not have health check yet
        }
        
        Start-Sleep -Seconds 2
        $waited += 2
        Write-Output "   Đợi... ($waited/$MAX_WAIT giây)"
    }
    
    Write-ColorOutput Yellow "⚠️ Timeout chờ MySQL sẵn sàng, nhưng container đã khởi động."
    return $false
}

function Start-MySQL {
    Write-ColorOutput Cyan "🚀 Bắt đầu kiểm tra MySQL container..."
    
    # Check if Docker is available
    Check-Docker
    Check-DockerCompose
    
    $containerExists = Check-Container-Exists
    $containerRunning = Check-Container-Running
    
    if ($containerRunning) {
        Write-ColorOutput Green "✅ MySQL container đã đang chạy!"
        return
    }
    
    if ($containerExists -and -not $containerRunning) {
        Write-Output "🔄 MySQL container tồn tại nhưng đã dừng, đang khởi động lại..."
        try {
            docker start $CONTAINER_NAME | Out-Null
            Wait-For-MySQL
            Write-ColorOutput Green "✅ MySQL container đã được khởi động lại!"
        }
        catch {
            Write-ColorOutput Red "❌ Lỗi khi khởi động lại container: $_"
            exit 1
        }
    }
    else {
        Write-Output "📦 Tạo mới MySQL container từ docker-compose..."
        try {
            docker compose -f $COMPOSE_FILE up -d
            Wait-For-MySQL
            Write-ColorOutput Green "✅ MySQL container đã được tạo và khởi động!"
        }
        catch {
            Write-ColorOutput Red "❌ Lỗi khi tạo container: $_"
            exit 1
        }
    }
    
    # Show connection info
    Write-Output ""
    Write-ColorOutput Cyan "📋 Thông tin kết nối MySQL:"
    Write-Output "   Host: localhost"
    Write-Output "   Port: 3306"
    Write-Output "   Database: vta_strapi_dev"
    Write-Output "   Username: strapi_dev"
    Write-Output "   Password: strapi123"
    Write-Output "   Root Password: root123"
    Write-Output ""
}

function Stop-MySQL {
    Write-ColorOutput Cyan "🛑 Đang dừng MySQL container..."
    
    if (Check-Container-Running) {
        try {
            docker stop $CONTAINER_NAME | Out-Null
            Write-ColorOutput Green "✅ MySQL container đã được dừng!"
        }
        catch {
            Write-ColorOutput Red "❌ Lỗi khi dừng container: $_"
            exit 1
        }
    }
    else {
        Write-ColorOutput Yellow "⚠️ MySQL container không đang chạy."
    }
}

function Show-Status {
    Write-ColorOutput Cyan "📊 Trạng thái MySQL container:"
    
    if (Check-Container-Exists) {
        if (Check-Container-Running) {
            Write-ColorOutput Green "✅ Container tồn tại và đang chạy"
            try {
                $health = docker inspect --format='{{.State.Health.Status}}' $CONTAINER_NAME 2>$null
                Write-Output "   Health Status: $health"
            }
            catch {
                Write-Output "   Health Status: không xác định"
            }
        }
        else {
            Write-ColorOutput Yellow "⚠️ Container tồn tại nhưng đã dừng"
        }
    }
    else {
        Write-ColorOutput Red "❌ Container không tồn tại"
    }
}

# Main execution
switch ($Action.ToLower()) {
    "start" { Start-MySQL }
    "stop" { Stop-MySQL }
    "status" { Show-Status }
    "restart" { 
        Stop-MySQL
        Start-Sleep -Seconds 2
        Start-MySQL
    }
    default {
        Write-Output "Cách sử dụng: .\scripts\mysql-dev.ps1 [start|stop|status|restart]"
        Write-Output "  start   - Kiểm tra và khởi động MySQL container (mặc định)"
        Write-Output "  stop    - Dừng MySQL container"
        Write-Output "  status  - Hiển thị trạng thái container"
        Write-Output "  restart - Khởi động lại container"
        exit 1
    }
}
