<template>
  <div class="shift-handover-page">
    <imc-main-container>
      <customSearchForm
        v-model="query"
        :columns="searchColumns"
        @search="handleSearch"
        @reset="handleReset"
      />

      <div class="tool-wrapp">
        <div class="table-header-button">
          <el-button type="primary" size="small" @click="handleCreate"
            >新增交班记录</el-button
          >
        </div>
        <div class="table-summary">共 {{ total }} 条数据</div>
      </div>

      <imc-table
        class="handover-table"
        :data="tableData"
        border
        height="auto"
        row-key="id"
        highlight-current-row
        :current-row-key="currentRowId"
        :tableLoading="tableLoading"
        @row-click="handleRowClick"
      >
        <el-table-column type="index" label="序号" width="60" align="center" />

        <TableColumnItem
          v-for="item in mainTableColumns"
          :key="item.fieldEnName"
          :column="item"
          :dict="dict"
        />

        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <imc-button
              v-if="row.takeoverStatus !== 'takeover'"
              type="text"
              @click.stop="handleTakeover(row)"
            >
              接班
            </imc-button>
            <imc-button type="text" @click.stop="handleEdit(row)"
              >编辑交班记录</imc-button
            >
          </template>
        </el-table-column>
      </imc-table>

      <div class="pagination-wrapper">
        <imc-pagination :page-sizes="[10, 15, 20, 50]" />
      </div>

      <section class="detail-section">
        <div class="section-title">交班信息</div>

        <template v-if="currentRow">
          <imc-table
            class="detail-table"
            :data="currentDetailRows"
            border
            height="auto"
            row-key="detailId"
          >
            <el-table-column
              type="index"
              label="序号"
              width="60"
              align="center"
            />

            <TableColumnItem
              v-for="item in detailTableColumns"
              :key="item.fieldEnName"
              :column="item"
              :dict="dict"
            />

            <el-table-column
              label="操作"
              width="120"
              align="center"
              fixed="right"
            >
              <template #default="{ row }">
                <imc-button
                  v-if="row.detailStatus !== 'COMPLETE'"
                  type="text"
                  @click.stop="handleCompleteDetail(row)"
                >
                  完成
                </imc-button>
                <imc-button
                  v-if="row.detailStatus === 'COMPLETE'"
                  type="text"
                  @click.stop="handleRevokeDetail(row)"
                >
                  未完成
                </imc-button>
              </template>
            </el-table-column>
          </imc-table>
        </template>

        <div v-else class="detail-empty">请选择上方一条交班记录查看明细。</div>
      </section>
    </imc-main-container>

    <ShiftRecordDialog
      :visible.sync="dialogVisible"
      :title="dialogTitle"
      :submit-text="dialogSubmitText"
      :value.sync="formModel"
      :readonly="dialogReadonly"
      :saving="saving"
      @submit="handleSave"
      @closed="handleDialogClosed"
    />
  </div>
</template>

