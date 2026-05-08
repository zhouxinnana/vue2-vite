<template>
  <imc-dialog width="25%" :title="title" :visible.sync="dialogVisible" @close="handleClose">
    <el-form ref="form" size="small" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="退回样品名称" prop="projectCode">
        <el-input disabled v-model.trim="sampleNames" placeholder="退回样品名称" />
      </el-form-item>
      <el-form-item label="退回人" prop="operator">
        <el-input disabled v-model.trim="userName" placeholder="退回人" />
      </el-form-item>
      <el-form-item label="退回原因" prop="reason" required>
        <el-input type="textarea" v-model.trim="form.reason" placeholder="请输入退回原因" />
      </el-form-item>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { batchReturnCreateSampleApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/createSample";

export default {
  name: "BatchReturn",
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
      default: "退回成功",
    },
  },
  inject: ["userInfo"],
  data() {
    return {
      form: {
        reason: "",
      },
      rules: {
        ...makeRequiredRules({
          reason: "请输入退回原因",
        }),
      },
    };
  },
  computed: {
    userName() {
      return this.userInfo?.userName;
    },
    sampleNames() {
      if (this.data && this.data.length) {
        return this.data.map((el) => el.sampleNames || el.specimenCode || el.samplePreparationCode).join("、");
      }
      return "";
    },
    ids() {
      return this.data.map((el) => el.id);
    },
  },
  methods: {
    onShow() {},
    defaultConfirmAction(rows, reason) {
      const params = {
        idList: rows.map((item) => item.id),
        returnName: this.userName,
        returnReason: reason,
      };
      return new Promise((resolve) => {
        callWithErrorMsg(batchReturnCreateSampleApi, params, () => resolve());
      });
    },
    async doSave() {
      const action = this.confirmAction || this.defaultConfirmAction;
      await Promise.resolve(action(this.data, this.form.reason));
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

<style scoped></style>
