<template>
  <el-dialog
    :visible.sync="dialogVisible"
    :title="title"
    width="900px"
    append-to-body
    :close-on-click-modal="false"
    custom-class="shift-record-dialog"
    @closed="handleClosed"
  >
    <div class="dialog-body">
      <div class="name-row">
        <span class="required-mark">*</span>
        <span class="label">交班名称：</span>
        <el-input
          v-model="formState.name"
          class="name-input"
          :placeholder="inputPlaceholder"
          :disabled="readonly"
          clearable
        />
      </div>

<<<<<<< HEAD
      <el-table
        :data="formState.detailDTOList"
        border
        class="detail-table"
        row-key="id"
      >
        <el-table-column type="index" width="46" align="center" />

        <el-table-column label="交班信息明细" min-width="460" align="center">
          <template #default="{ row }">
            <el-input
              v-model="row.handoverDetail"
              type="textarea"
              :rows="4"
              :placeholder="detailPlaceholder"
              :disabled="readonly"
              resize="none"
            />
          </template>
        </el-table-column>
      </el-table>
=======
      <div class="detail-table-shell">
        <el-table
          :data="formState.details"
          border
          class="detail-table"
          row-key="id"
          :empty-text="detailEmptyText"
        >
          <el-table-column type="index" width="46" align="center" />

          <el-table-column
            label="交班信息详情"
            min-width="460"
            align="center"
          >
            <template slot-scope="{ row }">
              <el-input
                v-model="row.detailContent"
                type="textarea"
                :rows="4"
                :placeholder="detailPlaceholder"
                :disabled="readonly"
                resize="none"
              />
            </template>
          </el-table-column>

          <el-table-column
            v-if="!readonly"
            label="操作"
            width="140"
            align="center"
            fixed="right"
          >
            <template slot-scope="{ row, $index }">
              <div class="detail-actions">
                <el-button
                  type="text"
                  size="small"
                  @click.stop="handleCopyDetail(row, $index)"
                >
                  复制
                </el-button>
                <el-button
                  type="text"
                  size="small"
                  class="danger-text"
                  @click.stop="handleDeleteDetail($index)"
                >
                  删除
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>

        <div v-if="!readonly" class="detail-add-row">
          <el-button
            type="text"
            class="detail-add-button"
            @click="handleAddDetail"
          >
            +添加
          </el-button>
        </div>
      </div>
>>>>>>> codex/jiaojieban
    </div>

    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" :loading="saving" @click="handleSubmit">
        {{ submitText }}
      </el-button>
    </span>
  </el-dialog>
</template>

<script>
<<<<<<< HEAD
import { buildShiftForm } from "./data";

function buildForm(value) {
  return buildShiftForm(value || {});
}
=======
import {
  buildShiftForm,
  cloneDetailRow,
  createDetailRow,
  serializeShiftForm,
} from "./data";
>>>>>>> codex/jiaojieban

export default {
  name: "ShiftRecordDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    value: {
      type: Object,
<<<<<<< HEAD
      default: () => buildForm(),
=======
      default: () => buildShiftForm(),
>>>>>>> codex/jiaojieban
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "交班",
    },
    submitText: {
      type: String,
      default: "交班",
    },
    saving: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      formState: buildShiftForm(this.value),
      inputPlaceholder: "请输入交班名称",
      detailPlaceholder: "请输入交班信息",
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(val) {
        this.$emit("update:visible", val);
      },
    },
    detailEmptyText() {
      return this.readonly
        ? "暂无交班信息明细"
        : "暂无交班信息明细，请点击“+添加”";
    },
  },
  watch: {
    value: {
      deep: true,
      immediate: true,
      handler(val) {
        this.formState = buildShiftForm(val);
      },
    },
    visible(val) {
      if (val) {
        this.formState = buildShiftForm(this.value);
      }
    },
  },
  methods: {
    handleClosed() {
      this.$emit("closed");
    },
    ensureDetailList() {
      if (!Array.isArray(this.formState.details)) {
        this.$set(this.formState, "details", []);
      }
      return this.formState.details;
    },
    handleAddDetail() {
      if (this.readonly) return;
      this.ensureDetailList().push(createDetailRow());
    },
    handleCopyDetail(row, index) {
      if (this.readonly) return;
      const details = this.ensureDetailList();
      details.splice(index + 1, 0, cloneDetailRow(row));
    },
    handleDeleteDetail(index) {
      if (this.readonly) return;
      this.ensureDetailList().splice(index, 1);
    },
    handleSubmit() {
      const name = String(this.formState.name || "").trim();
      if (!name) {
        this.$message.warning("请输入交班名称");
        return;
      }

      const payload = serializeShiftForm({
        ...this.formState,
        handoverName,
      });

      if (!payload.details.length) {
        this.$message.warning("请至少填写一条交班信息");
        return;
      }

      this.$emit("submit", payload);
    },
  },
};
</script>

<style lang="scss" scoped>
.dialog-body {
  padding: 0 10px 8px;
}

.name-row {
  display: flex;
  align-items: center;
  margin-bottom: 14px;
}

.required-mark {
  margin-right: 4px;
  color: #f56c6c;
  font-size: 16px;
  line-height: 1;
}

.label {
  flex: 0 0 auto;
  margin-right: 8px;
  color: #303133;
  font-size: 14px;
}

.name-input {
  width: 340px;
}

.detail-table-shell {
  width: 100%;
}

.detail-table {
  width: 100%;
}

.detail-add-row {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  border: 1px solid #ebeef5;
  border-top: none;
  margin-top: -1px;
  border-radius: 0 0 4px 4px;
  background: #fff;
}

.detail-add-button {
  padding: 0;
  font-size: 14px;
}

.detail-actions {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  white-space: nowrap;
}

.danger-text {
  color: #f56c6c;
}

:deep(.el-table th),
:deep(.el-table td) {
  vertical-align: middle;
}

:deep(.el-textarea__inner) {
  min-height: 90px !important;
  padding: 8px 12px;
  line-height: 1.6;
}

:deep(.el-dialog__header) {
  padding: 8px 16px;
  background: #6f7cf8;
}

:deep(.el-dialog__title) {
  color: #fff;
  font-size: 15px;
  font-weight: 600;
}

:deep(.el-dialog__headerbtn) {
  top: 8px;
  right: 12px;
}

:deep(.el-dialog__headerbtn .el-dialog__close) {
  color: #fff;
  font-size: 18px;
}

:deep(.el-dialog__body) {
  padding: 16px 20px 8px;
}

:deep(.el-dialog__footer) {
  padding: 12px 20px 18px;
}
</style>
