# 辅材耐材和备品备件动态列对齐实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 让辅材耐材、备品备件列表页和大宗原料、中间产品一样，基于接口返回的 `sampleVOList/projectVOList` 渲染动态小样/检验项目列。

**架构：** 复用 `src/views/trackingOfTestResults/comprehensiveQuery/index.vue` 中现有 `normalizeSampleProjectListData()` 和 `updateColumnsWithSampleProjects()` 数据流，不新建动态列系统。辅材耐材、备品备件只扩展物料类型判断、动态列插入点和静态“成分”兜底过滤规则；mock 数据已包含 `sampleVOList/projectVOList`，实现后可直接验证。

**技术栈：** Vue 2.7 Options API、Vite 3、Element UI、项目现有 `imc-table` / `TableColumnItem`、vite-plugin-mock。

---

## 文件结构

- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/index.vue`
  - 职责：综合查询列表页数据获取、动态列归一化、表格列插入与刷新。
  - 本次只改动态列适用物料类型、插入点、静态成分过滤条件。

- 修改：`src/mocks/comprehensive_query.js`
  - 职责：综合查询 mock 数据和 mock 路由。
  - 本次只在需要时补强辅材耐材、备品备件 mock 列表样例，确保两个分类都有可观察的 `sampleVOList/projectVOList` 动态列数据。

- 修改：`changelog/2026-05-21-session.md`
  - 职责：记录本次代码修改、原因、影响范围和验证结果。

---

### 任务 1：用最小脚本验证当前动态列覆盖缺口

**文件：**
- 读取：`src/views/trackingOfTestResults/comprehensiveQuery/index.vue:509-523`
- 读取：`src/views/trackingOfTestResults/comprehensiveQuery/index.vue:582-610`
- 不创建测试文件

- [ ] **步骤 1：记录当前失败条件**

当前代码中动态列适用类型为：

```javascript
shouldUseSampleProjectColumns(type) {
  return [
    MaterialTypeEnum.RAW_MATERIAL,
    MaterialTypeEnum.MIDDLE_PRODUCT,
  ].includes(type);
}
```

这意味着下面两个表达式当前应为 `false`，这是本次要修复的行为缺口：

```javascript
shouldUseSampleProjectColumns(MaterialTypeEnum.AUXILIARY_MATERIAL) === false
shouldUseSampleProjectColumns(MaterialTypeEnum.SPARE_PARTS) === false
```

- [ ] **步骤 2：运行只读确认命令**

运行：

```bash
rg -n "shouldUseSampleProjectColumns|getSampleProjectInsertField|updateColumnsWithSampleProjects" src/views/trackingOfTestResults/comprehensiveQuery/index.vue
```

预期：输出包含 `shouldUseSampleProjectColumns`、`getSampleProjectInsertField`、`updateColumnsWithSampleProjects` 的行号；确认当前缺口定位在这些方法中。

---

### 任务 2：扩展动态列适用物料类型

**文件：**
- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/index.vue:509-514`

- [ ] **步骤 1：修改 `shouldUseSampleProjectColumns`**

将：

```javascript
shouldUseSampleProjectColumns(type) {
  return [
    MaterialTypeEnum.RAW_MATERIAL,
    MaterialTypeEnum.MIDDLE_PRODUCT,
  ].includes(type);
}
```

改为：

```javascript
shouldUseSampleProjectColumns(type) {
  return [
    MaterialTypeEnum.RAW_MATERIAL,
    MaterialTypeEnum.MIDDLE_PRODUCT,
    MaterialTypeEnum.AUXILIARY_MATERIAL,
    MaterialTypeEnum.SPARE_PARTS,
  ].includes(type);
}
```

- [ ] **步骤 2：检查代码差异**

运行：

```bash
git diff -- src/views/trackingOfTestResults/comprehensiveQuery/index.vue
```

预期：只看到 `shouldUseSampleProjectColumns` 增加 `AUXILIARY_MATERIAL` 和 `SPARE_PARTS`，没有改动无关逻辑。

---

### 任务 3：统一动态列插入位置

