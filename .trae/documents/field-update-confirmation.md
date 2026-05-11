# 计划：接口文档更新确认

## 当前状态

接口文档已包含以下更新字段：

### 主表字段

| 参数名               | 类型     | 描述    |
| ----------------- | ------ | ----- |
| testEquipment     | String | 测试设备  |
| testEquipmentCode | String | 设备编码  |
| comparisonLab     | String | 比对实验室 |
| comparisonLabCode | String | 实验室编码 |

### 子项字段

| 参数名           | 类型     | 描述   |
| ------------- | ------ | ---- |
| item.itemCode | String | 子项编码 |
| item.itemName | String | 子项名称 |
| item.minValue | Number | 最小值  |
| item.maxValue | Number | 最大值  |
| item.upNum    | Number | 上偏差  |
| item.lowNum   | Number | 下偏差  |

### 偏差维护信息查询响应

```json
{
  "data": [
    {
      "id": 0,
      "itemCode": "string",
      "itemName": "string",
      "minValue": 0,
      "maxValue": 0,
      "upNum": 0,
      "lowNum": 0
    }
  ]
}
```

## 验证清单

* [x] 主表字段 `testEquipmentCode`、`comparisonLabCode` 已添加

* [x] 子表字段 `upNum`、`lowNum` 已添加

* [x] 子表字段 `minValue`、`maxValue` 已确认

* [x] 响应示例已更新

