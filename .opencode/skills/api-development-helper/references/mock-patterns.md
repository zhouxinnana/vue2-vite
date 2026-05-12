# Mock 数据生成模式

本参考文档详细说明了项目中 mock 数据的生成模式和最佳实践。

## 1. 基础 Mock 模块结构

### 标准 Mock 文件模板

```javascript
// src/mocks/{module}.js
import { withMockDelay } from "./delay";

const BASE_MOCK_PATH = "/mocks/web/{module}";

// ============ 辅助函数 ============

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

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function parseRequestBody(body) {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch (error) {
      return {};
    }
  }
  return body;
}

// ============ 模拟数据定义 ============

const MOCK_OPTIONS = [
  { code: "OPT_1", name: "选项1" },
  { code: "OPT_2", name: "选项2" },
  { code: "OPT_3", name: "选项3" },
];

// 生成模拟列表数据
function generateMockList(count = 50) {
  const list = [];
  for (let i = 1; i <= count; i++) {
    list.push({
      id: i,
      code: `CODE-${String(i).padStart(4, "0")}`,
      name: `模拟数据${i}`,
      status: MOCK_OPTIONS[i % MOCK_OPTIONS.length].code,
      createTime: new Date().toISOString(),
    });
  }
  return list;
}

const DATA_STORE = generateMockList(100);

// ============ 分页和过滤 ============

function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

function filterRows(payload = {}) {
  return DATA_STORE.filter((row) => {
    if (payload.id && String(row.id) !== String(payload.id)) return false;
    if (payload.code && !String(row.code).includes(payload.code)) return false;
    if (payload.name && !String(row.name).includes(payload.name)) return false;
    if (payload.status && row.status !== payload.status) return false;
    return true;
  });
}

// ============ 数据操作 ============

function upsertRow(payload = {}) {
  const normalized = cloneJson(payload);
  const targetId = normalized.id || DATA_STORE.length + 1;
  const index = DATA_STORE.findIndex((item) => String(item.id) === String(targetId));

  const row = {
    ...normalized,
    id: targetId,
    code: normalized.code || `CODE-${String(targetId).padStart(4, "0")}`,
    createTime: new Date().toISOString(),
  };

  if (index >= 0) {
    DATA_STORE[index] = row;
  } else {
    DATA_STORE.push(row);
  }

  return row;
}

function removeRow(id) {
  const index = DATA_STORE.findIndex((item) => String(item.id) === String(id));
  if (index >= 0) {
    DATA_STORE.splice(index, 1);
  }
}

// ============ Mock 处理器 ============

const mock = [
  // 下拉选项
  {
    url: `${BASE_MOCK_PATH}/options`,
    method: "get",
    response: () => createMockResponse(cloneJson(MOCK_OPTIONS)),
  },

  // 列表查询
  {
    url: `${BASE_MOCK_PATH}/getList`,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const { current = 1, size = 15, payload = {} } = reqBody;
      const filtered = filterRows(payload);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },

  // 详情查询
  {
    url: new RegExp(`${BASE_MOCK_PATH}/getItem/([^/?]+)(?:\\?.*)?$`),
    method: "get",
    response: ({ url }) => {
      const match = String(url).match(/getItem\/([^/?]+)(?:\?.*)?$/);
      const id = match?.[1];
      const item = DATA_STORE.find((row) => String(row.id) === String(id));
      return createMockResponse(item || null);
    },
  },

  // 保存
  {
    url: `${BASE_MOCK_PATH}/save`,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      upsertRow(reqBody);
      return createMockResponse(true, "保存成功");
    },
  },

  // 删除
  {
    url: new RegExp(`${BASE_MOCK_PATH}/delete/([^/?]+)(?:\\?.*)?$`),
    method: "delete",
    response: ({ url }) => {
      const match = String(url).match(/delete\/([^/?]+)(?:\?.*)?$/);
      const id = match?.[1];
      removeRow(id);
      return createMockResponse(true, "删除成功");
    },
  },
];

export default withMockDelay(mock);
```

## 2. 延迟工具使用

### delay.js 实现

```javascript
// src/mocks/delay.js
export function withMockDelay(mockList, defaultDelay = 300) {
  return mockList.map((item) => ({
    ...item,
    response: (ctx) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const result = item.response(ctx);
          resolve(typeof result === "function" ? result(ctx) : result);
        }, defaultDelay);
      });
    },
  }));
}
```

### 使用带延迟的 Mock

