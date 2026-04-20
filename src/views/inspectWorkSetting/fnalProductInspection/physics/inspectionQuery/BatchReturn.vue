<template>
  <imc-dialog width="30%" :title="title">
    <el-form ref="form" :model="form" :rules="rules" label-width="100px" size="small">
      <el-form-item label="制样编码">
        <el-input :value="sampleCodes" disabled />
      </el-form-item>
      <el-form-item label="退回人">
        <el-input :value="operator" disabled />
      </el-form-item>
      <el-form-item label="退回原因" prop="reason" required>
        <el-input
          v-model.trim="form.reason"
          type="textarea"
          :rows="4"
          placeholder="请输入退回原因"
        />
      </el-form-item>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { batchPhysicsInspectionQueryReturnApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionQuery";

export default {
  name: "InspectionWorkBatchReturn",
  mixins: [BaseFormDialog],
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "退回",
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
    operator() {
      return this.userInfo?.userName || "system";
    },
    sampleCodes() {
      return this.data.map((item) => item.samplePreparationCode).join("、");
    },
  },
  methods: {
    onShow() {
      this.form = {
        reason: "",
      };
    },
    doSave() {
      return callWithErrorMsg(
        batchPhysicsInspectionQueryReturnApi,
        {
          sampleIds: this.data.map((item) => item.id),
          reason: this.form.reason,
          operator: this.operator,
        },
        () => {
          this.$message.success("退回成功");
          this.$emit("success");
          this.handleClose();
        },
      );
    },
  },
};
</script>