# Mock 数据模式参考

本文档提供了项目中常用的 Mock 数据生成模式，基于现有代码库的最佳实践。

## 目录结构

```
src/
  mocks/
    ├── delay.js              # 延迟工具
    ├── [module].js          # 模块 Mock 数据
    api/
      └── [module]/
          └── [module].js    # API 接口文件
```

## 核心模式

### 1. 基础响应格式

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

### 2. 分页响应

```javascript
function createPaginatedResponse(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  
  return {
    list: list.slice(start, start + pageSize),
    count: list.length,
  };
}
```

### 3. 基础数据生成

```javascript
// 使用 dayjs 生成时间
import dayjs from "dayjs";

const BASE_TIME = dayjs("2026-05-06T08:00:00");

// 生成时间序列
const times = Array.from({ length: 10 }, (_, i) => 
  BASE_TIME.add(i, "hour").format("YYYY-MM-DD HH:mm:ss")
);

// 生成 ID 序列
const ids = Array.from({ length: 100 }, (_, i) => 
  String(100000000000000 + i)
);
```

### 4. 请求体解析

```javascript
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
```

### 5. 数据过滤

```javascript
function filterItems(payload = {}) {
  return ITEMS.filter((item) => {
    // 精确匹配
    if (payload.id && String(item.id) !== String(payload.id)) return false;
    
    // 模糊匹配
    if (payload.name && !String(item.name).includes(String(payload.name))) return false;
    
    // 状态匹配
    if (payload.status && item.status !== payload.status) return false;
    
    // 多选匹配
    if (payload.statusList && Array.isArray(payload.statusList)) {
      if (!payload.statusList.includes(item.status)) return false;
    }
    
    return true;
  });
}
```

## CRUD 操作模式

### 1. 列表查询（List）

```javascript
{
  url: "/mocks/web/[module]/list",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const current = Number(reqBody.current || 1);
    const size = Number(reqBody.size || 15);
    const payload = reqBody.payload || {};
    
    const filtered = filterItems(payload);
    return createMockResponse({
      list: paginateRows(filtered, current, size),
      count: filtered.length,
    });
  },
}
```

### 2. 详情查询（Detail）

```javascript
// 精确 URL
{
  url: "/mocks/web/[module]/detail/123",
  method: "get",
  response: () => {
    return createMockResponse(ITEM_DETAIL);
  },
}

// 带参数
{
  url: "/mocks/web/[module]/detail",
  method: "get",
  response: ({ query }) => {
    const id = query.id;
    return createMockResponse(ITEMS.find(item => item.id === id));
  },
}

// 正则匹配
{
  url: /\/mocks\/web\/[module]\/detail\/([^/?]+)(?:\?.*)?$/,
  method: "get",
  response: ({ url }) => {
    const match = String(url).match(/detail\/([^/?]+)(?:\?.*)?$/);
    const id = match?.[1];
    return createMockResponse(ITEMS.find(item => item.id === id));
  },
}
```

### 3. 创建（Create）

```javascript
{
  url: "/mocks/web/[module]/create",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const newItem = {
      id: Date.now(),
      ...reqBody,
      createTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      updateTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    };
    ITEMS.push(newItem);
    return createMockResponse(newItem);
  },
}
```

### 4. 更新（Update）

```javascript
{
  url: "/mocks/web/[module]/update",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const index = ITEMS.findIndex(item => item.id === reqBody.id);
    if (index !== -1) {
      ITEMS[index] = {
        ...ITEMS[index],
        ...reqBody,
        updateTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      };
      return createMockResponse(ITEMS[index]);
    }
    return createMockResponse(null, "数据不存在");
  },
}
```

### 5. 删除（Delete）

```javascript
// 单个删除
{
  url: "/mocks/web/[module]/delete",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const index = ITEMS.findIndex(item => item.id === reqBody.id);
    if (index !== -1) {
      ITEMS.splice(index, 1);
      return createMockResponse(true);
    }
    return createMockResponse(false, "数据不存在");
  },
}

// 正则匹配删除
{
  url: /\/mocks\/web\/[module]\/delete\/([^/?]+)(?:\?.*)?$/,
  method: "delete",
  response: ({ url }) => {
    const match = String(url).match(/delete\/([^/?]+)(?:\.*)?$/);
    const id = match?.[1];
    const index = ITEMS.findIndex(item => item.id === id);
    if (index !== -1) {
      ITEMS.splice(index, 1);
      return createMockResponse(true);
    }
    return createMockResponse(false, "数据不存在");
  },
}
```

### 6. 导出（Export）

```javascript
{
  url: "/mocks/web/[module]/export",
  method: "post",
  response: () => {
    return createMockResponse(true, "导出成功");
  },
}
```

### 7. 下拉选项（Options）

