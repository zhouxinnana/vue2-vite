<template>
  <div class="raw-material-entrust-detail">
    <imc-main-container>
      <div class="detail-shell" v-loading="loading">
        <div class="page-header">
          <el-button type="text" icon="el-icon-arrow-left" class="back-button" @click="handleBack">
            返回
          </el-button>
          <span class="header-divider">|</span>
          <span class="page-title">详情</span>
        </div>

        <div class="batch-line">
          {{ summaryInfo.label }}：{{ formatText(summaryInfo.value, "") }}
        </div>

        <DetailSection
          title="组批详情"
          section-key="batch"
          :collapsed="collapsed.batch"
          body-class="section-body--basic"
          @toggle="toggleSection"
        >
          <div class="basic-info-panel">
            <div class="basic-info-panel__group">基础信息</div>
            <el-descriptions
              class="basic-info-panel__content"
              :column="3"
              border
            >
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
          v-for="section in detailSections"
          :key="section.key"
          :title="section.title"
          :section-key="section.key"
          :collapsed="collapsed[section.key]"
          @toggle="toggleSection"
        >
          <el-table
            v-if="section.type === 'group-table'"
            :data="section.rows"
            border
            size="small"
            row-key="__rowKey"
            :row-class-name="section.rowClassName"
            :span-method="section.spanMethod"
            :empty-text="section.emptyText"
          >
            <el-table-column label="序号" width="64" align="center">
              <template slot-scope="{ row, $index }">
                {{ section.indexFormatter ? section.indexFormatter(row, $index) : $index + 1 }}
              </template>
            </el-table-column>
            <el-table-column
              v-for="column in section.fixedColumns"
              :key="column.prop"
              :prop="column.prop"
              :label="column.label"
              :min-width="column.minWidth || 110"
              align="center"
              show-overflow-tooltip
            />
            <el-table-column
              v-for="group in section.groups"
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
              v-for="column in section.tailColumns"
              :key="column.prop"
              :prop="column.prop"
              :label="column.label"
              :min-width="column.minWidth || 110"
              align="center"
              show-overflow-tooltip
            />
          </el-table>

          <el-table
            v-else
            :data="section.rows"
            border
            size="small"
            row-key="__rowKey"
            :empty-text="section.emptyText"
          >
            <el-table-column
              v-for="column in section.columns"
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
import { bulkDetailApi } from "@/api/trackingOfTestResults/comprehensiveQuery";
import { buildCompareDetail } from "./compareDetail";
import { buildSampleDetail } from "./sampleDetail";
import { getInspectResultLabel } from "./resultLabel";
import { buildBasicInfoItems, rawMaterialBasicInfoFields } from "./basicInfo";
import {
  EntrustSourceEnum,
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

function formatPurchaseStandardRange(project = {}) {
  const min = project.purchaseStandardMin;
  const max = project.purchaseStandardMax;
  const minText = hasValue(min) ? String(min) : "";
  const maxText = hasValue(max) ? String(max) : "";

  if (minText && maxText) {
    return `${minText}${formatStandardSymbol(project.purchaseStandardMinSymbol)}x${formatStandardSymbol(project.purchaseStandardMaxSymbol)}${maxText}`;
  }
  if (minText) {
    return `${minText}${formatStandardSymbol(project.purchaseStandardMinSymbol)}x`;
  }
  if (maxText) {
    return `x${formatStandardSymbol(project.purchaseStandardMaxSymbol)}${maxText}`;
  }
  return "";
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

function isTemporaryEntrustType(value) {
  const normalized = String(value ?? "").trim().toUpperCase();
  if (!normalized) return false;
  return ["临时委托", "临时", "TEMPORARY", "TEMP", "T", "3"].includes(normalized);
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
  createColumn("sampleType", "小样类型", 130),
  createColumn("sampleCode", "样品编码", 150),
  createColumn("judgeResult", "判定结果", 110),
];

const defaultTemporaryEntrustGroups = [
  {
    label: "成分",
    children: [
      createColumn("itemB", "检验项目B", 110),
      createColumn("itemD", "检验项目D", 110),
      createColumn("itemE", "检验项目E", 110),
    ],
  },
  {
    label: "水分",
    children: [
      createColumn("itemF", "检验项目F", 110),
      createColumn("itemG", "检验项目G", 110),
    ],
  },
];

const defaultTemporaryEntrustTailColumns = [
  createColumn("issueTime", "委托下发时间", 150),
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
  name: "RawMaterialEntrustDetail",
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
            ],
          ),
          h(
            "div",
            {
              directives: [{ name: "show", value: !collapsed }],
              class: ["section-body", bodyClass],
            },
            context.children,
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
      default: bulkDetailApi,
    },
    basicFields: {
      type: Array,
      default: () => rawMaterialBasicInfoFields,
    },
    fieldMode: {
      type: String,
      default: "standard",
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
    isLegacyFieldMode() {
      return this.fieldMode === "legacy";
    },
    entrustTypeValue() {
      return this.isLegacyFieldMode
        ? this.rowData.entrustmentType ?? this.rowData.entrustType
        : this.rowData.entrustmentType;
    },
    isTemporaryDetail() {
      return isTemporaryEntrustType(this.entrustTypeValue);
    },
    summaryInfo() {
      if (this.isTemporaryDetail) {
        return {
          label: "委托编码",
          value: this.isLegacyFieldMode
            ? (this.baseInfo.entrustCode ||
                this.baseInfo.entrustmentCode ||
                this.rowData.entrustCode ||
                this.rowData.entrustmentCode ||
                this.baseInfo.batchNo ||
                this.rowData.batchNo)
            : (this.baseInfo.entrustmentCode ||
                this.rowData.entrustmentCode ||
                this.baseInfo.batchNo ||
                this.rowData.batchNo),
        };
      }

      return {
        label: "批次号",
        value: this.baseInfo.batchNo || this.rowData.batchNo,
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
    basicInfoFields() {
      return this.basicFields;
    },
    basicInfoItems() {
      return buildBasicInfoItems(this.basicInfoFields, {
        baseInfo: this.baseInfo,
        rowData: this.rowData,
      });
    },
    reportFixedColumns() {
      const columns = normalizeColumns(this.reportDetail.fixedColumns);
      return columns.length ? columns : defaultReportFixedColumns;
    },
    reportGroups() {
      return normalizeGroups(this.reportDetail.groups || this.reportDetail.columns);
    },
    reportRowsWithSummary() {
      return appendSummaryRow(this.reportDetail.rows, this.reportDetail.standardRow, "标准值范围");
    },
    entrustFixedColumns() {
      const columns = normalizeColumns(this.entrustDetail.fixedColumns);
      return columns.length ? columns : defaultEntrustFixedColumns;
    },
    entrustGroups() {
      const groups = normalizeGroups(this.entrustDetail.groups || this.entrustDetail.columns);
      if (groups.length) return groups;
      return this.isTemporaryDetail ? defaultTemporaryEntrustGroups : [];
    },
    entrustTailColumns() {
      const columns = normalizeColumns(this.entrustDetail.tailColumns);
      if (columns.length) return columns;
      return this.isTemporaryDetail ? defaultTemporaryEntrustTailColumns : [];
    },
    entrustRows() {
      return withRowKey(this.entrustDetail.rows, "entrust");
    },
    entrustRowsWithSummary() {
      return appendSummaryRow(this.entrustDetail.rows, this.entrustDetail.standardRow, "标准值范围");
    },
    compareFixedColumns() {
      const columns = normalizeColumns(this.compareDetail.fixedColumns);
      return columns.length ? columns : defaultCompareFixedColumns;
    },
    compareGroups() {
      return normalizeGroups(this.compareDetail.groups || this.compareDetail.columns);
    },
    compareRowsWithSummary() {
      return withRowKey(this.compareDetail.rows, "compare");
    },
    sampleColumns() {
      const columns = normalizeColumns(this.sampleDetail.columns);
      return columns.length ? columns : defaultSampleColumns;
    },
    sampleRows() {
      return withRowKey(this.sampleDetail.rows, "sample");
    },
    detailSections() {
      if (this.isTemporaryDetail) {
        return [
          this.createEntrustSection(false),
          this.createSampleSection(),
        ];
      }

      return [
        this.createReportSection(),
        this.createEntrustSection(true),
        this.createCompareSection(),
        this.createSampleSection(),
      ];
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
    handleBack() {
      this.$emit("back");
    },
    summaryRowClassName({ row }) {
      return row && row.__isSummary ? "is-summary-row" : "";
    },
    compareRowClassName({ row }) {
      return row && row.__isCompareDeviation ? "is-compare-deviation-row" : "";
    },
    entrustRowClassName({ row, rowIndex }) {
      if (row && row.__isSummary) return "is-summary-row";
      if (row && (row.isCurrent || row.selected || rowIndex === 0)) return "is-current-row";
      return "";
    },
    compareIndexFormatter(row) {
      return row && row.__isCompareDeviation ? "" : row.__compareGroupIndex || "";
    },
    compareSpanMethod({ row, columnIndex }) {
      const fixedColumnCount = this.compareFixedColumns.length;
      if (row && row.__isCompareDeviation) {
        if (columnIndex === 1) return { rowspan: 1, colspan: fixedColumnCount };
        if (columnIndex > 1 && columnIndex <= fixedColumnCount) {
          return { rowspan: 0, colspan: 0 };
        }
        return { rowspan: 1, colspan: 1 };
      }

      if (columnIndex === 0) {
        return row && row.__isFirstInCompareGroup
          ? { rowspan: 2, colspan: 1 }
          : { rowspan: 0, colspan: 0 };
      }

      return { rowspan: 1, colspan: 1 };
    },
    createReportSection() {
      return {
        key: "report",
        title: "报出详情",
        type: "group-table",
        fixedColumns: this.reportFixedColumns,
        groups: this.reportGroups,
        tailColumns: [],
        rows: this.reportRowsWithSummary,
        rowClassName: this.summaryRowClassName,
        emptyText: "暂无报出详情",
      };
    },
    createEntrustSection(withSummary) {
      return {
        key: "entrust",
        title: "委托详情",
        type: "group-table",
        fixedColumns: this.entrustFixedColumns,
        groups: this.entrustGroups,
        tailColumns: withSummary ? [] : this.entrustTailColumns,
        rows: withSummary ? this.entrustRowsWithSummary : this.entrustRows,
        rowClassName: this.entrustRowClassName,
        emptyText: "暂无委托详情",
      };
    },
    createCompareSection() {
      return {
        key: "compare",
        title: "比对详情",
        type: "group-table",
        fixedColumns: this.compareFixedColumns,
        groups: this.compareGroups,
        tailColumns: [],
        rows: this.compareRowsWithSummary,
        rowClassName: this.compareRowClassName,
        spanMethod: this.compareSpanMethod,
        indexFormatter: this.compareIndexFormatter,
        emptyText: "暂无比对详情",
      };
    },
    createSampleSection() {
      return {
        key: "sample",
        title: "样品详情",
        type: "flat-table",
        columns: this.sampleColumns,
        rows: this.sampleRows,
        emptyText: "暂无样品详情",
      };
    },
    formatEntrustSource(value) {
      const option = (EntrustSourceEnum.options || []).find(
        (item) => String(item.value) === String(value)
      );
      return option ? option.label : value;
    },
    getSmallSampleTypeLabel(value) {
      const option = (SmallSampleTypeEnum.options || []).find(
        (item) => String(item.value) === String(value)
      );
      return option ? option.label : value || "-";
    },
    getInspectResultLabel,
    buildDetailPayload() {
      return this.isLegacyFieldMode
        ? this.buildLegacyDetailPayload()
        : this.buildStandardDetailPayload();
    },
    buildStandardDetailPayload() {
      return {
        id: this.rowData.id,
        batchNo: this.rowData.batchNo,
        entrustmentType: this.rowData.entrustmentType,
        entrustSource: this.rowData.entrustSource,
        heatTapNo: this.rowData.heatTapNo,
        pourNo: this.rowData.pourNo,
      };
    },
    buildLegacyDetailPayload() {
      return {
        id: this.rowData.id,
        batchNo: this.rowData.batchNo,
        entrustmentType: this.rowData.entrustmentType ?? this.rowData.entrustType,
        entrustSource: this.rowData.entrustSource,
        heatTapNo: this.rowData.heatTapNo || this.rowData.heatNumber,
        pourNo: this.rowData.pourNo || this.rowData.tankNo,
      };
    },
    normalizeBaseInfo(data) {
      return this.isLegacyFieldMode
        ? this.normalizeLegacyBaseInfo(data)
        : this.normalizeStandardBaseInfo(data);
    },
    normalizeStandardBaseInfo(data) {
      const reportInfo = safeObject(data.reportInfo);
      return {
        batchNo: data.batchNo,
        entrustSource: this.formatEntrustSource(data.entrustSource),
        materialCode: data.materialCode,
        materialName: data.materialName,
        samplingPosition: data.samplingPosition,
        entrustCount: data.entrustCount,
        reportTime: data.reportTime,
        entrustmentCode: reportInfo.entrustmentCode,
      };
    },
    normalizeLegacyBaseInfo(data) {
      const reportInfo = safeObject(data.reportInfo);
      return {
        batchNo: data.batchNo,
        entrustSource: this.formatEntrustSource(data.entrustSource),
        materialCode: data.materialCode,
        materialName: data.materialName,
        samplingPosition: data.samplingPosition || data.samplingPoint || data.samplePoint,
        entrustCount: data.entrustCount || data.entrustQuantity,
        reportTime: data.reportTime || data.publishTime,
        entrustCode: reportInfo.entrustmentCode,
        entrustmentCode: reportInfo.entrustmentCode,
      };
    },
    createProjectGroup(projectLists) {
      const children = collectProjectColumns(projectLists);
      return children.length ? [{ label: "检验项目", children }] : [];
    },
    buildPurchaseStandardRow(projects = [], baseRow = {}) {
      const row = { ...baseRow };

      safeArray(projects).forEach((project) => {
        const range = formatPurchaseStandardRange(project);
        if (range && !row[getProjectKey(project)]) {
          row[getProjectKey(project)] = range;
        }
      });

      return Object.keys(row).length > Object.keys(baseRow).length ? row : {};
    },
    normalizeReportDetail(data) {
      const sampleResultList = safeArray(data.sampleResultList);
      const projectLists = sampleResultList.map((sample) => safeArray(sample.projectVOList));
      const groups = this.createProjectGroup(projectLists);
      const rows = sampleResultList.map((sample, index) => {
        const row = {
          __rowKey: sample.id || sample.smallSampleCode || `report-${index}`,
          batchNo: data.batchNo,
          reportEntrustType: sample.smallSampleName || sample.smallSampleCode,
          judgeResult: this.getInspectResultLabel(sample.judgmentResult ?? sample.judgementResult),
        };
        return assignProjectValues(row, sample.projectVOList);
      });

      return {
        fixedColumns: defaultReportFixedColumns,
        groups,
        rows,
        standardRow: this.buildPurchaseStandardRow(projectLists.flat(), {
          batchNo: "标准值范围",
          reportEntrustType: "",
          judgeResult: "",
        }),
      };
    },
    normalizeEntrustDetail(data) {
      const entrustVOList = safeArray(data.entrustVOList);
      const projectLists = entrustVOList.flatMap((entrust) =>
        safeArray(entrust.sampleVOList).map((sample) => safeArray(sample.projectVOList))
      );
      const groups = this.createProjectGroup(projectLists);
      const rows = entrustVOList.map((entrust, index) => {
        const projects = safeArray(entrust.sampleVOList).flatMap((sample) => safeArray(sample.projectVOList));
        const row = {
          __rowKey: entrust.id || entrust.entrustmentCode || `entrust-${index}`,
          entrustCode: entrust.entrustmentCode,
          entrustUnit: entrust.entrustmentOrg,
          entruster: entrust.entrustmentPerson,
          sampleType: this.getSmallSampleTypeLabel(entrust.sampleType),
          sampleCode: entrust.smallSampleCodes,
          judgeResult: this.getInspectResultLabel(entrust.judgementResult),
          issueTime: entrust.rowCreate,
        };
        return assignProjectValues(row, projects);
      });

      return {
        fixedColumns: this.isTemporaryDetail
          ? defaultEntrustFixedColumns
          : [
              createColumn("entrustCode", "委托编码", 120),
              createColumn("entrustUnit", "委托单位", 120),
              createColumn("entruster", "委托人", 110),
              createColumn("sampleType", "小样类型", 130),
              createColumn("sampleCode", "样品编码", 150),
              createColumn("judgeResult", "判定结果", 110),
            ],
        groups,
        tailColumns: this.isTemporaryDetail ? defaultTemporaryEntrustTailColumns : [],
        rows,
        standardRow: this.isTemporaryDetail
          ? {}
          : this.buildPurchaseStandardRow(projectLists.flat(), {
              entrustCode: "标准值范围",
              entrustUnit: "",
              entruster: "",
              sampleType: "",
              sampleCode: "",
              judgeResult: "",
            }),
      };
    },
    normalizeCompareDetail(entrustDetail) {
      const compareDetail = buildCompareDetail(entrustDetail);
      return {
        fixedColumns: defaultCompareFixedColumns,
        groups: compareDetail.groups,
        rows: compareDetail.rows,
        deviationRow: {},
      };
    },
    normalizeSampleDetail(data) {
      return buildSampleDetail(data);
    },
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
    async loadDetail() {
      const payload = this.buildDetailPayload();
      if (!payload.id) {
        this.detailData = this.normalizeBulkDetail(this.rowData);
        return;
      }

      const token = ++this.requestToken;
      this.loading = true;
      try {
        await callWithErrorMsg(this.detailApi, payload, (data) => {
          if (token !== this.requestToken) return;
          this.detailData = this.normalizeBulkDetail(data);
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
.raw-material-entrust-detail {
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
  flex: 0 0 110px;
  width: 110px;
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
  width: 120px;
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
  color: #303133;
  font-weight: 500;
}

::v-deep .el-table .is-summary-row td {
  background: #fde2e5;
  color: #303133;
}

::v-deep .el-table .is-compare-deviation-row td {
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

  .basic-info-panel {
    min-width: 900px;
  }
}
</style>
