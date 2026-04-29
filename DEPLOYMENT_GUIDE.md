# 工单管理系统部署指南

## 📋 部署要求
- Node.js 16+ 
- npm 或 yarn
- Git（用于版本控制）

## 🚀 快速开始

### 1. 本地运行测试
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:5173 测试功能
```

### 2. 构建生产版本
```bash
# 构建项目
npm run build

# 预览构建结果
npm run preview
```

## 🌐 在线部署方案

### 方案一：Vercel部署（推荐，5分钟完成）

#### 步骤：
1. **准备代码仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Workorder Management System"
   
   # 创建GitHub仓库并推送
   git remote add origin https://github.com/你的用户名/workorder-management.git
   git branch -M main
   git push -u origin main
   ```

2. **部署到Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用GitHub账号登录
   - 点击"New Project"
   - 选择您的GitHub仓库
   - 配置构建设置（Vercel会自动检测Vite项目）
   - 点击"Deploy"

3. **获得在线地址**
   - 部署完成后获得类似 `https://your-project.vercel.app` 的地址
   - 每次推送到main分支会自动重新部署

#### Vercel优势：
- ✅ 完全免费
- ✅ 自动HTTPS
- ✅ 全球CDN加速
- ✅ 自动CI/CD
- ✅ 自定义域名

### 方案二：Netlify部署（简单拖拽）

#### 步骤：
1. **构建项目**
   ```bash
   npm run build
   ```

2. **部署到Netlify**
   - 访问 [netlify.com](https://netlify.com)
   - 注册/登录账号
   - 拖拽 `dist` 文件夹到部署区域
   - 自动获得在线地址

3. **配置持续部署**（可选）
   - 连接GitHub仓库
   - 设置自动部署

#### Netlify优势：
- ✅ 简单易用
- ✅ 免费套餐
- ✅ 表单处理功能
- ✅ 身份验证服务

### 方案三：GitHub Pages部署

#### 步骤：
1. **安装gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **配置package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://你的用户名.github.io/仓库名"
   }
   ```

3. **部署**
   ```bash
   npm run deploy
   ```

4. **访问地址**
   - `https://你的用户名.github.io/workorder-management`

## 🔧 部署配置详情

### Vite配置（已优化）
```javascript
// vite.config.js
export default defineConfig({
  base: './', // 相对路径，适配各种部署环境
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
})
```

### 路由配置（已适配SPA）
```javascript
// src/router/index.js
const router = createRouter({
  history: createWebHistory(),
  routes: [
    // 确保所有路由都指向index.html
    { path: '/:pathMatch(.*)*', component: Main }
  ]
})
```

## 🧪 测试部署

### 本地预览构建结果
```bash
# 构建项目
npm run build

# 预览构建结果
npm run preview

# 访问 http://localhost:4173 测试生产版本
```

### 功能测试清单
- [ ] 登录功能正常（admin/任意密码）
- [ ] 权限控制正确（管理员可删除，普通用户只能查看）
- [ ] 图表展示正常
- [ ] 删除工单后图表实时更新
- [ ] 响应式设计正常（移动端适配）

## 📊 部署状态监控

### 成功指标
- ✅ 页面加载时间 < 3秒
- ✅ 所有功能正常工作
- ✅ 移动端体验良好
- ✅ 没有控制台错误

### 常见问题解决

#### 问题1：页面空白
**原因**: 路由配置问题
**解决**: 确保服务器配置支持SPA（单页应用）

#### 问题2：资源加载失败
**原因**: 路径配置错误
**解决**: 检查vite.config.js中的base配置

#### 问题3：图表不显示
**原因**: ECharts加载问题
**解决**: 检查网络连接和CDN资源

## 🔗 推荐部署方案

基于项目特点，推荐使用：

### 🥇 Vercel（最佳选择）
- **理由**: 对Vue/Vite项目支持最好
- **优势**: 自动配置、快速部署、全球CDN
- **地址示例**: `https://workorder-management.vercel.app`

### 🥈 Netlify（备选方案）
- **理由**: 操作简单，适合初学者
- **优势**: 拖拽部署，功能丰富
- **地址示例**: `https://your-site.netlify.app`

## 📞 技术支持

如果部署遇到问题，可以：

1. 检查浏览器控制台错误信息
2. 查看部署平台的日志文件
3. 确保所有依赖正确安装
4. 验证构建过程没有错误

## 🎯 部署完成标志

成功部署后，您将获得：
- ✅ 一个可公开访问的URL
- ✅ 所有功能正常工作
- ✅ 响应式设计适配各种设备
- ✅ 安全的HTTPS连接

---

*部署指南最后更新: 2024年4月29日*  
*项目版本: v1.0.0*  
*技术支持: 查看项目README.md获取详细说明*