**文件：**
- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/index.vue:515-523`

- [ ] **步骤 1：修改 `getSampleProjectInsertField`**

将：

```javascript
getSampleProjectInsertField(type) {
  if (type === MaterialTypeEnum.RAW_MATERIAL) {
    return "sampleNames";
  }
  if (type === MaterialTypeEnum.MIDDLE_PRODUCT) {
    return "sampleType";
  }
  return "";
}
```

改为：

```javascript
getSampleProjectInsertField(type) {
  if (type === MaterialTypeEnum.RAW_MATERIAL) {
    return "sampleNames";
  }
  if (
    [
      MaterialTypeEnum.MIDDLE_PRODUCT,
      MaterialTypeEnum.AUXILIARY_MATERIAL,
      MaterialTypeEnum.SPARE_PARTS,
    ].includes(type)
  ) {
    return "sampleType";
  }
  return "";
}
```

- [ ] **步骤 2：确认表格基础列存在插入点**

运行：

```bash
rg -n "fieldEnName: \"sampleType\"|createCommonTableColumns" src/views/trackingOfTestResults/comprehensiveQuery/data.js
```

预期：`createCommonTableColumns()` 中存在 `{ fieldEnName: "sampleType", ... }`；辅材耐材、备品备件通过 `getTableColumnsByType()` 使用 `createCommonTableColumns()`，因此插入点有效。

---

### 任务 4：有动态列时过滤静态成分分组

**文件：**
- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/index.vue:582-592`

- [ ] **步骤 1：修改 `updateColumnsWithSampleProjects` 的过滤条件**

将：

```javascript
if (
  this.currentMaterialType === MaterialTypeEnum.MIDDLE_PRODUCT &&
  dynamicColumns.length > 0
) {
  baseColumns = baseColumns.filter(
    (col) => !(col.fieldName === "成分" && Array.isArray(col.children))
  );
}
```

改为：

```javascript
if (
  [
    MaterialTypeEnum.MIDDLE_PRODUCT,
    MaterialTypeEnum.AUXILIARY_MATERIAL,
    MaterialTypeEnum.SPARE_PARTS,
  ].includes(this.currentMaterialType) &&
  dynamicColumns.length > 0
) {
  baseColumns = baseColumns.filter(
    (col) => !(col.fieldName === "成分" && Array.isArray(col.children))
  );
}
```

- [ ] **步骤 2：确认兜底行为未破坏**

人工检查 `updateColumnsWithSampleProjects(dynamicColumns)` 中现有逻辑仍保留：

```javascript
if (insertIndex === -1 || dynamicColumns.length === 0) {
  this.mainTableColumns = baseColumns;
  this.refreshTableLayout();
  return;
}
```

预期：当接口无 `sampleVOList/projectVOList` 或动态项目为空时，辅材耐材、备品备件仍回退展示原 `createCommonTableColumns()` 静态“成分”分组。

---

### 任务 5：补强 mock 动态列样例数据

**文件：**
- 修改：`src/mocks/comprehensive_query.js`

- [ ] **步骤 1：确认当前 mock 已含动态项目结构**

运行：

```bash
rg -n "const AUXILIARY_ROWS|const SPARE_ROWS|sampleVOList|projectVOList" src/mocks/comprehensive_query.js
```

预期：`AUXILIARY_ROWS` 和 `SPARE_ROWS` 中至少各有一条包含：

```javascript
sampleVOList: [
  createRawMaterialSample("CY01230430001、xxx", "正样", [
    createRawMaterialProject("B", "检验项目B", "1"),
    createRawMaterialProject("D", "检验项目D", "2"),
  ]),
]
```

- [ ] **步骤 2：必要时为每类补第二条不同小样数据**

如果 `AUXILIARY_ROWS` 或 `SPARE_ROWS` 只有一组完全相同的小样项目，给每类补强第二个样例小样，使用如下结构：

```javascript
createRawMaterialSample("CY01230430003、xxx", "抽样", [
  createRawMaterialProject("B", "检验项目B", "1"),
  createRawMaterialProject("D", "检验项目D", "2"),
  createRawMaterialProject("E", "检验项目E", "3"),
  createRawMaterialProject("F", "检验项目F", "2.6"),
  createRawMaterialProject("G", "检验项目G", "3"),
])
```

