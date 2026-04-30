<template>
  <imc-main-container class="daily-task-maintenance">
    <customSearchForm
      ref="searchForm"
      v-model="query"
      :columns="searchColumns"
      label-width="100px"
      @search="handleSearch"
      @reset="handleReset"
    />

    <div class="tool-bar">
      <div class="tool-left">
        <el-button type="primary" size="small" @click="handleAdd">新增任务</el-button>
      </div>
      <div class="tool-right">
        <el-button circle size="mini" icon="el-icon-download" title="导出" @click="handleExport" />
        <el-button circle size="mini" icon="el-icon-refresh" title="刷新" @click="handleRefresh" />
      </div>
    </div>

    <imc-table use-index height="auto">
      <TableColumnItem
        v-for="column in tableColumns"
        :key="column.fieldEnName"
        :column="column"
        :dict="dict"
      />

      <el-table-column
        :label="statusColumn.fieldName"
        :width="statusColumn.columnWidth"
        :align="statusColumn.align"
        :show-overflow-tooltip="statusColumn.showOverflowTooltip"
      >
        <template slot-scope="{ row }">
          <el-switch
            :value="row.status"
            :active-value="TaskStatusEnum.ENABLED"
            :inactive-value="TaskStatusEnum.DISABLED"
            active-color="#5e7efb"
            inactive-color="#dcdfe6"
            @change="handleStatusChange(row, $event)"
          />
        </template>
      </el-table-column>

      <el-table-column
        :label="actionColumn.fieldName"
        :width="actionColumn.columnWidth"
        :align="actionColumn.align"
      >
        <template slot-scope="{ row }">
          <el-button
            type="text"
            size="small"
            :disabled="isTaskEnabled(row)"
            @click="handleEdit(row)"
          >
            编辑
          </el-button>
          <el-button
            type="text"
            size="small"
            :disabled="isTaskEnabled(row)"
            @click="handleDelete(row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </imc-table>

    <div class="pager-bar">
      <imc-pagination :page-sizes="[15, 20, 50, 100]" />
    </div>

    <TaskDialog
      :visible.sync="taskDialogVisible"
      :data="taskDialogData"
      @success="updateTable"
    />
  </imc-main-container>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import { downloadFile } from "@/utils/downloadFile";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import { dict } from "@/utils/constants";
import { TaskStatusEnum } from "@/constants/dailyTasks";
import TableColumnItem from "../TableColumnItem.vue";
import TaskDialog from "./TaskDialog.vue";
import {
  searchColumns,
  tableColumns,
  statusColumn,
  actionColumn,
} from "./data";
import {
  deleteDailyTaskApi,
  exportDailyTaskApi,
  getDailyTaskListApi,
  updateDailyTaskStatusByIdApi,
} from "@/api/baseLabManagement/dailyTasks";

const normalizeTaskStatusValue = (value) => {
  if (value === "" || value === null || value === undefined) {
    return value;
  }

  return String(value);
};

const buildTaskSearchPayload = (query = {}) => {
  const { rowUpdateTime, ...restQuery } = query || {};
  const payload = {};

  Object.keys(restQuery).forEach((key) => {
    const value = restQuery[key];
    if (value !== "" && value !== null && value !== undefined) {
      payload[key] = value;
    }
  });

  if (Array.isArray(rowUpdateTime)) {
    const [rowUpdateTimeStart, rowUpdateTimeEnd] = rowUpdateTime;

    if (rowUpdateTimeStart !== "" && rowUpdateTimeStart !== null && rowUpdateTimeStart !== undefined) {
      payload.rowUpdateTimeStart = rowUpdateTimeStart;
    }

    if (rowUpdateTimeEnd !== "" && rowUpdateTimeEnd !== null && rowUpdateTimeEnd !== undefined) {
      payload.rowUpdateTimeEnd = rowUpdateTimeEnd;
    }
  }

  return payload;
};

export default {
  name: "DailyTaskMaintenance",
  mixins: [BasePager],
  components: {
    customSearchForm,
    TableColumnItem,
    TaskDialog,
  },
  data() {
    return {
      dict,
      query: {},
      searchColumns,
      tableColumns,
      statusColumn,
      actionColumn,
      TaskStatusEnum,
      taskDialogVisible: false,
      taskDialogData: {},
    };
  },
  methods: {
    getTableData() {
      return callWithErrorMsg(
        getDailyTaskListApi,
        makePagerQuery(this, buildTaskSearchPayload(this.query)),
        (data) => {
          this.tableData = (data.list || []).map((row) => ({
            ...row,
            status: normalizeTaskStatusValue(row.status),
          }));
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
    handleAdd() {
      this.taskDialogData = {};
      this.taskDialogVisible = true;
    },
    isTaskEnabled(row) {
      return normalizeTaskStatusValue(row.status) === TaskStatusEnum.ENABLED;
    },
    handleEdit(row) {
      if (this.isTaskEnabled(row)) {
        this.$message.warning("已启用的数据不能编辑");
        return;
      }

      this.taskDialogData = row;
      this.taskDialogVisible = true;
    },
    handleDelete(row) {
      if (this.isTaskEnabled(row)) {
        this.$message.warning("已启用的数据不能删除");
        return;
      }

      return confirm(
        `确认删除任务【${row.taskName}】吗？`,
        async () => {
          return callWithErrorMsg(deleteDailyTaskApi, row.id, () => {
            this.$message.success("删除成功");
            this.updateTable();
          });
        },
        {
          title: "删除任务",
        },
      );
    },
    handleStatusChange(row, nextStatus) {
      const nextStatusValue = normalizeTaskStatusValue(nextStatus);
      const statusText =
        nextStatusValue === TaskStatusEnum.ENABLED ? "启用" : "禁用";

      return confirm(
        `确认${statusText}任务【${row.taskName}】吗？`,
        async () => {
          return callWithErrorMsg(
            updateDailyTaskStatusByIdApi,
            row.id,
            nextStatusValue,
            () => {
              this.$message.success(`${statusText}成功`);
              this.updateTable();
            },
          );
        },
        {
          title: `${statusText}任务`,
        },
      );
    },
    async handleExport() {
      const response = await exportDailyTaskApi(buildTaskSearchPayload(this.query));
      await downloadFile(response);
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
.daily-task-maintenance {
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
</style>
