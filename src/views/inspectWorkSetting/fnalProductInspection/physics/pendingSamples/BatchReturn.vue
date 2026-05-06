<template>
  <imc-dialog width="460px" :title="title">
    <el-form ref="form" :model="form" :rules="rules" label-width="100px" size="small">
      <el-form-item label="试样编码">
        <el-input :value="sampleCodes" disabled />
      </el-form-item>
      <el-form-item label="退回人">
        <el-input :value="operator" disabled />
      </el-form-item>
      <el-form-item label="退回原因" prop="returnReason" required>
        <el-input
          v-model.trim="form.returnReason"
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
import { callWithErrorMsg, dayjs, makeRequiredRules } from "@/utils";
import { batchPhysicsInspectionPendingReturnApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionPending";

export default {
  name: "PendingSamplesBatchReturn",
  mixins: [BaseFormDialog],
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    rollType: {
      type: [String, Number],
      default: "",
    },
    title: {
      type: String,
      default: "批量退回",
    },
  },
  inject: ["userInfo"],
  data() {
    return {
      form: {
        returnReason: "",
      },
      rules: {
        ...makeRequiredRules({
          returnReason: "请输入退回原因",
        }),
      },
    };
  },
  computed: {
    operator() {
      return this.userInfo?.userName || "system";
    },
    sampleCodes() {
      return this.data
        .map((item) => item.sampleCode || item.samplePreparationCode || item.testCode || item.makeCode || item.makeNo || item.entrustmentCode || item.entrustCode)
        .filter(Boolean)
        .join("、");
    },
  },
  methods: {
    onShow() {
      this.form = {
        returnReason: "",
      };
    },
    doSave() {
      return callWithErrorMsg(
        batchPhysicsInspectionPendingReturnApi,
        this.rollType,
        {
          idList: this.data.map((item) => item.id),
          returnReason: this.form.returnReason,
          returnTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
          returnAccount: "system",
          returnName: this.operator,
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
