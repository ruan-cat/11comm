# H5 生产态左上角返回失效时，先查 runtime 崩溃，不要先改业务路由（2026-03-30）

- 适用场景：线上 H5 或 `build:h5:prod + preview:h5`、从首页/工作台进入功能页后点击左上角返回无效、浏览器 console 出现 `process is not defined`、堆栈落在打包后的 `index-*.js` 或 `@dcloudio/uni-shared`
- 关键约束：
  1. 如果 `dev:h5:nitro` 本地开发态返回正常，但线上或本地生产预览才失效，先判定为“生产构建/runtime 差异”，不要第一时间去重写 `src/router/**`、页面里的 `navigateBack`，也不要把它误判成路由表损坏。
  2. 第一条可信信号应该来自 fresh 浏览器 console 和 fresh 生产 bundle。只要看到 `ReferenceError: process is not defined`，并且堆栈落在 uni-app 产物内部，就要优先排查 H5 runtime 兼容问题，而不是业务页面跳转逻辑。
  3. 这类故障的有效修复可以是 H5 浏览器运行时最小 shim，例如在 `src/main.ts` 应用创建前兜底 `globalThis.process.env.UNI_APP_X`；这属于构建/运行时兼容兜底，不是“修返回按钮文案”或“重写页面切换”。
  4. 最终验证必须基于 fresh `build:h5:prod` + `preview:h5` 或真实线上页面，至少覆盖“首页 -> 功能页 -> 返回”和“工作台 -> 功能页 -> 返回”两条链路，并确认 console 不再出现 `process is not defined`。
