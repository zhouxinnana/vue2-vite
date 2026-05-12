# 计划：补全 inspection 接口的 Mock 数据

## 任务目标
在 `src/mocks/compositionTolerance.js` 中为 `/web/tolerance/inspection` 接口添加 Mock 数据处理。

## 修改文件
- `src/mocks/compositionTolerance.js`

## API 接口信息
- **URL**: `GET /web/tolerance/inspection`
- **参数**: 无
- **返回字段**:
  - `projectCode` - 项目编码
  - `projectName` - 项目名称
  - `type` - 类型
  - `demoName` - 演示名称

## 实施步骤

### Step 1: 添加 Mock 数据常量
在 `LAB_OPTIONS` 附近添加化验项目数据：
```javascript
const INSPECTION_OPTIONS = [
  { projectCode: "C", projectName: "碳含量", type: 1, demoName: "碳检测" },
  { projectCode: "SI", projectName: "硅含量", type: 1, demoName: "硅检测" },
  { projectCode: "MN", projectName: "锰含量", type: 1, demoName: "锰检测" },
  { projectCode: "P", projectName: "磷含量", type: 1, demoName: "磷检测" },
  { projectCode: "S", projectName: "硫含量", type: 1, demoName: "硫检测" },
];
```

### Step 2: 添加 Mock 接口处理
在 `mock` 数组中添加 `/mocks/web/tolerance/inspection` 的处理：
```javascript
{
  url: "/mocks/web/tolerance/inspection",
  method: "get",
  response: () => createMockResponse(cloneJson(INSPECTION_OPTIONS)),
},
```

## 预期结果
- Mock 服务器能够正确响应 `/web/tolerance/inspection` 请求
- 返回符合 API 文档定义的化验项目列表
