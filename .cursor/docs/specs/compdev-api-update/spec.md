# 成分允许偏差 API 补全与字段映射规范

## Why
用户在 API 文档中新增了"查询设备接口"和"化验项目查询接口"，需要：
1. 在 `compositionTolerance.js` API 文件中补全这两个接口
2. 修改 `Dlg.vue` 中相关元素使用的字段，使其与后端接口返回的字段一致

## What Changes

### API 层修改
- 新增设备查询接口 `equipmentOptionsApi(treeId)` - GET 请求，支持根据实验室ID查询设备
- 新增化验项目查询接口 `inspectionOptionsApi()` - GET 请求，查询所有检验项目

### 组件层修改
- `Dlg.vue` 中设备下拉框字段映射：从 `equipmentCode/equipmentName` 改为 `id/truthEquipment`
- `Dlg.vue` 中化验项目下拉框字段映射：从 `itemCode/itemName` 改为 `projectCode/projectName`

## Impact

### Affected Files
- `src/api/qualityControlManagement/compositionTolerance.js` - 新增 API 函数
- `src/views/qualityControlManagement/compositionTolerance/CompositionToleranceDialog.vue` - 修改字段映射
- `src/views/qualityControlManagement/compositionTolerance/cfg.js` - 可能需要调整配置

### API 接口详情

#### 设备查询接口
- **URL**: `GET /web/tolerance/equipment`
- **参数**: `treeId` (integer, query, 必填) - 实验室ID
- **返回字段**:
  - `id` - 设备唯一ID
  - `equipmentTreeId` - 设备树ID
  - `equipmentTreeCode` - 设备树编码
  - `truthEquipment` - 真实设备名称 (用于下拉显示)
  - `status` - 状态
  - `deviceId` - 设备ID
  - `equipmentCode` - 设备编码
  - `equipmentName` - 设备名称

#### 化验项目查询接口
- **URL**: `GET /web/tolerance/inspection`
- **参数**: 无
- **返回字段**:
  - `projectCode` - 项目编码
  - `projectName` - 项目名称
  - `type` - 类型
  - `demoName` - 演示名称

## Requirements

### Requirement: 设备查询接口
系统 SHALL 提供根据实验室ID查询设备列表的功能

#### Scenario: 查询设备列表
- **WHEN** 用户选择实验室后
- **THEN** 系统调用 `equipmentOptionsApi(treeId)` 查询该实验室下的设备
- **AND** 设备下拉选项显示 `truthEquipment` 字段作为标签
- **AND** 选中值存储为 `id` 字段

### Requirement: 化验项目查询接口
系统 SHALL 提供查询所有检验项目的功能

#### Scenario: 查询检验项目列表
- **WHEN** 对话框打开时
- **THEN** 系统调用 `inspectionOptionsApi()` 查询所有检验项目
- **AND** 项目下拉选项显示 `projectName` 字段作为标签
- **AND** 选中值存储为 `projectCode` 字段

## MODIFIED Requirements

### Requirement: 设备选项数据映射
- `normalizeOptions` 函数需要正确映射设备字段
- 显示字段: `truthEquipment` (原: `equipmentName`)
- 值字段: `id` (原: `deviceId`)

### Requirement: 项目选项数据映射
- 显示字段: `projectName` (原: `itemName`)
- 值字段: `projectCode` (原: `itemCode`)
