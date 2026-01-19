# HTTPS服务器快速启动指南

## 方法1：使用提供的脚本（推荐）

### Windows用户
双击运行 `start-https.bat`

或在命令行中：
```bash
start-https.bat
```

### 手动步骤
1. 生成证书（首次）：
```bash
node generate-cert.js
```

2. 启动服务器：
```bash
node https-server.js
```

## 方法2：使用OpenSSL手动生成证书

如果Node.js脚本无法生成证书，使用Git Bash运行：

```bash
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=192.168.0.143"
```

然后启动服务器：
```bash
node https-server.js
```

## 访问地址

- **HTTP**: http://192.168.0.143:8500
  - WebRTC无法工作
  
- **HTTPS**: https://192.168.0.143:8501 ✅
  - 支持WebRTC
  - 浏览器会提示"不安全"，点击"继续访问"即可

## 鸿蒙应用配置

在 `Index.ets` 中使用：
```typescript
private h5Url: string = 'https://192.168.0.143:8501/index.html';
```

## 注意事项

1. **自签名证书警告**：浏览器和WebView会显示安全警告，这是正常的，开发环境可以忽略
2. **端口占用**：确保5500和5501端口未被占用
3. **防火墙**：确保防火墙允许这两个端口
4. **同一网络**：确保手机/设备和电脑在同一局域网

## 停止服务器

按 `Ctrl + C`

