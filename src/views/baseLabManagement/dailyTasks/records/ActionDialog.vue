<template>
  <imc-dialog :visible="visible" :title="title" width="520px" class="record-action-dialog">
    <div class="action-tip">
      {{ promptText }}
    </div>

    <el-form
      ref="form"
      :model="form"
      :rules="formRules"
      label-width="96px"
      class="record-action-form"
    >
      <el-form-item :label="noteLabel" prop="note">
        <el-input
          v-model="form.note"
          type="textarea"
          :rows="4"
          resize="none"
          :placeholder="notePlaceholder"
        />
      </el-form-item>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseDialog } from "@/mixins";
import {
  buildRecordActionPayload,
  createEmptyRecordActionForm,
  normalizeRecordActionForm,
} from "../shared";
import { updateDailyTaskRecordStatusApi } from "@/api/baseLabManagement/dailyTasks";
import { callWithErrorMsg } from "@/utils";

export default {
  name: "DailyTaskRecordActionDialog",
  mixins: [BaseDialog],
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    mode: {
      type: String,
      default: "complete",
    },
  },
  data() {
    return {
      form: createEmptyRecordActionForm(),
      formLoading: false,
    };
  },
  computed: {
    isCancelMode() {
      return this.mode === "cancel";
    },
    targetStatus() {
      if (this.isCancelMode) {
        return "cancelled";
      }

      return this.data && this.data.planStatus === "overdue_pending"
        ? "overdue_completed"
        : "completed";
    },
    promptText() {
      return this.isCancelMode ? "确认是否作废这条任务？" : "确认是否完成这条任务？";
    },
    noteLabel() {
      return this.isCancelMode ? "作废原因" : "备注";
    },
    notePlaceholder() {
      return this.isCancelMode ? "请输入作废原因" : "请输入备注";
    },
    formRules() {
      if (!this.isCancelMode) {
        return {};
      }

      return {
        note: [{ required: true, message: "请输入作废原因", trigger: "blur" }],
      };
    },
  },
  methods: {
    onShow() {
      this.title = this.isCancelMode ? "作废任务" : "确认完成";
      this.form = normalizeRecordActionForm(this.data || {});
      this.$nextTick(() => {
        if (this.$refs.form && this.$refs.form.clearValidate) {
          this.$refs.form.clearValidate();
        }
      });
    },
    validateForm() {
      return new Promise((resolve, reject) => {
        if (!this.$refs.form) {
          reject(new Error("form not ready"));
          return;
        }

        this.$refs.form.validate((valid) => {
          if (valid) {
            resolve(this.form);
            return;
          }

          reject(new Error("validation failed"));
        });
      });
    },
    async handleSure() {
      if (this.formLoading) return;

      let formState;
      try {
        formState = await this.validateForm();
      } catch (error) {
        return;
      }

      this.formLoading = true;
      try {
        const payload = buildRecordActionPayload(
          this.data || {},
          this.mode,
          formState.note || "",
          this.targetStatus,
        );
        await callWithErrorMsg(updateDailyTaskRecordStatusApi, payload, () => {
          this.$message.success(this.isCancelMode ? "作废成功" : "完成成功");
          this.$emit("success", payload);
          this.handleClose();
        });
      } finally {
        this.formLoading = false;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.record-action-dialog {
  ::v-deep {
    .el-dialog__body {
      padding-top: 12px;
    }
  }
}

.action-tip {
  margin-bottom: 18px;
  color: #f5222d;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
}

.record-action-form {
  width: 100%;

  ::v-deep {
    .el-form-item {
      margin-bottom: 0;
      width: 100%;
    }

    .el-form-item__content {
      width: auto;
      min-width: 0;
    }

    .el-input,
    .el-textarea {
      width: 100%;
    }

    .el-textarea__inner {
      min-height: 96px;
    }
  }
}
</style>
