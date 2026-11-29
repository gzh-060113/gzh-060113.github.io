# 个人技术主页

一个零依赖、数据驱动的响应式个人主页，可直接部署到 GitHub Pages。

## 特性

- 响应式布局，适配桌面 / 平板 / 手机
- 浅色 / 深色主题切换，并记住用户选择
- 打字机标题、滚动出现动画、技能条动画
- 项目、技能、时间线全部由 `assets/data.js` 配置，改内容不用碰 HTML
- 无框架、无构建步骤、无外部 CDN，打开 `index.html` 就能看

## 本地预览

直接双击 `index.html`，或者起一个静态服务器：

```bash
python -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 部署到 GitHub Pages

1. 在 GitHub 新建一个公开仓库（例如 `portfolio`，或 `<你的用户名>.github.io`）。
2. 把本项目文件推到仓库的 `main` 分支。
3. 进入仓库 **Settings → Pages**，Source 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`，保存。
4. 等一两分钟，访问 `https://<用户名>.github.io/<仓库名>/`（若仓库名为 `<用户名>.github.io`，则直接访问根路径）。

## 修改内容

所有可改文案集中在 [`assets/data.js`](assets/data.js)：

- `profile.name` / `profile.email` / `profile.github`：发布前请把示例邮箱 `you@example.com` 和 GitHub 链接换成真实信息。
- `projects`：项目卡片，字段包括 `icon`、`title`、`year`、`desc`、`tags`、`status`、`statusType`（`done` / `doing` / `later`）、`link`、`linkText`。
- `skillGroups`：技能分组与熟练度（`level` 为 0-100）。
- `timeline`：时间线条目。
- `typingRoles`：首页轮播的短句。

样式集中在 `assets/styles.css`，交互逻辑在 `assets/script.js`，一般不用改。

## 目录结构

```
.
├── index.html          # 页面结构
├── assets/
│   ├── data.js         # 站点内容配置
│   ├── script.js       # 交互逻辑
│   └── styles.css      # 样式
├── .nojekyll           # 避免 Pages 的 Jekyll 处理
└── README.md
```

## License

MIT
