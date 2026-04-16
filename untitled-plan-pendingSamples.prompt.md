## Plan: 诊断 pendingSamples 无数据原因

TL;DR - 问题很可能出在前端请求的 baseURL 与 vite-plugin-mock 注册的 mock 路径不一致（例如 axios 使用了 `VITE_BASE_API_URL='/mocks'` 导致请求变成 `/mocks/web/...`，而 mock 注册为 `/web/...`），导致请求没有命中 mock 路由。

**Steps**
1. 验证运行时环境变量：检查 `.env` / `.env.development` 中 `VITE_BASE_API_URL` 的值；在浏览器 Network 面板观察实际请求 URL。 (*depends on step 2*)
2. 检查请求实现：确认 `src/http/axios.js` 的 `baseURL` 与 `src/api/inspectWorkSetting/pendingSamples.js` 中调用是否使用该实例或传入了 `config`（是否会在请求前拼接 `'/mocks'` 前缀）。
3. 对比 mock 路由：查看 `src/mocks/pendingSamples.js` 中注册的 `url`（应为 `/web/...`），确认是否与实际请求完全一致（包括前缀和尾部斜杠）。
4. 选择修复策略（任选其一）：
   - A. 在本地开发使 `VITE_BASE_API_URL` 为空（推荐快速调试），让 axios 请求为 `/web/...`；
   - B. 或者将 mock 路由改为带前缀 `/mocks/web/...`（或在 vite-plugin-mock 配置中添加前缀）；
   - C. 或者在 `pendingSamples` 的 API 调用处显式传入 `config: { baseURL: '' }` 以覆盖默认值，保持与 mock 路径一致。
5. 应用修复后重启 dev server（若改 env 或 vite 配置），在浏览器 Network 检查请求是否匹配 mock 路由并返回数据。
6. 可选：在 `src/api/` 或项目文档中统一说明开发时的 baseURL 约定，避免 axios/fetch 两套 wrapper 导致的不一致。

**Relevant files**
- `src/views/inspectWorkSetting/material-qa/pendingSamples/index.vue` — 页面调用点（`getTableDataApi` / `batchReceiveSamplesApi`）
- `src/api/inspectWorkSetting/pendingSamples.js` — API 封装（定义的 endpoint）
- `src/mocks/pendingSamples.js` — mock 路由定义
- `src/http/axios.js` — axios 实例与 `baseURL` 源
- `vite.config.js` — vite-plugin-mock 配置
- `.env*` — 环境变量（若存在）

**Verification**
1. 在浏览器 Network 观察 POST 请求 URL（应与 mock 的 `url` 字符串完全相同）。
2. 成功命中 mock 时，mock 返回 `{ code: '200', data: { list, count } }`，页面应显示表格数据。
3. 若仍未命中，检查控制台是否有 404 或路径不匹配提示，并回到第 2 步进一步比对前缀与尾斜杠。

**Decisions / Assumptions**
- 假设项目在开发环境使用 `vite-plugin-mock` 提供本地 mock（无独立后端）。
- 建议统一使用 axios 实例或 fetch wrapper 的 baseURL 配置，避免混用造成路径不一致。

**Further Considerations**
1. 是否允许我直接检查 `.env` 文件并（如合适）把 `VITE_BASE_API_URL` 设为空并重启 dev server来验证？（推荐快速验证）
2. 若你更偏向修改代码以显式覆盖 baseURL，我可以生成一个小补丁修改 `pendingSamples` 的 API 调用以传入 `config: { baseURL: '' }`。
