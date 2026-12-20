# lint-staged review

SHA-256: `14caf9d5154c9b65f36e206de38c7200753406dafad84f509d8c6158d7c83807`

Reason code: `DYNAMIC_LINT_STAGED_REVIEW_REQUIRED`

保留移动端按暂存文件调用 oxlint 和 ESLint 的检查。Markdown 先用 rumdl 修正间距，Oxfmt 统一完成文本排版。代码检查与排版串行执行，跳过第三方和生成文件。 文件列表前使用 `--` 结束选项解析，避免把以短横线开头的文件名当作命令参数。
