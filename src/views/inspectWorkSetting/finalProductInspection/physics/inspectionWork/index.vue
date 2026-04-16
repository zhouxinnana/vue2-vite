<template>
  <div ref="parentBoxRef">
    <imc-main-container>
      <ImcUnderlineTabs
        v-model="rollingType"
        :options="rollingTabs"
        direction="horizontal"
        size="default"
        class="rolling-filter"
        @change="handleQueryChange"
      />

      <div class="pending-layout">
        <ImcUnderlineTabs
          v-model="projectType"
          :options="projectTabs"
          direction="vertical"
          indicator-position="left"
          size="default"
          class="left-tabs"
          @change="handleProjectTypeChange"
        />

        <div class="right-content">
          <el-radio-group v-model="inspectionType" class="sample-type" @change="handleQueryChange">
            <el-radio v-for="item in sampleTabs" :key="item.value" :label="item.value">
              {{ item.label }}
            </el-radio>
          </el-radio-group>

          <customSearchForm
            v-model="query"
            :columns="formData"
            @search="handleSearch"
            @reset="handleReset"
          />

          <div class="tool-wrapp">
            <div class="table-header-button">
              <el-button type="primary" size="small" @click="handleOpenImportDialog">导入</el-button>
              <el-button type="primary" size="small" @click="handleScanSubmit">扫码提交</el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleRetention">
                留样
              </el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleBatchSubmit">
                批量提交
              </el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleReprintLabel">
                补打样品标签
              </el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleBatchReturn">
                批量退回
              </el-button>
            </div>
          </div>

          <imc-table class="pending-table" :data="tableData" border useSelection height="auto" row-key="id">
            <TableColumnItem
              v-for="item in TableColumn"
              :key="item.fieldEnName"
              :column="item"
              :dict="dict"
            />
            <el-table-column fixed="right" label="操作" width="120" align="center">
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

    <BatchReturn
      :visible.sync="returnFormVisible"
      :title="returnTitle"
      :data="returnData"
      @success="updateTable"
    />
    <RetentionDialog
      :visible.sync="retentionFormVisible"
      :title="retentionTitle"
      :data="retentionData"
      @success="updateTable"
    />
    <ImportDialog :visible.sync="importFormVisible" title="导入" @close="handleImportClose" />
    <PrintDialog
      :visible.sync="printFormVisible"
      title="补打样品标签"
      :barcodes="printData"
      @print-confirm="handlePrint"
      @cancel="printFormVisible = false"
    />
  </div>
</template>

