# 检验结果综合查询详情结构收敛实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 将检验结果综合查询中已接真实接口分类的详情页和 mock 数据收敛到接口文档字段，清理旧详情响应结构兼容，并保持钢样/钢材旧模型不变。

**架构：** 详情页面以真实接口响应为唯一输入来源：基础信息从顶层字段和 `reportInfo` 归一化，委托详情从 `entrustVOList` 生成，样品详情从 `sampleRecordVOMap` 生成。mock 详情接口统一通过行数据生成真实结构，旧的 `baseInfo/entrustDetail/sampleDetail` mock 只保留在历史综合 mock 接口或彻底移除。

**技术栈：** Vue 2.7 选项式 API、Vite 3、Element UI、vite-plugin-mock、PowerShell、Git。

---

## 范围与约束

- 已接真实接口分类：大宗原料、中间产品、辅材耐材、备品备件、铁样。
- 不处理钢样、钢材真实接口接入，不批量改造其旧字段模型。
- 不运行 `pnpm run build`。
- 不运行 `pnpm run lint` 或 `pnpm exec eslint`。
- 使用轻量验证：`node --check "src\mocks\comprehensive_query.js"`、`rg` 静态检查、`git diff --stat`、`git status --short`。
- 每个任务完成后提交一次，提交前检查 `git status --short` 和 `git diff --cached --stat`。
- 计划执行时不要提交文档图片、接口文档、`.opencode/skills/ui-ux-pro-max/`、`docs/superpowers/plans/2026-05-21-auxiliary-spare-dynamic-columns.md`，除非用户另行要求。

## 需要修改或关注的文件

- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/IntermediateEntrustDetail.vue`
  - 职责：中间产品详情入口；常规委托复用大宗详情，临时委托使用专用页面。
  - 本计划中确保临时委托只读取真实结构 `entrustVOList/sampleRecordVOMap`。

- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/AuxiliarySpareEntrustDetail.vue`
  - 职责：辅材耐材、备品备件共用详情页。
  - 本计划中确保委托详情和样品详情只读取真实结构。

- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/RawMaterialEntrustDetail.vue`
  - 职责：大宗原料详情页，也作为中间产品常规详情渲染器。
  - 本计划中把内部 `detailData` 改为保存真实详情响应，由 computed/methods 生成展示结构。

- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/sampleDetail.js`
  - 职责：从真实 `sampleRecordVOMap` 生成样品详情表格列和行。
  - 本计划中增加单位行，保证没有样品记录时仍有稳定列定义。

- 修改：`src/mocks/comprehensive_query.js`
  - 职责：综合查询 mock 数据、分页接口、详情接口。
  - 本计划中删除大宗原料旧详情对象，详情接口统一返回 `buildBulkDetailFromRow(row)` 或铁样专用真实结构。

- 修改：`changelog/2026-05-21-session.md`
  - 职责：记录本仓库代码修改变更日志。
  - 本计划中每个功能提交前追加中文变更日志。

---

### 任务 1：提交当前已完成的详情结构收敛

**文件：**
- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/IntermediateEntrustDetail.vue`
- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/AuxiliarySpareEntrustDetail.vue`
- 修改：`src/mocks/comprehensive_query.js`
- 修改：`changelog/2026-05-21-session.md`

- [ ] **步骤 1：运行旧 mock 对象清理检查**

运行：
```powershell
rg "INTERMEDIATE_PRODUCT_TEMPORARY_DETAIL|AUXILIARY_DETAIL_MAP|SPARE_DETAIL_MAP|createCategoryDetail" "src\mocks\comprehensive_query.js"
```

预期：退出码为 1，输出为空，表示这些旧对象和旧函数已不存在。

- [ ] **步骤 2：运行组件旧结构读取检查**

运行：
```powershell
rg "detailData\.entrustDetail|detailData\.sampleDetail|detailData\.baseInfo" "src\views\trackingOfTestResults\comprehensiveQuery" -g "*.vue"
```

预期：只输出 `RawMaterialEntrustDetail.vue` 中的 3 处命中：
```text
src\views\trackingOfTestResults\comprehensiveQuery\RawMaterialEntrustDetail.vue:400:        ...safeObject(this.detailData.baseInfo),
src\views\trackingOfTestResults\comprehensiveQuery\RawMaterialEntrustDetail.vue:432:      return safeObject(this.detailData.entrustDetail);
src\views\trackingOfTestResults\comprehensiveQuery\RawMaterialEntrustDetail.vue:438:      return safeObject(this.detailData.sampleDetail);
```

