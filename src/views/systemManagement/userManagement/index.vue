<template>
  <imc-main-container class="user-management-page">
    <customSearchForm
      v-model="query"
      class="query-form"
      :columns="searchColumns"
      @search="handleSearch"
      @reset="handleReset"
    />

    <div class="toolbar-row">
      <el-button type="primary" plain icon="el-icon-plus" @click="handleAdd">
        新增用户
      </el-button>

      <el-button
        circle
        plain
        size="mini"
        icon="el-icon-refresh"
        @click="handleRefresh"
      />
    </div>

    <imc-table class="main-table" :data="tableData" row-key="id" useIndex border height="auto">
      <UserManagementTableColumn
        v-for="column in tableColumns"
        :key="column.prop"
        :column="column"
      />

      <el-table-column label="操作" width="140" align="center" fixed="right">
        <template slot-scope="{ row }">
          <el-button type="text" size="small" @click.stop="handleEdit(row)">
            编辑
          </el-button>
          <span class="action-split">|</span>
          <el-button
            type="text"
            size="small"
            class="danger-action"
            @click.stop="handleDelete(row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </imc-table>

    <div class="pagination-row">
      <imc-pagination :page-sizes="[10, 15, 20, 50, 100]" />
    </div>

    <UserManagementDialog
      :visible.sync="dialogVisible"
      :mode="dialogMode"
      :data="dialogRecord"
      @success="handleDialogSuccess"
    />
  </imc-main-container>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import {
  createDefaultUserForm,
  createDefaultUserQuery,
} from "@/constants/userManagement";
import {
  createSearchColumns,
  createTableColumns,
} from "./data";
import UserManagementTableColumn from "./UserManagementTableColumn.vue";
import UserManagementDialog from "./UserManagementDialog.vue";
import {
  deleteUserApi,
  getUserListApi,
} from "@/api/systemManagement/userManagement";

function clonePlain(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

export default {
  name: "UserManagement",
  components: {
    customSearchForm,
    UserManagementTableColumn,
    UserManagementDialog,
  },
  mixins: [BasePager],
  data() {
    return {
      query: createDefaultUserQuery(),
      searchColumns: createSearchColumns(),
      tableColumns: createTableColumns(),
      dialogVisible: false,
      dialogMode: "add",
      dialogRecord: createDefaultUserForm(),
    };
  },
  mounted() {
    this.updateTable();
  },
  methods: {
    handleReset() {
      this.query = createDefaultUserQuery();
      this.$handleCurrentChange(1);
    },
    handleAdd() {
      this.dialogMode = "add";
      this.dialogRecord = createDefaultUserForm();
      this.dialogVisible = true;
    },
    handleEdit(row) {
      this.dialogMode = "edit";
      this.dialogRecord = clonePlain(row);
      this.dialogVisible = true;
    },
    async handleDelete(row) {
      await confirm(
        `确认删除账号为「${row.account}」的用户吗？`,
        () =>
          callWithErrorMsg(deleteUserApi, row.id, () => {
            this.$message.success("删除成功");
            this.updateTable();
          }),
        {
          title: "删除确认",
          type: "warning",
          confirmButtonText: "确定",
          cancelButtonText: "取消",
        }
      );
    },
    handleDialogSuccess() {
      this.updateTable();
    },
    handleRefresh() {
      this.updateTable();
    },
    async getTableData() {
      const payload = makePagerQuery(this, this.query);
      await callWithErrorMsg(getUserListApi, payload, (data) => {
        const list = Array.isArray(data?.list) ? data.list : [];
        this.tableData = list;
        this.total = Number(data?.count || 0);
      });
    },
  },
};
</script>

<style scoped lang="scss">
.user-management-page {
  min-width: 0;
}

.query-form {
  margin-bottom: 12px;
}

.toolbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.pagination-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.action-split {
  display: inline-block;
  margin: 0 6px;
  color: #dcdfe6;
}

.danger-action {
  color: #f56c6c;
}
</style>
