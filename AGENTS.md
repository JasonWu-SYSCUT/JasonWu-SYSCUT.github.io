# 项目上下文

## 主页版本与发布
- 单仓库、固定路径、一次发布。推送到 `main` 后 GitHub Actions 将整个 `dist/` 发布到 GitHub Pages。版本用目录路径区分，不用查询参数、哈希或长期分支。
- `/` 是保底主页。`/ai4s/` 初始与它完全一致。两个路由共用 `src/components/PortfolioPage.tsx`。单独调整某版时只为对应路由传入差异配置，保持其他版本和已分享链接稳定。
- 新增版本时同时添加 `src/routes/` 下的路由和 `vite.config.ts` 中 `portfolio-static-pages` 的目录项。Vite 自动更新 `src/routeTree.gen.ts`，不要手改。公共图片用 `/images/...`，避免嵌套路径找不到图片。
- 执行 `pnpm build`、`pnpm typecheck`，用普通静态服务器预览 `dist/`，验证根路径、各版本直达和刷新、图片与浮窗。迁移到自有域名时沿用各目录及其 `index.html`。

## Architecture
- 公共资料（导航、指标、方向、产品、获奖、经历、教育、联系方式）集中在 `src/data/portfolio.ts`，首屏文案在 `src/components/Hero.tsx`。优先复用资料和组件，避免复制整站。
- 方向卡片展示顺序由 `Direction.index` 决定（`DirectionSection` 内按 index 排序渲染），调整卡片次序改 index 字段即可，无需移动数组元素。
- 详情浮窗与二维码浮窗基于 shadcn Dialog（Radix），遮罩暗度在 `src/components/ui/dialog.tsx` 定制为轻微暗化。

## What Didn't Work
- ❌ 产品图标用生成时抠图与二次 image-cutout 去黑底 → 抠图引擎降级为启发式，纯黑残边无法去除 → 改为深色渐变底板承载图标，残边融入底板。
- ❌ Hero 插图米白底与页面暖白底有色差，`mix-blend-multiply` 无法消除矩形边界 → 重新生成纯白底插图后正片叠底完全融合。

## Lessons
- 整卡可点击 + 卡内次级链接（Paper ↗）时：整卡用 `absolute inset-0` 的 `<a>`，卡内信息条容器必须 `pointer-events-none`、次级链接 `pointer-events-auto`，否则信息条的 z-index 会吞掉整卡点击。
- 首屏内容不要挂 reveal 渐入类，加载早期或截图时机会呈现空白；reveal 只用于折叠线以下区块。
- 移动端 Hero 插图改为贴右边缘的绝对定位半透明竖条（object-cover 裁切 + 低透明度 + 渐隐遮罩），断点透明度用 Tailwind 响应式类即可，无需 JS 检测设备。
