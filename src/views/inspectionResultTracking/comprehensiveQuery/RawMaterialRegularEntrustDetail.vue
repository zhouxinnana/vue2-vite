<template>
  <div class="raw-material-regular-detail">
    <imc-main-container>
      <div class="detail-shell" v-loading="loading">
        <div class="page-header">
          <el-button type="text" icon="el-icon-arrow-left" class="back-button" @click="handleBack">
            返回
          </el-button>
          <span class="header-divider">|</span>
          <span class="page-title">详情</span>
        </div>

        <div class="batch-line">批次号：{{ formatText(baseInfo.batchNo || rowData.batchNo, "") }}</div>

        <section class="detail-section">
          <div class="section-head" @click="toggleSection('batch')">
            <span class="section-title">组批详情</span>
            <i :class="collapseIconClass('batch')" />
          </div>
          <div v-show="!collapsed.batch" class="section-body section-body--basic">
            <table class="basic-table">
              <tbody>
                <tr>
                  <th class="basic-table__group" rowspan="3">基础信息</th>
                  <th>批次号</th>
                  <td>{{ formatText(baseInfo.batchNo || rowData.batchNo) }}</td>
                  <th>委托来源</th>
                  <td>{{ formatText(baseInfo.entrustSource || rowData.entrustSource) }}</td>
                  <th>物料名称</th>
                  <td>{{ formatText(baseInfo.materialName || rowData.materialName) }}</td>
                </tr>
                <tr>
                  <th>物料编码</th>
                  <td>{{ formatText(baseInfo.materialCode || rowData.materialCode) }}</td>
                  <th>委托数量</th>
                  <td>{{ formatText(baseInfo.entrustQuantity || rowData.entrustQuantity) }}</td>
                  <th>取样点</th>
                  <td>{{ formatText(baseInfo.samplingPoint || baseInfo.samplePoint || rowData.samplingPoint) }}</td>
                </tr>
                <tr>
                  <th>报出时间</th>
                  <td>{{ formatText(baseInfo.reportTime || baseInfo.publishTime || rowData.reportTime) }}</td>
                  <td colspan="4"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <DetailSection
          title="报出详情"
          section-key="report"
          :collapsed="collapsed.report"
          @toggle="toggleSection"
        >
          <el-table
            :data="reportRowsWithSummary"
            border
            size="small"
            row-key="__rowKey"
            :row-class-name="summaryRowClassName"
            empty-text="暂无报出详情"
          >
            <el-table-column type="index" label="序号" width="64" align="center" />
            <el-table-column
              v-for="column in reportFixedColumns"
              :key="column.prop"
              :prop="column.prop"
              :label="column.label"
              :min-width="column.minWidth || 110"
              align="center"
              show-overflow-tooltip
            />
            <el-table-column
              v-for="group in reportGroups"
              :key="group.label"
              :label="group.label"
              align="center"
            >
              <el-table-column
                v-for="column in group.children"
                :key="column.prop"
                :prop="column.prop"
                :label="column.label"
                :min-width="column.minWidth || 110"
                align="center"
                show-overflow-tooltip
              />
            </el-table-column>
          </el-table>
        </DetailSection>

        <DetailSection
          title="委托详情"
          section-key="entrust"
          :collapsed="collapsed.entrust"
          @toggle="toggleSection"
        >
          <el-table
            :data="entrustRowsWithSummary"
            border
            size="small"
            row-key="__rowKey"
            :row-class-name="entrustRowClassName"
            empty-text="暂无委托详情"
          >
            <el-table-column type="index" label="序号" width="64" align="center" />
            <el-table-column
              v-for="column in entrustFixedColumns"
              :key="column.prop"
              :prop="column.prop"
              :label="column.label"
              :min-width="column.minWidth || 110"
              align="center"
              show-overflow-tooltip
            />
            <el-table-column
              v-for="group in entrustGroups"
              :key="group.label"
              :label="group.label"
              align="center"
            >
              <el-table-column
                v-for="column in group.children"
                :key="column.prop"
                :prop="column.prop"
                :label="column.label"
                :min-width="column.minWidth || 110"
                align="center"
                show-overflow-tooltip
              />
            </el-table-column>
          </el-table>
        </DetailSection>

        <DetailSection
          title="比对详情"
          section-key="compare"
          :collapsed="collapsed.compare"
          @toggle="toggleSection"
        >
          <el-table
            :data="compareRowsWithSummary"
            border
            size="small"
            row-key="__rowKey"
            :row-class-name="summaryRowClassName"
            empty-text="暂无比对详情"
          >
            <el-table-column type="index" label="序号" width="64" align="center" />
            <el-table-column
              v-for="column in compareFixedColumns"
              :key="column.prop"
              :prop="column.prop"
              :label="column.label"
              :min-width="column.minWidth || 110"
              align="center"
              show-overflow-tooltip
            />
            <el-table-column
              v-for="group in compareGroups"
              :key="group.label"
              :label="group.label"
              align="center"
            >
              <el-table-column
                v-for="column in group.children"
                :key="column.prop"
                :prop="column.prop"
                :label="column.label"
                :min-width="column.minWidth || 110"
                align="center"
                show-overflow-tooltip
              />
            </el-table-column>
          </el-table>
        </DetailSection>

        <DetailSection
          title="样品详情"
          section-key="sample"
          :collapsed="collapsed.sample"
          @toggle="toggleSection"
        >
          <el-table
            :data="sampleRows"
            border
            size="small"
            row-key="__rowKey"
            empty-text="暂无样品详情"
          >
            <el-table-column
              v-for="column in sampleColumns"
              :key="column.prop"
              :prop="column.prop"
              :label="column.label"
              :min-width="column.minWidth || 110"
              align="center"
              show-overflow-tooltip
            />
          </el-table>
        </DetailSection>
      </div>
    </imc-main-container>
  </div>
