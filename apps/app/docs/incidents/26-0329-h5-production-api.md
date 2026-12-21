# H5 生产环境不能沿用 dev 代理心智，接口域名必须明确指向 Nitro 生产域名（2026-03-29）

- 适用场景：H5 与 Nitro 拆成两个独立 Vercel project、`env/.env.production`、`env/.env.production-nitro-api`、`VITE_SERVER_BASEURL`、`VITE_APP_PROXY_ENABLE`
- 关键约束：
  1. H5 生产环境的 `VITE_SERVER_BASEURL`、`VITE_UPLOAD_BASEURL`、`VITE_API_SECONDARY_URL` 必须直接指向 Nitro 生产域名 `https://01s-11-app-server.ruan-cat.com`，不要误写成 H5 自身域名，也不要改成相对路径赌平台代理。
  2. `vite dev server` 的代理只解决本地开发，不解决线上双域名部署；生产环境必须明确关闭 `VITE_APP_PROXY_ENABLE`，并把跨域问题交给 Nitro 的真实 CORS / 预检处理。
  3. 验证必须使用生产环境构建结果，而不是只看开发环境联调通过；重点核对 `build:h5:prod` 打印出的生产环境变量是否已切到 Nitro 生产域名。
