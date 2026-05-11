***

name: "api-development-helper"
description: "API 开发助手。当用户需要创建、调试、分析 API 模块，生成 mock 数据，或需要遵循项目 API 规范时使用。"
--------------------------------------------------------------------------

# API 开发助手

这是一个专门为 Vue2-Vite 项目设计的 API 开发辅助工具，帮助快速创建符合项目规范的 API 模块和 mock 数据。

## 核心功能

### 1. API 模块生成

根据业务需求自动生成符合项目规范的 API 文件，包括：

- 标准 CRUD 操作（列表、详情、保存、删除）
- 批量操作
- 下拉选项和数据查询
- 树形结构数据
- 导出功能

### 2. Mock 数据生成

为 API 生成配套的 mock 数据，支持：

- 分页列表查询
- 复杂查询条件过滤
- 详情查询
- 增删改操作的数据持久化
- 树形结构数据
- 多表关联数据

### 3. API 规范检查

验证 API 命名、结构、路径是否符合项目约定：

- 函数命名：`get...ListApi`、`get...DetailApi`、`saveApi`、`delApi`、`batch...Api`
- 路径规范：`/web/{domain}/{module}/{operation}`
- Mock 开关和路径解析
- 请求参数规范化

## 工作流程

### 创建新 API 模块

1. **确定业务域和模块名**
   - 业务域：`baseLabManagement`、`inspectWorkSetting`、`qualityControlManagement`、`systemManagement`
   - 模块名：按功能命名，如 `compositionTolerance`、`dailyTasks`、`createSample`
2. **设计 API 端点**
   - 基础路径：`/web/{业务域}/{模块}`
   - 示例：`/web/tolerance/getList`
3. **创建 API 文件**
   ```javascript
   import http from "@/http";

   const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
   const BASE_PATH = "/web/your-module";

   function resolveYourModulePath(path) {
     return USE_MOCK ? `/mocks${path}` : path;
   }

   // 列表查询
   export function listApi(data) {
     return http.post(resolveYourModulePath(`${BASE_PATH}/getList`), data);
   }

   // 详情查询
   export function detailApi(id) {
     return http.get(resolveYourModulePath(`${BASE_PATH}/getItem/${id}`));
   }

   // 保存
   export function saveApi(data) {
     return http.post(resolveYourModulePath(`${BASE_PATH}/save`), data);
   }

   // 删除
   export function delApi(id) {
     return http.delete(resolveYourModulePath(`${BASE_PATH}/delete/${id}`));
   }
   ```
4. **创建配套 Mock**
   - 文件路径：`src/mocks/{module}.js`
   - 包含数据存储、分页、过滤逻辑
   - 返回格式：`{ code, message, data, success }`

### 已有 API 模块扩展

1. **查找现有模块**
   - 路径：`src/api/{domain}/{module}/` 或 `src/api/{domain}/{module}/{subfeature}.js`
   - 参考：`src/api/qualityControlManagement/compositionTolerance.js`
2. **添加新接口**
   - 遵循命名规范
   - 使用 `resolve...Path()` 包装路径
   - 导出为独立函数
3. **同步 Mock 数据**
   - 在对应的 mock 文件中添加处理函数
   - 保持 API 和 Mock 路径一致

## 常用模式

### 分页查询模式

```javascript
// API
export function getListApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/getList`), data);
}

// Mock 分页逻辑
function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

// Mock 响应
response: ({ body }) => {
  const { current = 1, size = 15, payload = {} } = JSON.parse(body);
  const filtered = filterRows(payload);
  return createMockResponse({
    list: paginateRows(filtered, current, size),
    count: filtered.length,
  });
}
```

### 批量操作模式

```javascript
// 批量退回
export function batchReturnApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/batchReturn`), normalizeIds(data));
}

// 批量完成
export function batchCompleteApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/batchComplete`), normalizeIds(data));
}

