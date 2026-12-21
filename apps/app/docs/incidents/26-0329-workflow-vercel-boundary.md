# GitHub Workflow 的构建自检与 Vercel 部署是两条链路，不要混为一谈（2026-03-29）

- 适用场景：`.github/workflows/ci.yml`、`turbo.json`、`pnpm run ci`、`build:nitro:vercel`
- 关键约束：
  1. `pnpm run ci` 的职责只是用 GitHub Actions 帮忙提前发现 `build:h5:prod` 与 `build:nitro:vercel` 的构建断裂，属于健壮性自检，不会替代 Vercel 的项目配置、域名绑定或发布流程。
  2. 给 `turbo do-build` 增加 `build:nitro:vercel` 时，文档与报告里必须明确标注“这是 CI 自检增强”，不要把这条改动描述成“已接通 Vercel 部署”。
  3. 以后只要用户明确区分“CI 构建”和“平台部署”，就把它们拆成两条任务线分别汇报，避免误导用户以为一边完成就等于另一边也完成。