预期：列表页切到辅材耐材或备品备件后，动态列至少能展示一个小样分组和多个检验项目；如果存在第二个小样，能验证多小样分组。

---

### 任务 6：追加 changelog

**文件：**
- 修改：`changelog/2026-05-21-session.md`

- [ ] **步骤 1：追加变更日志段落**

在文件中追加：

```markdown
## 变更日志: 辅材耐材和备品备件动态列对齐

**[修改位置]**
- `src/views/trackingOfTestResults/comprehensiveQuery/index.vue`
- `src/mocks/comprehensive_query.js`

**[修改原因和背景]**
辅材耐材和备品备件分页接口文档与大宗原料、中间产品一致，列表数据包含 `sampleVOList/projectVOList`，但前端动态列逻辑只覆盖大宗原料和中间产品，导致两个分类无法按接口返回的小样和检验项目动态渲染列表列。

**[代码变化]**
### 1. 动态列适用类型扩展
将 `AUXILIARY_MATERIAL`、`SPARE_PARTS` 加入 `shouldUseSampleProjectColumns()`。

### 2. 动态列插入点统一
辅材耐材、备品备件与中间产品一致，动态列插入到 `sampleType` 后。

### 3. 静态成分分组过滤
当存在动态项目列时，过滤原静态 `成分` 分组；当没有动态项目列时，保留静态列兜底。

**[功能影响范围]**
- ✅ 辅材耐材列表按 `sampleVOList/projectVOList` 渲染动态列
- ✅ 备品备件列表按 `sampleVOList/projectVOList` 渲染动态列
- ✅ 大宗原料和中间产品现有动态列逻辑保持一致
- ✅ 无动态项目时保留原静态成分列兜底
- ✅ 不执行 `pnpm run build`，遵循用户长期要求
```

- [ ] **步骤 2：追加窗口协作记录**

在 changelog 追加：

```markdown
## 窗口协作记录

### [HH:mm] 修改通知
- **窗口**: 当前会话
- **文件**: `src/views/trackingOfTestResults/comprehensiveQuery/index.vue`、`src/mocks/comprehensive_query.js`
- **内容**: 对齐辅材耐材、备品备件与大宗原料/中间产品的动态列渲染逻辑
- **原因**: 接口文档显示两个分类同样返回 `sampleVOList/projectVOList`
```

执行时用当前本地时间替换 `HH:mm`。

---

### 任务 7：运行允许的验证

**文件：**
- 读取：所有本次修改文件
- 不运行：`pnpm run build`

- [ ] **步骤 1：运行空白检查**

运行：

```bash
git diff --check
```

预期：无空白错误；允许出现 Git 换行符提示 `LF will be replaced by CRLF`。

- [ ] **步骤 2：运行开发服务器启动检查**

运行：

```bash
pnpm run dev -- --host 127.0.0.1
```

预期：Vite 输出 `ready in ... ms`，如果 5174 被占用自动切换端口是可接受结果。命令因 dev server 长时间运行被工具超时终止时，只要已经出现 `ready`，视为启动检查通过。

- [ ] **步骤 3：检查最终 diff**

运行：

```bash
git diff --stat
git status --short
```

预期：diff 中包含本次预期文件；注意当前工作区可能已有前序未提交改动和图片重命名，不要回退或覆盖不属于本任务的改动。

---

## 规格自检

- 规格覆盖度：本计划覆盖动态列适用类型、插入点、静态成分过滤、mock 数据、changelog、验证。
- 占位符扫描：无 `TODO`、无“待定”、无未定义函数名。
- 类型一致性：统一使用现有 `MaterialTypeEnum.AUXILIARY_MATERIAL`、`MaterialTypeEnum.SPARE_PARTS`、`sampleVOList`、`projectVOList`、`inspectionProjectName`、`inspectionResult`。
- 范围控制：本计划只处理列表动态列对齐，不改详情页组件、不改接口路径、不运行 build。

---

## 执行方式

建议选择 **内联执行**：改动集中在 `index.vue` 的 3 个方法和可选 mock 补强，任务较小，不需要拆分多个子代理。
