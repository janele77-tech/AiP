# 武林高尔夫 - 部署指南

## 本地运行方式

### 方式一：使用 Vite 开发服务器（推荐）

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 在浏览器中打开：`http://localhost:3000`

### 方式二：使用 Python 简单服务器

1. 在项目目录运行：
```bash
python3 -m http.server 8000
```

2. 在浏览器中打开：`http://localhost:8000`

### 方式三：使用 Node.js http-server

1. 全局安装 http-server：
```bash
npm install -g http-server
```

2. 在项目目录运行：
```bash
http-server -p 8000
```

3. 在浏览器中打开：`http://localhost:8000`

## 在线部署

### 部署到 Vercel（推荐）

1. 安装 Vercel CLI：
```bash
npm install -g vercel
```

2. 在项目目录运行：
```bash
vercel
```

3. 按照提示完成部署，会获得一个在线链接

### 部署到 Netlify

1. 访问 https://www.netlify.com
2. 拖拽项目文件夹到 Netlify 部署区域
3. 获得在线链接

### 部署到 GitHub Pages

1. 构建生产版本：
```bash
npm run build
```

2. 将 `dist` 目录内容推送到 GitHub Pages

## 快速访问

如果已安装依赖，直接运行：
```bash
npm run dev
```

然后在浏览器访问显示的本地地址。

