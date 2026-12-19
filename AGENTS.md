# 11comm 智慧社区

本仓用 pnpm workspace 和 Turbo。Node.js 要求 `>=24.24.0`，pnpm 版本以根 [package.json](package.json) 为准。禁止 `npm install -g`、`pnpm add -g` 等全局工具安装，优先用仓内依赖及 `pnpm exec`。

- **后台项目**是 [apps/admin](apps/admin/)，其 `src/` 是客户端，`server/` 是旧服务端迁移来源。**业务路径**以 [rank-route-keys.ts](apps/admin/src/router/rank/rank-route-keys.ts) 的三级路由为准，类型、前后端代码均沿用该结构。新增业务路径时同步维护路由清单。
- **类型项目**是 [apps/type](apps/type/)，共享 Zod Schema、Drizzle 表与 TypeScript 类型。**统一服务端**是 [apps/api](apps/api/)，承接由后台及移动端迁出的 Nitro 接口。
- **移动端项目**是 [apps/app](apps/app/)，见其 [子项目指引](apps/app/AGENTS.md)。Vue 2 迁移对照位于 [examples/gitee-example-app](examples/gitee-example-app/)。

## 命令与发布

- 安装 `pnpm install`，构建 `pnpm build`，测试 `pnpm test`，格式化 `pnpm format`。子项目通过包过滤器运行其清单中的脚本，Vitest 测试与实现放在对应包内。
- 生产地址以 [admin](apps/admin/package.json)、[app](apps/app/package.json)、[api](apps/api/package.json) 三份包清单的 `homepage` 为准。迁移域名时先改子包的 `homepage`，再同步环境、部署和验证文档。
- 已授权的生产发布走 `dev` CI → `rebase2main` 推送 `main` → `main` CI → 三个 Vercel 项目自动部署 → 生产验证。生产验证是长任务的唯一卡点且发布已获授权时，直接走此流程。
- 生成更新日志或发版日志时先定 major、minor 或 patch。用 `pnpm dlx @changesets/cli add --empty` 写 `.changeset/YYYY-MM-DD-英文短横线名.md`，YAML 记录包和等级，正文用有序列表，major 明确破坏性变更。仓库发版脚本见根清单。

## 类型和数据库

- 类型项目逐层用 `index.ts` 和 `export * from "./模块"` 导出类型及运行时值。避免反复删改字段，中文字段可转英文，Schema 迁移期间按同构运行时改造的需要调整。重复导出时归并到 `apps/type/src/common/business-options.ts` 或 `business-types.ts`。详见 [类型项目规范](.agents/skills/type-project-organization/SKILL.md)。
- 表定义唯一来源为 `apps/type/src/business/<领域>/<模块>/schema.ts`。按 [Schema 注册表](.agents/skills/project-schema-registry/SKILL.md) 导出 Drizzle 表、Zod 增查改 Schema、TS 推断类型，禁止在旧后台目录再定义表。
- Schema 变更同步 [Neon 表清单](.agents/skills/neon-db-query/SKILL.md) 及受影响的后端、前端、类型和种子数据。用 `pnpm -F @01s-11comm/api db:generate` 生成 `apps/api/drizzle/` 内的迁移。种子数据用字面量数组，遇到主键默认值导致的插入类型约束按 [Schema 和 Seed 规范](.agents/skills/schema-and-seed-guardian/SKILL.md) 处理。

## 项目入口

- 开发按 [.agents/skills](.agents/skills/) 中的代码风格、前端、Nitro、类型和迁移技能执行。OpenSpec 使用全局 `openspec`，规范变更后运行 `openspec validate <变更名> --strict` 并同步 `tasks.md`。
- Windows 行尾统一 LF，核对 `.gitattributes`、`.editorconfig`、`.oxfmtrc.json`、`.rumdl.toml` 和 `.vscode/settings.json`。受命输出的仓库报告放 `docs/reports/`，文件名为 `YYYY-MM-DD-英文短横线名.md`，开头标记日期、Agent、模型，日志代码块标记 `log`。
- 已解决的问题见 [事故索引](docs/incidents/README.md)。新增案例使用全局 `record-bug-fix-memory` 技能，独立存档并更新索引。
- Memorix 先只读检索，`store`、`resolve`、会话开始或结束、handoff 须先确认目标与摘要。重要修改后和交接时按已确认的授权记录。归档须有候选或明确替代记录并做快照或预演。跟踪 `.memorix/hooks.json` 及黄金集 `README.md`、`cases.json`，忽略黄金集 `.local/`。不要把 `MEMORIX_DATA_DIR` 指向项目 `.memorix/`。common 联邦入口使用 GitHub 的 `owner/repository`。
