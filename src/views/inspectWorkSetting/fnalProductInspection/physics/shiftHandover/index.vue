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
          <el-button type="primary" size="small" @click="handleCreate">
            新增交班记录
          </el-button>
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
            <imc-button type="text" @click.stop="handleEdit(row)">
              编辑
            </imc-button>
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
            row-key="id"
            :tableLoading="detailLoading"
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
                  v-if="row.status !== 'COMPLETE'"
                  type="text"
                  @click.stop="handleCompleteDetail(row)"
                >
                  完成
                </imc-button>
                <imc-button
                  v-if="row.status === 'COMPLETE'"
                  type="text"
                  @click.stop="handleRevokeDetail(row)"
                >
                  撤回
                </imc-button>
              </template>
            </el-table-column>
          </imc-table>
        </template>

        <div v-else class="detail-empty">请选择上方一条交班记录查看明细</div>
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
  buildShiftForm,
  detailTableColumns,
  emptyShiftForm,
  mainTableColumns,
  normalizeDetailRows,
  normalizeShiftRow,
  searchColumns,
  serializeShiftForm,
} from "./data";
import {
  completeShiftHandoverDetailApi,
  createShiftHandoverApi,
  getShiftHandoverDetailApi,
  getShiftHandoverListApi,
  takeoverShiftHandoverApi,
  revokeShiftHandoverDetailApi,
  updateShiftHandoverApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/shiftHandover";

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
      currentRowId: "",
      currentDetailRows: [],
      detailLoading: false,
      dialogVisible: false,
      dialogTitle: "新增交班记录",
      dialogSubmitText: "交班",
      dialogReadonly: false,
      formModel: emptyShiftForm(),
      dialogRecordId: "",
      dialogMode: "create",
      saving: false,
    };
  },
  computed: {
    dict: () => dict,
  },
  methods: {
    isSameRowId(left, right) {
      return String(left || "") === String(right || "");
    },
    buildQueryPayload() {
      const [handoverTimeStart, handoverTimeEnd] = this.query.handoverTime || [];
      return {
        inspectionGroup: this.query.inspectionGroup,
        inspectionShift: this.query.inspectionShift,
        handoverPersonName: this.query.handoverPersonName,
        handoverTimeStart,
        handoverTimeEnd,
      };
    },
    async fetchDetailRows(recordId) {
      if (!recordId) return [];

      let detailRows = [];
      let loaded = false;
      await callWithErrorMsg(getShiftHandoverDetailApi, recordId, (data) => {
        detailRows = normalizeDetailRows(data, recordId);
        loaded = true;
      });

      return loaded ? detailRows : null;
    },
    async loadCurrentDetail(recordId) {
      this.detailLoading = true;
      this.currentDetailRows = [];
      try {
        const detailRows = await this.fetchDetailRows(recordId);
        this.currentDetailRows = Array.isArray(detailRows) ? detailRows : [];
        return this.currentDetailRows;
      } finally {
        this.detailLoading = false;
      }
    },
    async getTableData() {
      await callWithErrorMsg(
        getShiftHandoverListApi,
        makePagerQuery(this, this.buildQueryPayload()),
        async (data) => {
          const records = Array.isArray(data.records)
            ? data.records.map((item) => normalizeShiftRow(item))
            : [];
          this.tableData = records;
          this.total = Number(data.total || 0);

          const nextCurrent =
            records.find((item) => this.isSameRowId(item.id, this.currentRowId)) ||
            records[0] ||
            null;

          this.currentRow = nextCurrent;
          this.currentRowId = nextCurrent ? nextCurrent.id : "";

          if (nextCurrent) {
            await this.loadCurrentDetail(nextCurrent.id);
          } else {
            this.currentDetailRows = [];
          }
        }
      );
    },
    handleSearch() {
      this.$handleCurrentChange(1);
    },
    handleReset() {
      this.query = {};
      this.currentRow = null;
      this.currentRowId = "";
      this.currentDetailRows = [];
      this.handleSearch();
    },
    async handleRowClick(row) {
      this.currentRow = row;
      this.currentRowId = row?.id || "";
      await this.loadCurrentDetail(row?.id);
    },
    handleCreate() {
      this.dialogMode = "create";
      this.dialogRecordId = "";
      this.dialogReadonly = false;
      this.dialogTitle = "新增交班记录";
      this.dialogSubmitText = "交班";
      this.formModel = emptyShiftForm();
      this.dialogVisible = true;
    },
    async openRecordDialog(row, { mode, readonly, title, submitText }) {
      const recordId = row?.id || "";
      const detailRows = recordId
        ? (await this.fetchDetailRows(recordId)) || []
        : [];

      this.dialogMode = mode;
      this.dialogRecordId = recordId;
      this.dialogReadonly = readonly;
      this.dialogTitle = title;
      this.dialogSubmitText = submitText;
      this.formModel = buildShiftForm(row, detailRows);
      this.dialogVisible = true;
    },
    async handleEdit(row) {
      await this.openRecordDialog(row, {
        mode: "edit",
        readonly: false,
        title: "编辑交班记录",
        submitText: "交班",
      });
    },
    async handleTakeover(row) {
      await this.openRecordDialog(row, {
        mode: "takeover",
        readonly: true,
        title: "接班",
        submitText: "接班",
      });
    },
    handleDialogClosed() {
      this.formModel = emptyShiftForm();
      this.dialogRecordId = "";
      this.dialogMode = "create";
      this.dialogReadonly = false;
      this.dialogSubmitText = "交班";
      this.dialogTitle = "新增交班记录";
    },
    handleSave(payload) {
      this.saving = true;
      const isTakeover = this.dialogMode === "takeover";
      const requestFn = isTakeover
        ? takeoverShiftHandoverApi
        : this.dialogMode === "edit"
        ? updateShiftHandoverApi
        : createShiftHandoverApi;
      let requestData = this.dialogRecordId;

      if (!isTakeover) {
        const serializedData = serializeShiftForm({
          ...payload,
          id: this.dialogRecordId || payload.id || "",
        });
        const { id, name, detailDTOList } = serializedData;
        requestData =
          this.dialogMode === "edit"
            ? {
                id: this.dialogRecordId || id || payload.id || "",
                name,
                detailDTOList,
              }
            : {
                name,
                detailDTOList: detailDTOList.map((item) => {
                  const detail = { ...item };
                  delete detail.id;
                  return detail;
                }),
              };
      }

      return callWithErrorMsg(requestFn, requestData, async () => {
        if (isTakeover) {
          this.$message.success("接班成功");
        } else if (this.dialogMode === "edit") {
          this.$message.success("交班记录已更新");
        } else {
          this.$message.success("交班记录已新增");
        }

        this.dialogVisible = false;
        await this.updateTable();
      }).finally(() => {
        this.saving = false;
      });
    },
    handleCompleteDetail(row) {
      if (!row?.id) return;

      return confirm(
        "确认完成该任务吗？",
        async () => {
          return callWithErrorMsg(completeShiftHandoverDetailApi, row.id, async () => {
            this.$message.success("明细已完成");
            await this.updateTable();
          });
        },
        {
          title: "完成明细",
        }
      );
    },
    handleRevokeDetail(row) {
      if (!row?.id) return;

      return confirm(
        "确认撤回该已完成任务吗？撤回后该任务状态将变更为未完成。",
        async () => {
          return callWithErrorMsg(revokeShiftHandoverDetailApi, row.id, async () => {
            this.$message.success("撤回成功");
            await this.updateTable();
          });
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


