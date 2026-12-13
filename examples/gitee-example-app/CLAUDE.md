# HC 掌上物业 · 旧版示例

本目录是 11comm 移动端的 Vue 2 迁移对照。它使用 uni-app、JavaScript、ColorUI、Vuex 2 和 Java110，保留维修工单、巡检、资源采购、办公、投诉等旧版业务流程。现代实现见 [apps/app](../../apps/app/AGENTS.md)，路由关系见 [迁移映射](../../apps/app/docs/prompts/route-migration-map.yml)。

## 运行和定位

- 用 HBuilderX 打开本目录。通过「运行」选择浏览器、微信开发者工具或手机，通过「发行」选择对应产物。
- [pages.json](pages.json) 定义路由和分包，[manifest.json](manifest.json) 定义平台配置，[main.js](main.js) 和 [App.vue](App.vue) 为入口。
- [constant/url.js](constant/url.js) 集中维护接口地址。[api](api/) 按业务模块组织，调用走 [request.js](lib/java110/request.js)，旧代码通过 [Java110Context](lib/java110/Java110Context.js) 共用上下文。
- [conf/config.js](conf/config.js) 管理基本地址及地图、支付配置。H5 用代理或后端 CORS，小程序需平台配置合法域名，App 需网络和设备权限。平台差异用 uni-app 条件编译，凭据仅从获授权的本地或部署配置读取。
