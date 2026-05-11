# AGENTS.md

本文面向 **AI 编程助手** 与本仓库维护者：说明技术栈、常用命令、目录约定，以及规则与技能的存放约定。

## 权威入口（约定）

- **本仓库面向 Cursor Agent 的权威入口**：**`.cursor/`**
  - 规则：**`.cursor/rules/*.mdc`**
  - 技能：**`.cursor/skills/<skill-name>/SKILL.md`**
  - 补充文档（计划、规格等）：**`.cursor/docs/`**
- **`.codex/`**、**`.trae/`**：**不作为** Cursor 侧规则与技能的权威来源；可继续保留给其它工具或历史用途。**不要求**删除上述目录。新增或维护「给 Agent 用的规则 / 技能 / 项目约定说明」时，**优先落在 `.cursor/`**，避免多套全文长期分叉。

---

## 提交与变更日志

**Git 提交说明、变更日志（Change Log）格式、保存路径与示例等，本文不重复粘贴模板。** 完整约定见：

- **`.cursor/rules/project-rules.mdc`**（含「代码修改变更日志规则」等章节）

---

## 技术栈

- Vue **2.7**
- **Vite 3**
- **vue-router** 3
- **Pinia**
- **Element UI**
- **VXE Table** 及表格相关辅助用法
- **vite-plugin-mock**（开发环境 mock）

包管理：使用 **pnpm**（与 `package.json` 中脚本一致）。

---

## 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm run dev` | 启动 Vite 开发服务（默认端口 **5174**，见 `vite.config.js`） |
| `pnpm run build` | 生产构建 |
| `pnpm run buildmax` | 提高 Node 内存上限后的构建（大项目可用） |
| `pnpm run preview` | 预览构建产物（默认端口 **4173**） |
| `pnpm run lint` | ESLint，带 `--fix` |

---

## 建议的验证顺序

1. 优先用 **`pnpm run dev`** 在浏览器里走通实际页面流程。
2. 交互路径确认后，再按需做针对性检查。
3. 最后用 **`pnpm run build`** 确认整体能编译通过。

更细的分层验证、多窗口协作等约定见 **`.cursor/rules/project-rules.mdc`**。变更日志与提交要求见上文 **「提交与变更日志」** 小节。

---

## 路径别名

- `@` → `src/`
- `~` → `public/`（见 `vite.config.js`）

---

## Mock 与环境变量

- Mock 插件读取目录：**`src/mocks/`**（`vite.config.js` 中 `mockPath`）。
- 各业务 `src/api/**/*.js` 常用 **`VITE_USE_MOCK`**：为 `true` 时将请求路径改写为 **`/mocks` + 原路径**，由 `vite-plugin-mock` 拦截；**请保持 API 与 mock 返回结构一致**。
- 其它常见变量（按需在 `.env` 中配置）：**`VITE_BASE_API_URL`**、**`VITE_BASE_URL`** 等，以 `import.meta.env` 为准。

---

## 主要目录（项目地图）

- **`src/api/`**：请求封装与各业务接口模块。
- **`src/mocks/`**：mock 定义与假数据，常与 `src/api/` 成对维护。
- **`src/router/`**：路由入口及各业务路由拆分文件。
- **`src/views/`**：页面与业务实现。
- **`src/components/`**：可复用 UI（含 `imc/`、`custom/` 等）。
- **`src/constants/`**：常量与展示用标签配置。
- **`src/utils/`**：工具函数。
- **`src/http/`**：Axios 与 HTTP 封装。
- **`src/stores/`**：Pinia store。

### 高关注业务区（改前优先打开对应路由与页面）

- `src/views/inspectWorkSetting/material-qa`
- `src/views/inspectWorkSetting/fnalProductInspection`
- `src/views/inspectWorkSetting/fnalProductInspection/physics`

### 编码约定（摘要）

- 现有代码以 Vue **选项式 API** 为主，新代码与之对齐。
- 表格、弹窗等常由**页面内局部组件**拼装，而非引入全新抽象层。
- 目录名可能存在**历史拼写**（如 `fnalProductInspection`），**引用路径以仓库现状为准**，不要随意批量改名。
- Mock 与真实接口字段、分页结构尽量保持一致。
- 根目录日志与临时文件一般可视为可丢弃，除非用户明确要求保留。
- 文本文件使用 **UTF-8**，避免引入不必要的转义导致乱码或难 diff 的内容。

### 改功能时的优先阅读顺序

1. 先打开**相关路由**再改页面。
2. 对照该页面的 **`src/api/`** 与同路径 mock（若有）。
3. 若页面目录下有 **`data.js`**、**`TableColumnItem.vue`**、独立 **Dialog** 等，先读再改主文件。

---

## 规则与技能（在 `.cursor/` 中查阅）

详细规则与流程**不要**在本文展开，请直接读：

| 类型 | 路径 |
|------|------|
| 项目规则（变更日志格式、验证与协作等） | `.cursor/rules/project-rules.mdc` |
| 技能索引与触发条件（Superpowers-ZH） | `.cursor/rules/superpowers-zh.mdc` |
| 可加载的流程 / 领域技能 | `.cursor/skills/<skill-name>/SKILL.md` |
| 计划类 Markdown | `.cursor/docs/plans/` |
| 规格与 checklist | `.cursor/docs/specs/` |

在 **Cursor** 中：按需用 Read 打开上述 `.mdc` / `SKILL.md`。具体加载方式见 `.cursor/skills/using-superpowers/SKILL.md` 中的「在 Cursor 中」说明。

---

**文档维护**：若目录结构或脚本有重大变更，请同步更新本文件与 `.cursor/rules/` 中相关段落。
