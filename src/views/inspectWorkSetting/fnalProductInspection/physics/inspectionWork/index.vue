<template>
  <div class="inspection-work-page">
    <imc-main-container>
      <ImcUnderlineTabs
        v-model="rollType"
        :options="rollTypeTabs"
        direction="horizontal"
        size="default"
        class="roll-type-tabs"
        @change="handleRollTypeChange"
      />

      <div class="inspection-work-layout">
        <ImcUnderlineTabs
          v-model="selectedExperimentProject"
          :options="experimentProjectTabs"
          direction="vertical"
          indicator-position="left"
          size="default"
          class="project-tabs"
          @change="handleProjectChange"
        >
          <template #suffix="{ item }">
            <span class="project-count">({{ item.count || 0 }})</span>
          </template>
        </ImcUnderlineTabs>

        <div class="inspection-work-main">
          <customSearchForm
            v-model="query"
            :columns="searchColumns"
            @search="handleSearch"
            @reset="handleReset"
          >
            <template #extra> </template>
          </customSearchForm>
          <el-radio-group
            v-model="entrustedType"
            class="inspect-type-tabs"
            @change="handleEntrustedTypeChange"
          >
            <el-radio
              v-for="item in entrustedTypeTabs"
              :key="item.value"
              :label="item.value"
            >
              {{ item.label }}
            </el-radio>
          </el-radio-group>

          <div class="tool-wrapp">
            <div class="table-header-button">
              <el-button
                plain
                size="small"
                :disabled="!selectedRows.length"
                @click="handleRetention"
              >
                留样
              </el-button>
              <el-button
                plain
                size="small"
                :disabled="!selectedRows.length"
                @click="handleBatchReturn"
              >
                批量退回
              </el-button>
              <el-button plain size="small" @click="handleReprintLabel"
                >补打样品标签</el-button
              >
              <el-button
                type="primary"
                size="small"
                :disabled="!selectedRows.length"
                @click="handleBatchSubmit"
              >
                批量提交
              </el-button>
              <el-button
                type="primary"
                size="small"
                @click="handleOpenImportDialog"
                disabled
                >导入</el-button
              >
            </div>
          </div>

          <imc-table
            class="inspection-work-table"
            :data="tableData"
            border
            useSelection
            height="auto"
            row-key="id"
            @row-click="handleRowClick"
          >
            <TableColumnItem
              v-for="item in tableColumns"
              :key="item.fieldEnName"
              :column="item"
              :dict="dict"
            />

            <el-table-column
              fixed="right"
              label="操作"
              width="150"
              align="center"
            >
              <template #default="{ row }">
                <imc-button
                  type="text"
                  @click.stop="handleSubmit([row], '提交')"
                  >提交</imc-button
                >
                <imc-button
                  type="text"
                  @click.stop="openReturnDialog([row], '退回')"
                  >退回</imc-button
                >
              </template>
            </el-table-column>
          </imc-table>

          <div class="pagination-wrapper">
            <imc-pagination :page-sizes="[15, 20, 50, 100]" />
          </div>

          <section class="sub-inspection-work-section">
            <div
              v-if="currentRow"
              v-loading="subInspectionLoading"
              class="sub-inspection-work-section__body"
            >
              <SubInspectionWork
                ref="subInspectionWorkRef"
                :data="currentRow"
                :inspect-type="inspectType"
                :row-id="currentRow?.id"
                @file-change="handleFileChange"
                @data-change="handleDataChange"
                @init-data="handleInitData"
              />
            </div>

            <div v-else class="sub-inspection-work-section__empty">
              点击上方任一记录查看子表
            </div>
          </section>
        </div>
      </div>
    </imc-main-container>

    <RetentionDialog
      :visible.sync="retentionVisible"
      :title="retentionTitle"
      :data="retentionData"
      :roll-type="rollType"
      @success="handleActionSuccess"
    />
    <BatchReturn
      :visible.sync="returnVisible"
      :title="returnTitle"
      :data="returnData"
      :roll-type="rollType"
      @success="handleActionSuccess"
    />
    <ImportDialog
      :visible.sync="importVisible"
      title="导入"
      @close="handleImportClose"
    />
    <PrintDialog
      :visible.sync="printFormVisible"
      title="补打印一次加密标签"
      :barcodes="printData"
      @print-confirm="handleUpdatePrintFlag"
      @cancel="handleCancel"
    />
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import { dict } from "@/utils/constants";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import ImcUnderlineTabs from "@/components/imc/UnderlineTabs.vue";
import {
  DEFAULT_INSPECT_TYPE as DEFAULT_ENTRUSTED_TYPE,
  DEFAULT_ROLL_TYPE,
} from "@/constants/inspectionWork.js";
import {
  TableColumn as INSPECTION_WORK_TABLE_COLUMNS,
  buildExperimentProjectTabs,
  formData as INSPECTION_WORK_SEARCH_COLUMNS,
  rollingTabs as ROLL_TYPE_OPTIONS,
  sampleTabs as INSPECT_TYPE_OPTIONS,
} from "./data.js";
import TableColumnItem from "./TableColumnItem.vue";
import BatchReturn from "./BatchReturn.vue";
import RetentionDialog from "./RetentionDialog.vue";
import SubInspectionWork from "./SubInspectionWork.vue";
import ImportDialog from "./ImportDialog.vue";
import PrintDialog from "@/components/print/PrintDialog.vue";
import { buildInitialResultValues } from "./SubInspectionWorkData";
import {
  getPhysicsInspectionWorkExperimentProjectCountApi,
  getPhysicsInspectionWorkPageListApi,
  postPhysicsInspectionWorkSubmitApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/heatRollInspectionWork";

const EMPTY_SUB_LIST = [];

export default {
  name: "PhysicsInspectionWork",
  props: {
    inspectType: {
      type: [String, Number],
      default: "",
    },
  },
  components: {
    customSearchForm,
    ImcUnderlineTabs,
    TableColumnItem,
    BatchReturn,
    RetentionDialog,
    SubInspectionWork,
    ImportDialog,
    PrintDialog,
  },
  mixins: [BasePager],
  data() {
    return {
      query: {},
      searchColumns: INSPECTION_WORK_SEARCH_COLUMNS,
      tableColumns: INSPECTION_WORK_TABLE_COLUMNS,
      rollTypeTabs: ROLL_TYPE_OPTIONS,
      entrustedTypeTabs: INSPECT_TYPE_OPTIONS,
      experimentProjectTabs: [],
      rollType: DEFAULT_ROLL_TYPE,
      entrustedType: DEFAULT_ENTRUSTED_TYPE,
      selectedExperimentProject: "",
      returnVisible: false,
      returnTitle: "退回",
      returnData: [],
      retentionVisible: false,
      retentionTitle: "留样",
      retentionData: [],
      importVisible: false,
      printData: [],
      printFormVisible: false,
      currentRow: null,
      subInspectionLoading: false,
      fileIdsMap: {},
      subInspectionDraftMap: {},
    };
  },
  computed: {
    dict: () => dict,
  },
  methods: {
    clearSelection() {
      this.selectionMap = {};
      this.curSelectionLen = 0;
      this.$sortIndex = 1;
      this.tableRef?.clearSelection?.();
    },
    hasExperimentProjectTab(value) {
      return this.experimentProjectTabs.some(
        (item) => String(item.value) === String(value),
      );
    },
    resolveExperimentProjectSelection(projectTabs = []) {
      const currentValue = String(this.selectedExperimentProject ?? "");
      if (
        currentValue &&
        projectTabs.some((item) => String(item.value) === currentValue)
      ) {
        return currentValue;
      }

      return String(projectTabs[0]?.value ?? "");
    },
    buildQueryPayload() {
      return {
        entrustedCode: this.query.entrustedCode || "",
        grade: this.query.grade || "",
        batchNo: this.query.batchNo || "",
        makeupCode: this.query.makeupCode || "",
        coilNo: this.query.coilNo || "",
        experimentType: this.query.experimentType || "",
        entrustedType: this.entrustedType,
      };
    },
    buildSubInspectionRow(row, subList = EMPTY_SUB_LIST) {
      const normalizedRow = this.normalizeWorkRow(row);
      const nextSubList = this.normalizeSubInspectionList(subList);

      return {
        ...normalizedRow,
        sampleCode:
          nextSubList[0]?.sampleCode ||
          normalizedRow.makeupCode ||
          normalizedRow.entrustedCode ||
          normalizedRow.coilNo ||
          normalizedRow.id ||
          "",
        subVOList: nextSubList,
      };
    },
    handleFileChange({ rowId, type, fileIds }) {
      if (!this.fileIdsMap[rowId]) {
        this.fileIdsMap[rowId] = {
          photoFileIds: [],
          metallographicReportFileIds: [],
        };
      }
      if (type === "photo") {
        this.fileIdsMap[rowId].photoFileIds = fileIds;
      } else if (type === "metallographic") {
        this.fileIdsMap[rowId].metallographicReportFileIds = fileIds;
      }
    },
    handleDataChange({ rowId, projectCode, resultValue }) {
      if (
        !this.currentRow ||
        this.getRowKey(this.currentRow.id) !== this.getRowKey(rowId)
      )
        return;
      const currentSubList = this.currentRow.subVOList;
      if (!currentSubList) return;
      const nextSubList = currentSubList.map((item) =>
        item.projectCode === projectCode ? { ...item, resultValue } : item,
      );
      this.currentRow.subVOList = nextSubList;
      this.setSubInspectionDraft(rowId, nextSubList);
    },
    handleInitData({ rowId, values }) {
      if (
        !this.currentRow ||
        this.getRowKey(this.currentRow.id) !== this.getRowKey(rowId)
      )
        return;

      const existingDraft = this.getSubInspectionDraft(rowId);
      if (existingDraft && existingDraft.length) return;

      const currentSubList = this.currentRow.subVOList;
      if (!currentSubList) return;

      const nextSubList = this.applyResultValuesToSubList(
        currentSubList,
        values,
      );
      this.currentRow.subVOList = nextSubList;
      this.setSubInspectionDraft(rowId, nextSubList);
    },
    applyResultValuesToSubList(subList = [], values = {}) {
      return this.normalizeSubInspectionList(subList).map((item) => ({
        ...item,
        resultValue:
          values[item.projectCode] !== undefined
            ? values[item.projectCode]
            : item.resultValue,
      }));
    },
    getRowKey(rowId) {
      return String(rowId ?? "");
    },
    buildInitializedSubList(row) {
      const baseSubList = Array.isArray(row.subVOList)
        ? row.subVOList
        : EMPTY_SUB_LIST;
      const values = buildInitialResultValues({
        ...row,
        subVOList: baseSubList,
      });
      return this.applyResultValuesToSubList(baseSubList, values);
    },
    setSubInspectionDraft(rowId, subList = []) {
      const key = this.getRowKey(rowId);
      if (!key) return;
      this.$set(
        this.subInspectionDraftMap,
        key,
        this.normalizeSubInspectionList(subList),
      );
    },
    getSubInspectionDraft(rowId) {
      const key = this.getRowKey(rowId);
      const draft = this.subInspectionDraftMap[key];
      return Array.isArray(draft)
        ? this.normalizeSubInspectionList(draft)
        : null;
    },
    normalizeSubInspectionList(list = []) {
      return (Array.isArray(list) ? list : []).map((item) => ({ ...item }));
    },
    normalizeWorkRow(row = {}) {
      return { ...row };
    },
    async loadExperimentProjectCount() {
      let projectTabs = [];

      await callWithErrorMsg(
        getPhysicsInspectionWorkExperimentProjectCountApi,
        {
          inspectType: this.inspectType,
          rollType: this.rollType,
        },
        (data) => {
          projectTabs = buildExperimentProjectTabs(
            Array.isArray(data) ? data : [],
          );
        },
      );

      this.experimentProjectTabs = projectTabs;

      if (!projectTabs.length) {
        this.selectedExperimentProject = "";
        return projectTabs;
      }

      this.selectedExperimentProject =
        this.resolveExperimentProjectSelection(projectTabs);
      return projectTabs;
    },
    getTableData() {
      if (
        !this.selectedExperimentProject ||
        !this.hasExperimentProjectTab(this.selectedExperimentProject)
      ) {
        this.tableData = [];
        this.total = 0;
        return Promise.resolve();
      }

      return callWithErrorMsg(
        getPhysicsInspectionWorkPageListApi,
        {
          ...makePagerQuery(this, this.buildQueryPayload()),
          experimentProject: this.selectedExperimentProject,
          inspectType: this.inspectType,
          rollType: this.rollType,
        },
        (data) => {
          const list = Array.isArray(data?.list) ? data.list : [];
          const total = Number(data?.count || 0);
          const maxPage = Math.max(1, Math.ceil(total / this.pageSize || 1));

          if (!list.length && this.pageNum > maxPage) {
            this.pageNum = maxPage;
            return this.getTableData();
          }

          this.tableData = list.map((item) => this.normalizeWorkRow(item));
          this.total = total;
        },
      );
    },
    async refreshWorkData({ resetPage = false, refreshCount = true } = {}) {
      this.clearSelection();
      this.currentRow = null;
      this.subInspectionLoading = false;
      this.subInspectionDraftMap = {};

      if (resetPage) {
        this.pageNum = 1;
      }

      if (!refreshCount) {
        return this.updateTable();
      }

      const projectTabs = await this.loadExperimentProjectCount();
      if (!projectTabs.length) {
        this.tableData = [];
        this.total = 0;
        return;
      }

      return this.updateTable();
    },
    handleRollTypeChange() {
      return this.refreshWorkData({ resetPage: true });
    },
    async handleRowClick(row, column, event) {
      if (!row) return;
      if (column?.type === "selection") return;

      const target = event?.target;
      if (
        target?.closest?.(
          ".el-checkbox, .el-radio, .el-button, .imc-button, button",
        )
      ) {
        return;
      }

      const draftSubList = this.getSubInspectionDraft(row.id);
      const subList = draftSubList || this.buildInitializedSubList(row);

      this.currentRow = this.buildSubInspectionRow(row, subList);

      if (!draftSubList) {
        this.setSubInspectionDraft(row.id, this.currentRow.subVOList);
      }
    },
    handleEntrustedTypeChange() {
      return this.refreshWorkData({ resetPage: true, refreshCount: false });
    },
    handleProjectChange() {
      return this.refreshWorkData({ resetPage: true, refreshCount: false });
    },
    handleSearch() {
      return this.refreshWorkData({ resetPage: true, refreshCount: false });
    },
    handleReset() {
      this.query = {};
      this.entrustedType = DEFAULT_ENTRUSTED_TYPE;
      return this.refreshWorkData({ resetPage: true, refreshCount: false });
    },
    handleBatchSubmit() {
      return this.handleSubmit(this.selectedRows, "批量提交");
    },
    handleOpenImportDialog() {
      this.importVisible = true;
    },
    handleImportClose() {
      this.importVisible = false;
    },
    handleReprintLabel() {
      if (!this.selectedRows.length) {
        this.$message.warning("请选择数据");
        return;
      }
      this.printData = this.selectedRows.map((el) => ({
        code: [el.makeupCode, el.entrustedCode].filter(Boolean).join("-"),
        material: [el.grade, el.equipmentName].filter(Boolean).join("-"),
        date: "",
      }));
      this.printFormVisible = true;
    },
    handleUpdatePrintFlag() {
      this.$message.success("打印功能已触发");
      this.printFormVisible = false;
    },
    handleCancel() {
      this.printFormVisible = false;
    },
    handleRetention() {
      if (!this.selectedRows.length) {
        this.$message.warning("请选择数据");
        return;
      }
      this.retentionTitle = "留样";
      this.retentionData = this.selectedRows;
      this.retentionVisible = true;
    },
    handleBatchReturn() {
      return this.openReturnDialog(this.selectedRows, "批量退回");
    },
    openReturnDialog(rows, title) {
      if (!rows.length) {
        this.$message.warning("请选择数据");
        return;
      }
      this.returnTitle = title;
      this.returnData = rows;
      this.returnVisible = true;
    },
    normalizeSubmitValue(value) {
      if (value === null || value === undefined || value === "") {
        return "";
      }
      return String(value);
    },
    buildResultList(subList = []) {
      return this.normalizeSubInspectionList(subList).map((item, index) => ({
        id: item.id || `sub-${index + 1}`,
        projectCode: item.projectCode || "",
        originInspectionResult: this.sanitizeResultValue(item.resultValue),
        modifyInspectionResult: "",
        qualified: "",
      }));
    },
    sanitizeResultValue(value) {
      if (
        value === undefined ||
        value === null ||
        String(value).toLowerCase() === "undefined"
      ) {
        return "";
      }
      return String(value);
    },
    buildSubmitRowPayload(row, subList = []) {
      return {
        id: row.id,
        equipmentName: row.equipmentName || "",
        testingMachineCode: row.testingMachineCode || "",
        resultList: this.buildResultList(subList),
        fileIds: [
          ...(this.fileIdsMap[row.id]?.photoFileIds || []),
          ...(this.fileIdsMap[row.id]?.metallographicReportFileIds || []),
        ],
      };
    },
    resolveSubmitSampleCode(row) {
      if (this.currentRow && this.currentRow.id === row.id) {
        const subList = this.currentRow.subVOList;
        if (Array.isArray(subList) && subList.length) {
          return subList[0]?.sampleCode || "";
        }
      }

      const subList =
        Array.isArray(row.subVOList) && row.subVOList.length
          ? row.subVOList
          : null;
      return (
        subList?.[0]?.sampleCode ||
        row.makeupCode ||
        row.entrustedCode ||
        row.coilNo ||
        row.id ||
        ""
      );
    },
    async resolveSubInspectionList(row) {
      const draftSubList = this.getSubInspectionDraft(row.id);
      if (draftSubList && draftSubList.length) {
        return draftSubList;
      }

      if (
        this.currentRow &&
        this.getRowKey(this.currentRow.id) === this.getRowKey(row.id) &&
        Array.isArray(this.currentRow.subVOList)
      ) {
        return this.normalizeSubInspectionList(this.currentRow.subVOList);
      }

      if (Array.isArray(row.subVOList) && row.subVOList.length) {
        const initializedSubList = this.buildInitializedSubList(row);
        this.setSubInspectionDraft(row.id, initializedSubList);
        return initializedSubList;
      }

      return EMPTY_SUB_LIST;
    },
    async handleSubmit(rows, title) {
      if (!rows.length) {
        this.$message.warning("请选择数据");
        return;
      }

      const sampleCode = this.resolveSubmitSampleCode(rows[0]);
      const message =
        rows.length === 1
          ? `提交编码：${sampleCode}，是否确认提交？`
          : `共 ${rows.length} 条数据，是否确认批量提交？`;

      return confirm(
        message,
        async () => {
          const submitRows = await Promise.all(
            rows.map(async (row) => {
              const subList = await this.resolveSubInspectionList(row);
              return this.buildSubmitRowPayload(row, subList);
            }),
          );
          console.log("🚀 ~ submitRows:", submitRows);

          const hasEmptyResult = submitRows.some((row) =>
            row.resultList.some((item) => {
              const v = item.originInspectionResult;
              return (
                v === "" ||
                v === null ||
                v === undefined ||
                String(v).toLowerCase() === "undefined"
              );
            }),
          );
          if (hasEmptyResult) {
            this.$message.warning("请填写试验结果后再提交");
            return;
          }

          return callWithErrorMsg(
            postPhysicsInspectionWorkSubmitApi,
            {
              rollType: this.rollType,
              data: submitRows,
            },
            async () => {
              this.$message.success("提交成功");
              await this.handleActionSuccess();
            },
          );
        },
        {
          title,
        },
      );
    },
    handleActionSuccess() {
      return this.refreshWorkData();
    },
  },
  mounted() {
    this.refreshWorkData({ resetPage: true });
  },
  activated() {
    this.refreshWorkData({ resetPage: true });
  },
};
</script>

<style lang="scss" scoped>
.inspection-work-page {
  width: 100%;
}

.roll-type-tabs {
  margin-bottom: 16px;
}

.inspection-work-layout {
  display: flex;
  align-items: flex-start;
  width: 100%;
  min-width: 0;
  overflow: hidden;
}

.project-tabs {
  width: 180px;
  margin-right: 20px;
}

.project-count {
  color: #909399;
  font-size: 13px;
}

.inspection-work-main {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.inspect-type-tabs {
  display: flex;
  gap: 28px;
  margin: 8px 0 12px;
}

.tool-wrapp {
  padding: 0 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.table-header-button {
  display: flex;
  gap: 12px;
}

.table-summary {
  color: #909399;
  font-size: 13px;
}

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.sub-inspection-work-section {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #ebeef5;
}

.sub-inspection-work-section__body {
  min-height: 120px;
}

.sub-inspection-work-section__empty {
  padding: 16px;
  color: #909399;
  border: 1px dashed #dcdfe6;
  border-radius: 8px;
  background: #fafafa;
}
</style>
