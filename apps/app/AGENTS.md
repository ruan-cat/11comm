# 11comm 移动端

本包是 Vue 3 uni-app，使用 pnpm，禁止全局安装工具。开发前读 [移动端开发与迁移](docs/agent-guidance.md)，其中列出业务术语、技能入口、旧项目映射、Nitro 迁移及 Windows 构建约束。

- 本目录用 `pnpm dev:h5` 开发 H5 mock，`pnpm dev:mp-weixin` 开发微信小程序。构建用 `pnpm build:h5:prod` 或 `pnpm build:mp-weixin`，详情见 [README](README.md)。
- 独立后端使用 `apps/api`。开发与验证按本包指南，日常修改后禁止主动运行类型检查。
- 查阅 [移动端事故索引](docs/incidents/README.md)。新增已验证的移动端案例时，使用全局 `record-bug-fix-memory`，以本包为记录范围，案例和索引保存在本包的 `docs/incidents/`。

## 本入口的 Memorix 会话规则

不要在会话一开始调用 `memorix_session_start`，也不要运行 `memorix session start`。只有用户明确说要开会话时，才运行 `memorix session start --cwd <本仓库 git 根的绝对路径>`。

需要上一份上下文时，用只读 CLI，并且每次都带同一个 `--cwd`：

1. `memorix resume --cwd <本仓库 git 根的绝对路径>`
2. 再按用户第一条消息检索，用 `memorix memory search "<查询>" --cwd <本仓库 git 根的绝对路径>`。
3. 命中后用 `memorix memory detail <id> --cwd <本仓库 git 根的绝对路径>` 读取。
4. 自然引用相关记忆。只命中 fuzzy 的结果按 0 条处理。

其余事项见 [Memorix 共同规则](docs/agent-guidance.md#memorix-共同规则)。
