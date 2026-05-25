<template>
  <div class="auxiliary-spare-detail">
    <imc-main-container>
      <div class="detail-shell" v-loading="loading">
        <div class="page-header">
          <el-button type="text" icon="el-icon-arrow-left" class="back-button" @click="$emit('back')">
            返回
          </el-button>
          <span class="header-divider">|</span>
          <span class="page-title">详情</span>
        </div>

        <div class="summary-line">{{ summaryInfo.label }}：{{ formatText(summaryInfo.value, "") }}</div>

        <DetailSection
          title="组批详情"
          section-key="batch"
          :collapsed="collapsed.batch"
          body-class="section-body--basic"
          @toggle="toggleSection"
        >
          <div class="basic-info-panel">
            <div class="basic-info-panel__group">基础信息</div>
            <el-descriptions class="basic-info-panel__content" :column="3" border>
              <el-descriptions-item
                v-for="item in basicInfoItems"
                :key="item.label"
                :label="item.label"
                :span="item.span"
              >
                {{ item.value }}
              </el-descriptions-item>
            </el-descriptions>
          </div>
        </DetailSection>

        <DetailSection
          title="委托详情"
          section-key="entrust"
          :collapsed="collapsed.entrust"
          @toggle="toggleSection"
        >
          <el-table
            :data="entrustTableRows"
            border
            size="small"
            row-key="__rowKey"
            :row-class-name="entrustRowClassName"
            empty-text="暂无委托详情"
          >
            <el-table-column label="序号" width="60" align="center">
              <template slot-scope="{ row, $index }">
                {{ row.__isSummary ? "" : $index + 1 }}
              </template>
            </el-table-column>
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
              v-for="group in entrustProjectGroups"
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
            <el-table-column
              v-for="column in entrustTailColumns"
              :key="column.prop"
              :prop="column.prop"
              :label="column.label"
              :min-width="column.minWidth || 110"
              align="center"
              show-overflow-tooltip
            />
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
import { buildBasicInfoItems, auxiliarySpareBasicInfoFields } from "./basicInfo";
import { buildSampleDetail } from "./sampleDetail";
import {
  EntrustSourceEnum,
  EntrustTypeEnum,
  InspectResultEnum,
  SmallSampleTypeEnum,
} from "@/constants/comprehensiveQuery";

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

function getOptionLabel(options = [], value) {
  const option = options.find((item) => String(item.value) === String(value));
  return option ? option.label : value;
}

function isTemporaryEntrustType(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  return ["临时委托", "临时", "TEMPORARY", "TEMP", "T", EntrustTypeEnum.TEMPORARY].includes(normalized);
}

function createColumn(prop, label, minWidth = 110) {
  return { prop, label, minWidth };
}

function getProjectKey(project = {}) {
  return `project_${project.inspectionProjectCode || project.id || project.inspectionProjectName || "unknown"}`;
}

function getProjectLabel(project = {}) {
  return project.inspectionProjectName || project.inspectionProjectCode || "检验项目";
}

function collectProjectColumns(projectLists = []) {
  const columnMap = {};
  projectLists.flat().forEach((project) => {
    if (!project) return;
    const key = getProjectKey(project);
    if (!columnMap[key]) {
      columnMap[key] = createColumn(key, getProjectLabel(project), 110);
    }
  });
  return Object.values(columnMap);
}

function assignProjectValues(row, projects = []) {
  safeArray(projects).forEach((project) => {
    row[getProjectKey(project)] = project.inspectionResult;
  });
  return row;
}

function hasValue(value) {
  return value !== undefined && value !== null && value !== "";
}

function formatStandardSymbol(symbol) {
  return Number(symbol) === 0 ? "<" : "<=";
}

function formatStandardRange(project = {}) {
  const min = project.purchaseStandardMin;
  const max = project.purchaseStandardMax;
  const minText = hasValue(min) ? String(min) : "";
  const maxText = hasValue(max) ? String(max) : "";
  if (minText && maxText) {
    return `${minText}${formatStandardSymbol(project.purchaseStandardMinSymbol)}x${formatStandardSymbol(project.purchaseStandardMaxSymbol)}${maxText}`;
  }
  if (minText) return `${minText}${formatStandardSymbol(project.purchaseStandardMinSymbol)}x`;
  if (maxText) return `x${formatStandardSymbol(project.purchaseStandardMaxSymbol)}${maxText}`;
  return "";
}

