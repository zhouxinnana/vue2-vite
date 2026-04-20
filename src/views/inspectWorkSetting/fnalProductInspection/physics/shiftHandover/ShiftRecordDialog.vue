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
          v-model="formState.handoverName"
          class="name-input"
          :placeholder="inputPlaceholder"
          :disabled="readonly"
          clearable
        />
      </div>

      <el-table
        :data="formState.details"
        border
        class="detail-table"
        row-key="id"
      >
        <el-table-column type="index" width="46" align="center" />

        <el-table-column label="交班信息明细" min-width="460" align="center">
          <template #default="{ row }">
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
      </el-table>
    </div>

    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" :loading="saving" @click="handleSubmit">{{
        submitText
      }}</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { emptyShiftForm } from "./data";

function buildForm(value) {
  const form = emptyShiftForm();
  if (!value) return form;

  return {
    id: value.id || "",
    handoverName: value.handoverName || value.handoverContent || "",
    details:
      Array.isArray(value.details) && value.details.length
        ? value.details.map((item) => ({
            id:
              item.id ||
              item.detailId ||
              `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            detailContent: item.detailContent || "",
          }))
        : form.details,
  };
}

export default {
  name: "ShiftRecordDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    value: {
      type: Object,
      default: () => emptyShiftForm(),
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "接班",
    },
    submitText: {
      type: String,
      default: "接班",
    },
    saving: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      formState: buildForm(this.value),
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
  },
  watch: {
    value: {
      deep: true,
      immediate: true,
      handler(val) {
        this.formState = buildForm(val);
      },
    },
    visible(val) {
      if (val) {
        this.formState = buildForm(this.value);
      }
    },
  },
  methods: {
    handleClosed() {
      this.$emit("closed");
    },
    handleSubmit() {
      const handoverName = String(this.formState.handoverName || "").trim();
      if (!handoverName) {
        this.$message.warning("请输入交班名称");
        return;
      }

      const details = (this.formState.details || []).filter((item) =>
        String(item.detailContent || "").trim()
      );
      if (!details.length) {
        this.$message.warning("请至少填写一条交班信息");
        return;
      }

      this.$emit("submit", {
        ...this.formState,
        handoverName,
        details,
      });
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

.detail-table {
  width: 100%;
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
