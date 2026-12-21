# 本仓库的 uni-app + Nitro 基线允许 Vite 6.4.1，不要被 uvm 回退到 5.2.8（2026-03-29）

- 问题现象：执行 `pnpm dlx @dcloudio/uvm@latest --manager pnpm` 升级 `@dcloudio/*` 后，`uvm` 会把 `vite` 从仓库当前稳定基线 `6.4.1` 改回 `5.2.8`，随后 `pnpm build:mp-weixin` 直接失败，报 `The requested module 'vite' does not provide an export named 'DevEnvironment'`。
- 根因：`uvm` 的版本决策只跟随 `uni-app` 主插件链和模板假设，不考虑本仓库已经接入的 Nitro 接口运行时；它给出的 `vite 5.2.8` 只是官方插件链声明的兼容下限，不是这个仓库的真实可用基线。
- 关键线索：第一条可信信号不是 peer dependency 警告，而是 fresh 的微信小程序构建失败；把 `vite` 手动恢复到 `6.4.1`、重新 `pnpm install` 后，同一条 `pnpm build:mp-weixin` 能恢复通过。
- 关键误导点：`@dcloudio/vite-plugin-uni`、`@uni-helper/vite-plugin-uni-pages` 仍声明偏向 `vite ^5`，很容易让 agent 误以为“必须降回 5 才安全”；但这个仓库已经由用户长期试错确认 `vite 6.4.1 + Nitro` 是稳定组合，不能让 `uvm` 的默认假设覆盖仓库实情。
- 有效修复：保留 `uvm` 升上去的 `@dcloudio/*` 版本，但把 `vite` 明确改回 `6.4.1`；如果 `uvm` 顺手改动了与升级目标无关的包版本，也要一并回滚到仓库原本约定值。
- 验证方式：运行 `pnpm install` 统一锁文件，再执行 `pnpm ls vite @dcloudio/vite-plugin-uni --depth 0` 确认当前为 `vite 6.4.1`，最后执行 `pnpm build:mp-weixin`；构建通过即可证明“升级 uni-app + 保留 vite 6”这条仓库基线成立。
- 后续约束：以后只要执行 `uvm`，都必须人工复查 `package.json` 中的 `vite` 是否被回退；本仓库默认信任“用户已验证的 `vite 6.4.1 + Nitro` 基线”，不直接信任 `uvm` 对 `vite` 的自动改写。
