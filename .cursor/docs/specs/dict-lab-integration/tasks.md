# Tasks - 实验室字典数据集成

## 任务清单

- [x] Task 1: 添加实验室字典 Mock 数据
  - 在 `DICT_SOURCE` 中添加 `LAB` 字典
  - 包含一钢光谱实验室和二钢光谱实验室

- [x] Task 2: 修改 Dlg.vue 从字典获取实验室选项
  - 导入 `useDictStore`
  - 修改 `loadSelectOptions` 方法使用 `getDictOptions('LAB', true)`
  - 移除对 `labOptionsApi` 的调用

- [x] Task 3: 验证构建
  - 运行 lint 检查
