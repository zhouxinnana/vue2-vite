# 计划：提交接口字段更新（按顺序执行）

## 修改顺序
1. Mock 数据 → 2. 接口文档 → 3. 页面映射

## 字段变更对照表

### 主表字段
| 字段 | 变更 | 说明 |
|------|------|------|
| `testEquipmentCode` | **新增** | 设备编码 |
| `comparisonLabCode` | **新增** | 实验室编码 |

### 子表字段
| 原字段 | 新字段 | 说明 |
|--------|--------|------|
| `minValue` | `minVal` | 最小值 |
| `maxValue` | `maxVal` | 最大值 |
| `upperDeviation` | `upNum` | 上偏差 |
| `lowerDeviation` | `lowNum` | 下偏差 |
| `tolerance` | **删除** | 公差 |

---

## Step 1: 修改 Mock 数据

### 1.1 修改 `createDetailSeedRows` 函数
文件：`src/mocks/compositionTolerance.js`

```javascript
function createDetailSeedRows(row) {
  return PROJECT_ITEM_OPTIONS.slice(0, 4).map((item, index) => ({
    id: Number(row.id) * 100 + index + 1,
    itemCode: item.code,
    itemName: item.name,
    minVal: "",
    maxVal: "",
    upNum: "",
    lowNum: "",
  }));
}
```

### 1.2 修改 `updateDetailRowsFromPayload` 函数
```javascript
function updateDetailRowsFromPayload(rowId, payload = {}) {
  if (!Array.isArray(payload.item)) return;

  const detailRows = payload.item.map((item, index) => ({
    id: Number(rowId) * 100 + index + 1,
    itemCode: item.itemCode || "",
    itemName: item.itemName || "",
    minVal: item.minVal !== undefined ? item.minVal : "",
    maxVal: item.maxVal !== undefined ? item.maxVal : "",
    upNum: item.upNum !== undefined ? item.upNum : "",
    lowNum: item.lowNum !== undefined ? item.lowNum : "",
  }));

  DETAIL_STORE.set(String(rowId), detailRows);
}
```

---

## Step 2: 更新接口文档

文件：`doc/质量控制管理/成分允许偏差/成分允许偏差.md`

### 2.1 修改提交接口参数表
```markdown
| 参数名              | 类型      | 必填 | 描述    |
| :--------------- | :------ | :- | :---- |
| id               | Integer | 否  | 主键ID  |
| code             | String  | 否  | 编码    |
| materialCode     | String  | 否  | 物料编码  |
| materialName     | String  | 否  | 物料名称  |
| comparisonMethod | String  | 否  | 比对方法  |
| testEquipment    | String  | 否  | 测试设备  |
| testEquipmentCode | String | 否  | 设备编码  |
| comparisonLab    | String  | 否  | 比对实验室 |
| comparisonLabCode | String | 否  | 实验室编码 |
| remark           | String  | 否  | 备注    |
| item             | Array   | 否  | 子项列表  |
| item.itemCode    | String  | 否  | 子项编码  |
| item.itemName    | String  | 否  | 子项名称  |
| item.minVal      | Number  | 否  | 最小值   |
| item.maxVal      | Number  | 否  | 最大值   |
| item.upNum       | Number  | 否  | 上偏差   |
| item.lowNum      | Number  | 否  | 下偏差   |
```

### 2.2 修改偏差维护信息查询响应
```json
{
  "data": [
    {
      "id": 0,
      "itemCode": "string",
      "itemName": "string",
      "minVal": 0,
      "maxVal": 0,
      "upNum": 0,
      "lowNum": 0
    }
  ]
}
```

---

## Step 3: 修改页面映射

### 3.1 修改 Dlg.vue 字段名

#### 3.1.1 data 中的 detailRows 初始值
```javascript
detailRows: [createEmptyDetailRow()],
```

#### 3.1.2 createEmptyDetailRow 函数 (cfg.js)
```javascript
export function createEmptyDetailRow(seed = {}) {
  return {
    itemCode: seed.itemCode || "",
    itemName: seed.itemName || "",
    minValue: seed.minValue || seed.minVal || "",
    maxValue: seed.maxValue || seed.maxVal || "",
    upNum: seed.upNum || "",
    lowNum: seed.lowNum || "",
  };
}
```

#### 3.1.3 normalizeDetailRow 方法
```javascript
normalizeDetailRow(row = {}, index = 0) {
  return this.createDetailRow({
    ...clonePlain(row),
    __rowKey: row.id ? `detail-row-${row.id}` : `detail-row-${index + 1}`,
  });
},
```

#### 3.1.4 buildSavePayload 方法
```javascript
const detailRows = this.detailRows.map((row) => ({
  itemCode: row.itemCode,
  itemName: row.itemName,
  minVal: row.minValue || row.minVal,
  maxVal: row.maxValue || row.maxVal,
  upNum: row.upNum,
  lowNum: row.lowNum,
}));
```

#### 3.1.5 新增主表字段
```javascript
const basePayload = {
  ...clonePlain(this.form),
  materialName,
  comparisonMethod: comparisonMethods,
  testEquipment: equipmentText,
  testEquipmentCode: equipmentValues.join(","),
  comparisonLabCode: labValues.join(","),
  item: detailRows,
};
```

#### 3.1.6 验证方法 update
```javascript
if (!row.itemCode) {
  this.$message.warning(`${rowLabel}请选择检验项目`);
  return false;
}
if (row.minValue === "" || row.minValue === null || row.minValue === undefined) {
  this.$message.warning(`${rowLabel}请确认最小值`);
  return false;
}
if (row.maxValue === "" || row.maxValue === null || row.maxValue === undefined) {
  this.$message.warning(`${rowLabel}请确认最大值`);
  return false;
}
if (row.upNum === "" || row.upNum === null || row.upNum === undefined) {
  this.$message.warning(`${rowLabel}请填写上偏差`);
  return false;
}
if (row.lowNum === "" || row.lowNum === null || row.lowNum === undefined) {
  this.$message.warning(`${rowLabel}请填写下偏差`);
  return false;
}
```

#### 3.1.7 表格列名更新 (cfg.js)
```javascript
{
  fieldEnName: "upNum",
  fieldName: "上偏差",
  ...
},
{
  fieldEnName: "lowNum",
  fieldName: "下偏差",
  ...
},
```

---

## 验证清单
- [ ] Mock 数据字段正确
- [ ] 接口文档字段正确
- [ ] 页面提交字段与接口一致
- [ ] 页面显示字段正确