</template>

<script>
import { callWithErrorMsg } from "@/utils";
import { detailApi } from "@/api/inspectionResultTracking/comprehensiveQuery";

function cloneRow(row) {
  return row ? JSON.parse(JSON.stringify(row)) : {};
}

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function safeObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function formatText(value, fallback = "-") {
  if (value === undefined || value === null || value === "") return fallback;
  return String(value);
}

function createColumn(prop, label, minWidth = 110) {
  return { prop, label, minWidth };
}

function normalizeColumns(columns = []) {
  return safeArray(columns)
    .map((column) => {
      const prop = column.prop || column.field || column.fieldEnName || column.code;
      const label = column.label || column.fieldName || column.name || prop;
      if (!prop || !label) return null;
      return createColumn(prop, label, column.minWidth || column.width || 110);
    })
    .filter(Boolean);
}

function normalizeGroups(groups = []) {
  return safeArray(groups)
    .map((group) => {
      const children = normalizeColumns(group.children || group.columns);
      if (!children.length) return null;
      return {
        label: group.label || group.title || group.name || "检验项目",
        children,
      };
    })
    .filter(Boolean);
}

function withRowKey(rows = [], prefix = "row") {
  return safeArray(rows).map((row, index) => ({
    ...safeObject(row),
    __rowKey: row.__rowKey || row.id || `${prefix}-${index}`,
  }));
}

function appendSummaryRow(rows, summaryRow, label) {
  const normalizedRows = withRowKey(rows, label);
  const normalizedSummary = safeObject(summaryRow);
  if (!Object.keys(normalizedSummary).length) return normalizedRows;
  return [
    ...normalizedRows,
    {
      ...normalizedSummary,
      __rowKey: `${label}-summary`,
      __isSummary: true,
      batchNo: normalizedSummary.batchNo || label,
      entrustCode: normalizedSummary.entrustCode || label,
      rowLabel: normalizedSummary.rowLabel || label,
    },
  ];
}