- [ ] **步骤 3：运行 mock 语法检查**

运行：
```powershell
node --check "src\mocks\comprehensive_query.js"
```

预期：退出码为 0，输出为空。

- [ ] **步骤 4：暂存当前详情结构收敛文件**

运行：
```powershell
git add -- "src/views/trackingOfTestResults/comprehensiveQuery/IntermediateEntrustDetail.vue" "src/views/trackingOfTestResults/comprehensiveQuery/AuxiliarySpareEntrustDetail.vue" "src/mocks/comprehensive_query.js" "changelog/2026-05-21-session.md"
```

预期：命令成功。允许出现 LF/CRLF warning。

- [ ] **步骤 5：检查暂存范围**

运行：
```powershell
git diff --cached --stat
```

预期：只包含以下 4 个文件：
```text
changelog/2026-05-21-session.md
src/mocks/comprehensive_query.js
src/views/trackingOfTestResults/comprehensiveQuery/AuxiliarySpareEntrustDetail.vue
src/views/trackingOfTestResults/comprehensiveQuery/IntermediateEntrustDetail.vue
```

- [ ] **步骤 6：Commit**

运行：
```powershell
git commit -m "refactor(检验结果跟踪): 收敛详情响应结构"
```

预期：生成一个新提交，提交信息为 `refactor(检验结果跟踪): 收敛详情响应结构`。

---

### 任务 2：让大宗详情组件直接保存真实详情响应

**文件：**
- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/RawMaterialEntrustDetail.vue`
- 修改：`changelog/2026-05-21-session.md`

- [ ] **步骤 1：编写失败的静态检查**

运行：
```powershell
rg "this\.detailData = this\.normalizeBulkDetail|safeObject\(this\.detailData\.baseInfo\)|safeObject\(this\.detailData\.entrustDetail\)|safeObject\(this\.detailData\.sampleDetail\)" "src\views\trackingOfTestResults\comprehensiveQuery\RawMaterialEntrustDetail.vue"
```

预期：当前会命中多行，说明组件仍把展示结构保存到 `detailData`，并仍从旧结构 computed 读取。

- [ ] **步骤 2：修改 `baseInfo/reportDetail/entrustDetail/compareDetail/sampleDetail` computed**

在 `src/views/trackingOfTestResults/comprehensiveQuery/RawMaterialEntrustDetail.vue` 中，将 computed 区域的以下代码：

```js
    baseInfo() {
      return {
        ...this.rowData,
        ...safeObject(this.detailData.baseInfo),
      };
    },
    reportDetail() {
      return safeObject(this.detailData.reportDetail);
    },
    entrustDetail() {
      return safeObject(this.detailData.entrustDetail);
    },
    compareDetail() {
      return safeObject(this.detailData.compareDetail);
    },
    sampleDetail() {
      return safeObject(this.detailData.sampleDetail);
    },
```

替换为：

```js
    baseInfo() {
      return {
        ...this.rowData,
        ...this.normalizeBaseInfo(this.detailData),
      };
    },
    reportDetail() {
      return this.normalizeReportDetail(this.detailData);
    },
    entrustDetail() {
      return this.normalizeEntrustDetail(this.detailData);
    },
    compareDetail() {
      return this.normalizeCompareDetail(this.entrustDetail);
    },
    sampleDetail() {
      return this.normalizeSampleDetail(this.detailData);
    },
```

- [ ] **步骤 3：删除不再需要的 `normalizeBulkDetail()` 方法**

在同一文件中删除以下方法：

```js
    normalizeBulkDetail(rawData) {
      const data = safeObject(rawData);
      const entrustDetail = this.normalizeEntrustDetail(data);
      return {
        baseInfo: this.normalizeBaseInfo(data),
        reportDetail: this.normalizeReportDetail(data),
        entrustDetail,
        compareDetail: this.normalizeCompareDetail(entrustDetail),
        sampleDetail: this.normalizeSampleDetail(data),
      };
    },
```

- [ ] **步骤 4：修改 `loadDetail()` 保存真实响应**

在同一文件中，将：

```js
      if (!payload.id) {
        this.detailData = this.normalizeBulkDetail(this.rowData);
        return;
      }
```

替换为：

```js
      if (!payload.id) {
        this.detailData = safeObject(this.rowData);
        return;
      }
