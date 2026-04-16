<template>
  <imc-dialog width="25%" :title="title" :visible.sync="dialogVisible" @close="handleClose">
    <div class="info-waper">
      <p>共 {{ len }} 条样品数据，是否对选中样品执行制样完成？</p>
    </div>

  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg } from "@/utils";
import { batchCreateSampleApi } from "@/api/inspectWorkSetting/finalProductInspectionSamples";

export default {
  name: "BatchReceive",
  mixins: [BaseFormDialog],
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "",
    },
    confirmAction: {
      type: Function,
      default: null,
    },
    successMessage: {
      type: String,
      default: "制样完成",
    },
  },
  computed: {
    len() {
      return this.data && this.data.length ? this.data.length : 0;
    },
  },
  methods: {
    onShow() {},
    defaultConfirmAction(rows) {
      return new Promise((resolve) => {
        callWithErrorMsg(
          batchCreateSampleApi,
          rows.map((item) => item.id),
          () => resolve(),
        );
      });
    },
    async doSave() {
      const action = this.confirmAction || this.defaultConfirmAction;
      await Promise.resolve(action(this.data));
      this.$message.success(this.successMessage);
      this.$emit("success");
      this.handleClose();
    },
    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
    },
  },
};
</script>

<style scoped lang="scss">
.info-waper {
  text-align: center;
  p {
    margin-bottom: 10px;
  }
}
</style>
