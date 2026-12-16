# 业主列表等分包页：「线上像掉样式」常为布局/包龄问题，勿默认 CDN 或组件库 CSS 丢失（2026-03-30）

- **问题现象**：H5 **生产**打开 `pages-sub/property/owner-list`，搜索区与「搜索 / 添加」按钮**叠在列表中间**、像**样式全丢**；或线上与 **localhost** 对比觉得「环境不一致」。同一时期 **开发/生产**均**看不到底部自定义 TabBar**。
- **实际根因**（多因素，需拆开判断）：
  1. **z-paging 结构**：筛选区写在 `<z-paging>` **外部**与分页组件**并列**时，`z-paging` 仍按全高弹性布局接管可视区域，**列表层会盖住或挤乱**顶部区块，表现为「组件没样式」；**不是** `wot-design-uni` 或 Uno 在生产未加载。
  2. **生产 vs 本地**：线上若仍部署**未含 `#top` 调整的旧 `assets/pages-sub-property-owner-list*.js`**，本地已改源码时会出现「只有线上坏」的错觉；根因是**部署包龄/缓存**，不是运行环境魔法差异。
  3. **自定义 TabBar**：`App.ku.vue` 原先用 **`isPageTabbar`** 控制 `FgTabbar`，只有 **Tab 四页**路径为真；**所有分包业务页默认不显示底栏**，故 dev/prod **一致地没有底栏**，除非在配置中**显式登记**扩展可见路径。
- **关键误导点**：
  1. 看到描边按钮、布局错位就先怀疑 **生产 CSS chunk 404**、Uno purge、easycom，而不先对比 **Vue 结构与 z-paging 官方推荐的 `#top` 插槽**。
  2. 未核对线上 **实际请求的页面 JS** 是否已包含 `top` 插槽编译结果，就下结论「框架 H5 有问题」。
  3. 把「分包页无底栏」误当成线上专属故障，忽略 **FgTabbar 显隐逻辑本身排除分包**。
- **有效修复**：
  1. 将搜索表单移入 **`<z-paging>` 的 `<template #top>`**（与 `repair/order-list` 等页面一致）。
  2. **重新执行 `build:h5:prod`**，部署 **`dist/build/h5` 全量静态资源**，必要时刷新 CDN；对比本地 `grep`/阅读新 chunk 中渲染函数是否含 **`top:`** 插槽。
  3. 在 **`tabbar/config.ts`** 维护 **`customTabbarExtraVisiblePaths`**，在 **`tabbar/store.ts`** 用 **`shouldShowCustomTabbar`** 驱动 `App.ku.vue`；业务页根容器为 **固定底栏预留 `padding-bottom`**（与 `tabbar/index.vue` 的 **约 50px + `var(--window-bottom, 0px)`** 一致），必要时 **`flex` + `min-height: 0`** 让 `z-paging` 占满剩余高度。
- **验证方式**：
  1. **Fresh** `pnpm run build:h5:prod` 后检查 **`dist/build/h5/assets/pages-sub-property-owner-list*.js`**：应先出现 **`z-paging`**，内含 **`top`** 回调包裹 **`search-wrap`**，而不是 **`search-wrap` 与 `z-paging` 兄弟并列**。
  2. 浏览器 **Network**：`index-*.js`、`*.css` **200**；直接打开线上同名 chunk（若可）确认内容与本地新构建一致。
  3. **业务复核**：列表滚动时顶部筛选区**始终固定在列表上方**；分包登记后 **FgTabbar 出现**且列表**最后一项不被底栏遮挡**。
- **后续约束**：
  1. **凡「列表 + 顶部筛选 + z-paging」**：默认采用 **`#top` 插槽**，禁止把整块筛选放在 `z-paging` 外与分页平级；参考 `.claude/skills/z-paging-integration` 与已有 `repair/order-list`。
  2. **凡「线上 UI 异常、本地已修」**：先问**是否已部署最新构建** + **是否 CDN 缓存旧 hash**，再查 **chunk 内容**，最后才查全局样式链路。
  3. **凡「分包页需要底栏」**：必须写入 **`customTabbarExtraVisiblePaths`**（或等价机制），并处理 **底部 safe-area + 列表可滚区域**，不要改 `pages.json` 伪造成 Tab 根页。
  4. **与本次同链路的 mock**：`createLegacyMockDefinitionsFromEndpoints` 里 **`params: {}` 为 truthy** 时**不可**再用 `params || { ...query/body }` 短路合并，否则 H5 mock GET 查询进不了 handler；以 **`src/tests/nitro-runtime/mock-definition-adapter.test.ts`** 为回归锚点。
