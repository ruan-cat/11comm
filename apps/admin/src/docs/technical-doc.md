# 技术文档

在本次项目中，使用了很多外部的库。

考虑到本次项目组的成员水平参差不齐，为了避免大家浪费时间，这里仅列举需要大家专门学习的，必须掌握的知识点。做到有的放矢。

::: tip 提前预备合适的浏览器插件

当你阅读文档时，会不可避免的遇到英文文档。这里推荐你准备好这些 [浏览器插件](https://docs-01-star.ruan-cat.com/09oa/frontend-dev/chrome-extensions)。

:::

## 1. git 多人协作实践教学视频

- [和傻子一起写代码](https://www.bilibili.com/video/BV1udEuzrEa7/)

## 2. lodash

lodash 是基础性质库。是 javascript 层面上的工具库。

- [merge](https://www.lodashjs.com/docs/lodash.merge)
- [isUndefined](https://www.lodashjs.com/docs/lodash.isUndefined)
- [isNil](https://www.lodashjs.com/docs/lodash.isNil)

::: tip

本次项目使用的是 lodash-es 包。暂不考虑换成其他类似的竞品。

- [引入 Lodash 的最佳方式](https://juejin.cn/post/6844904116544618503)

:::

## 3. vue3

本次前端项目使用的渲染框架。

- [Slots](https://cn.vuejs.org/guide/components/slots.html)
- [Props](https://cn.vuejs.org/guide/components/props.html)
- [ref](https://cn.vuejs.org/api/reactivity-core.html#ref)
- [computed](https://cn.vuejs.org/api/reactivity-core.html#computed)
- [watch](https://cn.vuejs.org/api/reactivity-core.html#watch)
- [useTemplateRef](https://cn.vuejs.org/api/composition-api-helpers.html#usetemplateref)

## 4. vueuse （已废弃）

组合式 api 的工具。本次项目重点使用的是 useAxios 。

- [useAxios](https://vueuse.org/integrations/useAxios/)
- [useToggle](https://vueuse.org/shared/useToggle/)

## 5. @ruan-cat/utils

阮喵喵自己封装的工具包。重点学会使用接口请求工具。

- [useAxiosWrapper](https://utils.ruan-cat.com/vueuse/useAxios/)

## 6. monorepo

monorepo 是前端项目的一种组织方式，是一种架构。

- [如何发布一个 monorepo 的 npm 包？](https://www.bilibili.com/video/BV1Aj411h7F2/)
- https://turborepo.com/docs/crafting-your-repository

## 7. pnpm

一种包管理器。

- [过滤](https://pnpm.io/zh/filtering)
- [-P](https://pnpm.io/zh/cli/install#--prod--p)
- [-D](https://pnpm.io/zh/cli/install#--dev--d)
- [-F](https://pnpm.io/zh/cli/install#--filter-package_selector)
- [rm](https://pnpm.io/zh/cli/remove)
- [dlx](https://pnpm.io/zh/cli/dlx)
- [setup](https://pnpm.io/zh/cli/setup)

## 8. turbo

monorepo 下的 node 命令调度器。

- [配置任务](https://turborepo.com/docs/crafting-your-repository/configuring-tasks)

::: tip

了解任务调度器的配置即可。本次项目不要求大家配置调度器。

:::

## 9. element-plus

组件库。

- [Container](https://element-plus.org/zh-CN/component/container.html)
- [Form](https://element-plus.org/zh-CN/component/form.html)
- [Table](https://element-plus.org/zh-CN/component/table.html)
- [Dialog](https://element-plus.org/zh-CN/component/dialog.html)
- [Message](https://element-plus.org/zh-CN/component/message.html)
- [Tree](https://element-plus.org/zh-CN/component/tree.html)

## 10. Vue Router v5 文件路由

当前后台项目已经迁移到 Vue Router v5 内置的文件路由能力，不再直接安装 `unplugin-vue-router`。

- 迁移说明：https://router.vuejs.org/guide/migration/v4-to-v5.html
- 类型化路由：https://router.vuejs.org/guide/advanced/typed-routes.html

当前项目内需要掌握的关键约定：

- Vite 插件入口：`vue-router/vite`
- 自动导入工具入口：`vue-router/unplugin`
- 运行时自动路由模块：`vue-router/auto-routes`
- 生成的路由类型文件：`apps/admin/src/route-map.d.ts`

## 11. pure-admin

本次项目用的模板。由阮喵喵决定套用并改造该模板：

- [pure-admin 仓库](https://github.com/pure-admin/vue-pure-admin)
- [pure-admin 在线预览界面](https://pure-admin.github.io/vue-pure-admin/#/login)
- [pure-admin 文档](https://pure-admin.cn/)

- [表格固定列](https://vscode.dev/github.com/pure-admin/vue-pure-admin/blob/main/src/views/table/base/fixColumn.vue)
- [表单](https://pure-admin.github.io/vue-pure-admin/#/form/index)
- 树形菜单：
  - https://pure-admin.github.io/vue-pure-admin/#/system/user/index
  - https://vscode.dev/github.com/pure-admin/vue-pure-admin/blob/main/src/views/system/user/tree.vue

## 12. plus-pro-components

本次项目用的表单组件组件库。

表单组件是单独的，专门的组件库实现的。

- [仓库](https://github.com/plus-pro-components/plus-pro-components)
- [文档](https://plus-pro-components.com/)
- [搜索栏组件](https://plus-pro-components.com/components/search.html)

## 13. nitro

本次项目使用的全栈接口库。

- [仓库](https://github.com/nitrojs/nitro)
- [文档](https://v3.nitro.build/)

## 14. @tanstack/vue-query

本次项目使用的响应式接口请求库。

- [仓库](https://github.com/TanStack/query/tree/main/packages/vue-query)
- [文档：英文](https://tanstack.com/query/latest/docs/framework/vue/overview)
- [文档：中文](https://tanstack.com.cn/query/latest/docs/framework/vue/quick-start)
