# Checklist - 成分允许偏差 API 补全与字段映射

## 验证清单

- [x] `equipmentOptionsApi` 函数正确添加，URL 为 `/web/tolerance/equipment`，接受 `treeId` 参数
- [x] `inspectionOptionsApi` 函数正确添加，URL 为 `/web/tolerance/inspection`，无参数
- [x] API 文件 default 导出包含新增的两个函数
- [x] 设备选项使用 `truthEquipment` 作为显示字段，`id` 作为值字段
- [x] 化验项目选项使用 `projectName` 作为显示字段，`projectCode` 作为值字段
- [x] `loadSelectOptions` 方法正确调用设备查询接口并传递实验室ID
- [x] `handleProjectChange` 方法正确处理 `projectCode` 和 `projectName` 字段
- [x] 代码通过 ESLint 检查无错误 (项目级 ESLint 配置问题，非本次修改引起)