const defaultReportFixedColumns = [
  createColumn("batchNo", "批次号", 120),
  createColumn("reportEntrustType", "报出委托类型", 150),
  createColumn("judgeResult", "判定结果", 110),
];

const defaultEntrustFixedColumns = [
  createColumn("entrustCode", "委托编码", 120),
  createColumn("entrustUnit", "委托单位", 120),
  createColumn("entruster", "委托人", 110),
  createColumn("entrustType", "委托类型", 130),
  createColumn("sampleCode", "样品编码", 150),
  createColumn("judgeResult", "判定结果", 110),
];

const defaultCompareFixedColumns = [
  createColumn("entrustCode", "委托编码", 130),
  createColumn("sampleType", "小样类型", 130),
  createColumn("sampleCode", "样品编码", 150),
  createColumn("judgeResult", "判定结果", 110),
];

const defaultSampleColumns = [
  createColumn("rowLabel", "检验项目", 120),
  createColumn("granularity", "粒度0-25mm", 120),
  createColumn("item2", "检验项目2", 120),
  createColumn("item3", "检验项目3", 120),
  createColumn("item4", "检验项目4", 120),
  createColumn("item5", "检验项目5", 120),
  createColumn("item6", "检验项目6", 120),
  createColumn("item7", "检验项目7", 120),
  createColumn("inspector", "检验人", 120),
  createColumn("inspectTeam", "检验班组", 120),
  createColumn("inspectTime", "检验时间", 140),
];

export default {
  name: "RawMaterialRegularEntrustDetail",
  components: {
    DetailSection: {
      name: "DetailSection",
      functional: true,
      props: {
        title: String,
        sectionKey: String,
        collapsed: Boolean,
      },
      render(h, context) {
        const { title, sectionKey, collapsed } = context.props;
        return h("section", { class: "detail-section" }, [
          h(
            "div",
            {
              class: "section-head",
              on: { click: () => context.listeners.toggle(sectionKey) },
            },
            [
              h("span", { class: "section-title" }, title),
              h("div", { class: "section-action" }, [
                h("span", { class: "section-action__text" }, collapsed ? "展开" : "收起"),
                h("i", { class: collapsed ? "el-icon-arrow-down" : "el-icon-arrow-up" }),
              ]),
            ],
          ),
          h("div", { directives: [{ name: "show", value: !collapsed }], class: "section-body" }, context.children),
        ]);
      },
    },
  },
  props: {
    row: {
      type: Object,
      default: () => null,
    },
  },
  data() {
    return {
      loading: false,
      detailData: {},
      collapsed: {
        batch: false,
        report: false,
        entrust: false,
        compare: false,
        sample: false,
      },
      requestToken: 0,
    };
  },
  computed: {
    rowData() {
      return cloneRow(this.row);
    },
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
    reportFixedColumns() {
      return normalizeColumns(this.reportDetail.fixedColumns).length
        ? normalizeColumns(this.reportDetail.fixedColumns)
        : defaultReportFixedColumns;
    },
    reportGroups() {
      return normalizeGroups(this.reportDetail.groups || this.reportDetail.columns);
    },
    reportRowsWithSummary() {
      return appendSummaryRow(this.reportDetail.rows, this.reportDetail.standardRow, "标准值范围");
    },
    entrustFixedColumns() {
      return normalizeColumns(this.entrustDetail.fixedColumns).length
        ? normalizeColumns(this.entrustDetail.fixedColumns)
        : defaultEntrustFixedColumns;
    },
    entrustGroups() {
      return normalizeGroups(this.entrustDetail.groups || this.entrustDetail.columns);
    },
    entrustRowsWithSummary() {
      return appendSummaryRow(this.entrustDetail.rows, this.entrustDetail.standardRow, "标准值范围");
    },
    compareFixedColumns() {
      return normalizeColumns(this.compareDetail.fixedColumns).length
        ? normalizeColumns(this.compareDetail.fixedColumns)
        : defaultCompareFixedColumns;
    },
    compareGroups() {
      return normalizeGroups(this.compareDetail.groups || this.compareDetail.columns);
    },
    compareRowsWithSummary() {
      return appendSummaryRow(this.compareDetail.rows, this.compareDetail.deviationRow, "偏差值");
    },
    sampleColumns() {
      return normalizeColumns(this.sampleDetail.columns).length
        ? normalizeColumns(this.sampleDetail.columns)
        : defaultSampleColumns;
    },
    sampleRows() {
      return withRowKey(this.sampleDetail.rows, "sample");
    },
  },
  watch: {
    row: {
      immediate: true,
      deep: true,
      handler() {
        this.loadDetail();
      },
    },
  },
  methods: {
    formatText,
    collapseIconClass(key) {
      return this.collapsed[key] ? "el-icon-arrow-down" : "el-icon-arrow-up";
    },
    toggleSection(key) {
      this.$set(this.collapsed, key, !this.collapsed[key]);
    },
    handleBack() {
      this.$emit("back");
    },
    summaryRowClassName({ row }) {
      return row && row.__isSummary ? "is-summary-row" : "";
    },
    entrustRowClassName({ row, rowIndex }) {
      if (row && row.__isSummary) return "is-summary-row";
      if (row && (row.isCurrent || row.selected || rowIndex === 0)) return "is-current-row";
      return "";
    },
    async loadDetail() {
      const id = this.rowData.id;
      if (!id) {
        this.detailData = { baseInfo: this.rowData };
        return;
      }

      const token = ++this.requestToken;
      this.loading = true;
      try {
        await callWithErrorMsg(detailApi, id, (data) => {
          if (token !== this.requestToken) return;
          this.detailData = safeObject(data);
        });
      } finally {
        if (token === this.requestToken) {
          this.loading = false;
        }
      }
    },
  },
};
</script>

