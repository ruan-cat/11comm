# 项目事故索引

按日期和文件名排列。查阅时直接打开案例，记录已验证的修复时使用全局 `record-bug-fix-memory` 技能，在本目录保存独立案例并更新索引。

## 案例

### 2026-04-15 合同附件元数据回填遗漏事故（2026-04-15）

- 详细案例：[2026-04-15-contract-attachment-metadata-backfill.md](./2026-04-15-contract-attachment-metadata-backfill.md)
- 适用场景：附件上传保存成功但详情 VO 中合同编号和名称为空。
- 关键约束：附件类详情物化时必须检查业务上下文字段是否透传。

### 2026-04-15 合同上传链路的浏览器直传 R2 联调事故（2026-04-15）

- 详细案例：[2026-04-15-contract-upload-r2-browser-direct.md](./2026-04-15-contract-upload-r2-browser-direct.md)
- 适用场景：浏览器分段上传 R2 停在失败态但控制面接口看似正常。
- 关键约束：上传链路以浏览器真实 `OPTIONS/PUT` 和服务端 `complete` 为准。

### 2026-04-15 `r2-env.ts` 与 Vercel / R2 环境变量误判事故（2026-04-15）

- 详细案例：[2026-04-15-r2-env-vercel-env-misjudgment.md](./2026-04-15-r2-env-vercel-env-misjudgment.md)
- 适用场景：误以为 Vercel 会自动注入 Cloudflare R2 环境变量。
- 关键约束：R2 配置全部来自 Vercel 项目自定义 env。

### 2026-04-15 `ct_upload_sessions.r2_upload_id` 长度建模错误事故（2026-04-15）

- 详细案例：[2026-04-15-r2-upload-id-length-modeling.md](./2026-04-15-r2-upload-id-length-modeling.md)
- 适用场景：第三方 opaque token 或 upload id 因 varchar 长度不足写库失败。
- 关键约束：云厂商 opaque id、cursor、token 优先用 `text` 建模。

### 2026-04-15 Windows 终端乱码与源码真实乱码混淆事故（2026-04-15）

- 详细案例：[2026-04-15-windows-terminal-garbled-source.md](./2026-04-15-windows-terminal-garbled-source.md)
- 适用场景：PowerShell 输出中文乱码后误把显示层乱码写回源码。
- 关键约束：修改中文前先确认文件真实 UTF-8 内容，禁止复制终端乱码。

### `apps/type` 的跨层级模块循环依赖导致外键缺失事故（2026-05-26）

- 详细案例：[2026-05-26-cross-layer-module-cycle-foreign-key.md](./2026-05-26-cross-layer-module-cycle-foreign-key.md)
- 适用场景：低层级模块需要引用高层级表导致循环依赖。
- 关键约束：跨层级引用要重组模块结构，不能强行添加外键。

### `apps/admin/server` 的 drizzle-orm 多实例类型冲突事故（2026-05-26）

- 详细案例：[2026-05-26-drizzle-orm-multi-instance-type-conflict.md](./2026-05-26-drizzle-orm-multi-instance-type-conflict.md)
- 适用场景：Drizzle 查询构建器出现同版本但不同实例的类型不兼容。
- 关键约束：先检查 pnpm 依赖实例数量，再考虑代码或版本调整。

### `apps/admin/server/db/seed` 的 Drizzle v0.42 insert 类型排除事故（2026-05-26）

- 详细案例：[2026-05-26-drizzle-seed-insert-type-exclusion.md](./2026-05-26-drizzle-seed-insert-type-exclusion.md)
- 适用场景：Seed 数据 `.values()` 因默认值列或 nullable 列报 excess property 错误。
- 关键约束：用 `rows<const T ...>` 打破 fresh literal check，不要改 schema 或滥用 `as any`。

### `apps/admin` 的 FieldValues 与 FormVO 类型兼容性事故（2026-05-26）

- 详细案例：[2026-05-26-fieldvalues-formvo-compatibility.md](./2026-05-26-fieldvalues-formvo-compatibility.md)
- 适用场景：少量 FormVO 与 `FieldValues` 不兼容但同类文件大多正常。
- 关键约束：只修报错类型，避免把不一致误判成全局模式。

### `apps/type` 的外键约束类型不匹配导致迁移失败事故（2026-05-26）

- 详细案例：[2026-05-26-foreign-key-type-mismatch-migration.md](./2026-05-26-foreign-key-type-mismatch-migration.md)
- 适用场景：Drizzle 迁移因外键两端字段类型不一致失败。
- 关键约束：开发期初始迁移错误优先重建迁移历史，不要用后续迁移覆盖旧错。

### `apps/admin/server` 的 H3/Nitro 类型错误与废弃 API 事故（2026-05-26）

- 详细案例：[2026-05-26-h3-nitro-deprecated-api-type-error.md](./2026-05-26-h3-nitro-deprecated-api-type-error.md)
- 适用场景：H3/Nitro 升级后出现废弃 API 或测试导入路径错误。
- 关键约束：本项目只保留 Node.js 运行时逻辑，不保留无用跨运行时分支。

### `apps/admin/server` 的 Nitro 接口测试环境配置事故（2026-05-26）

