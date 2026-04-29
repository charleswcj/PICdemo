const { execSync } = require('child_process');
const fs = require('fs');

// 检查package.json是否存在
if (!fs.existsSync('package.json')) {
  console.error('❌ package.json 不存在，请在项目根目录运行此脚本');
  process.exit(1);
}

console.log('🚀 开始部署工单管理系统...\n');

try {
  // 安装依赖
  console.log('📦 安装依赖...');
  execSync('npm install', { stdio: 'inherit' });
  
  // 构建项目
  console.log('🔨 构建项目...');
  execSync('npm run build', { stdio: 'inherit' });
  
  console.log('✅ 构建完成！');
  console.log('\n📋 部署选项：');
  console.log('1. Vercel部署（推荐）：');
  console.log('   - 访问 https://vercel.com');
  console.log('   - 连接GitHub仓库');
  console.log('   - 选择此项目自动部署');
  
  console.log('\n2. Netlify部署：');
  console.log('   - 访问 https://netlify.com');
  console.log('   - 拖拽 dist 文件夹到部署区域');
  
  console.log('\n3. GitHub Pages部署：');
  console.log('   - 运行: npm install -g gh-pages');
  console.log('   - 运行: gh-pages -d dist');
  
  console.log('\n📁 构建文件位于: dist/ 目录');
  console.log('🌐 本地预览: npm run preview');
  
} catch (error) {
  console.error('❌ 部署过程中出现错误:', error.message);
}