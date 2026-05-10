<template>
  <div class="shift-handover-page">
    <imc-main-container>
      <!-- 顶部筛选区：按交班时间、班组、班次和交班人快速过滤列表 -->
      <customSearchForm
        v-model="query"
        :columns="searchColumns"
        @search="handleSearch"
        @reset="handleReset"
      />

      <!-- 工具栏：新增交班记录，并展示当前列表总数 -->
      <div class="tool-wrapp">
        <div class="table-header-button">
          <el-button type="primary" size="small" @click="handleCreate">
            新增交班记录
          </el-button>
        </div>
        <div class="table-summary">共 {{ total }} 条数据</div>
      </div>

      <!-- 主列表：展示交班记录及接班、编辑操作 -->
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
        <!-- 序号列，方便快速定位记录 -->
        <el-table-column type="index" label="序号" width="60" align="center" />

        <!-- 动态渲染主表字段，列定义统一来自 data.js -->
        <TableColumnItem
          v-for="item in mainTableColumns"
          :key="item.fieldEnName"
          :column="item"
          :dict="dict"
        />

        <!-- 操作列：未接班时可接班，所有记录都支持编辑 -->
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

      <!-- 分页区域：分页状态由 BasePager mixin 统一管理 -->
      <div class="pagination-wrapper">
        <imc-pagination :page-sizes="[10, 15, 20, 50]" />
      </div>

      <!-- 下方明细区：展示当前选中的交班记录详情 -->
      <section class="detail-section">
        <div class="section-title">交班信息</div>

        <template v-if="currentRow">
          <!-- 仅在选中主表记录后展示明细表 -->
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

            <!-- 动态渲染明细字段列 -->
            <TableColumnItem
              v-for="item in detailTableColumns"
              :key="item.fieldEnName"
              :column="item"
              :dict="dict"
            />

            <!-- 明细操作：未完成可完成，已完成可撤回 -->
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

        <!-- 未选中记录时的占位提示 -->
        <div v-else class="detail-empty">请选择上方一条交班记录查看明细</div>
      </section>
    </imc-main-container>

    <!-- 弹窗：新增、编辑、接班共用同一套表单 -->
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
  // 分页能力来自通用 BasePager mixin
  mixins: [BasePager],
  components: {
    customSearchForm,
    ShiftRecordDialog,
    TableColumnItem,
  },
  data() {
    return {
      // 查询条件和筛选配置
      query: {},
      searchColumns,
      mainTableColumns,
      detailTableColumns,
      // 当前选中的主表记录及其明细
      currentRow: null,
      currentRowId: "",
      currentDetailRows: [],
      detailLoading: false,
      // 弹窗状态：新增、编辑、接班共用这一组状态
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
    // 字典映射供表格列渲染状态文本
    dict: () => dict,
  },
  methods: {
    // 主键比较，避免接口返回数字/字符串类型不一致
    isSameRowId(left, right) {
      return String(left || "") === String(right || "");
    },

    // 将当前筛选条件整理成分页接口需要的参数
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

    // 拉取单条交班记录的明细数据，失败时返回 null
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

    // 切换当前主表记录时，重新加载对应明细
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

    // 拉取分页列表，并同步当前选中项和下方明细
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

    // 重置筛选条件并清空当前选中记录
    handleReset() {
      this.query = {};
      this.currentRow = null;
      this.currentRowId = "";
      this.currentDetailRows = [];
      this.handleSearch();
    },

    // 点击主表行时，同步加载对应明细
    async handleRowClick(row) {
      this.currentRow = row;
      this.currentRowId = row?.id || "";
      await this.loadCurrentDetail(row?.id);
    },

    // 打开新增弹窗
    handleCreate() {
      this.dialogMode = "create";
      this.dialogRecordId = "";
      this.dialogReadonly = false;
      this.dialogTitle = "新增交班记录";
      this.dialogSubmitText = "交班";
      this.formModel = emptyShiftForm();
      this.dialogVisible = true;
    },

    // 打开指定模式的记录弹窗，复用同一套表单初始化逻辑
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

    // 编辑当前交班记录
    async handleEdit(row) {
      await this.openRecordDialog(row, {
        mode: "edit",
        readonly: false,
        title: "编辑交班记录",
        submitText: "交班",
      });
    },

    // 接班时只读查看原记录，再提交接班动作
    async handleTakeover(row) {
      await this.openRecordDialog(row, {
        mode: "takeover",
        readonly: true,
        title: "接班",
        submitText: "接班",
      });
    },

    // 弹窗关闭后恢复默认状态，避免旧数据残留
    handleDialogClosed() {
      this.formModel = emptyShiftForm();
      this.dialogRecordId = "";
      this.dialogMode = "create";
      this.dialogReadonly = false;
      this.dialogSubmitText = "交班";
      this.dialogTitle = "新增交班记录";
    },

    // 根据当前模式决定调用新增、编辑还是接班接口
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

    // 完成明细前先二次确认，防止误操作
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

    // 撤回已完成明细前先二次确认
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
    // 首次进入页面时加载列表
    this.updateTable();
  },
  activated() {
    // keep-alive 场景下返回页面时也刷新一次
    this.updateTable();
  },
};
</script>

<style lang="scss" scoped>
/* 页面基础布局 */
.shift-handover-page {
  width: 100%;
}

/* 工具栏：左侧按钮与右侧统计信息对齐 */
.tool-wrapp {
  padding: 0 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 按钮组间距 */
.table-header-button {
  display: flex;
  gap: 12px;
}

/* 列表总数文案 */
.table-summary {
  color: #909399;
  font-size: 13px;
}

/* 分页右对齐 */
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

/* 下方明细区域 */
.detail-section {
  margin-top: 20px;
}

/* 分区标题的视觉强调 */
.section-title {
  position: relative;
  padding-left: 12px;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

/* 左侧蓝色竖条 */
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

/* 明细空状态提示 */
.detail-empty {
  padding: 20px 16px;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  color: #909399;
  background: #fafafa;
}
</style>