- 详细案例：[2026-05-26-nitro-test-node-env-config.md](./2026-05-26-nitro-test-node-env-config.md)
- 适用场景：后端接口测试被放进 jsdom 环境导致数据库能力缺失。
- 关键约束：后端接口测试必须用 node 环境，前端组件测试继续用 jsdom。

### `.github/workflows` 的 pnpm v10 `--` 参数透传事故（2026-05-26）

- 详细案例：[2026-05-26-pnpm-v10-double-dash-cli-args.md](./2026-05-26-pnpm-v10-double-dash-cli-args.md)
- 适用场景：pnpm run 向 commander CLI 传参时出现多余位置参数。
- 关键约束：pnpm v10+ 传递脚本参数时不要额外加 `--` 分隔符。

### `apps/admin/server/db/seed` 的 Schema 冗余字段与 Patch 脚本脆弱性事故（2026-05-26）

- 详细案例：[2026-05-26-schema-redundant-fields-patch-fragility.md](./2026-05-26-schema-redundant-fields-patch-fragility.md)
- 适用场景：Seed SQL 依赖正则 Patch 脚本反复修补生成结果。
- 关键约束：优先修 schema 源头，禁止用正则长期修改生成 SQL。

### `apps/type` 的软删除与唯一索引冲突事故（2026-05-26）

- 详细案例：[2026-05-26-soft-delete-unique-index-conflict.md](./2026-05-26-soft-delete-unique-index-conflict.md)
- 适用场景：软删除后无法重新插入相同唯一值。
- 关键约束：带软删除的唯一索引必须加 `WHERE deleted_at IS NULL`。

### `apps/admin` 的 Vue Router 参数类型推断事故（2026-05-26）

- 详细案例：[2026-05-26-vue-router-params-type-inference.md](./2026-05-26-vue-router-params-type-inference.md)
- 适用场景：`route.params` 被推断成含 `Record<never, never>` 的联合类型。
- 关键约束：统计类型修复结果时要区分目标错误和已有无关错误。

### 仓库级 Git：Windows CRLF 行尾与「幽灵 modified」事故（2026-05-26）

- 详细案例：[2026-05-26-windows-crlf-ghost-modified.md](./2026-05-26-windows-crlf-ghost-modified.md)
- 适用场景：Windows 上 `git status` 反复显示无语义 diff 的 modified。
- 关键约束：`.gitattributes`、`.editorconfig`、Prettier 和 VSCode 行尾设置必须四层一致。

### `apps/app` H5 生产构建的 Windows ESM loader 路径事故（2026-07-09）

- 详细案例：[2026-07-09-app-h5-prod-windows-esm-loader.md](./2026-07-09-app-h5-prod-windows-esm-loader.md)
- 适用场景：Windows 本地执行 `pnpm -F @01s-11comm/app build:h5:prod` 时，Node ESM loader 把 `D:\...` 盘符路径识别为不支持的 URL scheme。
- 关键约束：`build:h5:prod` 必须保留 Windows-only `node --import ./scripts/register-window-path-loader.js` 入口，修改后同时验证 `build:h5:prod` 和 `build:vercel`。

### `apps/app` lint-staged 误触发全量 lint 事故（2026-07-09）

- 详细案例：[2026-07-09-app-lint-staged-full-project-lint.md](./2026-07-09-app-lint-staged-full-project-lint.md)
- 适用场景：lint-staged 中为了处理 App 文件而复用包级 `lint:fix`、`lint` 或 `format` 脚本。
- 关键约束：lint-staged 必须把 staged 文件清单继续传给 linter，禁止用包级全量脚本替代文件级命令。

### Vercel monorepo 根目录配置污染子项目部署（2026-07-09）

- 详细案例：[2026-07-09-vercel-monorepo-root-config-pollution.md](./2026-07-09-vercel-monorepo-root-config-pollution.md)
- 适用场景：同一 monorepo 仓库连接多个 Vercel Projects，某个子项目部署因根目录或子目录 `vercel.json` 反复失败
- 关键约束：子项目专属的 Build Command、Output Directory、Root Directory 等配置只记录为云端 Project Settings 期望值，当前仓库禁止提交任何 `vercel.json`

### `apps/app` 微信小程序生产构建的 Windows loader 与 Vue shared hoist 事故（2026-07-14）

- 详细案例：[2026-07-14-app-mp-weixin-build-loader-vue-shared-hoist.md](./2026-07-14-app-mp-weixin-build-loader-vue-shared-hoist.md)
- 适用场景：Windows 本地执行 `pnpm -F @01s-11comm/app build:mp:prod` 时，先出现 `Received protocol 'd:'`，修复入口后又出现 `looseToNumber` 不是从 `@vue/shared@3.0.5` 导出的错误。
- 关键约束：`build:mp:prod` 必须复用 Windows-only loader 入口；`miniprogram-ci` 引入旧 `@vue/shared@3.0.5` 后，要确保 app 构建上下文解析到 DCloud 小程序运行时需要的 `@vue/shared@3.4.21`。

## 项目例外

只有用户明确要求同步根指令时才更新 `AGENTS.md`、`CLAUDE.md` 或 `GEMINI.md`。

## 中断后如何续做

先按日期和文件名核对原文。已有案例只缺入口时补链接和摘要。内容不一致时保留双方，查明差异后再继续。
