# 通讯录 tab 页：自定义 tabBar + scroll-view 时，禁止只依赖 100vh/内层滚动（`pages/address/list`，2026-03-30）

- **问题现象**：`src/pages/address/list`（H5 / 模拟器）出现**双滚动条**；**搜索栏**像一条细线、被裁切或与列表重叠；**稍一滚动搜索区就不见**；右侧字母索引区行为异常或与搜索栏抢层。
- **实际根因**（多因素叠加，需一次对齐）：
  1. **整页仍在滚**：`uni-page-body` 与内部 `scroll-view` 同时可滚时，搜索区在页面流里会跟着被卷走，仅从布局上做 `sticky` 无法稳定（且见下条）。
  2. **`min-h-screen` + `scroll-view` + `calc(100vh - …)`** 与 **自定义 tabBar** 下 **`--window-bottom` 常为 0** 叠加，可视高度与真实可用区不一致，易出现外层滚动与内层滚动并存。
  3. **`position: sticky` + `top-0`** 在有 **`overflow: hidden`** 的父级上，相对错误的滚动参考系会**吸附错位/裁切**，表现为「像被盖住」。
  4. **右侧索引**用 **`fixed` + `top: var(--window-top) + 手写像素`** 时，与真实搜索栏高度、`--window-top` 解析差一点点就会 **压住搜索区域**。
  5. **`:scroll-into-view="\`indexes-${listCurID}\`"`** 在 **`listCurID`为空** 时变成 **`indexes-`**，H5 上可能触发 **异常整页滚动**，整页内容上推，导航下出现大块留白、搜索「像丢了」。
  6. **Flex 行里的 `<input class="flex-1">` 未配合 `min-w-0`**（及父级 `flex-1` 未 `min-w-0`）时，移动端常见 **宽度/高度被挤成一条线**。
- **关键误导点**：以为「搜索在 `scroll-view` 外面」就一定不会跟着滚——若 **页面级仍可滚**，整块仍会上移；以为 **单一技巧**（只改 sticky、只改 vh、只改 z-index）就能收尾，而忽视 **整页滚动源 + 无效 scroll-into-view + flex 最小尺寸**。
- **有效修复（最终稳定组合）**：
  1. **`definePage({ style: { disableScroll: true, ... } })`**：关闭页面容器纵向滚动，**仅 `scroll-view` 内滚动**（与各端推荐一致；若与下拉刷新冲突可再评估改为 `scroll-view` 的 `refresher`）。
  2. **页面根容器 `position: fixed`**：**`top: var(--window-top)`**、**`bottom: calc(50px + var(--window-bottom, 0px))`**（与自定义 tab `h-50px` + 窗口安全区对齐），整块钉在导航与底栏之间；**`overscroll-behavior: contain`** 减轻 H5 外层误拖动。
  3. **索引条**相对 **`.address-body`（列表区域）** **`absolute inset-y-0 right-0`**，**不要**再用 `fixed` + 手写 `window-top + 80px` 去「猜」列表顶边。
  4. **`scroll-into-view`**：仅当存在有效字母 id 时再绑定（例如 `computed` 返回 `indexes-${listCurID}` 或 `undefined`），**禁止**出现 **`indexes-`**。
  5. **搜索行**：外层 **`min-w-0`**、**`min-height: 88rpx`**（或等价）；**`input`** 设 **`min-w-0`、明确 `height/line-height`**、**文本色**，避免塌缩。
- **验证方式**：Fresh H5（`pnpm run dev:h5:mock` 或等价）+ **移动视口**下：列表任意滚动，**搜索栏始终在固定层顶部完整可见**；索引操作不遮盖搜索；控制台无异常滚动相关报错；可用浏览器 MCP 辅助看 **`document` 与内层 `uni-scroll-view` 的滚动归属**。
- **后续约束**：
  1. **Tab 页 + 内部主要滚动在 `scroll-view`**：优先 **`disableScroll: true`**，并保证 **只有一处纵向滚动主战场**。
  2. **自定义 tabBar**：勿默认信任 **`--window-bottom`**；底留白与 **`position: fixed` 的 bottom** 要与 **`tabbar/index.vue` 实际高度 + 窗口安全区** 一致（当前约定约 **50px + var(--window-bottom, 0px)**）。
  3. **`scroll-into-view` 动态 id**：空状态必须 **不传或 `undefined`**，避免 **`indexes-`**。
  4. **嵌套在 flex 里的可编辑控件**：给 **`flex-1` 链补上 `min-w-0`**，必要时给 **明确最小高度/行高**。
  5. **右侧悬浮索引**：优先放在 **列表滚动父级内 `absolute`**，避免 **`fixed` + 全局窗口度量** 与搜索栏叠层纠缠。
