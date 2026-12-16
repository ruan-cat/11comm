# Vercel 部署 Nitro 时，`build:nitro` 不等于 `build:nitro:vercel`，必须显式注入 `NITRO_PRESET=vercel`（2026-03-29）

- 适用场景：Nitro v3 上 Vercel、`package.json` 构建脚本、`nitro.config.ts`、`NITRO_PRESET`
- 关键约束：
  1. 不要把仓库里原有的 `build:nitro` 默认理解成 Vercel 构建；如果它对应的是 node 产物，就必须额外派生 `build:nitro:vercel`，让 Vercel 项目显式调用这个命令。
  2. 需要同时支持 node 与 vercel 两种产物时，`nitro.config.ts` 里不要写死 `preset: "node"`；应把平台选择权交给命令行环境变量，否则 `NITRO_PRESET=vercel` 会被仓库配置抵消。
  3. 验证不能只跑 `pnpm run build:nitro`；必须实际执行 `pnpm run build:nitro:vercel`，并确认产物落在 `.vercel/output`，而不是只生成 `.output/server`。
