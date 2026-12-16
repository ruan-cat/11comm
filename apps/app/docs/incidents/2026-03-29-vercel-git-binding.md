# Vercel 项目创建成功不等于 Git 仓库已绑定，`dev` 生产分支依赖 GitHub 导入授权（2026-03-29）

- 适用场景：Vercel 创建 project、绑定域名、手动 deploy、导入 `ruan-cat/11comm-app`、要求生产分支固定到 `dev`
- 关键约束：
  1. 即使两个 Vercel project 已经创建成功、域名已配置、手动生产部署已经 `READY`，也不能据此声称“Git 集成已完成”；这最多说明平台项目与部署参数正确。
  2. `productionBranch=dev` 这类 Git 绑定配置，前提是 Vercel 侧已经真正导入并接通 GitHub 仓库；如果 `vercel git connect` 或仓库导入失败，就不能继续假设分支策略已经生效。
  3. 一旦卡在仓库访问权限、GitHub App 安装或组织授权，就应立即向用户说明“现在缺的是平台授权，不是构建脚本”，不要继续在仓库内反复修改构建配置。
