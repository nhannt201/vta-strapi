#!/usr/bin/env node

const { execSync, spawn } = require('child_process');
const path = require('path');

// Configuration
const CONTAINER_NAME = 'vta-strapi-mysql-dev';
const COMPOSE_FILE = 'docker-compose.dev.yml';
const MAX_WAIT = 30;

// Colors for console output
const colors = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  reset: '\x1b[0m'
};

function colorLog(color, message) {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkDocker() {
  try {
    execSync('docker --version', { stdio: 'ignore' });
    return true;
  } catch (error) {
    colorLog('red', '❌ Docker không được cài đặt hoặc không chạy!');
    console.log('Vui lòng cài đặt Docker Desktop và đảm bảo nó đang chạy.');
    process.exit(1);
  }
}

function checkDockerCompose() {
  try {
    execSync('docker compose version', { stdio: 'ignore' });
    return true;
  } catch (error) {
    colorLog('red', '❌ Docker Compose không khả dụng!');
    console.log('Vui lòng cài đặt Docker Compose.');
    process.exit(1);
  }
}

function containerExists() {
  try {
    const result = execSync(`docker ps -a --filter "name=${CONTAINER_NAME}" --format "{{.Names}}"`, { 
      encoding: 'utf8',
      stdio: 'pipe'
    });
    return result.trim().includes(CONTAINER_NAME);
  } catch (error) {
    return false;
  }
}

function containerRunning() {
  try {
    const result = execSync(`docker ps --filter "name=${CONTAINER_NAME}" --format "{{.Names}}"`, { 
      encoding: 'utf8',
      stdio: 'pipe'
    });
    return result.trim().includes(CONTAINER_NAME);
  } catch (error) {
    return false;
  }
}

function waitForMySQL() {
  return new Promise((resolve) => {
    console.log('⏳ Đang chờ MySQL sẵn sàng...');
    let waited = 0;
    
    const checkReady = () => {
      try {
        // Check if container is running first
        if (!containerRunning()) {
          if (waited >= MAX_WAIT) {
            colorLog('red', '❌ Container đã dừng hoặc không khởi động được!');
            resolve(false);
            return;
          }
          waited += 2;
          console.log(`   Container chưa chạy, đợi... (${waited}/${MAX_WAIT} giây)`);
          setTimeout(checkReady, 2000);
          return;
        }

        // Check health status
        try {
          const health = execSync(`docker inspect --format='{{.State.Health.Status}}' ${CONTAINER_NAME}`, { 
            encoding: 'utf8',
            stdio: 'pipe'
          }).trim();
          
          if (health === 'healthy') {
            colorLog('green', '✅ MySQL đã sẵn sàng!');
            resolve(true);
            return;
          }
        } catch (error) {
          // Health check might not be available, try port check
        }

        // Fallback: Check if port is accessible
        try {
          const portCheck = execSync(`docker exec ${CONTAINER_NAME} mysqladmin ping -h localhost -u root -proot123`, { 
            encoding: 'utf8',
            stdio: 'pipe'
          });
          
          if (portCheck.includes('mysqld is alive')) {
            colorLog('green', '✅ MySQL đã sẵn sàng!');
            resolve(true);
            return;
          }
        } catch (error) {
          // Port not ready yet
        }
        
        if (waited >= MAX_WAIT) {
          colorLog('yellow', '⚠️ Timeout chờ MySQL sẵn sàng, nhưng container đã khởi động.');
          resolve(false);
          return;
        }
        
        waited += 2;
        console.log(`   Đợi MySQL sẵn sàng... (${waited}/${MAX_WAIT} giây)`);
        setTimeout(checkReady, 2000);
      } catch (error) {
        if (waited >= MAX_WAIT) {
          colorLog('red', '❌ Lỗi khi kiểm tra MySQL:', error.message);
          resolve(false);
          return;
        }
        waited += 2;
        setTimeout(checkReady, 2000);
      }
    };
    
    checkReady();
  });
}

async function startMySQL() {
  colorLog('cyan', '🚀 Bắt đầu kiểm tra MySQL container...');
  
  // Check if Docker is available
  checkDocker();
  checkDockerCompose();
  
  if (containerRunning()) {
    colorLog('green', '✅ MySQL container đã đang chạy!');
    return;
  }
  
  if (containerExists() && !containerRunning()) {
    console.log('🔄 MySQL container tồn tại nhưng đã dừng, đang khởi động lại...');
    try {
      execSync(`docker start ${CONTAINER_NAME}`, { stdio: 'ignore' });
      await waitForMySQL();
      colorLog('green', '✅ MySQL container đã được khởi động lại!');
        console.log('Đang bắt đầu Strapi...');

    } catch (error) {
      colorLog('red', `❌ Lỗi khi khởi động lại container: ${error.message}`);
      process.exit(1);
    }
  } else {
    console.log('📦 Tạo mới MySQL container từ docker-compose...');
    try {
      execSync(`docker compose -f ${COMPOSE_FILE} up -d`, { stdio: 'inherit' });
      await waitForMySQL();
      colorLog('green', '✅ MySQL container đã được tạo và khởi động!');
    } catch (error) {
      colorLog('red', `❌ Lỗi khi tạo container: ${error.message}`);
      process.exit(1);
    }
  }
  
  // Show connection info
  console.log('');
  colorLog('cyan', '📋 Thông tin kết nối MySQL:');
  console.log('   Host: localhost');
  console.log('   Port: 3306');
  console.log('   Database: vta_strapi_dev');
  console.log('   Username: strapi_dev');
  console.log('   Password: strapi123');
  console.log('   Root Password: root123');
  console.log('');

  console.log('Đang bắt đầu Strapi...');
}

function stopMySQL() {
  colorLog('cyan', '🛑 Đang dừng MySQL container...');
  
  if (containerRunning()) {
    try {
      execSync(`docker stop ${CONTAINER_NAME}`, { stdio: 'ignore' });
      colorLog('green', '✅ MySQL container đã được dừng!');
    } catch (error) {
      colorLog('red', `❌ Lỗi khi dừng container: ${error.message}`);
      process.exit(1);
    }
  } else {
    colorLog('yellow', '⚠️ MySQL container không đang chạy.');
  }
}

function showStatus() {
  colorLog('cyan', '📊 Trạng thái MySQL container:');
  
  if (containerExists()) {
    if (containerRunning()) {
      colorLog('green', '✅ Container tồn tại và đang chạy');
      try {
        const health = execSync(`docker inspect --format='{{.State.Health.Status}}' ${CONTAINER_NAME}`, { 
          encoding: 'utf8',
          stdio: 'pipe'
        }).trim();
        console.log(`   Health Status: ${health}`);
      } catch (error) {
        console.log('   Health Status: không xác định');
      }
    } else {
      colorLog('yellow', '⚠️ Container tồn tại nhưng đã dừng');
    }
  } else {
    colorLog('red', '❌ Container không tồn tại');
  }
}

// Main execution
const action = process.argv[2] || 'start';

(async () => {
  switch (action.toLowerCase()) {
    case 'start':
      await startMySQL();
      break;
    case 'stop':
      stopMySQL();
      break;
    case 'status':
      showStatus();
      break;
    case 'restart':
      stopMySQL();
      await new Promise(resolve => setTimeout(resolve, 2000));
      await startMySQL();
      break;
    default:
      console.log('Cách sử dụng: node scripts/mysql-dev.js [start|stop|status|restart]');
      console.log('  start   - Kiểm tra và khởi động MySQL container (mặc định)');
      console.log('  stop    - Dừng MySQL container');
      console.log('  status  - Hiển thị trạng thái container');
      console.log('  restart - Khởi động lại container');
      process.exit(1);
  }
})();
