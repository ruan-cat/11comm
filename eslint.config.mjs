// @ts-check
import antfu from "@antfu/eslint-config";
import eslintConfigPrettier from "eslint-config-prettier";

export default antfu(
	{
		// 基础样式规则
		stylistic: {
			indent: 2,
			quotes: "double",
			semi: true,
		},

		// Vue 支持
		vue: true,

		// 禁用 jsonc 和 yaml
		jsonc: false,
		yaml: false,

		javascript: {
			/**
			 * @see https://eslint.org/docs/latest/use/configure/migration-guide#importing-plugins-and-custom-parsers
			 */
			overrides: {
				"jsdoc/require-description": "error",
				"jsdoc/check-values": "error",
			},
		},

		// 忽略文件
		ignores: ["**/fixtures", "dist", "node_modules", "public"],

		// 排版交给 Oxfmt，避免 ESLint formatter 再走 Prettier
		formatters: {
			css: false,
			html: false,
			markdown: false,
		},
	},

	// 自定义规则
	{
		rules: {
			"no-console": "off",
			// Vue
			"vue/no-mutating-props": ["error"],
			"vue/multi-word-component-names": "off",
			"vue/attribute-hyphenation": "off",
			"vue/attributes-order": "off",
		},
	},

	// 关闭与 Oxfmt 冲突的格式规则
	eslintConfigPrettier,
);
