# 实验室字典数据集成规范

## Why
将实验室数据从 API 调用改为从 Pinia 字典存储获取，实现数据统一管理。需要：
1. 在 `web/dictConfig/getAllDict` Mock 数据中添加实验室字典
2. 修改 `Dlg.vue` 从字典 store 获取实验室选项

## What Changes

### Mock 数据修改
- 在 `dictConfig.js` 的 `DICT_SOURCE` 中添加 `LAB` 字典
- 包含两个实验室：`100000000000144304` (一钢光谱实验室)、`100000000000144002` (二钢光谱实验室)

### 组件修改
- 修改 `Dlg.vue` 中的 `loadSelectOptions` 方法
- 从 Pinia 的 `useDictStore` 获取实验室字典选项
- 移除对 `labOptionsApi` 的依赖

## Impact

### Affected Files
- `src/mocks/dictConfig.js` - 添加实验室字典 Mock 数据
- `src/views/qualityControlManagement/compdev/Dlg.vue` - 从字典获取实验室选项

### 字典数据结构
```javascript
LAB: [
  { value: "100000000000144304", label: "一钢光谱实验室" },
  { value: "100000000000144002", label: "二钢光谱实验室" }
]
```

## Requirements

### Requirement: 实验室字典 Mock 数据
系统 SHALL 提供实验室字典数据，包含一钢和二钢光谱实验室

#### Scenario: 获取所有字典
- **WHEN** 调用 `/web/dictConfig/getAllDict` 接口
- **THEN** 返回包含 `LAB` 字典的完整字典列表
- **AND** `LAB` 字典包含两个实验室配置项

### Requirement: 组件获取实验室选项
系统 SHALL 提供从字典获取实验室选项的功能

#### Scenario: 加载实验室选项
- **WHEN** `loadSelectOptions` 方法执行时
- **THEN** 从 `useDictStore` 的 `getDictOptions('LAB', true)` 获取实验室选项
- **AND** 将选项赋值给 `laboratoryOptions`