```javascript
{
  url: "/mocks/web/[module]/statusOptions",
  method: "get",
  response: () => {
    return createMockResponse([
      { code: "PENDING", name: "待处理" },
      { code: "APPROVED", name: "已通过" },
      { code: "REJECTED", name: "已拒绝" },
    ]);
  },
}
```

## 树形结构模式

### 构建树形数据

```javascript
function buildTree(data, parentId = "0") {
  return data
    .filter(item => item.parentId === parentId)
    .map(item => ({
      ...item,
      children: buildTree(data, item.id),
    }));
}
```

### 扁平化树形数据

```javascript
function flattenTree(tree) {
  const result = [];
  function traverse(node) {
    result.push(node);
    if (node.children && node.children.length > 0) {
      node.children.forEach(child => traverse(child));
    }
  }
  tree.forEach(node => traverse(node));
  return result;
}
```

## 状态流转模式

```javascript
const STATUS_FLOW = {
  "DRAFT": ["SUBMITTED", "CANCELLED"],
  "SUBMITTED": ["APPROVED", "REJECTED"],
  "APPROVED": [],
  "REJECTED": ["SUBMITTED"],
  "CANCELLED": [],
};

function canTransition(fromStatus, toStatus) {
  return STATUS_FLOW[fromStatus]?.includes(toStatus) || false;
}
```

## 批量操作模式

### 批量创建

```javascript
{
  url: "/mocks/web/[module]/batchCreate",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const items = Array.isArray(reqBody.items) ? reqBody.items : [reqBody];
    
    const results = items.map(item => ({
      ...item,
      id: Date.now() + Math.random(),
      createTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    }));
    
    ITEMS.push(...results);
    return createMockResponse(results);
  },
}
```

### 批量删除

```javascript
{
  url: "/mocks/web/[module]/batchDelete",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    const ids = reqBody.ids || [];
    
    const deletedCount = ids.reduce((count, id) => {
      const index = ITEMS.findIndex(item => item.id === id);
      if (index !== -1) {
        ITEMS.splice(index, 1);
        return count + 1;
      }
      return count;
    }, 0);
    
    return createMockResponse({ deletedCount });
  },
}
```

## 关联查询模式

### 主子表查询

```javascript
const MASTER_STORE = [];
const DETAIL_STORE = new Map();

// 主表
{
  url: "/mocks/web/[module]/masterList",
  method: "post",
  response: ({ body }) => {
    const reqBody = parseRequestBody(body);
    return createMockResponse({
      list: paginateRows(MASTER_STORE, reqBody.current, reqBody.size),
      count: MASTER_STORE.length,
    });
  },
}

// 子表
{
  url: /\/mocks\/web\/[module]\/detailList\/([^/?]+)(?:\?.*)?$/,
  method: "get",
  response: ({ url }) => {
    const match = String(url).match(/detailList\/([^/?]+)(?:\?.*)?$/);
    const masterId = match?.[1];
    return createMockResponse(DETAIL_STORE.get(String(masterId)) || []);
  },
}
```

## 数据验证模式

### 必填字段验证

```javascript
function validateRequired(data, requiredFields) {
  const missing = requiredFields.filter(field => !data[field]);
  if (missing.length > 0) {
    return {
      valid: false,
      message: `缺少必填字段: ${missing.join(", ")}`,
    };
  }
  return { valid: true };
}
```

### 格式验证

```javascript
function validateFormat(data) {
  const errors = [];
  
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("邮箱格式不正确");
  }
  
  if (data.phone && !/^1[3-9]\d{9}$/.test(data.phone)) {
    errors.push("手机号格式不正确");
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}
```

## 性能优化模式

### 虚拟滚动数据

```javascript
function generateVirtualScrollData(total = 10000) {
  return Array.from({ length: total }, (_, index) => ({
    id: index + 1,
    index,
    data: `Item ${index + 1}`,
  }));
}
```

### 大数据分页

```javascript
function largeDataPagination(data, current, size) {
  // 使用 Set 提高去重性能
  const seen = new Set();
  const uniqueData = data.filter(item => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
  
  const start = (current - 1) * size;
  return {
    list: uniqueData.slice(start, start + size),
    count: uniqueData.length,
    totalPages: Math.ceil(uniqueData.length / size),
  };
}
```

## 错误模拟模式

```javascript
function createErrorResponse(code, message) {
  return {
    code: String(code),
    message,
    traceId: `mock-error-${Date.now()}`,
    possibleReason: "请检查请求参数",
    suggestMeasure: "请联系管理员",
    data: null,
    success: false,
  };
}

// 使用示例
{
  url: "/mocks/web/[module]/error",
  method: "post",
  response: () => {
    return createErrorResponse("500", "服务器内部错误");
  },
}
```
