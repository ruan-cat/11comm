/**
 * @filename: simple-git-hooks.mjs
 * @description 配置 simple-git-hooks 的 git 钩子。
 *
 * 合并进目标仓库时禁止整文件覆盖；紧邻钩子键的注释若含精确标记 init-prettier:keep，该键、命令字符串和这段注释必须原样保留。无条件 git restore --worktree 不在保留范围内。也不得把已有 pre-commit 特化链重置成单独的 lint-staged。
 *
 * 每次修改该文件后，在主工作区执行 init-prettier-git-hooks 技能自带的 scripts/install-simple-git-hooks.mjs。
 * linked worktree 会把钩子写进共享主仓，不要在那里安装，也不要把这份脚本复制进目标项目。
 * 本仓库没有 post-commit，保持关闭，不要启用。
 */
export default {
	/**
	 * @see https://juejin.cn/post/7381372081915166739#heading-8
	 * @see https://fabric.modyqyw.top/zh-Hans/guide/git/commitlint.html#%E6%95%B4%E5%90%88-simple-git-hooks
	 */
	"commit-msg": 'pnpm exec commitlint --edit "${1}"',
	"pre-commit": "pnpm exec lint-staged --concurrent false --config ./lint-staged.config.js",
};
