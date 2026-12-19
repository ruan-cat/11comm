# 11comm 移动端事故索引

本索引只收录移动端案例。移动端内置 Nitro 双运行时已退役，旧命令、部署参数及版本均为当时的排查证据。当前架构以 [移动端开发与迁移](../agent-guidance.md) 为准。跨项目问题另查 [仓库事故索引](../../../../docs/incidents/README.md)。

## 案例

- [2026-03-19 · 子代理合规检查报告不可盲信](./2026-03-19-agent-template-review.md) — 检查组件实际使用时区分模板和同名 CSS，独立复核子代理报告。
- [2026-03-19 · z-paging 页面的 onMounted 生命周期被错误修改](./2026-03-19-z-paging-reload.md) — 修改分页生命周期前核对项目明确要求的 reload 调用。
- [2026-03-25 · vite@6 preview 最小改动经验](./2026-03-25-vite6-preview-minimal-config.md) — 预览构建异常先隔离最小 Vite 配置。
- [2026-03-28 · Uno 配置驱动动态类名的颜色生成故障](./2026-03-28-unocss-config-driven-color-safelist.md) — 配置生成的颜色类与图标类都需要验证。
- [2026-03-29 · 引入 `.vercel/output` 与 `.output` 后，要第一时间加入 Git 忽略](./2026-03-29-generated-output-ignore.md) — 检查本地产物目录的忽略规则。
- [2026-03-29 · H5 生产环境不能沿用 dev 代理心智，接口域名必须明确指向 Nitro 生产域名](./2026-03-29-h5-production-api.md) — 核对生产接口地址，避免沿用开发代理。
- [2026-03-29 · Memorix 可用性必须以当前会话工具面板为准，不要只看仓库文档](./2026-03-29-memorix-availability.md) — 先发现当前工具，再判断记忆写入能力。
- [2026-03-29 · dev:h5:nitro 本地跨端口报跨域时，先区分“预检 404”还是“3101 根本没起来”](./2026-03-29-nitro-cors-preflight.md) — 先区分预检失败与目标服务没有启动。
- [2026-03-29 · Nitro 双运行时改造与主工作区回填经验](./2026-03-29-nitro-dual-runtime-migration-gotchas.md) — 回填工作区时一并核对依赖和文档。
- [2026-03-29 · Vercel 部署 Nitro 时，`build:nitro` 不等于 `build:nitro:vercel`，必须显式注入 `NITRO_PRESET=vercel`](./2026-03-29-nitro-vercel-preset.md) — 核对部署预设与实际构建命令。
- [2026-03-29 · Vercel 项目创建成功不等于 Git 仓库已绑定，`dev` 生产分支依赖 GitHub 导入授权](./2026-03-29-vercel-git-binding.md) — 分别确认项目创建、Git 绑定和生产分支。
- [2026-03-29 · 本仓库的 uni-app + Nitro 基线允许 Vite 6.4.1，不要被 uvm 回退到 5.2.8](./2026-03-29-vite6-uvm-downgrade.md) — 核对迁移时的 Vite 基线，避免工具意外降级。
- [2026-03-29 · dev:mp-weixin:nitro 报 `pages.json->pages/index/index duplication` 时，先检查脏的 `src/pages.json`，不要先怀疑 Nitro 编排](./2026-03-29-wechat-duplicate-index.md) — 检查生成的 pages.json 是否重复声明首页。
- [2026-03-29 · GitHub Workflow 的构建自检与 Vercel 部署是两条链路，不要混为一谈](./2026-03-29-workflow-vercel-boundary.md) — 分别核对构建自检和部署结果。
- [2026-03-30 · 通讯录 tab 页：自定义 tabBar + scroll-view 时，禁止只依赖 100vh/内层滚动（`pages/address/list`）](./2026-03-30-contacts-tab-scroll.md) — 检查自定义标签栏和滚动区域的高度及遮挡。
- [2026-03-30 · H5 生产态左上角返回失效时，先查 runtime 崩溃，不要先改业务路由](./2026-03-30-h5-back-runtime.md) — 先排除生产运行时崩溃，再调整返回路由。
- [2026-03-30 · H5 开发态 mock / nitro 双模式联调踩坑记录](./2026-03-30-h5-dev-mock-nitro-runtime-verification-gotchas.md) — 在浏览器核对页面与真实网络请求。
- [2026-03-30 · pre-commit 被 oxlint 配置值卡死时，先修解析错误，再看真实 lint 违规](./2026-03-30-oxlint-precommit.md) — 区分规则配置解析错误和实际 lint 违规。
- [2026-03-30 · 业主列表等分包页：「线上像掉样式」常为布局/包龄问题，勿默认 CDN 或组件库 CSS 丢失](./2026-03-30-subpackage-layout.md) — 先核对包版本和布局，再判断是否缺失样式。
- [2026-04-03 · 微信小程序首页 Iconify mask 图标兼容性故障](./2026-04-03-wechat-mini-program-iconify-mask-fallback.md) — 区分缺少样式规则和小程序 mask 不兼容。
- [2026-04-03 · 微信小程序样式兼容清扫经验](./2026-04-03-wechat-mini-program-style-compatibility-gotchas.md) — 校验微信渲染结果及兼容性回退。
- [2026-04-04 · 微信小程序个人主体无法使用 web-view 套壳的经验记录](./2026-04-04-wechat-mini-program-personal-account-webview-blocker.md) — 先核对主体资格和 web-view 的平台限制。

