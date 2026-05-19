<template>
  <div class="query-detail-page">
    <imc-main-container>
      <div class="single-review-shell">
        <div class="page-header">
          <el-button type="text" icon="el-icon-arrow-left" class="back-button" @click="handleBack">
            返回
          </el-button>
          <span class="header-divider">|</span>
          <span class="page-title">详情</span>
        </div>

        <div class="sample-code-line">
          制样编码：{{ sampleCode }}
        </div>

        <section class="review-section">
          <div class="section-head">
            <span class="section-title">热卷信息</span>
            <el-button type="text" class="section-toggle" @click="toggleSection('hotInfo')">
              {{ collapsed.hotInfo ? "展开" : "折叠" }}
            </el-button>
          </div>

          <div v-show="!collapsed.hotInfo" class="section-body">
            <table class="info-table">
              <tbody>
                <tr v-for="(row, rowIndex) in hotInfoRows" :key="rowIndex">
                  <template v-for="cell in row">
                    <th :key="`${rowIndex}-${cell.label}-label`">{{ cell.label }}</th>
                    <td :key="`${rowIndex}-${cell.label}-value`" :colspan="cell.colspan || 1">
                      {{ cell.value }}
                    </td>
                  </template>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="review-section review-section--result">
          <div class="section-head">
            <span class="section-title">检验结果信息</span>
            <el-button type="text" class="section-toggle" @click="toggleSection('resultInfo')">
              {{ collapsed.resultInfo ? "展开" : "折叠" }}
            </el-button>
          </div>

          <div v-show="!collapsed.resultInfo" class="result-body">
            <div class="result-summary">
              <div class="result-summary__title">{{ summaryTitle }}</div>
              <div class="result-summary__line" v-for="item in summaryItems" :key="item.label">
                <span class="result-summary__label">{{ item.label }}：</span>
                <span class="result-summary__value">{{ item.value }}</span>
              </div>
            </div>

            <div class="result-table-wrap">
              <el-table
                :data="resultRows"
                border
                size="small"
                height="300"
                row-key="rowLabel"
                :row-class-name="rowClassName"
                empty-text="暂无检验结果"
              >
                <el-table-column prop="rowLabel" label="类别" fixed="left" width="110" align="center" />
                <el-table-column
                  prop="testingMachineCode"
                  label="试验机编码"
                  fixed="left"
                  min-width="140"
                  align="center"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="equipmentName"
                  label="设备名称"
                  fixed="left"
                  min-width="140"
                  align="center"
                  show-overflow-tooltip
                />
                <el-table-column
                  v-for="col in flatColumns"
                  :key="col.field"
                  :prop="col.field"
                  :label="col.label"
                  min-width="120"
                  align="center"
                  show-overflow-tooltip
                />
                <el-table-column
                  v-for="group in groupColumns"
                  :key="group.title"
                  :label="group.title"
                  align="center"
                >
                  <el-table-column
                    v-for="col in group.children"
                    :key="col.field"
                    :prop="col.field"
                    :label="col.label"
                    min-width="90"
                    align="center"
                    show-overflow-tooltip
                  />
                </el-table-column>
              </el-table>
            </div>
          </div>
        </section>
      </div>
    </imc-main-container>
  </div>
</template>

<script>
import { callWithErrorMsg } from "@/utils";
import { getPhysicsInspectionResultHistoryListApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionQueryResult";

function cloneRow(row) {
  return row ? JSON.parse(JSON.stringify(row)) : null;
}

function formatText(value, fallback = "-") {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }
  return String(value);
}

function formatNumber(value, digits = 2, fallback = "-") {
  const number = Number(value);
  if (Number.isNaN(number) || !Number.isFinite(number)) {
    return fallback;
  }
  return number.toFixed(digits);
}

const FLAT_GROUP_TITLES = new Set([
  "试样实测厚度",
  "试样实测宽度",
  "屈服点力值",
  "断裂点力值",
  "标距",
  "断后标距",
  "试验机编号",
]);

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function buildProjectKey(project) {
  return project.projectCode || project.id || project.projectId || project.projectName;
}

function buildProjectTitle(project) {
  return project.projectName || project.projectCode || project.id;
}

function buildGroupTitle(project) {
  return project.parentProjectName || project.projectName || project.projectCode || project.id;
}

function uniqueBy(list, keyGetter) {
  const seen = new Set();
  const result = [];
  list.forEach((item) => {
    const key = keyGetter(item);
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  });
  return result;
}

