# 引入 `.vercel/output` 与 `.output` 后，要第一时间加入 Git 忽略（2026-03-29）

- 适用场景：新增 `build:nitro:vercel`、本地执行 Nitro node / vercel 构建、仓库出现 `.vercel/` 与 `.output/`
- 关键约束：
  1. 只要开始产出 `.vercel/output` 或 `.output/server`，就同步把 `.vercel/` 与 `.output/` 写进 `.gitignore`，不要等构建产物已经污染工作区后再补救。
  2. 这两个目录属于平台构建产物，不应进入版本控制；尤其 `.vercel/` 很容易在引入 Vercel CLI 或 Nitro preset 后被误提交。
  3. 验证方式不是“我记得写过了”，而是 fresh 执行一次相关构建后再看 `git status`，确认工作区里不再把这两个目录报成未跟踪文件。