// ID 规范化
function normalizeIds(data) {
  if (Array.isArray(data)) {
    return data.map(item => item.id || item);
  }
  if (Array.isArray(data?.idList)) return data.idList;
  if (Array.isArray(data?.ids)) return data.ids;
  return [];
}
```

### 树形结构模式

```javascript
// Mock 树形数据
const TREE_DATA = [
  {
    id: "root-1",
    name: "根节点1",
    code: "ROOT-1",
    level: 0,
    parentId: "0",
    children: [
      { id: "child-1", name: "子节点1", code: "CHILD-1", level: 1, parentId: "root-1" }
    ]
  }
];

// 扁平化树
function flattenTree(nodes, result = []) {
  for (const node of nodes) {
    result.push({ value: node.code, label: node.name });
    if (Array.isArray(node.children)) {
      flattenTree(node.children, result);
    }
  }
  return result;
}
```

### 下拉选项模式

```javascript
// 静态选项
const STATUS_OPTIONS = [
  { code: "PENDING", name: "待处理" },
  { code: "PROCESSING", name: "处理中" },
  { code: "COMPLETED", name: "已完成" }
];

// 动态查询
export function statusOptionsApi() {
  return http.get(resolvePath(`${BASE_PATH}/statusOptions`));
}

// Mock 动态选项
{
  url: `${BASE_MOCK_PATH}/statusOptions`,
  method: "get",
  response: () => createMockResponse(cloneJson(STATUS_OPTIONS))
}
```

## Mock 响应规范

### 标准响应结构

```javascript
function createMockResponse(data = {}, message = "success") {
  return {
    code: "200",
    message,
    traceId: `mock-${Date.now()}`,
    possibleReason: null,
    suggestMeasure: null,
    data,
    success: true,
  };
}
```

### 带延迟的 Mock

```javascript
import { withMockDelay } from "./delay";

// 使用方式
const mock = withMockDelay([
  { url: "/mocks/...", method: "get", response: () => createMockResponse(data) }
]);

export default mock;
```

## 错误处理约定

### 页面层调用

```javascript
import { callWithErrorMsg } from "@/utils/httpHandling";

// 使用封装
async function fetchList() {
  const res = await callWithErrorMsg(listApi(queryParams));
  if (res) {
    tableData.value = res.list;
    total.value = res.count;
  }
}
```

### 请求参数规范化

```javascript
// 分页参数
function makePagerQuery(payload, current = 1, size = 15) {
  return {
    current,
    size,
    payload: payload || {}
  };
}
```

## 目录结构

```
src/
├── api/
│   ├── index.js                          # API 统一导出
│   ├── {domain}/
│   │   ├── {module}.js                  # 简单模块
│   │   └── {module}/
│   │       └── {subfeature}.js          # 复杂模块子功能
│   └── {domain}/
│       └── {module}/
│           └── {subfeature}/
│               └── {detail}.js          # 更细粒度拆分
└── mocks/
    ├── index.js                          # Mock 统一导出
    ├── {module}.js                      # 模块 mock
    ├── {module}/
    │   └── {subfeature}.js              # 子功能 mock
    └── delay.js                          # Mock 延迟工具
```

## 快速检查清单

- [ ] API 文件放在正确的业务域目录
- [ ] 使用 `USE_MOCK` 开关和 `resolve...Path()` 函数
- [ ] 函数命名遵循规范（`get...ListApi`、`saveApi` 等）
- [ ] Mock 文件路径与 API 路径对应（`/mocks` 前缀）
- [ ] Mock 响应格式包含 `code`、`message`、`data`、`success`
- [ ] 分页查询使用 `current`、`size`、`payload` 结构
- [ ] 批量操作使用 `normalizeIds()` 处理 ID
- [ ] 导出 default 对象包含所有 API 函数

## 参考文档

详细示例和模式请查看：

- `references/api-patterns.md` - API 模式和最佳实践
- `references/mock-patterns.md` - Mock 数据生成模式
- `references/project-map.md` - 项目结构映射

## 使用场景

当用户需要以下操作时使用此 skill：

- 创建新的 API 模块
- 扩展现有 API 功能
- 生成配套的 mock 数据
- 检查 API 命名和规范
- 调试 API 请求问题
- 理解项目 API 结构