function buildDynamicColumns(projectList) {
  const flatColumns = [];
  const groupMap = new Map();
  const orderedGroups = [];

  const processedProjects = uniqueBy(safeArray(projectList), buildProjectKey);

  processedProjects.forEach((project) => {
    const field = buildProjectKey(project);
    const title = buildGroupTitle(project);
    const label = buildProjectTitle(project);
    const col = { field, label, title, source: project };

    if (FLAT_GROUP_TITLES.has(title)) {
      flatColumns.push(col);
    } else if (!groupMap.has(title)) {
      const group = { title, children: [col] };
      groupMap.set(title, group);
      orderedGroups.push(group);
    } else {
      groupMap.get(title).children.push(col);
    }
  });

  return { flatColumns, groupColumns: orderedGroups };
}

function pickValue(source, keys) {
  if (!source) return "";
  for (let index = 0; index < keys.length; index += 1) {
    const value = source[keys[index]];
    if (value !== null && value !== undefined && value !== "") {
      return String(value);
    }
  }
  return "";
}

function formatValueWithOptions(value, passOptionsStr) {
  if (!value || !passOptionsStr) return String(value || "");
  try {
    const options = JSON.parse(passOptionsStr);

    if (String(value).includes(",")) {
      const values = String(value).split(",");
      const names = values.map((v) => {
        const option = options.find((opt) => String(opt.value) === String(v.trim()));
        return option ? option.name : v.trim();
      });
      return names.join(",");
    }

    const option = options.find((opt) => String(opt.value) === String(value));
    return option ? option.name : String(value);
  } catch {
    return String(value);
  }
}

function buildHotInfoRows(row) {
  const detailRow = row || {};
  const receiveTime = detailRow.inspectReceiveTime || detailRow.inspectionSubmitTime;
  const entrustedCategory = detailRow.entrustedType === 0 ? "常规样" : "临时样";

  const fields = [
    { label: "委托编号", value: formatText(detailRow.entrustedCode) },
    { label: "批次号", value: formatText(detailRow.batchNo) },
    { label: "钢卷号", value: formatText(detailRow.coilNo) },
    { label: "钢种牌号", value: formatText(detailRow.grade) },
    { label: "试验编码", value: formatText(detailRow.sampleCode) },
    { label: "委托类别", value: formatText(entrustedCategory) },
    { label: "厚度", value: formatText(detailRow.thick) },
    { label: "检验时间", value: formatText(detailRow.inspectionTime || detailRow.inspectionSubmitTime) },
    { label: "接样时间", value: formatText(receiveTime) },
  ];

  return [
    fields.slice(0, 3),
    fields.slice(3, 6),
    fields.slice(6, 9),
  ];
}

function resolveSummaryTitle(row) {
  const experimentLabel = formatText(row && row.experimentType, "");
  if (experimentLabel) {
    return `常温${experimentLabel}`;
  }
  return "常温拉伸";
}

function buildSummaryItems(row) {
  const detailRow = row || {};
  return [
    { label: "试验温度", value: formatText(detailRow.sampleTemperature, "常温") },
    { label: "试验方向", value: formatText(detailRow.sampleDirection, Number(detailRow.id) % 2 === 0 ? "横向" : "纵向") },
    { label: "长度位置", value: formatText(detailRow.sampleLocationLength, "头部") },
    { label: "宽度位置", value: formatText(detailRow.sampleLocationWidth, "中部") },
    { label: "厚度位置", value: formatText(detailRow.sampleLocationThickness, "上表") },
  ];
}

function buildResultRows(row) {
  const detailRow = row || {};
  const projectList = safeArray(detailRow.projectList);
  const { flatColumns, groupColumns } = buildDynamicColumns(projectList);
  const projectMap = new Map(projectList.map((p) => [buildProjectKey(p), p]));

  const machineCode = formatText(detailRow.testingMachineCode);
  const equipmentName = formatText(detailRow.equipmentName);

  const fixedRow = {
    rowLabel: "成品标准",
    isStandard: true,
    testingMachineCode: "-",
    equipmentName: "-",
  };

  const resultRow = {
    rowLabel: "试验结果",
    isStandard: false,
    testingMachineCode: machineCode,
    equipmentName,
  };

  const revisionRow = {
    rowLabel: "修约结果",
    isStandard: false,
    testingMachineCode: machineCode,
    equipmentName,
  };

  flatColumns.forEach((col) => {
    const project = projectMap.get(col.field);
    fixedRow[col.field] = pickValue(project, ["valueNum", "valueText"]);

    if (project && (project.valueType === 2 || project.valueType === 3)) {
      resultRow[col.field] = formatValueWithOptions(project.originInspectionResult, project.passOptions);
    } else {
      resultRow[col.field] = project ? String(project.originInspectionResult || "") : "";
    }

    revisionRow[col.field] = project ? String(project.modifyInspectionResult || "") : "";
  });

  groupColumns.forEach((group) => {
    group.children.forEach((col) => {
      const project = projectMap.get(col.field);
      fixedRow[col.field] = pickValue(project, ["valueNum", "valueText"]);

      if (project && (project.valueType === 2 || project.valueType === 3)) {
        resultRow[col.field] = formatValueWithOptions(project.originInspectionResult, project.passOptions);
      } else {
        resultRow[col.field] = project ? String(project.originInspectionResult || "") : "";
      }

      revisionRow[col.field] = project ? String(project.modifyInspectionResult || "") : "";
    });
  });

  return [fixedRow, resultRow, revisionRow];
}