```

将：

```js
          this.detailData = this.normalizeBulkDetail(data);
```

替换为：

```js
          this.detailData = safeObject(data);
```

- [ ] **步骤 5：运行静态检查验证旧结构读取已消失**

运行：
```powershell
rg "this\.detailData = this\.normalizeBulkDetail|safeObject\(this\.detailData\.baseInfo\)|safeObject\(this\.detailData\.entrustDetail\)|safeObject\(this\.detailData\.sampleDetail\)|normalizeBulkDetail" "src\views\trackingOfTestResults\comprehensiveQuery\RawMaterialEntrustDetail.vue"
```

预期：退出码为 1，输出为空。

- [ ] **步骤 6：追加变更日志**

在 `changelog/2026-05-21-session.md` 末尾追加：

```markdown

## 变更日志: 大宗原料详情保存真实响应

**[修改位置]**
- `src/views/trackingOfTestResults/comprehensiveQuery/RawMaterialEntrustDetail.vue`

**[修改原因和背景]**
大宗原料详情组件内部仍将接口响应转换成旧展示结构后再保存到 `detailData`，导致 computed 继续依赖 `baseInfo/entrustDetail/sampleDetail`。需要让组件直接保存真实接口响应，再由 computed 层生成展示结构。

**[代码变化]**
### 1. detailData 改为真实响应
`loadDetail()` 直接保存接口返回对象，空 id 场景保存当前行对象。

### 2. 展示结构改由 computed 生成
`baseInfo`、`reportDetail`、`entrustDetail`、`compareDetail`、`sampleDetail` computed 统一调用已有 normalize 方法。

**[功能影响范围]**
- ✅ 大宗原料详情内部数据来源与真实接口结构一致
- ✅ 中间产品常规详情继续复用大宗详情渲染
- ✅ 页面模板和表格样式不变
```

- [ ] **步骤 7：运行轻量验证**

运行：
```powershell
node --check "src\mocks\comprehensive_query.js"
```

预期：退出码为 0，输出为空。

- [ ] **步骤 8：Commit**

运行：
```powershell
git add -- "src/views/trackingOfTestResults/comprehensiveQuery/RawMaterialEntrustDetail.vue" "changelog/2026-05-21-session.md"
git diff --cached --stat
git commit -m "refactor(检验结果跟踪): 简化大宗详情数据流"
```

预期：提交只包含 `RawMaterialEntrustDetail.vue` 和 changelog。

---

### 任务 3：增强样品详情生成，补单位行并保持真实结构输入

**文件：**
- 修改：`src/views/trackingOfTestResults/comprehensiveQuery/sampleDetail.js`
- 修改：`changelog/2026-05-21-session.md`

- [ ] **步骤 1：编写失败的静态检查**

运行：
```powershell
rg "rowLabel: \"单位\"" "src\views\trackingOfTestResults\comprehensiveQuery\sampleDetail.js"
```

预期：当前退出码为 1，输出为空，说明 `buildSampleDetail()` 还没有生成单位行。

- [ ] **步骤 2：添加单位行生成函数**

在 `src/views/trackingOfTestResults/comprehensiveQuery/sampleDetail.js` 的 `getSampleRecordRowLabel()` 后添加：

```js
function buildUnitRow(columns = []) {
  return columns.reduce(
    (row, column) => {
      if (column.prop && !Object.prototype.hasOwnProperty.call(row, column.prop)) {
        row[column.prop] = "";
      }
      return row;
    },
    {
      __rowKey: "unit",
      rowLabel: "单位",
    }
  );
}
```

- [ ] **步骤 3：修改 `buildSampleDetail()` 返回行**

在同一文件中，将：

```js
  return { columns, rows };
```

替换为：

```js
  return { columns, rows: [buildUnitRow(columns), ...rows] };
```

- [ ] **步骤 4：运行静态检查验证单位行存在**

运行：
```powershell
rg "rowLabel: \"单位\"|buildUnitRow\(columns\)" "src\views\trackingOfTestResults\comprehensiveQuery\sampleDetail.js"
```

预期：输出包含：
```text
rowLabel: "单位",
return { columns, rows: [buildUnitRow(columns), ...rows] };
```

- [ ] **步骤 5：追加变更日志**

在 `changelog/2026-05-21-session.md` 末尾追加：

```markdown

## 变更日志: 样品详情补充单位行

**[修改位置]**
- `src/views/trackingOfTestResults/comprehensiveQuery/sampleDetail.js`

