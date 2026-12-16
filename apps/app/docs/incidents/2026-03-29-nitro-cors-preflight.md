# dev:h5:nitro 本地跨端口报跨域时，先区分“预检 404”还是“3101 根本没起来”（2026-03-29）

- 适用场景：`dev:h5:nitro`、H5 在 `127.0.0.1:3000`、Nitro 在 `127.0.0.1:3101`、浏览器报 CORS、日志里出现 `OPTIONS /app/**` 404
- 关键约束：
  1. 不要一看到“跨域”就直接改 `baseURL`、代理或 CORS 头；先同时检查浏览器 Network 和本机端口监听，区分是“预检被业务 dispatcher 误拦截”还是“3101 服务根本没启动”。
  2. 如果日志已经明确是 `Endpoint not found: OPTIONS /app/...`，优先检查共享 Nitro dispatcher 是否把 `OPTIONS` 当成业务接口匹配；这类预检请求应该直接返回空成功响应，不应该走 endpoint registry。
  3. 最终验证必须包含两层证据：一层是定向测试覆盖 `OPTIONS` 预检分支；另一层是 fresh 浏览器请求或 fresh `OPTIONS` 探针确认 `3000 -> 3101` 真实跨端口请求返回 `200` 且带 `access-control-allow-*` 响应头。