<script>
import { BaseFormController, BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import PrintDialog from "@/components/print/PrintDialog.vue";
import { dict } from "@/utils/constants";
import { InspectionTypeEnum, RollingTypeEnum } from "@/constants/finalProductInspection";
import {
  formData,
  TableColumn,
  projectTabs,
  rollingTabs,
  sampleTabs,
} from "./data";
import TableColumnItem from "./TableColumnItem.vue";
import BatchReturn from "./BatchReturn.vue";
import RetentionDialog from "./RetentionDialog.vue";
import ImportDialog from "./ImportDialog.vue";
import ImcUnderlineTabs from "@/components/imc/UnderlineTabs.vue";
import {
  getPhysicsInspectionWorkListApi,
  batchPhysicsInspectionWorkSubmitApi,
  updatePhysicsInspectionWorkPrintFlagApi,
} from "@/api/inspectWorkSetting/finalProductInspection/physics/inspectionWork";

export default {
  name: "PhysicsInspectionWork",
  mixins: [BasePager, BaseFormController],
  components: {
    customSearchForm,
    TableColumnItem,
    BatchReturn,
    RetentionDialog,
    ImportDialog,
    PrintDialog,
    ImcUnderlineTabs,
  },
  data() {
    return {
      query: {},
      formData,
      TableColumn,
      rollingTabs,
      sampleTabs,
      projectTabs,
      rollingType: RollingTypeEnum.HOT_ROLLING,
      inspectionType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      projectType: "TENSILE",
      returnTitle: "",
      returnData: [],
      returnFormVisible: false,
      retentionTitle: "",
      retentionData: [],
      retentionFormVisible: false,
      importFormVisible: false,
      printFormVisible: false,
      printData: [],
    };
  },
  computed: {
    dict: () => dict,
    selectedPrintIds() {
      return this.selectedRows.map((item) => item.id);
    },
  },
  methods: {
    getTableData() {
      return callWithErrorMsg(
        getPhysicsInspectionWorkListApi,
        makePagerQuery(this, {
          ...this.query,
          rollingType: this.rollingType,
          inspectionType: this.inspectionType,
          testType: this.projectType,
        }),
        (data) => {
          this.tableData = data.list;
          this.total = data.count;
        },
      );
    },
    handleSearch() {
      this.updateTable();
    },
    handleReset() {
      this.query = {};
      this.updateTable();
    },
    handleQueryChange() {
      this.updateTable();
    },
    handleProjectTypeChange(value) {
      this.projectType = value;
      this.updateTable();
    },
    handleScanSubmit() {
      this.$message.info("扫码提交功能暂未开放，当前仅保留按钮样式");
    },
    handleBatchSubmit() {
      this.handleSubmit(this.selectedRows, "批量提交");
    },
    handleBatchReturn() {
      this.openReturnDialog(this.selectedRows, "批量退回");
    },
    handleRetention() {
      this.openRetentionDialog(this.selectedRows, "留样");
    },
    handleOpenImportDialog() {
      this.importFormVisible = true;
    },
    handleImportClose() {
      this.importFormVisible = false;
    },
    handleSubmit(rows, title) {
      if (!rows.length) {
        this.$message.warning("请选择数据");
        return;
      }
      const sampleCode = rows[0]?.testCode || rows[0]?.samplePreparationCode || "-";
      const message =
        rows.length === 1
          ? `提交编码：${sampleCode}，是否确认提交？`
          : `共 ${rows.length} 条数据，是否确认批量提交？`;
      return confirm(
        message,
        async () => {
          return callWithErrorMsg(
            batchPhysicsInspectionWorkSubmitApi,
            {
              sampleIds: rows.map((item) => item.id),
            },
            () => {
              this.$message.success("提交成功");
              this.updateTable();
            },
          );
        },
        {
          title,
        },
      );
    },
    openReturnDialog(rows, title) {
      if (!rows.length) {
        this.$message.warning("请选择数据");
        return;
      }
      this.returnTitle = title;
      this.returnData = rows;
      this.returnFormVisible = true;
    },
    openRetentionDialog(rows, title) {
      if (!rows.length) {
        this.$message.warning("请选择数据");
        return;
      }
      this.retentionTitle = title;
      this.retentionData = rows;
      this.retentionFormVisible = true;
    },
    handleReprintLabel() {
      if (!this.selectedRows.length) {
        this.$message.warning("请选择数据");
        return;
      }
      this.printData = this.selectedRows.map((item) => ({
        code: item.testCode || item.samplePreparationCode,
        material: item.steelGrade,
        date: item.samplePreparationCompletedAt,
      }));
      this.printFormVisible = true;
    },
    handlePrint() {
      return callWithErrorMsg(
        updatePhysicsInspectionWorkPrintFlagApi,
        {
          sampleIds: this.selectedPrintIds,
        },
        () => {
          this.$message.success("标签状态更新成功");
          this.printFormVisible = false;
          this.updateTable();
        },
      );
    },
  },
  mounted() {
    this.updateTable();
  },
  activated() {
    this.updateTable();
  },
};
</script>

<style lang="scss" scoped>
.rolling-filter {
  margin-bottom: 16px;
}

.pending-layout {
  display: flex;
  align-items: flex-start;
  width: 100%;
  min-width: 0;
  overflow: hidden;
}

.left-tabs {
  width: 96px;
  margin-right: 20px;
}

.right-content {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.sample-type {
  margin-bottom: 12px;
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

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
</style>