```javascript
import { withMockDelay } from "./delay";

const mock = [
  // Mock 配置...
];

// 默认延迟 300ms
export default withMockDelay(mock);

// 自定义延迟
export default withMockDelay(mock, 500);

// 不同接口不同延迟
const mockWithVariedDelay = mock.map((item) => ({
  ...item,
  response: (ctx) => {
    const delay = item.url.includes("list") ? 500 : 200;
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(item.response(ctx));
      }, delay);
    });
  },
}));
```

## 3. 复杂过滤模式

### 多条件组合过滤

```javascript
function filterRows(payload = {}) {
  return DATA_STORE.filter((row) => {
    // ID 精确匹配
    if (payload.id && String(row.id) !== String(payload.id)) return false;

    // 模糊匹配
    if (payload.code && !includesText(row.code, payload.code)) return false;
    if (payload.name && !includesText(row.name, payload.name)) return false;

    // 枚举精确匹配
    if (payload.status && row.status !== payload.status) return false;

    // 日期范围
    if (payload.startDate && row.createTime < payload.startDate) return false;
    if (payload.endDate && row.createTime > payload.endDate) return false;

    // 多选枚举（IN 查询）
    if (payload.statusList && Array.isArray(payload.statusList)) {
      if (!payload.statusList.includes(row.status)) return false;
    }

    return true;
  });
}

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value ?? "").includes(String(keyword));
}
```

### 正则表达式过滤

```javascript
function filterByPattern(rows, pattern) {
  if (!pattern) return rows;
  const regex = new RegExp(pattern, "i");
  return rows.filter((row) => regex.test(row.name) || regex.test(row.code));
}
```

## 4. 树形结构 Mock

### 树形数据结构

```javascript
const MATERIAL_TREE_DATA = [
  {
    id: "root-1",
    name: "根分类1",
    code: "ROOT-1",
    level: 0,
    parentId: "0",
    materials: [
      {
        id: "child-1",
        name: "子分类1-1",
        code: "CHILD-1-1",
        level: 1,
        parentId: "root-1",
        materials: [],
      },
    ],
  },
];

// 深度克隆树
function cloneMaterialTree(nodes) {
  return nodes.map((node) => ({
    ...node,
    materials: node.materials ? cloneMaterialTree(node.materials) : [],
  }));
}

// 扁平化树为选项
function flattenMaterialTreeOptions(nodes, result = []) {
  for (const node of nodes) {
    result.push({
      value: node.code,
      label: node.name,
      level: node.level,
      parentId: node.parentId,
    });
    if (Array.isArray(node.materials) && node.materials.length) {
      flattenMaterialTreeOptions(node.materials, result);
    }
  }
  return result;
}

// 搜索过滤树
function filterTreeByKeyword(nodes, keyword, result = []) {
  if (!keyword) {
    result.push(...nodes);
    return result;
  }

  for (const node of nodes) {
    const matches = String(node.name).includes(keyword) || String(node.code).includes(keyword);
    if (matches) {
      result.push(node);
    }
    if (Array.isArray(node.materials) && node.materials.length) {
      filterTreeByKeyword(node.materials, keyword, result);
    }
  }

  return result;
}

// Mock 处理器
{
  url: "/mocks/web/module/materialsTree",
  method: "get",
  response: () => createMockResponse(cloneMaterialTree(MATERIAL_TREE_DATA)),
},

{
  url: "/mocks/web/module/materials",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const keyword = String(reqBody.code ?? "").trim();
    const flatOptions = flattenMaterialTreeOptions(MATERIAL_TREE_DATA);
    const filtered = keyword
      ? flatOptions.filter((item) =>
          String(item.value).includes(keyword) || String(item.label).includes(keyword)
        )
      : flatOptions;

    return createMockResponse(filtered);
  },
},
```

## 5. 主子表 Mock

### 主子表数据结构

