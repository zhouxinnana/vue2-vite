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
            <template #extra>
              <el-radio-group
                v-model="entrustedType"
                class="inspect-type-tabs"
                @change="handleEntrustedTypeChange"
              >
                <el-radio v-for="item in entrustedTypeTabs" :key="item.value" :label="item.value">
                  {{ item.label }}
                </el-radio>
              </el-radio-group>
            </template>
          </customSearchForm>

          <div class="tool-wrapp">
            <div class="table-header-button">
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleRetention">
                留样
              </el-button>
              <el-button type="primary" size="small" :disabled="!selectedRows.length" @click="handleBatchSubmit">
                批量提交
              </el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleBatchReturn">
                批量退回
              </el-button>
            </div>

            <div class="table-summary">共 {{ total }} 条</div>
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

            <el-table-column fixed="right" label="操作" width="150" align="center">
              <template #default="{ row }">
                <imc-button type="text" @click.stop="handleSubmit([row], '提交')">提交</imc-button>
                <imc-button type="text" @click.stop="openReturnDialog([row], '退回')">退回</imc-button>
              </template>
            </el-table-column>
          </imc-table>

          <div class="pagination-wrapper">
            <imc-pagination :page-sizes="[15, 20, 50, 100]" />
          </div>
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
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import { dict } from "@/utils/constants";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import ImcUnderlineTabs from "@/components/imc/UnderlineTabs.vue";
import {
  DEFAULT_EXPERIMENT_PROJECT,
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
import {
  getPhysicsInspectionWorkExperimentProjectCountApi,
  getPhysicsInspectionWorkPageListApi,
  getPhysicsInspectionWorkSubListApi,
  postPhysicsInspectionWorkSubmitApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/heatRollInspectionWork";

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
  },
  mixins: [BasePager],
  data() {
    return {
      query: {},
      searchColumns: INSPECTION_WORK_SEARCH_COLUMNS,
      tableColumns: INSPECTION_WORK_TABLE_COLUMNS,
      rollTypeTabs: ROLL_TYPE_OPTIONS,
      entrustedTypeTabs: INSPECT_TYPE_OPTIONS,
      experimentProjectTabs: buildExperimentProjectTabs(),
      rollType: DEFAULT_ROLL_TYPE,
      entrustedType: DEFAULT_ENTRUSTED_TYPE,
      selectedExperimentProject: DEFAULT_EXPERIMENT_PROJECT,
      returnVisible: false,
      returnTitle: "退回",
      returnData: [],
      retentionVisible: false,
      retentionTitle: "留样",
      retentionData: [],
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
    buildQueryPayload() {
      return {
        entrustCode: this.query.entrustmentCode || "",
        steelGrade: this.query.steelGrade || "",
        batchNo: this.query.batchNo || "",
        makeNo: this.query.coilNumber || "",
        makeCode: this.query.samplePreparationCode || "",
        testCategory: this.query.testCategory || "",
        entrustedType: this.entrustedType,
      };
    },
    loadExperimentProjectCount() {
      return callWithErrorMsg(
        getPhysicsInspectionWorkExperimentProjectCountApi,
        {
          inspectType: this.inspectType,
          rollType: this.rollType,
        },
        (data) => {
          this.experimentProjectTabs = buildExperimentProjectTabs(Array.isArray(data) ? data : []);
        },
      );
    },
    getTableData() {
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
    refreshWorkData({ resetPage = false, refreshCount = true } = {}) {
      this.clearSelection();
      if (resetPage) {
        this.pageNum = 1;
      }

      if (!refreshCount) {
        return this.updateTable();
      }

      return Promise.all([this.loadExperimentProjectCount(), this.updateTable()]);
    },
    handleRollTypeChange() {
      return this.refreshWorkData({ resetPage: true });
    },
    async handleRowClick(row, column, event) {
      if (!row) return;

      if (column?.type === "selection") return;

      const target = event?.target;
      if (target?.closest?.(".el-checkbox, .el-radio, .el-button, .imc-button, button")) {
        return;
      }

      const makeupId = row.makeupId ?? row.id;
      if (makeupId === undefined || makeupId === null || makeupId === "") {
        return;
      }

      try {
        await callWithErrorMsg(
          getPhysicsInspectionWorkSubListApi,
          {
            makeupId,
            rollType: this.rollType,
          },
          (data) => {
            console.log("[inspectionWork] subList success", {
              makeupId,
              rollType: this.rollType,
              row,
              data,
            });
          },
        );
      } catch (error) {
        console.error("[inspectionWork] subList request failed", {
          makeupId,
          rollType: this.rollType,
          error,
        });
      }
    },
    handleEntrustedTypeChange() {
      return this.refreshWorkData({ resetPage: true, refreshCount: false });
    },
    handleProjectChange() {
      this.clearSelection();
      this.pageNum = 1;
      return this.updateTable();
    },
    handleSearch() {
      this.clearSelection();
      this.pageNum = 1;
      return this.updateTable();
    },
    handleReset() {
      this.query = {};
      this.entrustedType = DEFAULT_ENTRUSTED_TYPE;
      return this.refreshWorkData({ resetPage: true });
    },
    handleBatchSubmit() {
      return this.handleSubmit(this.selectedRows, "批量提交");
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
    buildSubmitRowPayload(row) {
      return {
        id: row.id,
        equipmentName: row.equipmentName || "",
        testingMachineCode: row.testingMachineCode || "",
        resultList: this.buildResultList(row),
        fileIds: [],
      };
    },
    buildResultList(row) {
      const sourceList = Array.isArray(row.projectList)
        ? row.projectList
        : Array.isArray(row.resultList)
          ? row.resultList
          : [];

      return sourceList.map((item, index) => ({
        id: item.id || `${row.id}-${index + 1}`,
        projectCode: item.projectCode || "",
        checkedOptions: item.checkedOptions || "",
        originInspectionResult: item.originInspectionResult || "",
        modifyInspectionResult: item.modifyInspectionResult || "",
      }));
    },
    normalizeWorkRow(row = {}) {
      return {
        ...row,
        entrustCode: row.entrustCode || row.entrustmentCode || "",
        entrustmentCode: row.entrustmentCode || row.entrustCode || "",
        samplePreparationCode: row.samplePreparationCode || row.makeCode || "",
        makeCode: row.makeCode || row.samplePreparationCode || "",
        coilNumber: row.coilNumber || row.makeNo || "",
        makeNo: row.makeNo || row.coilNumber || "",
        productionLine: row.productionLine || row.equipmentName || "",
        equipmentName: row.equipmentName || row.productionLine || "",
        testCode: row.testCode || row.testingMachineCode || "",
        testingMachineCode: row.testingMachineCode || row.testCode || "",
        thickness: row.thickness || row.retentionDuration || "",
        sampleFlag: row.sampleFlag || row.retentionFlag || "",
        retentionFlag: row.retentionFlag || row.sampleFlag || "",
        sampleStatus: row.sampleStatus || row.testStatus || "",
        testStatus: row.testStatus || row.sampleStatus || "",
        determineResult: row.determineResult || row.testResult || "",
        testResult: row.testResult || row.determineResult || "",
      };
    },
    handleSubmit(rows, title) {
      if (!rows.length) {
        this.$message.warning("请选择数据");
        return;
      }

      const sampleCode =
        rows[0]?.samplePreparationCode ||
        rows[0]?.makeCode ||
        rows[0]?.coilNumber ||
        rows[0]?.makeNo ||
        rows[0]?.entrustmentCode ||
        rows[0]?.entrustCode ||
        rows[0]?.id;
      const message =
        rows.length === 1
          ? `提交编码：${sampleCode}，是否确认提交？`
          : `共 ${rows.length} 条数据，是否确认批量提交？`;

      return confirm(
        message,
        async () =>
          callWithErrorMsg(
            postPhysicsInspectionWorkSubmitApi,
            {
              rollType: this.rollType,
              data: rows.map((row) => this.buildSubmitRowPayload(row)),
            },
            async () => {
              this.$message.success("提交成功");
              await this.handleActionSuccess();
            },
          ),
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
</style>
