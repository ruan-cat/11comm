import uniHelper from "@uni-helper/eslint-config";
import oxlint from "eslint-plugin-oxlint";

export default uniHelper(
	{
		unocss: true,
		stylistic: false,
		vue: true,
		markdown: false,
		ignores: [
			"src/uni_modules/",
			"dist",
			// 忽略旧版 Vue2 示例代码
			"../../examples/gitee-example-app/",
			// unplugin-auto-import 生成的类型文件，每次提交都改变，所以加入这里吧，与 .gitignore 配合使用
			"auto-import.d.ts",
			// vite-plugin-uni-pages 生成的类型文件，每次切换分支都一堆不同的，所以直接 .gitignore
			"uni-pages.d.ts",
			// 插件生成的文件
			"src/pages.json",
			"src/manifest.json",
			// 忽略自动生成文件
			"src/service/app/**",
			"src/utils/systemInfo.ts",
			// 忽略掉 vitepress 文档的全部文件
			"docs/.vitepress/**",
			// 完全忽略所有 markdown 文件，由 rumdl + oxfmt 单独处理
			"**/*.md",
		],
		rules: {
			"style/no-tabs": "off",
			"style/no-mixed-spaces-and-tabs": "off",
			"no-useless-return": "off",
			"no-console": "off",
			"no-unused-vars": "off",
			"vue/no-unused-refs": "off",
			"unused-imports/no-unused-vars": "off",
			"eslint-comments/no-unlimited-disable": "off",
			"jsdoc/check-param-names": "off",
			"jsdoc/require-returns-description": "off",
			"ts/no-empty-object-type": "off",
			"no-extend-native": "off",
		},
		formatters: {
			// 排版交给 Oxfmt，避免 ESLint formatter 再走 Prettier
			css: false,
			html: false,
			// markdown 文件已在 ignores 中排除，由 lint-staged 单独调用 rumdl + oxfmt 处理
		},
	},

	// 为 *.mock.ts 文件忽略 multiline-ternary 规则
	{
		files: ["**/*.mock.ts"],
		rules: {
			"style/multiline-ternary": "off",
		},
	},

	...oxlint.buildFromOxlintConfigFile("./.oxlintrc.json"),

	// Vue 模板排版与包字段顺序交给 Oxfmt，避免保存和暂存时反复改写。
	{
		files: ["**/*.vue"],
		rules: {
			"vue/html-indent": "off",
			"vue/singleline-html-element-content-newline": "off",
			"vue/multiline-html-element-content-newline": "off",
			"vue/html-closing-bracket-newline": "off",
			"vue/html-self-closing": "off",
		},
	},
	{ files: ["**/package.json"], rules: { "jsonc/sort-keys": "off" } },
);
