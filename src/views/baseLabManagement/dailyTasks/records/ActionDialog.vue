<template>
  <imc-dialog :visible="visible" :title="title" width="520px" class="record-action-dialog">
    <div class="action-tip">
      {{ promptText }}
    </div>

    <customForm
      ref="form"
      v-model="form"
      :columns="formColumns"
      :span="24"
      :gutter="20"
      label-width="96px"
    />
  </imc-dialog>
</template>

<script>
import { BaseDialog } from "@/mixins";
import customForm from "@/components/custom/custom-form/index.vue";
import { actionFormColumns } from "./data";
import {
  buildRecordActionPayload,
  createEmptyRecordActionForm,
  normalizeRecordActionForm,
} from "../shared";
import { updateDailyTaskRecordStatusApi } from "@/api/baseLabManagement/dailyTasks";
import { callWithErrorMsg } from "@/utils";

function cloneColumns(columns) {
  return columns.map((column) => ({
    ...column,
    attrs: column.attrs ? { ...column.attrs } : column.attrs,
    rules: Array.isArray(column.rules)
      ? column.rules.map((rule) => ({ ...rule }))
      : column.rules,
  }));
}

export default {
  name: "DailyTaskRecordActionDialog",
  components: {
    customForm,
  },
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
    promptText() {
      return this.isCancelMode ? "确认是否作废这条任务？" : "确认是否完成这条任务？";
    },
    formColumns() {
      const columns = cloneColumns(actionFormColumns);
      const column = columns[0];
      if (column) {
        column.fieldName = this.isCancelMode ? "作废原因" : "备注";
        column.required = this.isCancelMode;
        column.attrs = {
          ...(column.attrs || {}),
          placeholder: this.isCancelMode ? "请输入作废原因" : "请输入备注",
        };
      }
      return columns;
    },
  },
  methods: {
    onShow() {
      this.title = this.isCancelMode ? "作废任务" : "确认完成";
      this.form = normalizeRecordActionForm(this.data || {});
      this.$nextTick(() => {
        if (this.$refs.form && this.$refs.form.$refs && this.$refs.form.$refs.formRef) {
          this.$refs.form.$refs.formRef.clearValidate();
        }
      });
    },
    async handleSure() {
      if (this.formLoading) return;

      let formState;
      try {
        formState = await this.$refs.form.validate();
      } catch (error) {
        return;
      }

      this.formLoading = true;
      try {
        const payload = buildRecordActionPayload(this.data || {}, this.mode, formState.note || "");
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
</style>
