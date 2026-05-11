---
name: "mock-data-generator"
description: "Generates mock data for API testing and development. Invoke when user needs mock data for APIs, wants to test frontend without backend, or asks for mock API setup."
---

# Mock Data Generator

This skill generates mock data following the project's established patterns for API testing and frontend development without backend dependencies.

## When to Use

**Invoke this skill when:**
- User needs mock data for testing APIs
- User wants to develop frontend without backend dependency
- User asks to set up mock data for a new module
- User needs test data for UI development
- User wants to extend existing mock data

## Project Mock Data Structure

### Directory Pattern
```
src/
  mocks/
    ├── delay.js              # Mock delay utility
    ├── [moduleName].js       # Mock data and API handlers
    └── ...
  api/
    └── [moduleName]/
        └── [moduleName].js   # API functions with mock path resolution
```

### Mock Data File Structure

```javascript
// 1. Import dependencies
import dayjs from "dayjs";
import { withMockDelay } from "./delay";
import { helperFunction } from "@/constants/[module]";

// 2. Define base time and mock data
const BASE_TIME = dayjs("2026-05-06T08:00:00");
const MOCK_DATA_STORE = [...];

// 3. Create response wrapper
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

// 4. Helper functions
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

function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

// 5. Mock API definitions
const mock = [
  {
    url: "/mocks/web/[module]/list",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      // Process and return mock data
      return createMockResponse({
        list: paginateRows(filtered, reqBody.current, reqBody.size),
        count: filtered.length,
      });
    },
  },
  // More mock endpoints...
];

// 6. Export with delay wrapper
export default withMockDelay(mock);
```

## API File Structure

```javascript
// src/api/[module]/[module].js
import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
const BASE_PATH = "/web/[module]";

function resolvePath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

// API functions
export function listApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/list`), data);
}

export function detailApi(id) {
  return http.get(resolvePath(`${BASE_PATH}/detail/${id}`));
}

export function createApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/create`), data);
}

export function updateApi(data) {
  return http.put(resolvePath(`${BASE_PATH}/update`), data);
}

export function deleteApi(id) {
  return http.delete(resolvePath(`${BASE_PATH}/delete/${id}`));
}

export default {
  listApi,
  detailApi,
  createApi,
  updateApi,
  deleteApi,
};
```

## Mock Data Generation Guidelines

### 1. Data Types

**Strings:**
```javascript
const names = ["张三", "李四", "王五", "赵六"];
const codes = ["CODE-001", "CODE-002", "CODE-003"];
const statuses = ["待审核", "已通过", "已拒绝"];
```

**Numbers:**
```javascript
const quantities = [10, 20, 30, 50, 100];
const prices = [99.99, 199.99, 299.99];
```

**Dates:**
```javascript
const BASE_TIME = dayjs("2026-05-06T08:00:00");
const times = Array.from({ length: 10 }, (_, i) => 
  BASE_TIME.add(i, "hour").format("YYYY-MM-DD HH:mm:ss")
);
```

**IDs:**
```javascript
const ids = Array.from({ length: 100 }, (_, i) => 
  String(100000000000000 + i)
);
```

### 2. Pagination Response

```javascript
function createPaginatedResponse(list, current, size) {
  return {
    list: list.slice((current - 1) * size, current * size),
    count: list.length,
    current,
    size,
  };
}
```

### 3. CRUD Operations

**List with Filters:**
```javascript
function filterItems(payload = {}) {
  return ITEMS.filter((item) => {
    if (payload.name && !item.name.includes(payload.name)) return false;
    if (payload.status && item.status !== payload.status) return false;
    return true;
  });
}
```

**Create/Update:**
```javascript
function saveItem(payload) {
  const item = {
    id: payload.id || Date.now(),
    ...payload,
    createTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
  };
  // Update or insert logic
  return item;
}
```

**Delete:**
```javascript
function removeItem(id) {
  const index = ITEMS.findIndex(item => item.id === id);
  if (index !== -1) {
    ITEMS.splice(index, 1);
  }
}
```

### 4. Regex URL Matching

```javascript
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

## Usage Examples

### Example 1: Generate Mock for New Module

**Input:** User wants mock data for "用户管理" (User Management) module

**Process:**
1. Analyze required fields
2. Create mock data with realistic values
3. Implement CRUD endpoints
4. Follow project patterns

**Output:** Complete mock file in `src/mocks/userManagement.js`

### Example 2: Extend Existing Mock

**Input:** User wants to add "导出" (Export) functionality

**Process:**
1. Find existing mock file
2. Add export endpoint
3. Return mock file download response

**Output:** Updated mock file with export endpoint

### Example 3: Generate Test Data

**Input:** User needs 50 test records for pagination testing

**Process:**
1. Create base data structure
2. Generate 50 mock records
3. Implement pagination logic
4. Test with different page sizes

**Output:** Mock data with proper pagination support

## Best Practices

1. **Use realistic data**: Generate data that looks production-ready
2. **Follow naming conventions**: Match project's naming patterns
3. **Include timestamps**: Add create/update time fields
4. **Support filtering**: Implement search and filter logic
5. **Handle edge cases**: Return empty arrays, null values appropriately
6. **Add delays**: Use `withMockDelay` for realistic testing
7. **Support environment**: Respect `VITE_USE_MOCK` environment variable
8. **Document well**: Add Chinese comments for business context

## Common Patterns

### Tree Structure Data
```javascript
function buildTree(data) {
  const map = new Map();
  data.forEach(item => map.set(item.id, { ...item, children: [] }));
  const roots = [];
  data.forEach(item => {
    if (item.parentId === "0") {
      roots.push(map.get(item.id));
    } else {
      const parent = map.get(item.parentId);
      if (parent) parent.children.push(map.get(item.id));
    }
  });
  return roots;
}
```

### Status Flow
```javascript
const STATUS_FLOW = {
  "待提交": ["已提交"],
  "已提交": ["已通过", "已拒绝"],
  "已通过": [],
  "已拒绝": ["已提交"],
};
```

### Reference Patterns
For detailed examples, see:
- `src/mocks/compositionTolerance.js` - Complex CRUD with tree data
- `src/mocks/dailyTasks.js` - List with multiple filters
- `src/mocks/userManagement.js` - User management patterns
