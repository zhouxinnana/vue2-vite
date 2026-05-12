<template>
  <div ref="parentBoxRef">
    <imc-main-container>
      <ImcUnderlineTabs
        v-model="rollingType"
        :options="rollingTabs"
        direction="horizontal"
        size="default"
        class="rolling-filter"
        @change="handleRollingTypeChange"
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
        >
          <template #suffix="{ item }">
            <span class="project-count">({{ item.count || 0 }})</span>
          </template>
        </ImcUnderlineTabs>

        <div class="right-content">

          <customSearchForm
            v-model="query"
            :columns="searchColumns"
            @search="handleSearch"
            @reset="handleReset"
          />
          <el-radio-group v-model="entrustedType" class="sample-type" @change="handleEntrustedTypeChange">
            <el-radio v-for="item in sampleTabs" :key="item.value" :label="item.value">
              {{ item.label }}
            </el-radio>
          </el-radio-group>

          <div class="tool-wrapp">
            <div class="table-header-button">
              <el-button type="primary" size="small" @click="handleScanReceive">扫码接样</el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleBatchReceive">
                批量接样
              </el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleReprintLabel">
                补打样品标签
              </el-button>
              <el-button plain size="small" :disabled="!selectedRows.length" @click="handleBatchReturn">
                批量退回
              </el-button>
            </div>
          </div>

          <imc-table class="pending-table" :data="tableData" border useSelection row-key="id" height="auto">
            <TableColumnItem
              v-for="item in tableColumns"
              :key="item.fieldEnName"
              :column="item"
              :dict="dict"
            />
            <el-table-column fixed="right" label="操作" width="150" align="center">
              <template #default="{ row }">
                <div class="row-actions">
                  <imc-button type="text" @click.stop="handleReceive(row)">接样</imc-button>
                  <imc-button type="text" @click.stop="handleReturn(row)">退回</imc-button>
                </div>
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
      :roll-type="rollingType"
      @success="handleReturnSuccess"
    />
    <PrintDialog
      :visible.sync="printFormVisible"
      title="补打印一次加密标签"
      :barcodes="printData"
      @print-confirm="handleUpdatePrintFlag"
      @cancel="handleCancel"
    />
    <ScanConfirm
      :visible.sync="scanFormVisible"
      title="扫码接样"
      v-if="scanFormVisible"
      :scanConfirmMethod="scanConfirmMethod"
    />
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import { dict } from "@/utils/constants";
import { RollingTypeEnum } from "@/constants/finalProductInspection";
import {
  buildProjectTabs,
  getPendingSamplesSearchColumns,
  getPendingSamplesTableColumns,
  rollingTabs,
  sampleTabs,
} from "./data";
import TableColumnItem from "./TableColumnItem.vue";
import BatchReturn from "./BatchReturn.vue";
import PrintDialog from "@/components/print/PrintDialog.vue";
import ScanConfirm from "@/components/scan/ScanConfirm.vue";
import ImcUnderlineTabs from "@/components/imc/UnderlineTabs.vue";
import {
  batchPendingSamplesAcceptApi,
  getPendingSamplesListApi,
  getPendingSamplesProjectCountApi,
  scanPendingSamplesAcceptApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/pendingSamples";

export default {
  name: "PhysicsPendingSamples",
  mixins: [BasePager],
  inject: ["userInfo"],
  props: {
    inspectType: {
      type: [String, Number],
      default: "0",
    },
  },
  components: {
    customSearchForm,
    TableColumnItem,
    BatchReturn,
    PrintDialog,
    ScanConfirm,
    ImcUnderlineTabs,
  },
  data() {
    return {
      query: {},
      searchColumns: getPendingSamplesSearchColumns(),
      tableColumns: getPendingSamplesTableColumns(),
      rollingTabs,
      sampleTabs,
      projectTabs: [],
      rollingType: RollingTypeEnum.HOT_ROLLING,
      entrustedType: sampleTabs[0]?.value || "0",
      projectType: "",
      returnTitle: "批量退回",
      returnData: [],
      returnFormVisible: false,
      scanFormVisible: false,
      printData: [],
      printFormVisible: false,
      skipActivatedRefresh: true,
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
      const payload = {
        ...this.query,
        entrustedType: this.entrustedType,
      };
      const inspectionTime = payload.inspectionTime;
      delete payload.inspectionTime;

      if (Array.isArray(inspectionTime) && inspectionTime.length) {
        payload.inspectionTimeStart = inspectionTime[0];
        payload.inspectionTimeEnd = inspectionTime[1];
      }

      return payload;
    },
    getRowCode(row) {
      return (
        row?.sampleCode ||
        row?.samplePreparationCode ||
        row?.testCode ||
        row?.makeCode ||
        row?.makeNo ||
        row?.entrustmentCode ||
        row?.entrustCode ||
        "-"
      );
    },
    async loadProjectCounts() {
      await callWithErrorMsg(
        getPendingSamplesProjectCountApi,
        this.inspectType,
        this.rollingType,
        (data) => {
          const nextTabs = buildProjectTabs(Array.isArray(data) ? data : []);
          this.projectTabs = nextTabs;

          if (!nextTabs.length) {
            this.projectType = "";
            return;
          }

          if (!nextTabs.some((item) => item.value === this.projectType)) {
            this.projectType = nextTabs[0].value;
          }
        },
      );
    },
    async refreshContext() {
      this.pageNum = 1;
      this.clearSelection();
      await this.loadProjectCounts();
      await this.$nextTick();
      if (!this.projectType) {
        this.tableData = [];
        this.total = 0;
        return;
      }
      await this.updateTable();
    },
    async refreshTable() {
      this.pageNum = 1;
      this.clearSelection();
      await this.updateTable();
    },
    getTableData() {
      if (!this.projectType) {
        this.tableData = [];
        this.total = 0;
        return Promise.resolve();
      }

      return callWithErrorMsg(
        getPendingSamplesListApi,
        this.projectType,
        this.inspectType,
        this.rollingType,
        makePagerQuery(this, this.buildQueryPayload()),
        (data) => {
          this.tableData = Array.isArray(data?.list) ? data.list : [];
          this.total = Number(data?.count ?? data?.list?.length ?? 0);
        },
      );
    },
    handleSearch() {
      this.refreshTable();
    },
    handleReset() {
      this.query = {};
      this.refreshTable();
    },
    handleRollingTypeChange() {
      this.refreshContext();
    },
    handleEntrustedTypeChange() {
      this.refreshTable();
    },
    handleProjectTypeChange(value) {
      this.projectType = value;
      this.refreshTable();
    },
    handleScanReceive() {
      this.scanFormVisible = true;
    },
    handleReprintLabel() {
      if (this.selectedRows.length) {
        this.printData = this.selectedRows.map((el) => ({
          code: [el.makeupCode, el.sampleCode].filter(Boolean).join("-"),
          material: [el.productionLineName, el.experimentProjectName].filter(Boolean).join("-"),
          date: el.makeupSubmitTime || "",
        }));
        this.printFormVisible = true;
      } else {
        this.$message.warning("请选择数据");
      }
    },
    handleUpdatePrintFlag() {
      this.$message.success("打印功能已触发");
      this.printFormVisible = false;
    },
    handleCancel() {
      this.printFormVisible = false;
    },
    handleReceive(row) {
      this.handleReceiveRows([row], "接样");
    },
    handleBatchReceive() {
      this.handleReceiveRows(this.selectedRows, "批量接样");
    },
    handleReceiveRows(rows, title) {
      if (!rows.length) {
        this.$message.warning("请选择数据");
        return;
      }

      const codes = rows.map((row) => this.getRowCode(row));
      const message =
        rows.length === 1
          ? `试样编码：${codes[0]}，是否确认接样？`
          : `共 ${rows.length} 条数据，是否确认批量接样？`;

      return confirm(
        message,
        async () => {
          return callWithErrorMsg(
            batchPendingSamplesAcceptApi,
            this.rollingType,
            {
              sampleReceiptPersonAccount: "system",
              sampleReceiptPersonName: this.userInfo?.userName || "system",
              codes,
              ids: rows.map((row) => row.id),
            },
            () => {
              this.$message.success("接样成功");
              this.refreshContext();
            },
          );
        },
        {
          title,
        },
      );
    },
    handleReturn(row) {
      this.openReturnDialog([row], "退回");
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
      this.returnFormVisible = true;
    },
    handleReturnSuccess() {
      this.refreshContext();
    },
    async scanConfirmMethod(data) {
      const { sampleCode } = data;

      const row = this.tableData.find(
        (item) => item.sampleCode === sampleCode || item.makeupCode === sampleCode
      );

      if (!row) {
        this.$message.warning("未找到匹配的样品");
        return;
      }

      await callWithErrorMsg(
        scanPendingSamplesAcceptApi,
        this.rollingType,
        {
          sampleReceiptPersonAccount: "system",
          sampleReceiptPersonName: this.userInfo?.userName || "system",
          codes: [this.getRowCode(row)],
          ids: [row.id],
        },
        () => {
          this.$message.success("接样成功");
          this.refreshContext();
          this.scanFormVisible = false;
        },
      );
    },
  },
  mounted() {
    this.refreshContext();
  },
  activated() {
    if (this.skipActivatedRefresh) {
      this.skipActivatedRefresh = false;
      return;
    }
    this.refreshContext();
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
  width: 140px;
  margin-right: 20px;
}

.project-count {
  color: #909399;
  font-size: 13px;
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
  flex-wrap: wrap;
}

.row-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.pending-table {
  width: 100%;
}

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
</style>
