@echo off
chcp 65001 >nul
echo ========================================
echo HTTPS服务器启动脚本
echo ========================================
echo.

REM 检查证书是否存在
if not exist "key.pem" (
    echo 正在生成SSL证书...
    echo.
    node generate-cert.js
    echo.
    if not exist "key.pem" (
        echo 证书生成失败，请手动运行:
        echo openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=192.168.0.143"
        pause
        exit /b 1
    )
)

echo 启动HTTPS服务器...
echo.
node https-server.js