```javascript
// 主表数据
const MAIN_TABLE_STORE = [
  { id: 1, code: "MAIN-001", name: "主记录1", status: "PENDING" },
  { id: 2, code: "MAIN-002", name: "主记录2", status: "COMPLETED" },
];

// 子表数据存储
const DETAIL_STORE = new Map();

// 生成子表数据
function buildDetailRows(mainId) {
  const detailList = [];
  for (let i = 1; i <= 3; i++) {
    detailList.push({
      id: Number(mainId) * 100 + i,
      mainId: mainId,
      itemCode: `ITEM-${i}`,
      itemName: `检测项目${i}`,
      value: "",
      status: "PENDING",
    });
  }
  return detailList;
}

// 初始化子表数据
MAIN_TABLE_STORE.forEach((main) => {
  DETAIL_STORE.set(String(main.id), buildDetailRows(main.id));
});

// 主表查询
{
  url: "/mocks/web/module/mainList",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const { current = 1, size = 15, payload = {} } = reqBody;
    const filtered = filterMainRows(payload);

    return createMockResponse({
      list: paginateRows(filtered, current, size),
      count: filtered.length,
    });
  },
},

// 子表查询
{
  url: new RegExp("/mocks/web/module/detailList/([^/?]+)(?:\\?.*)?$"),
  method: "get",
  response: ({ url }) => {
    const match = String(url).match(/detailList\/([^/?]+)(?:\?.*)?$/);
    const mainId = match?.[1];
    const details = DETAIL_STORE.get(String(mainId)) || [];
    return createMockResponse(details);
  },
},

// 子表更新
{
  url: "/mocks/web/module/detailUpdate",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const mainId = String(reqBody.mainId);
    const items = reqBody.items || [];

    const existing = DETAIL_STORE.get(mainId) || [];
    const updated = existing.map((detail) => {
      const updated = items.find((item) => String(item.id) === String(detail.id));
      return updated ? { ...detail, ...updated } : detail;
    });

    DETAIL_STORE.set(mainId, updated);
    return createMockResponse(true);
  },
},
```

## 6. 批量操作 Mock

### 批量 ID 处理

```javascript
function parseIdsFromBody(body) {
  const reqBody = parseRequestBody(body);
  // 支持多种格式
  if (Array.isArray(reqBody)) {
    return reqBody.map((item) => (typeof item === "object" ? item.id : item));
  }
  if (Array.isArray(reqBody.ids)) return reqBody.ids;
  if (Array.isArray(reqBody.idList)) return reqBody.idList;
  if (Array.isArray(reqBody.sampleIds)) return reqBody.sampleIds;
  return [];
}

function parseIdsFromUrl(url, paramName = "id") {
  const match = String(url).match(new RegExp(`/${paramName}/([^/?]+)(?:\\?.*)?$`));
  return match ? [match[1]] : [];
}

// 批量退回
{
  url: "/mocks/web/module/batchReturn",
  method: "post",
  response: ({ body }) => {
    const ids = parseIdsFromBody(body);
    ids.forEach((id) => {
      const item = MAIN_TABLE_STORE.find((row) => String(row.id) === String(id));
      if (item) {
        item.status = "RETURNED";
        item.returnTime = new Date().toISOString();
      }
    });
    return createMockResponse({ successCount: ids.length });
  },
},

// 批量完成
{
  url: "/mocks/web/module/batchComplete",
  method: "post",
  response: ({ body }) => {
    const ids = parseIdsFromBody(body);
    ids.forEach((id) => {
      const item = MAIN_TABLE_STORE.find((row) => String(row.id) === String(id));
      if (item) {
        item.status = "COMPLETED";
        item.completeTime = new Date().toISOString();
      }
    });
    return createMockResponse({ successCount: ids.length });
  },
},
```

## 7. 动态数据生成

### 基于时间的数据生成

```javascript
import dayjs from "dayjs";

const BASE_TIME = dayjs("2026-05-06T08:00:00");

function generateTimeBasedRows(count = 100) {
  const rows = [];
  for (let i = 1; i <= count; i++) {
    rows.push({
      id: i,
      code: `REC-${String(i).padStart(4, "0")}`,
      name: `记录${i}`,
      createTime: BASE_TIME.add(i, "minute").format("YYYY-MM-DD HH:mm:ss"),
      updateTime: BASE_TIME.add(i + 5, "minute").format("YYYY-MM-DD HH:mm:ss"),
    });
  }
  return rows;
}
```

### 随机数据生成

```javascript
function randomString(length = 8) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function randomInt(min = 0, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomPick(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateRandomRows(count = 50) {
  const STATUS_OPTIONS = ["PENDING", "PROCESSING", "COMPLETED", "CANCELLED"];
  const rows = [];

  for (let i = 0; i < count; i++) {
    rows.push({
      id: i + 1,
      code: `RND-${randomString(6).toUpperCase()}`,
      name: `随机数据-${i + 1}`,
      status: randomPick(STATUS_OPTIONS),
      value: randomInt(0, 1000),
      createTime: dayjs().subtract(randomInt(0, 30), "day").toISOString(),
    });
  }

  return rows;
}
```

## 8. Mock 响应模式

### 成功响应

```javascript
function createSuccessResponse(data = {}, message = "操作成功") {
  return createMockResponse(data, message);
}

// 使用
{
  url: "/mocks/web/module/save",
  method: "post",
  response: () => createSuccessResponse(true, "保存成功"),
}
```

### 失败响应