export default {
  name: "AuxiliarySpareEntrustDetail",
  components: {
    DetailSection: {
      name: "DetailSection",
      functional: true,
      props: {
        title: String,
        sectionKey: String,
        collapsed: Boolean,
        bodyClass: String,
      },
      render(h, context) {
        const { title, sectionKey, collapsed, bodyClass } = context.props;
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
            ]
          ),
          h(
            "div",
            {
              directives: [{ name: "show", value: !collapsed }],
              class: ["section-body", bodyClass],
            },
            context.children
          ),
        ]);
      },
    },
  },
  props: {
    row: {
      type: Object,
      default: () => null,
    },
    detailApi: {
      type: Function,
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      detailData: {},
      collapsed: {
        batch: false,
        entrust: false,
        sample: false,
      },
      requestToken: 0,
    };
  },
  computed: {
    rowData() {
      return cloneRow(this.row);
    },
    isTemporaryDetail() {
      return isTemporaryEntrustType(this.rowData.entrustmentType);
    },
    baseInfo() {
      return {
        ...this.rowData,
        ...this.normalizeBaseInfo(this.detailData),
      };
    },
    summaryInfo() {
      const code = this.baseInfo.entrustmentCode || this.rowData.entrustmentCode;
      if (this.isTemporaryDetail) {
        return { label: "委托编码", value: code };
      }
      return { label: "批次号", value: this.baseInfo.batchNo || this.rowData.batchNo };
    },
    basicInfoItems() {
      return buildBasicInfoItems(auxiliarySpareBasicInfoFields, {
        baseInfo: this.baseInfo,
        rowData: this.rowData,
      });
    },
    entrustProjectLists() {
      return safeArray(this.detailData.entrustVOList).flatMap((entrust) =>
        safeArray(entrust.sampleVOList).map((sample) => safeArray(sample.projectVOList))
      );
    },
    entrustFixedColumns() {
      return [
        createColumn("entrustCode", "委托编码", 110),
        createColumn("entrustUnit", "委托单位", 110),
        createColumn("entruster", "委托人", 100),
        createColumn("sampleType", "委托类型", 120),
        createColumn("sampleCode", "样品编码", 130),
        createColumn("judgeResult", "判定结果", 100),
      ];
    },
    entrustProjectGroups() {
      const children = collectProjectColumns(this.entrustProjectLists);
      return children.length ? [{ label: "检验项目", children }] : [];
    },
    entrustTailColumns() {
      return [createColumn("issueTime", "委托下发时间", 140)];
    },
    entrustRows() {
      return safeArray(this.detailData.entrustVOList).map((entrust, index) => {
        const projects = safeArray(entrust.sampleVOList).flatMap((sample) => safeArray(sample.projectVOList));
        const row = {
          __rowKey: entrust.id || entrust.entrustmentCode || `entrust-${index}`,
          entrustCode: entrust.entrustmentCode,
          entrustUnit: entrust.entrustmentOrg,
          entruster: entrust.entrustmentPerson,
          sampleType: getOptionLabel(SmallSampleTypeEnum.options, entrust.sampleType),
          sampleCode: entrust.smallSampleCodes,
          judgeResult: getOptionLabel(InspectResultEnum.options, entrust.judgementResult),
          issueTime: entrust.rowCreate,
        };
        return assignProjectValues(row, projects);
      });
    },
    entrustTableRows() {
      const rows = [...this.entrustRows];
      const standardRow = this.buildEntrustStandardRow();
      if (Object.keys(standardRow).length) {
        rows.push(standardRow);
      }
      return rows;
    },
    sampleDetail() {
      return buildSampleDetail(this.detailData);
    },
    sampleColumns() {
      return this.sampleDetail.columns;
    },
    sampleRows() {
      return this.sampleDetail.rows;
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
    toggleSection(key) {
      this.$set(this.collapsed, key, !this.collapsed[key]);
    },
    entrustRowClassName({ row, rowIndex }) {
      if (row?.__isSummary) return "is-summary-row";
      return rowIndex === 0 ? "is-current-row" : "";
    },
    buildEntrustStandardRow() {
      if (this.isTemporaryDetail) return {};

      const row = {
        __rowKey: "standard-row",
        __isSummary: true,
        entrustCode: "标准值范围",
        entrustUnit: "",
        entruster: "",
        sampleType: "",
        sampleCode: "",
        judgeResult: "",
        issueTime: "",
      };

      this.entrustProjectLists.flat().forEach((project) => {
        const range = formatStandardRange(project);
        if (range && !row[getProjectKey(project)]) {
          row[getProjectKey(project)] = range;
        }
      });

      return this.entrustProjectGroups.some((group) =>
        safeArray(group.children).some((column) => row[column.prop])
      ) ? row : {};
    },
    normalizeBaseInfo(data) {
      const reportInfo = safeObject(data.reportInfo);
      return {
        batchNo: data.batchNo,
        entrustSource: getOptionLabel(EntrustSourceEnum.options, data.entrustSource),
        materialCode: data.materialCode,
        materialName: data.materialName,
        samplingPosition: data.samplingPosition,
        entrustCount: data.entrustCount,
        reportTime: data.reportTime,
        entrustmentCode: reportInfo.entrustmentCode,
      };
    },
    normalizeDetail(data) {
      const normalized = safeObject(data);
      return normalized;
    },
    async loadDetail() {
      const id = this.rowData.id;
      if (!id) {
        this.detailData = this.normalizeDetail(this.rowData);
        return;
      }

      const token = ++this.requestToken;
      this.loading = true;
      try {
        await callWithErrorMsg(this.detailApi, {
          id,
          batchNo: this.rowData.batchNo,
          entrustmentType: this.rowData.entrustmentType,
          entrustSource: this.rowData.entrustSource,
          heatTapNo: this.rowData.heatTapNo,
          pourNo: this.rowData.pourNo,
        }, (data) => {
          if (token !== this.requestToken) return;
          this.detailData = this.normalizeDetail(data);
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
.auxiliary-spare-detail {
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
  margin-bottom: 22px;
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

.summary-line {
  margin: 0 0 26px 8px;
  font-size: 14px;
  color: #111827;
}

.detail-section {
  margin-bottom: 44px;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 26px;
  padding: 0 12px;
  background: #eef4ff;
  color: #111827;
  cursor: pointer;
}

.section-title {
  font-size: 13px;
  font-weight: 500;
}

.section-action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #111827;
  font-size: 13px;
}

.section-action__text {
  line-height: 1;
}

.section-body {
  background: #fff;
  overflow-x: auto;
}

.section-body--basic {
  padding: 48px 6px 0;
}

.basic-info-panel {
  display: flex;
  width: 98%;
  color: #111827;
  font-size: 13px;
}

.basic-info-panel__group {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 120px;
  width: 120px;
  border: 1px solid #ebeef5;
  border-right: 0;
  background: #fff;
  font-weight: 600;
}

.basic-info-panel__content {
  flex: 1;
  min-width: 0;
}

::v-deep .basic-info-panel__content .el-descriptions__body {
  background: #fff;
}

::v-deep .basic-info-panel__content .el-descriptions-item__cell {
  height: 42px;
  padding: 0 14px;
}

::v-deep .basic-info-panel__content .el-descriptions-item__label {
  width: 118px;
  color: #111827;
  background: #fafafa;
  font-weight: 600;
}

::v-deep .basic-info-panel__content .el-descriptions-item__content {
  min-width: 180px;
  color: #111827;
}

::v-deep .el-table th,
::v-deep .el-table td {
  padding: 6px 0;
}

::v-deep .el-table th {
  background: #fafafa;
  color: #111827;
  font-weight: 500;
}

::v-deep .el-table .is-current-row td {
  background: #76c9ec;
  color: #111827;
}

::v-deep .el-table .is-summary-row td {
  background: #fde2e5;
  color: #303133;
}

@media (max-width: 768px) {
  .section-body--basic {
    padding: 20px 0 0;
  }

  .basic-info-panel {
    min-width: 900px;
  }
}
</style>