<script>
import { BasePager } from "@/mixins";
import { callWithErrorMsg, confirm, makePagerQuery } from "@/utils";
import { dict } from "@/utils/constants";
import customSearchForm from "@/components/custom/custom-search-form/index.vue";
import TableColumnItem from "../inspectionQuery/TableColumnItem.vue";
import ShiftRecordDialog from "./ShiftRecordDialog.vue";
import {
  detailTableColumns,
  emptyShiftForm,
  mainTableColumns,
  searchColumns,
} from "./data";
import {
  completeShiftHandoverDetailApi,
  createOrUpdateShiftHandoverApi,
  getShiftHandoverListApi,
  revokeShiftHandoverDetailApi,
  takeoverShiftHandoverApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/shiftHandover";

function cloneDetails(details) {
  return Array.isArray(details) && details.length
    ? details.map((item) => ({
        id:
          item.id ||
          item.detailId ||
          `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        checked: !!item.checked,
        detailContent: item.detailContent || "",
      }))
    : emptyShiftForm().details;
}

export default {
  name: "PhysicsShiftHandover",
  mixins: [BasePager],
  components: {
    customSearchForm,
    ShiftRecordDialog,
    TableColumnItem,
  },
  data() {
    return {
      query: {},
      searchColumns,
      mainTableColumns,
      detailTableColumns,
      currentRow: null,
      currentRowId: null,
      dialogVisible: false,
      dialogTitle: "新增交班记录",
      dialogSubmitText: "交班",
      dialogReadonly: false,
      formModel: emptyShiftForm(),
      editingId: "",
      takeoverRecordId: "",
      dialogMode: "save",
      saving: false,
    };
  },
  computed: {
    dict: () => dict,
    currentDetailRows() {
      return this.currentRow?.details || [];
    },
  },
  methods: {
    buildQueryPayload() {
      const [handoverTimeStart, handoverTimeEnd] =
        this.query.handoverTimeRange || [];
      return {
        ...this.query,
        handoverTimeStart,
        handoverTimeEnd,
      };
    },
    getTableData() {
      return callWithErrorMsg(
        getShiftHandoverListApi,
        makePagerQuery(this, this.buildQueryPayload()),
        (data) => {
          const list = Array.isArray(data.list) ? data.list : [];
          this.tableData = list;
          this.total = Number(data.count || 0);

          const nextCurrent =
            list.find((item) => item.id === this.currentRowId) ||
            list[0] ||
            null;
          this.currentRow = nextCurrent;
          this.currentRowId = nextCurrent ? nextCurrent.id : null;
        }
      );
    },
    handleSearch() {
      this.$handleCurrentChange(1);
    },
    handleReset() {
      this.query = {};
      this.handleSearch();
    },
    handleRowClick(row) {
      this.currentRow = row;
      this.currentRowId = row?.id || null;
    },
    handleCreate() {
      this.editingId = "";
      this.takeoverRecordId = "";
      this.dialogMode = "save";
      this.dialogReadonly = false;
      this.dialogTitle = "新增交班记录";
      this.dialogSubmitText = "交班";
      this.formModel = emptyShiftForm();
      this.dialogVisible = true;
    },
    handleEdit(row) {
      this.editingId = row.id;
      this.takeoverRecordId = "";
      this.dialogMode = "save";
      this.dialogReadonly = false;
      this.dialogTitle = "编辑交班记录";
      this.dialogSubmitText = "交班";
      this.formModel = {
        id: row.id,
        handoverName: row.handoverName || row.handoverContent || "",
        details: cloneDetails(row.details),
      };
      this.dialogVisible = true;
    },
    handleDialogClosed() {
      this.formModel = emptyShiftForm();
      this.editingId = "";
      this.takeoverRecordId = "";
      this.dialogMode = "save";
      this.dialogReadonly = false;
      this.dialogSubmitText = "交班";
    },
    handleSave(payload) {
      this.saving = true;
      const isTakeover = this.dialogMode === "takeover";
      const requestFn = isTakeover
        ? takeoverShiftHandoverApi
        : createOrUpdateShiftHandoverApi;
      const requestData = isTakeover
        ? {
            recordId: this.takeoverRecordId,
          }
        : {
            ...payload,
            handoverContent: payload.handoverName,
            id: this.editingId || payload.id,
          };

      return callWithErrorMsg(requestFn, requestData, () => {
        if (isTakeover) {
          this.$message.success("接班成功");
        } else if (this.editingId) {
          this.$message.success("交班记录已更新");
        } else {
          this.$message.success("交班记录已新增");
        }
        this.dialogVisible = false;
        this.updateTable();
      }).finally(() => {
        this.saving = false;
      });
    },
    handleTakeover(row) {
      this.editingId = "";
      this.takeoverRecordId = row.id;
      this.dialogMode = "takeover";
      this.dialogReadonly = true;
      this.dialogTitle = "接班";
      this.dialogSubmitText = "接班";
      this.formModel = {
        id: row.id,
        handoverName: row.handoverName || row.handoverContent || "",
        details: cloneDetails(row.details),
      };
      this.dialogVisible = true;
    },
    handleCompleteDetail(row) {
      if (!this.currentRow) return;

      return confirm(
        "确认完成该条任务吗？",
        async () => {
          return callWithErrorMsg(
            completeShiftHandoverDetailApi,
            {
              recordId: this.currentRow.id,
              detailId: row.detailId,
            },
            () => {
              this.$message.success("明细已完成");
              this.updateTable();
            }
          );
        },
        {
          title: "完成明细",
        }
      );
    },
    handleRevokeDetail(row) {
      if (!this.currentRow) return;

      return confirm(
        "确认撤回该条已完成任务吗？撤回后该任务状态将变更为未完成。",
        async () => {
          return callWithErrorMsg(
            revokeShiftHandoverDetailApi,
            {
              recordId: this.currentRow.id,
              detailId: row.detailId,
            },
            () => {
              this.$message.success("撤回成功");
              this.updateTable();
            }
          );
        },
        {
          title: "撤回确认",
          confirmButtonText: "确认撤回",
        }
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
.shift-handover-page {
  width: 100%;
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

.detail-section {
  margin-top: 20px;
}

.section-title {
  position: relative;
  padding-left: 12px;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.section-title::before {
  content: "";
  position: absolute;
  left: 0;
  top: 2px;
  width: 4px;
  height: 16px;
  border-radius: 2px;
  background: #165dff;
}

.detail-empty {
  padding: 20px 16px;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  color: #909399;
  background: #fafafa;
}
</style>
