# 徐赫璘个人作品集

基于 React + Vite 的个人作品集基础版本，用于快速预览与后续迭代。

## 本地运行

```bash
npm install
npm run dev
```

Windows PowerShell 如提示 `npm.ps1` 禁止运行，请改用：

```bash
npm.cmd run dev
```

默认访问 `http://127.0.0.1:5173`。

## 可替换内容

- 联系方式、简介、项目、优势：`src/data/portfolio.js`
- 头像：`src/components/Profile.jsx` 中的 `avatar` 区域
- 项目截图：`src/components/Mockups.jsx`，或把真实图片放到 `public/` 后替换 `Projects.jsx`
- Hero 视频：`src/data/portfolio.js` 中 `heroVideo.src`

## 样式修改位置

- 全局色板、字体、圆角、版心宽度：`src/styles.css` 顶部 `:root`，主要调整 `--bg`、`--text`、`--lime`、`--cyan`、`--max`
- 首页背景与视频：`src/data/portfolio.js` 中 `heroVideo.src`；留空时使用动态画布视频流
- 个人经历布局：`src/styles.css` 中 `.profile`、`.avatar`、`.profile__contacts`、`.profile__metrics`
- 精选项目卡片：`src/styles.css` 中 `.projects`、`.project-card`、`.project-card__visual`
- 个人优势卡片：`src/styles.css` 中 `.strengths`、`.strength-card`
- 整屏联系收尾页：`src/styles.css` 中 `.contact`、`.contact__inner`、`.contact__cards`
- 响应式断点：`src/styles.css` 底部 `@media` 区块
