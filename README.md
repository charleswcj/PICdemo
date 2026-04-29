# 工单管理系统

基于 Vue 3 + Element Plus + ECharts 的工单管理与图表展示系统

## 功能特性

- ✅ 用户登录与权限控制
- ✅ 工单列表展示与删除功能
- ✅ 项目工时分布图表展示
- ✅ 表格与图表实时联动
- ✅ 响应式设计
- ✅ 美观大气的界面设计

## 技术栈

- **框架**: Vue 3
- **UI组件库**: Element Plus
- **图表库**: ECharts
- **样式语言**: Less
- **构建工具**: Vite

## 项目结构

```
src/
├── views/           # 页面组件
│   ├── Login.vue    # 登录页面
│   └── Main.vue     # 主页面
├── router/          # 路由配置
│   └── index.js
├── App.vue          # 根组件
└── main.js          # 入口文件
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 使用说明

### 登录信息

- **管理员账号**: `admin` (任意密码)
- **普通用户**: 任意用户名 (非admin)

### 功能说明

1. **登录页面**: 输入用户名密码进行登录
2. **权限控制**:
   - 管理员: 可以查看和删除工单
   - 普通用户: 只能查看工单，无删除权限
3. **工单管理**:
   - 表格展示工单信息
   - 管理员可删除工单
   - 删除后图表自动更新
4. **图表展示**:
   - 柱状图展示各项目工时分布
   - 与表格数据实时联动

## AI工具使用说明

### 使用的AI工具

- **ChatGPT/DeepSeek**: 用于代码生成、逻辑实现和样式优化
- **Cursor**: 用于代码补全和重构

### AI生成内容

1. **项目结构搭建**: 完整的Vue 3项目配置和文件结构
2. **登录页面**: 表单验证、权限控制逻辑
3. **主页面组件**: 表格展示、图表集成、权限控制
4. **样式设计**: 渐变背景、响应式布局、美观的UI设计

### 手动修改内容

1. **路由配置**: 优化路由跳转逻辑
2. **图表联动**: 完善数据监听和更新机制
3. **错误处理**: 添加表单验证和错误提示
4. **用户体验**: 优化加载状态和交互反馈

## 核心功能实现

### 权限控制

```javascript
// 登录逻辑
const isAdmin = loginForm.value.username === 'admin'
localStorage.setItem('userRole', isAdmin ? 'admin' : 'user')

// 权限判断
const isAdmin = computed(() => localStorage.getItem('userRole') === 'admin')
```

### 图表联动

```javascript
// 监听数据变化，自动更新图表
watch(chartData, () => {
  updateChart()
}, { deep: true })
```

### 响应式设计

使用媒体查询实现移动端适配：

```less
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
  }
  .chart-container {
    height: 300px;
  }
}
```

## 部署说明

项目支持多种部署方式：

- **Vercel**: 连接GitHub仓库自动部署
- **Netlify**: 拖拽dist文件夹部署
- **GitHub Pages**: 使用GitHub Actions自动部署

## 开发心得

### 最满意的部分

**图表与表格的实时联动功能**是我最满意的部分。通过Vue 3的响应式系统和watch监听器，实现了删除工单后图表自动更新的效果，用户体验非常流畅。

### 最具挑战的部分

**权限控制的细粒度实现**需要仔细处理不同用户角色的界面展示逻辑，确保管理员和普通用户的体验差异合理且安全。

### AI协作体验

AI工具在快速原型开发中表现出色，能够快速生成基础代码结构和样式。但在复杂逻辑和细节优化方面，仍需人工介入进行精细化调整。

## 许可证

MIT License