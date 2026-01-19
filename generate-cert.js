const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('正在生成自签名证书...');

try {
  // 生成私钥和证书
  const command = `openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=192.168.0.143"`;
  
  execSync(command, { stdio: 'inherit' });
  
  console.log('\n✓ 证书生成成功！');
  console.log('  - key.pem (私钥)');
  console.log('  - cert.pem (证书)');
  console.log('\n现在可以启动HTTPS服务器了');
} catch (err) {
  console.error('\n✗ 证书生成失败');
  console.error('请确保已安装OpenSSL，或手动运行以下命令：');
  console.error('\nopenssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/CN=192.168.0.143"');
  console.error('\nWindows用户可以：');
  console.error('1. 安装Git Bash (已自带OpenSSL)');
  console.error('2. 在Git Bash中运行上述命令');
}

