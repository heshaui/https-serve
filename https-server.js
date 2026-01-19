const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// 简单的静态文件服务器
function serveStatic(req, res, distPath) {
  let filePath = path.join(distPath, req.url === '/' ? 'index.html' : req.url);
  
  // 安全检查，防止目录遍历
  if (!filePath.startsWith(distPath)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // 检查文件是否存在
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // 如果是目录，尝试加载index.html
      if (stats && stats.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else {
        res.writeHead(404);
        res.end('File not found: ' + req.url);
        return;
      }
    }

    // 读取并返回文件
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Internal Server Error');
        return;
      }

      // 设置Content-Type
      const ext = path.extname(filePath);
      const contentTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon',
        '.wasm': 'application/wasm'
      };
      const contentType = contentTypes[ext] || 'application/octet-stream';

      res.writeHead(200, {
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*'
      });
      res.end(data);
    });
  });
}

// 配置
const HTTP_PORT = 8500;
const HTTPS_PORT = 8501;
const HOST = '0.0.0.0';
const DIST_PATH = 'D:\\WeiHu\\WHSpace\\soft-phone-sdk\\dist'; // 你的H5项目dist路径

console.log('='.repeat(60));
console.log('HTTPS 开发服务器');
console.log('='.repeat(60));
console.log(`HTTP 端口: ${HTTP_PORT}`);
console.log(`HTTPS 端口: ${HTTPS_PORT}`);
console.log(`静态文件目录: ${DIST_PATH}`);
console.log('='.repeat(60));

// 检查dist目录是否存在
if (!fs.existsSync(DIST_PATH)) {
  console.error(`错误: 目录不存在 ${DIST_PATH}`);
  console.log('请修改脚本中的 DIST_PATH 变量为你的H5项目dist目录的完整路径');
  process.exit(1);
}

// 检查证书文件
const keyPath = path.join(__dirname, 'key.pem');
const certPath = path.join(__dirname, 'cert.pem');

if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
  console.error('错误: 证书文件不存在！');
  console.error('请先运行: node generate-cert.js');
  console.error('或手动生成证书:');
  console.error('openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=192.168.0.143"');
  process.exit(1);
}

// HTTP服务器
const httpServer = http.createServer((req, res) => {
  console.log(`HTTP请求: ${req.url}`);
  serveStatic(req, res, DIST_PATH);
});

// HTTPS服务器
const httpsOptions = {
  key: fs.readFileSync(keyPath),
  cert: fs.readFileSync(certPath)
};

const httpsServer = https.createServer(httpsOptions, (req, res) => {
  console.log(`HTTPS请求: ${req.url}`);
  serveStatic(req, res, DIST_PATH);
});

// 启动HTTP服务器
httpServer.listen(HTTP_PORT, HOST, () => {
  console.log(`✓ HTTP服务器运行在: http://192.168.0.143:${HTTP_PORT}`);
  console.log(`  (WebRTC可能无法工作)`);
});

// 启动HTTPS服务器
httpsServer.listen(HTTPS_PORT, HOST, () => {
  console.log(`✓ HTTPS服务器运行在: https://192.168.0.143:${HTTPS_PORT}`);
  console.log(`  (推荐用于WebRTC)`);
  console.log('');
  console.log('注意: 使用自签名证书，浏览器会显示不安全警告，点击"继续访问"即可');
  console.log('');
  console.log(`在鸿蒙应用中使用: https://192.168.0.143:${HTTPS_PORT}/index.html`);
  console.log('');
  console.log('按 Ctrl+C 停止服务器');
});

// 错误处理
process.on('uncaughtException', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`错误: 端口已被占用`);
    console.error(`请关闭占用端口的程序，或修改脚本中的端口号`);
  } else {
    console.error('服务器错误:', err);
  }
  process.exit(1);
});