```javascript
function createErrorResponse(message = "操作失败", code = "500") {
  return {
    code,
    message,
    traceId: `mock-error-${Date.now()}`,
    possibleReason: "请检查输入参数",
    suggestMeasure: "请联系管理员",
    data: null,
    success: false,
  };
}

// 使用
{
  url: "/mocks/web/module/validate",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    if (!reqBody.name) {
      return createErrorResponse("名称不能为空", "VALIDATION_ERROR");
    }
    return createSuccessResponse(true);
  },
}
```

### 分页响应结构

```javascript
// 标准分页响应
{
  list: [],      // 当前页数据
  count: 100,   // 过滤后总数
  total: 100,   // 总记录数
  current: 1,   // 当前页
  size: 15,     // 每页大小
}

// 带统计的分页响应
{
  list: [],
  count: 100,
  statistics: {
    totalAmount: 12345.67,
    avgValue: 123.45,
    maxValue: 999,
    minValue: 1,
  },
}

// 带分类统计的分页响应
{
  list: [],
  count: 100,
  groupCounts: [
    { status: "PENDING", count: 30 },
    { status: "COMPLETED", count: 70 },
  ],
}
```

## 9. 高级 Mock 模式

### 请求参数验证

```javascript
{
  url: "/mocks/web/module/complexOperation",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);

    // 参数验证
    if (!reqBody.mainId) {
      return createErrorResponse("缺少主表ID");
    }

    if (!Array.isArray(reqBody.items) || reqBody.items.length === 0) {
      return createErrorResponse("缺少明细数据");
    }

    // 业务逻辑验证
    const mainRecord = MAIN_TABLE_STORE.find(
      (row) => String(row.id) === String(reqBody.mainId)
    );

    if (!mainRecord) {
      return createErrorResponse("主表记录不存在");
    }

    if (mainRecord.status === "CLOSED") {
      return createErrorResponse("已关闭的记录不允许操作");
    }

    // 执行操作
    // ...

    return createSuccessResponse({ affectedRows: reqBody.items.length });
  },
}
```

### 模拟网络延迟和错误

```javascript
function createMockWithLatency(response, latency = 300) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const result = typeof response === "function" ? response() : response;
        resolve(result);
      } catch (error) {
        reject(error);
      }
    }, latency);
  });
}

// 随机失败模拟
function createMockWithRandomFailure(response, failureRate = 0.1) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failureRate) {
        reject(new Error("网络请求失败"));
      } else {
        const result = typeof response === "function" ? response() : response;
        resolve(result);
      }
    }, 200);
  });
}
```

### 状态机模拟

```javascript
const STATUS_TRANSITIONS = {
  PENDING: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["COMPLETED", "FAILED"],
  COMPLETED: [],
  FAILED: ["PENDING"],
  CANCELLED: [],
};

function canTransition(fromStatus, toStatus) {
  const allowed = STATUS_TRANSITIONS[fromStatus] || [];
  return allowed.includes(toStatus);
}

{
  url: "/mocks/web/module/changeStatus",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const { id, status } = reqBody;

    const record = MAIN_TABLE_STORE.find((row) => String(row.id) === String(id));

    if (!record) {
      return createErrorResponse("记录不存在");
    }

    if (!canTransition(record.status, status)) {
      return createErrorResponse(
        `不允许从 ${record.status} 状态转换为 ${status} 状态`
      );
    }

    record.status = status;
    record.updateTime = new Date().toISOString();

    return createSuccessResponse(record);
  },
}
```

## 10. Mock 调试技巧

### 打印请求日志

```javascript
const mock = [
  {
    url: "/mocks/web/module/list",
    method: "post",
    response: ({ url, method, body, headers }) => {
      console.log("[Mock Request]", {
        url,
        method,
        body: parseRequestBody(body),
        headers,
      });

      const result = createMockResponse({ list: [], count: 0 });

      console.log("[Mock Response]", result);

      return result;
    },
  },
];
```

### 请求计数

```javascript
let requestCount = 0;

const mock = [
  {
    url: "/mocks/web/module/list",
    method: "post",
    response: () => {
      requestCount++;
      console.log(`[Mock] 请求计数: ${requestCount}`);
      return createMockResponse({ list: [], count: 0 });
    },
  },
];
```

## 11. 现有参考实现

### 简单模块 Mock
- `src/mocks/compositionTolerance.js` - 成分允许偏差模块，包含完整的 CRUD、过滤、分页、树形数据

### 复杂模块 Mock
- `src/mocks/finalProductInspectionPhysicsInspectionWork.js` - 检验作业
- `src/mocks/dailyTasks.js` - 日常任务

### 工具函数
- `src/mocks/delay.js` - Mock 延迟工具