**[修改原因和背景]**
样品详情表由真实 `sampleRecordVOMap` 生成后，缺少截图中稳定存在的“单位”行。需要在不引入旧 `sampleDetail.rows` 结构的前提下，由统一生成函数补充单位行。

**[代码变化]**
### 1. 新增 buildUnitRow
根据当前动态列生成空值单位行，固定 `rowLabel` 为“单位”。

### 2. 样品详情行首插入单位行
`buildSampleDetail()` 返回 `[单位行, ...样品记录行]`。

**[功能影响范围]**
- ✅ 大宗原料、中间产品、辅材耐材、备品备件复用同一单位行生成逻辑
- ✅ 不恢复旧 `sampleDetail.rows` mock 结构
```

- [ ] **步骤 6：Commit**

运行：
```powershell
git add -- "src/views/trackingOfTestResults/comprehensiveQuery/sampleDetail.js" "changelog/2026-05-21-session.md"
git diff --cached --stat
git commit -m "refactor(检验结果跟踪): 统一样品详情单位行"
```

预期：提交只包含 `sampleDetail.js` 和 changelog。

---

### 任务 4：删除大宗原料 mock 旧详情对象

**文件：**
- 修改：`src/mocks/comprehensive_query.js`
- 修改：`changelog/2026-05-21-session.md`

- [ ] **步骤 1：编写失败的静态检查**

运行：
```powershell
rg "RAW_MATERIAL_TEMPORARY_DETAIL|RAW_MATERIAL_REGULAR_DETAIL" "src\mocks\comprehensive_query.js"
```

预期：当前会命中常量定义和详情接口返回分支，说明旧大宗详情 mock 仍存在。

- [ ] **步骤 2：删除旧大宗详情对象定义**

在 `src/mocks/comprehensive_query.js` 中删除从以下行开始的两个常量定义：

```js
const RAW_MATERIAL_TEMPORARY_DETAIL = {
```

一直删除到第二个常量结束：

```js
};
```

删除范围包含：
- `RAW_MATERIAL_TEMPORARY_DETAIL`
- `RAW_MATERIAL_REGULAR_DETAIL`

删除后，`const INTERMEDIATE_PRODUCT_DYNAMIC_ROWS = [` 应直接跟在 `RAW_MATERIAL_DYNAMIC_ROWS` 定义之后。

- [ ] **步骤 3：修改历史综合详情接口大宗分支**

在同一文件中，将：

```js
      if (row.materialType === MaterialTypeEnum.RAW_MATERIAL && row.entrustType === "常规委托") {
        return createMockResponse(RAW_MATERIAL_REGULAR_DETAIL);
      }
      if (row.materialType === MaterialTypeEnum.RAW_MATERIAL && row.entrustType === "临时委托") {
        return createMockResponse(RAW_MATERIAL_TEMPORARY_DETAIL);
      }
```

替换为：

```js
      if (row.materialType === MaterialTypeEnum.RAW_MATERIAL) {
        return createMockResponse(buildBulkDetailFromRow(row));
      }
```

- [ ] **步骤 4：运行静态检查验证旧对象删除**

运行：
```powershell
rg "RAW_MATERIAL_TEMPORARY_DETAIL|RAW_MATERIAL_REGULAR_DETAIL" "src\mocks\comprehensive_query.js"
```

预期：退出码为 1，输出为空。

- [ ] **步骤 5：运行 mock 语法检查**

运行：
```powershell
node --check "src\mocks\comprehensive_query.js"
```

预期：退出码为 0，输出为空。

- [ ] **步骤 6：追加变更日志**

在 `changelog/2026-05-21-session.md` 末尾追加：

```markdown

## 变更日志: 删除大宗原料旧详情 mock

**[修改位置]**
- `src/mocks/comprehensive_query.js`

**[修改原因和背景]**
大宗原料详情 mock 仍维护独立的旧结构对象，和真实接口结构重复。详情页面已能从真实响应生成展示结构，因此 mock 应统一使用真实结构生成函数。

**[代码变化]**
### 1. 删除旧详情对象
移除 `RAW_MATERIAL_TEMPORARY_DETAIL` 和 `RAW_MATERIAL_REGULAR_DETAIL`。

### 2. 历史详情接口改用真实结构
大宗原料详情统一返回 `buildBulkDetailFromRow(row)`。

**[功能影响范围]**
- ✅ 大宗原料 mock 详情返回结构与真实接口一致
- ✅ 减少旧字段维护点
- ✅ 钢样、钢材历史详情仍保持原有兜底结构
```

- [ ] **步骤 7：Commit**

运行：
```powershell
git add -- "src/mocks/comprehensive_query.js" "changelog/2026-05-21-session.md"
git diff --cached --stat
git commit -m "refactor(检验结果跟踪): 删除大宗旧详情 mock"
```

预期：提交只包含 `comprehensive_query.js` 和 changelog。

---

### 任务 5：全量静态收敛检查

**文件：**
- 修改：`changelog/2026-05-21-session.md`

- [ ] **步骤 1：检查已接真实接口详情组件不再直接读旧结构**

运行：
```powershell
rg "detailData\.baseInfo|detailData\.entrustDetail|detailData\.sampleDetail" "src\views\trackingOfTestResults\comprehensiveQuery" -g "*.vue"
```

预期：退出码为 1，输出为空。

- [ ] **步骤 2：检查 mock 不再保留已接分类旧详情对象**

运行：
```powershell
rg "RAW_MATERIAL_TEMPORARY_DETAIL|RAW_MATERIAL_REGULAR_DETAIL|INTERMEDIATE_PRODUCT_TEMPORARY_DETAIL|AUXILIARY_DETAIL_MAP|SPARE_DETAIL_MAP|createCategoryDetail" "src\mocks\comprehensive_query.js"
```

预期：退出码为 1，输出为空。

- [ ] **步骤 3：检查真实详情请求未恢复旧字段兜底**

运行：
```powershell
rg "entrustmentType: this\.rowData\.entrustmentType \?\?|heatTapNo: this\.rowData\.heatTapNo \|\||pourNo: this\.rowData\.pourNo \|\|" "src\views\trackingOfTestResults\comprehensiveQuery" -g "*.vue"
```

预期：退出码为 1，输出为空。

- [ ] **步骤 4：检查 mock 语法**

运行：
```powershell
node --check "src\mocks\comprehensive_query.js"
```

预期：退出码为 0，输出为空。

- [ ] **步骤 5：检查工作区剩余变更**

运行：
```powershell
git status --short
```

预期：允许存在用户未要求提交的无关变更，例如接口文档、图片、`.opencode/skills/ui-ux-pro-max/`、旧计划文档；不应存在本计划中源码文件的未提交变更。

- [ ] **步骤 6：追加验证记录到 changelog**

在 `changelog/2026-05-21-session.md` 末尾追加：

```markdown

## 变更日志: 综合查询详情收敛验证

**[修改位置]**
- `changelog/2026-05-21-session.md`

**[修改原因和背景]**
详情结构收敛完成后，需要记录轻量验证结果，说明哪些旧结构引用已清理、哪些验证命令已执行。

**[代码变化]**
### 1. 记录静态验证结果
确认详情组件不再直接读取旧 `detailData.baseInfo/entrustDetail/sampleDetail`，mock 不再保留已接分类旧详情对象。

**[功能影响范围]**
- ✅ 为本轮详情结构收敛提供可追溯验证记录
- ✅ 不运行 build/lint，遵循当前验证约束
```

- [ ] **步骤 7：Commit**

运行：
```powershell
git add -- "changelog/2026-05-21-session.md"
git diff --cached --stat
git commit -m "docs(检验结果跟踪): 记录详情收敛验证"
```

预期：提交只包含 changelog。

---

## 自检结果

**规格覆盖度：**
- 当前未提交的中间产品、辅材耐材、备品备件详情结构收敛：任务 1。
- 大宗原料详情组件旧结构读取：任务 2。
- 样品详情真实结构生成补单位行：任务 3。
- 大宗原料旧详情 mock 删除：任务 4。
- 全量轻量验证与验证记录：任务 5。
- 钢样、钢材不处理：已在范围与约束中排除。

**占位符扫描：**
- 已检查禁止用语清单，正文任务步骤未包含空泛占位说明。
- 每个代码变更步骤包含实际替换代码或精确删除范围。
- 每个验证步骤包含命令和预期输出。

**类型一致性：**
- 真实详情响应字段统一为 `entrustVOList`、`sampleRecordVOMap`、`reportInfo`。
- 样品详情生成函数统一为 `buildSampleDetail(data)`。
- mock 真实结构生成函数统一为 `buildBulkDetailFromRow(row)`，铁样继续使用 `buildIronDetailFromRow(row)`。
