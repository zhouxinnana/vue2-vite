<template>
  <imc-main-container class="daily-task-records">
    <customSearchForm
      ref="searchForm"
      v-model="query"
      :columns="searchColumns"
      label-width="100px"
      @search="handleSearch"
      @reset="handleReset"
    />

    <div class="tool-bar">
      <div class="tool-left"></div>
      <div class="tool-right">
        <el-button circle size="mini" icon="el-icon-download" title="导出" @click="handleExport" />
        <el-button circle size="mini" icon="el-icon-refresh" title="刷新" @click="handleRefresh" />
      </div>
    </div>

    <imc-table use-index height="auto" :row-class-name="rowClassName">
      <TableColumnItem
        v-for="column in tableColumns"
        :key="column.fieldEnName"
        :column="column"
        :dict="dict"
      />

      <el-table-column
        :label="actionColumn.fieldName"
        :width="actionColumn.columnWidth"
        :align="actionColumn.align"
      >
        <template slot-scope="{ row }">
          <el-button
            v-if="canCompleteAction(row)"
            type="text"
            size="small"
            @click="handleComplete(row)"
          >
            完成
          </el-button>
          <el-button
            v-if="canCancelAction(row)"
            type="text"
            size="small"
            @click="handleCancel(row)"
          >
            作废
          </el-button>
        </template>
      </el-table-column>
    </imc-table>

    <div class="pager-bar">
      <imc-pagination :page-sizes="[15, 20, 50, 100]" />
    </div>

    <ActionDialog
      :visible.sync="actionDialogVisible"
      :data="actionDialogData"
      :mode="actionDialogMode"
      @success="updateTable"
    />
  </imc-main-container>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, makePagerQuery } from "@/utils";
import { downloadFile } from "@/utils/downloadFile";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import { dict } from "@/utils/constants";
import TableColumnItem from "../TableColumnItem.vue";
import ActionDialog from "./ActionDialog.vue";
import {
  searchColumns,
  tableColumns,
  actionColumn,
  completablePlanStatusValues,
  cancelablePlanStatusValues,
  overdueUnfinishedPlanStatusValues,
} from "./data";
import {
  exportDailyTaskPlanApi,
  getDailyTaskPlanListApi,
} from "@/api/baseLabManagement/dailyTasks";

export default {
  name: "DailyTaskRecords",
  mixins: [BasePager],
  components: {
    customSearchForm,
    TableColumnItem,
    ActionDialog,
  },
  data() {
    return {
      dict,
      query: {},
      searchColumns,
      tableColumns,
      actionColumn,
      completablePlanStatusValues,
      cancelablePlanStatusValues,
      overdueUnfinishedPlanStatusValues,
      actionDialogVisible: false,
      actionDialogData: {},
      actionDialogMode: "complete",
    };
  },
  methods: {
    buildQueryPayload() {
      const { createTimeRange, ...rest } = this.query || {};
      const range = Array.isArray(createTimeRange) ? createTimeRange : [];
      const [rowStartTime, rowEndTime] = range;

      return {
        ...rest,
        rowStartTime,
        rowEndTime,
      };
    },
    buildExportPayload() {
      const { createTimeRange, ...rest } = this.query || {};
      const payload = {};

      Object.keys(rest).forEach((key) => {
        const value = rest[key];

        if (Array.isArray(value)) {
          if (value.length) {
            payload[key] = value;
          }
          return;
        }

        if (value !== "" && value !== null && value !== undefined) {
          payload[key] = value;
        }
      });

      if (Array.isArray(createTimeRange)) {
        const [rowStartTime, rowEndTime] = createTimeRange;

        if (rowStartTime !== "" && rowStartTime !== null && rowStartTime !== undefined) {
          payload.rowStartTime = rowStartTime;
        }

        if (rowEndTime !== "" && rowEndTime !== null && rowEndTime !== undefined) {
          payload.rowEndTime = rowEndTime;
        }
      }

      return payload;
    },
    getTableData() {
      return callWithErrorMsg(
        getDailyTaskPlanListApi,
        makePagerQuery(this, this.buildQueryPayload()),
        (data) => {
          this.tableData = data.list || [];
          this.total = data.count || 0;
        },
      );
    },
    handleReset() {
      this.query = {};
      this.$handleCurrentChange(1);
    },
    handleRefresh() {
      this.updateTable();
    },
    async handleExport() {
      const payload = this.buildExportPayload();
      const response = Object.keys(payload).length
        ? await exportDailyTaskPlanApi(payload)
        : await exportDailyTaskPlanApi();

      await downloadFile(response);
    },
    canCompleteAction(row) {
      return this.completablePlanStatusValues.includes(row.planStatus);
    },
    canCancelAction(row) {
      return this.cancelablePlanStatusValues.includes(row.planStatus);
    },
    handleOpenAction(row, mode) {
      this.actionDialogData = row;
      this.actionDialogMode = mode;
      this.actionDialogVisible = true;
    },
    handleComplete(row) {
      this.handleOpenAction(row, "complete");
    },
    handleCancel(row) {
      this.handleOpenAction(row, "cancel");
    },
    rowClassName({ row }) {
      return this.overdueUnfinishedPlanStatusValues.includes(row.planStatus)
        ? "overdue-unfinished-row"
        : "";
    },
    syncSearchCollapse() {
      this.$nextTick(() => {
        if (this.$refs.searchForm) {
          this.$refs.searchForm.isUnfold = true;
        }
      });
    },
  },
  mounted() {
    this.syncSearchCollapse();
    this.updateTable();
  },
  activated() {
    this.syncSearchCollapse();
    this.updateTable();
  },
};
</script>

<style lang="scss" scoped>
.daily-task-records {
  min-width: 0;
}

.tool-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 14px 0 10px;
}

.tool-left,
.tool-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pager-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

::v-deep {
  .overdue-unfinished-row td {
    background: #fff6b8 !important;
  }
}
</style>