<style scoped lang="scss">
.raw-material-regular-detail {
  width: 100%;
}

.detail-shell {
  min-height: 100%;
  padding: 2px 0 24px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
}

.back-button {
  padding: 0;
  font-size: 14px;
}

.header-divider {
  color: #909399;
}

.page-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.batch-line {
  margin-bottom: 28px;
  font-size: 14px;
  color: #303133;
}

.detail-section {
  margin-bottom: 24px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 28px;
  padding: 0 14px;
  background: #eef4ff;
  color: #303133;
  cursor: pointer;
}

.section-title {
  font-size: 14px;
  font-weight: 500;
}

.section-action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #303133;
  font-size: 13px;
}

.section-action__text {
  line-height: 1;
}

.section-body {
  padding-top: 0;
  background: #fff;
  overflow-x: auto;
}

.section-body--basic {
  padding: 48px 6px 48px;
}

.basic-table {
  width: 98%;
  border-collapse: collapse;
  table-layout: fixed;
  color: #111827;
  font-size: 13px;
}

.basic-table th,
.basic-table td {
  height: 42px;
  padding: 0 14px;
  border: 1px solid #ebeef5;
  text-align: left;
  vertical-align: middle;
}

.basic-table th {
  width: 120px;
  background: #fafafa;
  font-weight: 600;
}

.basic-table td {
  width: 240px;
  background: #fff;
}

.basic-table__group {
  width: 110px;
  text-align: center !important;
  background: #fff !important;
}

::v-deep .el-table th,
::v-deep .el-table td {
  padding: 6px 0;
}

::v-deep .el-table th {
  background: #fafafa;
  color: #303133;
  font-weight: 500;
}

::v-deep .el-table .is-summary-row td {
  background: #fde2e5;
  color: #303133;
}

::v-deep .el-table .is-current-row td {
  background: #74caf0;
  color: #1f2937;
}

@media (max-width: 768px) {
  .section-body--basic {
    padding: 20px 0;
  }

  .basic-table {
    min-width: 900px;
  }
}
</style>
