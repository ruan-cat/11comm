# pre-commit 被 oxlint 配置值卡死时，先修解析错误，再看真实 lint 违规（2026-03-30）

- 适用场景：`git commit` 被 `pre-commit` 拦截、`pnpm run lint:fix` 在 `oxlint` 阶段直接失败、`.oxlintrc.json` 含 `import/consistent-type-specifier-style`
- 关键约束：
  1. 第一条可信信号不是业务代码，而是直接运行 `pnpm exec oxlint --config .oxlintrc.json` 的配置解析结果；如果这里已经报 `unknown variant "top-level"`，就先修规则枚举值，不要先怀疑本次提交内容。
  2. 当前 `oxlint` 对 `import/consistent-type-specifier-style` 只接受 `prefer-top-level` 或 `prefer-inline`；仓库里写成 `"top-level"` 会让整个 hook 在解析阶段就短路。
  3. 配置修好后重新跑 lint，往往会暴露第二层真实问题；这时要区分“配置根因已修复”与“仓库存量 lint 违规仍存在”，不要把两者混成同一个故障。
  4. `lint-staged` 场景只校验当前 staged 文件；如果全量 `pnpm run lint:fix` 仍被仓库里其他旧文件拖住，至少要额外验证一次“只针对本次 staged 文件”的 `eslint` / `pre-commit` 路径是否已恢复。
  5. 如果 `lint:fix` 自动改写了本次提交边界之外的文件，要先把无关自动修复回退，只保留计划内文件，再提交；不要把排障副作用混进当前 commit。
