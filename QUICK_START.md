# 🏌️ 武林高尔夫 - 快速启动指南

## 🌐 生成网站链接

### 方式一：本地运行（推荐）

#### 步骤 1：安装依赖
```bash
npm install
```

#### 步骤 2：启动开发服务器
```bash
npm run dev
```

#### 步骤 3：访问链接
服务器启动后，会显示类似以下信息：
```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.x.x:3000/
```

**本地访问链接：** `http://localhost:3000`

**局域网访问链接：** `http://192.168.x.x:3000`（可在同一网络的其他设备访问）

---

### 方式二：使用快速启动脚本

直接运行：
```bash
./start.sh
```

或：
```bash
bash start.sh
```

---

### 方式三：在线部署（获得永久链接）

#### 部署到 Vercel（最简单）

1. **安装 Vercel CLI：**
```bash
npm install -g vercel
```

2. **在项目目录运行：**
```bash
vercel
```

3. **按照提示操作：**
   - 首次使用需要登录/注册
   - 选择项目设置（直接回车使用默认值）
   - 部署完成后会获得一个在线链接，例如：`https://wuxia-masters-golf.vercel.app`

#### 部署到 Netlify

1. 访问 https://www.netlify.com
2. 注册/登录账号
3. 点击 "Add new site" → "Deploy manually"
4. 将项目文件夹拖拽到部署区域
5. 获得在线链接，例如：`https://wuxia-masters-golf.netlify.app`

#### 部署到 GitHub Pages

1. 构建生产版本：
```bash
npm run build
```

2. 将 `dist` 目录内容推送到 GitHub 仓库的 `gh-pages` 分支

3. 在 GitHub 仓库设置中启用 GitHub Pages

4. 获得链接：`https://yourusername.github.io/wuxia-masters-golf`

---

## 📱 当前可用的访问方式

### 如果已安装依赖：
```bash
npm run dev
```
然后访问：**http://localhost:3000**

### 如果未安装依赖：
```bash
npm install && npm run dev
```
然后访问：**http://localhost:3000**

---

## 🎮 游戏说明

- **双人对战模式**：两位玩家轮流击球
- **选择角色**：每位玩家选择一个武侠角色，每个角色有不同的能力
- **选择球杆**：根据距离选择合适的球杆
- **击球**：按住"发劲"按钮蓄力，松开击球
- **目标**：将球打入果岭上的洞中，杆数越少越好

---

## 🛠️ 故障排除

### 问题：`vite: command not found`
**解决：** 运行 `npm install` 安装依赖

### 问题：端口 3000 已被占用
**解决：** 修改 `vite.config.ts` 中的端口号，或使用：
```bash
npm run dev -- --port 3001
```

### 问题：无法访问
**解决：** 确保防火墙允许访问，或使用 `http://127.0.0.1:3000`

---

## 📞 需要帮助？

如果遇到问题，请检查：
1. Node.js 版本（建议 v18+）
2. 是否已安装所有依赖
3. 终端是否有错误信息