export default {
  name: "PhysicsInspectionQueryDetailPage",
  props: {
    row: {
      type: Object,
      default: () => null,
    },
    rollType: {
      type: [String, Number],
      default: "",
    },
  },
  data() {
    return {
      collapsed: {
        hotInfo: false,
        resultInfo: false,
      },
    };
  },
  computed: {
    detailRow() {
      return cloneRow(this.row);
    },
    sampleCode() {
      const row = this.detailRow || {};
      return formatText(row.makeupCode || row.entrustedCode);
    },
    hotInfoRows() {
      return buildHotInfoRows(this.detailRow);
    },
    summaryTitle() {
      return resolveSummaryTitle(this.detailRow);
    },
    summaryItems() {
      return buildSummaryItems(this.detailRow);
    },
    resultRows() {
      return buildResultRows(this.detailRow);
    },
    flatColumns() {
      return buildDynamicColumns(safeArray(this.detailRow?.projectList)).flatColumns;
    },
    groupColumns() {
      return buildDynamicColumns(safeArray(this.detailRow?.projectList)).groupColumns;
    },
  },
  mounted() {
    this.loadHistory();
  },
  methods: {
    toggleSection(key) {
      this.collapsed[key] = !this.collapsed[key];
    },
    rowClassName({ row }) {
      return row && row.isStandard ? "is-standard-row" : "";
    },
    handleBack() {
      this.$emit("back");
    },
    async loadHistory() {
      const row = this.detailRow;
      if (!row?.id) return;
      try {
        await callWithErrorMsg(
          getPhysicsInspectionResultHistoryListApi,
          row.rollType || this.rollType,
          row.id,
          () => {}
        );
      } catch (error) {
        // ignore
      }
    },
  },
};
</script>

<style scoped lang="scss">
.query-detail-page {
  width: 100%;
}

.single-review-shell {
  min-height: 100%;
  padding: 2px 0 18px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.back-button {
  padding: 0;
  font-size: 15px;
}

.header-divider {
  color: #909399;
}

.page-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.sample-code-line {
  margin-bottom: 18px;
  font-size: 14px;
  color: #303133;
}

.review-section {
  margin-bottom: 24px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  padding: 0 18px;
  background: #f5f7fa;
  border: 1px solid #ebeef5;
  border-bottom: none;
  color: #303133;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
}

.section-toggle {
  padding: 0;
  font-size: 14px;
}

.section-body {
  border: 1px solid #ebeef5;
  border-top: none;
  background: #fff;
}

.info-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.info-table th,
.info-table td {
  height: 46px;
  padding: 8px 16px;
  border: 1px solid #ebeef5;
  font-size: 14px;
  color: #303133;
  text-align: left;
  vertical-align: middle;
  box-sizing: border-box;
}

.info-table th {
  width: 150px;
  background: #fafafa;
  font-weight: 600;
}

.result-body {
  display: flex;
  gap: 16px;
  border: 1px solid #ebeef5;
  border-top: none;
  background: #fff;
  padding: 16px;
  overflow: hidden;
}

.result-summary {
  flex: 0 0 140px;
  min-width: 140px;
  padding: 16px 12px;
  border: 1px solid #ebeef5;
  background: #fff;
}

.result-summary__title {
  margin-bottom: 12px;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.result-summary__line {
  margin-bottom: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: #303133;
}

.result-summary__label {
  color: #303133;
}

.result-summary__value {
  color: #606266;
}

.result-table-wrap {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

:deep(.is-standard-row td) {
  background: #f5f7fa;
}

:deep(.el-table__body-wrapper) {
  overflow-x: auto;
}

:deep(.el-table) {
  width: 100%;
}
</style>
