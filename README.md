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

## 祝福页视觉结构

页面2（祝福展示页）采用五层视觉叠加：

1. **DOM 深空背景** — 径向渐变 + 中心光晕呼吸动画
2. **Starfield** — 三层星点（80/120/150 颗），不同半径与漂移速度
3. **EnergyRings** — 三个倾斜能量环，不同转速与透明度
4. **ParticleText** — 圆形纹理粒子从球面汇聚到预定义诗句行位置
5. **ForegroundBokeh** — 前景漂移光斑
6. **后处理** — Bloom 发光效果

支持鼠标/触摸旋转视角（OrbitControls）+ 轻微自动漂移（CameraRig）。

## 主题配置

六人名字映射与主题配色定义在 `src/data/blessingThemes.js`：

```js
{
  lines: ['诗句按节奏分行'],   // 粒子文字按此行数组渲染
  core: '#dce8ff',            // 主粒子颜色
  accent: '#7fb0ff',          // 点缀粒子颜色（~10%）
  bgCenter: '#2a3f6e',        // 背景径向渐变中心色
  bgEdge: '#0c1530',          // 背景径向渐变边缘色
  star: '#9ab8e8',            // 星点颜色
  bloomScale: 1.0             // Bloom 强度缩放（手机端 0.75）
}
```

未命中任何名字时自动 fallback 到 `defaultTheme`。

## 性能适配

手机端自动降级：
- 粒子采样步长从 3 提高到 4，减少粒子数
- DPR 上限限制（移动端 max 1.4，全局上限 1.5）
- Bloom 强度通过 `bloomScale` 降低

## 资源本地化

- 如需背景氛围音，将音频文件放到：`public/ambient.mp3`
- 未提供音频文件时，项目不会报错。
- 字体使用系统字体栈（PingFang SC / Noto Sans CJK SC / Microsoft YaHei），无外部 CDN 依赖。

## 备注

- 姓名映射使用 `map + fallback`，未命中时统一返回默认文案。
- 点击确认后固定 2.0 秒解析过渡，再进入 3D 粒子祝福页。
- `@react-three/postprocessing` 通过 `vite.config.js` 的 alias 指向具体文件引入，绕开 three.js 0.176 与包内 SSR effect 的兼容问题。