## 项目例外

仅在明确要求时更新客户端指令。记录时写清最初的可信信号、误导假象、已确认的稳定基线、修复类别和复验结果。区分新进程、新日志、新页面的结果与缓存。下列四条补充约束保留自原移动端索引。

### Uno 配置驱动类名只修 icon 不够（2026-03-28）

- 详细案例：`2026-03-28-unocss-config-driven-color-safelist.md`
- 适用场景：`menu-config.ts`、配置数组、动态 class 字符串、Uno safelist、iconify / carbon 图标恢复但颜色仍丢失
- 关键约束：不要只看 DOM 是否带类名，还要确认样式表是否真的生成了 `text-colorui-*` / `bg-colorui-*/10`，并核对主题色 token 是否存在

### Nitro 双运行时改造回填主工作区时，先同步依赖与文档（2026-03-29）

- 详细案例：`2026-03-29-nitro-dual-runtime-migration-gotchas.md`
- 适用场景：Nitro 双运行时改造、worktree 回填主分支、`pnpm.patchedDependencies`、Windows 下删除 worktree、旧路径文档收尾
- 关键约束：不要把 `Cannot find package "h3"` 直接当成 Nitro 代码错误，先确认当前活动工作区已经重新 `pnpm install`，并核对补丁目标版本与真实安装版本完全一致

### H5 开发态的 mock / nitro 双模式都要做浏览器实测，不能只信运行时单测（2026-03-30）

- 详细案例：`2026-03-30-h5-dev-mock-nitro-runtime-verification-gotchas.md`
- 适用场景：`pnpm run dev:h5:mock`、`pnpm run dev:h5:nitro`、浏览器出现 `404`、请求路径含 `/dev-api/dev-api/`、Node 22 下 Nitro standalone 启动失败
- 关键约束：
  1. 运行时测试通过不等于 H5 页面可用；mock 和 nitro 两种开发模式都必须分别做 fresh 浏览器页面 + fresh Network 验证。
  2. `server/**` 里只要是可能被 standalone Nitro / 原生 Node 直接执行的运行时代码，就不要使用 `@/` alias，也不要写无扩展名的相对导入。
  3. `server/modules/**` 与 Nitro 内置 `modules` 扫描机制会冲突，相关 ignore 配置不能被后续迁移随手删除。
  4. 浏览器一旦出现 `/dev-api/dev-api/...`，优先检查 URL 前缀补全链路，不要先去改后端 endpoint registry 或 mock 数据。

### 微信小程序首页 Iconify 单色图标出现纯色方块时，先怀疑 mask 渲染链，不要继续盲换图标（2026-04-03）

- 详细案例：`2026-04-03-wechat-mini-program-iconify-mask-fallback.md`
- 适用场景：`src/pages/index/index.vue`、`mp-weixin`、`UnoCSS presetIcons`、`Iconify` 单色图标、H5 正常但微信小程序里图标变纯色方块/纯色底块/空白。
- 本次明确高风险的类名：`i-carbon-warning`、`i-carbon-location`、`i-carbon-task-complete`、`i-carbon-task`
- 关键约束：
  1. 不要只看类名是否存在；先看 `dist/dev/mp-weixin/app.wxss` 是否已经生成 `-webkit-mask`、`mask`、`background-color:currentColor`。这类问题首先是渲染兼容性，不是 safelist 漏配。
  2. 把 `wd-icon` 改成原生 `<view>` / `<text>`，或把 `Carbon` 换成别的单色 `Iconify` 集合，都不能保证跳出同一条 `mask` 兼容链，不应被当成最终修复。
  3. 关键首页入口应直接降级成静态图片资源：在 `src/pages/index/home-menu-config.ts` 用 `iconImage` 指向 `/static/image/index_*.png`，在 `src/pages/index/index.vue` 用原生 `<image>` 渲染。
  4. 图片分支不能继续套 `bgClass` 有色底块；兼容性修好后还要同步做视觉收尾，否则 H5 和小程序里都会显得很难看。

## 中断后如何续做

先按文件名和内容检查已有案例。已有原文时只补缺失的索引项，内容冲突时保留双方并说明差异。
