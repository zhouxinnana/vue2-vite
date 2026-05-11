# Tasks - 成分允许偏差 API 补全与字段映射

## 任务清单

- [x] Task 1: 更新 API 文件 - 在 `compositionTolerance.js` 中添加设备查询接口和化验项目查询接口
  - 新增 `equipmentOptionsApi(treeId)` 函数
  - 新增 `inspectionOptionsApi()` 函数
  - 更新 default 导出

- [x] Task 2: 修改 Dlg.vue 字段映射 - 设备选项
  - 修改 `loadSelectOptions` 方法，传递实验室ID参数
  - 修改设备选项的字段映射为 `id`/`truthEquipment`

- [x] Task 3: 修改 Dlg.vue 字段映射 - 化验项目选项
  - 修改项目选项的字段映射为 `projectCode`/`projectName`
  - 修改 `handleProjectChange` 方法中的字段处理

- [ ] Task 4: 验证代码构建 - 确保 ESLint 检查通过
  - 运行 `pnpm run lint` 检查代码规范
  - 修复任何 lint 错误

## 任务依赖关系

- Task 2, 3 依赖 Task 1
- Task 4 在 Task 1, 2, 3 完成后执行
