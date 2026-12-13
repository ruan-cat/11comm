# 11comm 移动端 · Claude Code

本包是 Vue 3 uni-app。先读 [移动端开发与迁移](docs/agent-guidance.md)，其中有术语、技能入口、运行方式与迁移规则。开发用 `pnpm dev:h5` 或 `pnpm dev:mp-weixin`，命令见 [README](README.md)。

## Claude Code 的 Memorix 会话规则

每次会话开始、回复用户之前：

1. 调用 `memorix_session_start` 读取上一会话摘要和关键记忆。
2. 用 `memorix_search` 检索与用户第一条消息相关的补充上下文。
3. 找到相关结果时用 `memorix_detail` 读取。
4. 自然引用相关记忆。

其余事项见 [Memorix 共同规则](docs/agent-guidance.md#memorix-共同规则)。
