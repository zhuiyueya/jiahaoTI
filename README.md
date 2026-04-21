# 嘉豪测试

这是一个独立项目目录，不依赖仓库根目录的构建配置，也不依赖 `Vite`。

## 结构

- `index.html`：页面结构
- `styles.css`：视觉样式
- `main.js`：题库、评分逻辑、结果渲染
- `package.json`：项目脚本
- `server.mjs`：零依赖本地静态服务器
- `build.mjs`：把静态文件复制到 `dist/`

## 启动

先进入项目目录：

```bash
cd jiahao-test
```

本地开发：

```bash
npm run dev
```

默认会启动在 `http://localhost:4173`。

打包：

```bash
npm run build
```

预览构建产物：

```bash
npm run preview
```

这个项目不需要安装依赖。你如果之前已经执行过 `npm install`，可以直接删掉当前目录下的 `node_modules/` 和 `package-lock.json`，不影响使用。
