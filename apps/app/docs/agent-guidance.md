# 移动端开发与迁移

## 业务术语

- 「本项目」「Vue 3 项目」指 `apps/app`。本应用基于 unibest、uni-app、Vue 3、TypeScript、UnoCSS、wot-design-uni 和 Alova。H5、微信小程序和 App 的平台差异用条件编译处理。
- 「Vue 2 项目」「旧项目」指 [HC 掌上物业示例](../../../examples/gitee-example-app/CLAUDE.md)。旧路由与新路由关系见 [迁移映射](prompts/route-migration-map.yml)。
- 「选择器系列页面」指 `src/pages-sub/selector/*.vue`。「维修工单流程模块系列页面」指 `src/pages-sub/repair/*.vue`。
- 房屋申请页面位于 `src/pages-sub/property/`。列表、记录、详情、记录详情和记录处理分别对应 `apply-room.vue`、`apply-room-record.vue`、`apply-room-detail.vue`、`apply-room-record-detail.vue`、`apply-room-record-handle.vue`。
- 「活动操作按钮组件」「活动信息组件」是 `src/components/activity/` 的 `activity-actions.vue` 和 `activity-info.vue`。「活动详情页」「活动列表页」是 `src/pages/activity/` 的 `detail.vue` 和 `index.vue`。

## 开发

- 开发前读 [技能触发检查](../.claude/skills/check-trigger.md)，按其中的项目矩阵组合迁移、表单、分页与接口错误处理技能。表单按 `use-wd-form` 和 `beautiful-component-design`，选择字段用 `wd-picker`，分区标题用 `FormSectionTitle`。
- 页面与分包按 `src/pages/`、`src/pages-sub/` 的约定路由组织。页面注释写业务名和访问地址。业务私有样式不写入 UnoCSS 全局 shortcuts。wot-design-uni 类型从 `wot-design-uni/components/<组件>/types` 导入。
- Vue 2 迁移保留 H5 mock 入口用于本地开发，Alova 接口使用统一请求基址。历史 mock 迁移里曾省略登录和鉴权，不将该约定扩展到实际生产访问控制。移动端内置 Nitro 双运行时已退役，统一服务端是 [apps/api](../../api/)。旧接口保留原路径，改请求前核对 [runtime-base.ts](../src/http/runtime-base.ts) 和 [README](../README.md)。
- 涉及仍由原生 Node 直接执行的历史 `server/**` 源文件时，相对导入保留 `.ts`，不使用 `@/`。先确认执行模型再调整导入，旧 Nitro 实现背景见 [设计记录](plan/26-0328-add-nitro-api-runtime.md)。
- `build:h5:prod` 通过 `node --import` 加载 [Windows 路径注册脚本](../scripts/register-window-path-loader.js)，该脚本仅在 Windows 注册 loader。不要改回直接运行 uni 构建，也不使用 `--experimental-loader`。改动链路后验证 `pnpm build:h5:prod` 和 `pnpm build:vercel`。
- 日常修改后禁止主动跑类型检查。保持现有 Oxfmt 配置与引号规则。按需输出的报告放本包 `docs/reports/`，文件名用 `YY-MMDD-英文短横线名.md`，标题含日期，日志代码块标记 `log`。发版日志服从仓库根指引。

## Memorix 共同规则

该节供三个入口共用。会话开始须执行当前客户端入口的规则。

- 需要写入、resolve 或结束会话时保留本仓原有的授权要求。获授权后记录架构、修复、异常、配置变更、里程碑及取舍，忽略简单读取、问候与常规状态命令。
- 持续演进的主题用 `memorix_suggest_topic_key` 获取稳定 `topicKey`。任务写入附 `progress`，记录功能名、`in-progress`、`completed` 或 `blocked` 和完成度。旧问题或已完成任务用 `memorix_resolve` 标记，必要时才使用去重工具。
- 获授权结束会话时，用 `session-request` 和 `topicKey: "session/latest-summary"` 写目标、决策依据、改动、状态、阻塞和后续步骤。记录真实相对路径和原因，默认只搜 active，需要历史时查 all。
