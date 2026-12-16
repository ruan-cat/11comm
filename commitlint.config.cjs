// @ts-check

module.exports = require("@ruan-cat/commitlint-config").getUserConfig({
	config: {
		isPrintScopes: false,
	},
	skillScopes: {
		localRoots: [".agents/skills", "apps/app/.claude/skills"],
	},
});
