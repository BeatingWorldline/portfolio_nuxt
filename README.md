# 前端开发作品集

基于 Nuxt 3 + Vue 3 构建的个人作品集展示网站，包含留言功能。

## 功能特性

### 作品集展示
- 响应式卡片布局，支持分组展示
- 移动端 H5 活动、PC 端 Web 应用等分类
- 卡片悬停动效和交互体验
- 支持外链跳转和微信小程序扫码提示

### 留言功能
- 右下角浮动留言图标
- 点击展开留言对话框
- 支持不记名留言（内容限制 50 字）
- 留言列表展示（日期、内容、IP）

## 技术栈

- **框架**: Nuxt 3.12.4
- **语言**: TypeScript
- **样式**: Tailwind CSS 3
- **图标**: Lucide Vue Next
- **构建工具**: Vite

## 项目结构

```
├── components/           # Vue 组件
│   ├── MessageDialog.vue   # 留言对话框
│   └── MessageList.vue     # 留言列表
├── composables/          # 组合式函数
│   ├── useMessages.ts      # 留言管理
│   └── usePortfolio.ts     # 作品集数据
├── pages/                # 页面
│   └── index.vue           # 主页
├── public/img/           # 静态图片资源
├── server/routes/api/    # 后端 API
│   └── messages/           # 留言接口
├── assets/css/           # 样式文件
├── app.vue               # 根组件
└── nuxt.config.ts        # Nuxt 配置
```

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## API 接口

### 获取留言列表
```
GET /api/messages
```

### 提交留言
```
POST /api/messages
Content-Type: application/json

{
  "content": "留言内容（不超过50字）"
}
```

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge