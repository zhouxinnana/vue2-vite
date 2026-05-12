# API 模式与最佳实践

本参考文档详细说明了项目中使用的 API 设计和实现模式。

## 1. 基础 API 模块结构

### 标准模块模板

```javascript
// src/api/{domain}/{module}.js
import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
const BASE_PATH = "/web/{module}";

function resolveModulePath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

// ============ 主表接口 ============

/**
 * 列表查询
 * @param {Object} data - 查询参数 { current, size, payload }
 */
export function getListApi(data) {
  return http.post(resolveModulePath(`${BASE_PATH}/getList`), data);
}

/**
 * 详情查询
 * @param {String|Number} id - 主键ID
 */
export function getDetailApi(id) {
  return http.get(resolveModulePath(`${BASE_PATH}/getItem/${id}`));
}

/**
 * 保存（新增/编辑）
 * @param {Object} data - 表单数据
 */
export function saveApi(data) {
  return http.post(resolveModulePath(`${BASE_PATH}/save`), data);
}

/**
 * 删除
 * @param {String|Number} id - 主键ID
 */
export function delApi(id) {
  return http.delete(resolveModulePath(`${BASE_PATH}/delete/${id}`));
}

// ============ 辅助接口 ============

/**
 * 导出
 */
export function exportApi(data) {
  return http.post(resolveModulePath(`${BASE_PATH}/export`), data);
}

/**
 * 下拉选项
 */
export function optionsApi() {
  return http.get(resolveModulePath(`${BASE_PATH}/options`));
}

/**
 * 树形数据
 */
export function treeApi() {
  return http.get(resolveModulePath(`${BASE_PATH}/tree`));
}

// 默认导出
export default {
  getListApi,
  getDetailApi,
  saveApi,
  delApi,
  exportApi,
  optionsApi,
  treeApi,
};
```

## 2. 复杂模块结构

### 嵌套子功能模式

适用于业务复杂、接口众多的模块（如 `fnalProductInspection/physics`）：

```
src/api/inspectWorkSetting/fnalProductInspection/physics/
├── createSample.js      # 制样相关接口
├── pendingSamples.js   # 待接样接口
├── inspectionWork.js   # 检验作业接口
├── inspectionReview.js # 审核接口
├── inspectionQuery.js  # 查询接口
└── shiftHandover.js    # 交接班接口
```

### 多表关联模式

```javascript
// src/api/{module}/{subfeature}.js
import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveSubfeaturePath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

// 主表查询
export function getMainTableListApi(data) {
  return http.post(resolveSubfeaturePath(`/web/{module}/mainTable/list`), data);
}

// 子表查询
export function getSubTableListApi(mainId, params) {
  return http.get(resolveSubfeaturePath(`/web/{module}/subTable/list/${mainId}`), params);
}

// 子表操作
export function updateSubTableApi(data) {
  return http.post(resolveSubfeaturePath(`/web/{module}/subTable/update`), data);
}

export default {
  getMainTableListApi,
  getSubTableListApi,
  updateSubTableApi,
};
```

## 3. 特殊业务处理模式

### rollType 参数处理

在成品检验模块中，`rollType` 是一个关键的路由参数：

```javascript
function resolveRollType(data, fallback = "0") {
  // 从数组中提取
  if (Array.isArray(data) && data.length && typeof data[0] === "object") {
    return String(data[0].rollType ?? data[0].rollingType ?? fallback);
  }
  // 从分页结果中提取
  if (Array.isArray(data?.list) && data.list.length) {
    return String(data.list[0].rollType ?? data.list[0].rollingType ?? fallback);
  }
  // 从对象属性中提取
  return String(
    data?.rollType ?? data?.payload?.rollType ?? data?.rollingType ?? fallback
  );
}

// 使用示例
export function batchOperationApi(data, rollType = "0") {
  const resolvedRollType = resolveRollType(data, rollType);
  return http.post(
    resolvePath(`/web/module/${resolvedRollType}`),
    data
  );
}
```

### ID 规范化处理

```javascript
function normalizeIds(data) {
  // 直接传入数组
  if (Array.isArray(data)) {
    return data.map(item => (item && typeof item === "object" ? item.id : item));
  }
  // 从对象中提取 ID 列表
  if (Array.isArray(data?.idList)) return data.idList;
  if (Array.isArray(data?.ids)) return data.ids;
  if (Array.isArray(data?.sampleIds)) return data.sampleIds;
  return [];
}

// 使用示例
export function batchReturnApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/batchReturn`), normalizeIds(data));
}

export function batchCompleteApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/batchComplete`), normalizeIds(data));
}
```

## 4. API 命名规范

### 函数命名规则

| 类型 | 命名模式 | 示例 |
|------|---------|------|
| 列表查询 | `get{Feature}ListApi` | `getUserListApi` |
| 详情查询 | `get{Feature}DetailApi` 或 `get{Feature}ItemApi` | `getUserDetailApi` |
| 统计数量 | `get{Feature}CountApi` | `getPendingCountApi` |
| 保存 | `save{Feature}Api` 或 `saveApi` | `saveUserApi` |
| 新增 | `add{Feature}Api` | `addUserApi` |
| 更新 | `update{Feature}Api` | `updateUserApi` |
| 删除 | `del{Feature}Api` 或 `delete{Feature}Api` | `delUserApi` |
| 批量操作 | `batch{Action}{Feature}Api` | `batchReturnSampleApi` |
| 下拉选项 | `{feature}OptionsApi` | `statusOptionsApi` |
| 树形数据 | `get{Feature}TreeApi` | `getMaterialTreeApi` |
| 导出 | `export{Feature}Api` | `exportUserApi` |
| 导入 | `import{Feature}Api` | `importUserApi` |

### 路径命名规则

- 基础路径：`/web/{domain}/{module}`
- 列表：`/getList` 或 `/list`
- 详情：`/getItem/{id}` 或 `/detail/{id}`
- 保存：`/save`
- 删除：`/delete/{id}`
- 批量：`/batch{Action}`
- 导出：`/export`
- 辅助查询：`/{feature}Options`、`/tree`、`/count`

## 5. 请求参数规范化

### 分页查询参数

```javascript
// 标准分页结构
{
  current: 1,      // 当前页
  size: 15,        // 每页条数
  payload: {       // 业务查询条件
    name: "",
    status: "",
    dateRange: []
  }
}

// 封装分页查询
function makePagerQuery(payload, current = 1, size = 15) {
  return {
    current,
    size,
    payload: payload || {}
  };
}

// 使用
const queryParams = makePagerQuery(searchForm.value, pagination.current, pagination.size);
```

### 响应数据规范化

```javascript
// 标准响应结构
{
  code: "200",
  message: "success",
  traceId: "xxx",
  possibleReason: null,
  suggestMeasure: null,
  data: {
    list: [],      // 数据列表
    count: 100,   // 总记录数
    total: 100    // 可能有的另一个计数字段
  },
  success: true
}
```

## 6. 错误处理模式

### 封装错误提示调用

```javascript
import { callWithErrorMsg } from "@/utils/httpHandling";

export default {
  methods: {
    async fetchList() {
      const params = this.makePagerQuery(this.searchForm);
      const res = await callWithErrorMsg(this.getListApi(params));
      
      if (res) {
        this.tableData = res.list;
        this.pagination.total = res.count;
      }
    },
    
    async handleDelete(row) {
      const confirmed = await this.$confirm('确定删除该记录？', '提示');
      if (confirmed) {
        const res = await callWithErrorMsg(this.delApi(row.id));
        if (res) {
          this.$message.success('删除成功');
          this.fetchList();
        }
      }
    }
  }
};
```

### 异步请求取消模式

防止快速切换导致的旧请求覆盖新请求：

```javascript
data() {
  return {
    requestId: 0,  // 请求ID计数器
  };
},

methods: {
  async fetchList() {
    // 生成新的请求ID
    const requestId = ++this.requestId;
    
    const res = await this.getListApi(params);
    
    // 检查是否是最新请求
    if (requestId !== this.requestId) {
      return; // 忽略过期响应
    }
    
    // 处理响应
    this.tableData = res.list;
  }
}
```

## 7. 条件请求处理

### 可选参数处理

```javascript
export function getListApi(data) {
  // 过滤空值
  const cleanData = {
    current: data.current,
    size: data.size,
    payload: {}
  };
  
  // 过滤 payload 中的空值
  Object.keys(data.payload || {}).forEach(key => {
    const value = data.payload[key];
    if (value !== '' && value !== null && value !== undefined) {
      cleanData.payload[key] = value;
    }
  });
  
  return http.post(resolvePath(`${BASE_PATH}/getList`), cleanData);
}
```

### 动态路径参数

```javascript
export function getDetailByCodeApi(code) {
  // 编码特殊字符
  const encodedCode = encodeURIComponent(code);
  return http.get(resolvePath(`${BASE_PATH}/getItem/code/${encodedCode}`));
}

export function getDetailByTypeApi(type, id) {
  return http.get(resolvePath(`${BASE_PATH}/${type}/detail/${id}`));
}
```

## 8. 文件上传下载

### 文件上传

```javascript
export function uploadFileApi(formData) {
  return http.post(resolvePath(`${BASE_PATH}/upload`), formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}
```

### 文件导出

```javascript
export function exportApi(data) {
  return http.post(resolvePath(`${BASE_PATH}/export`), data, {
    responseType: 'blob'
  });
}

// 页面调用
async handleExport() {
  const res = await exportApi(this.searchForm);
  const blob = new Blob([res], { type: 'application/vnd.ms-excel' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '导出文件.xlsx';
  link.click();
  window.URL.revokeObjectURL(url);
}
```

## 9. 现有参考实现

### 简单模块参考
- `src/api/qualityControlManagement/compositionTolerance.js` - 成分允许偏差模块

### 复杂模块参考
- `src/api/inspectWorkSetting/fnalProductInspection/physics/createSample.js` - 成品制样
- `src/api/inspectWorkSetting/fnalProductInspection/physics/inspectionWork.js` - 检验作业

### 辅助工具函数
- `src/utils/httpHandling.js` - HTTP 调用封装
- `src/utils/helpers.js` - 通用辅助函数
