# SUPRISE 3D 粒子祝福网页

基于 `React + Vite + Three.js + React Three Fiber + TailwindCSS` 的移动端/PC 兼容祝福页面。

## 安装

```bash
npm install
```

## 运行

```bash
npm run dev
```

## 打包

```bash
npm run build
```

## GitHub Pages 部署说明

1. 新建 GitHub 仓库，例如：`suprise-blessing`
2. 修改 [vite.config.js](/D:/0 CODEX/CODEX_SUPRISE/vite.config.js) 中 `base`：

```js
base: process.env.NODE_ENV === 'production' ? '/suprise-blessing/' : '/'
```

3. 首次提交并推送主分支。
4. 执行：

```bash
npm run deploy
```

5. 在 GitHub 仓库 `Settings -> Pages` 中确认来源为 `gh-pages` 分支。

## 资源本地化

- 如需背景氛围音，将音频文件放到：`public/ambient.mp3`
- 未提供音频文件时，项目不会报错。

## 备注

- 姓名映射使用 `map + fallback`，未命中时统一返回默认文案。
- 点击确认后固定 2.0 秒解析过渡，再进入 3D 粒子祝福页。
