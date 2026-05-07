<template>
  <imc-dialog width="620px" :title="title">
    <el-form ref="form" :model="form" :rules="rules" label-width="110px" size="small">
      <el-form-item label="制样编码">
        <el-input type="textarea" :rows="2" :value="sampleCodes" disabled />
      </el-form-item>
      <el-form-item label="退回人账号">
        <el-input :value="operator" disabled />
      </el-form-item>
      <el-form-item label="退回人姓名">
        <el-input :value="operator" disabled />
      </el-form-item>
      <el-form-item label="退回时间">
        <el-input :value="returnTimeText" disabled />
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
import { postPhysicsInspectionWorkBatchReturnApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/heatRollInspectionWork";

export default {
  name: "InspectionWorkBatchReturn",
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
      default: "退回",
    },
  },
  inject: ["userInfo"],
  data() {
    return {
      form: {
        returnReason: "",
        returnTime: "",
        returnAccount: "",
        returnName: "",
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
        .map((item) => item.samplePreparationCode || item.makeCode || item.coilNumber || item.makeNo || item.entrustmentCode || item.entrustCode || item.id)
        .filter(Boolean)
        .join("、");
    },
    returnTimeText() {
      return this.form.returnTime || "";
    },
  },
  methods: {
    onShow() {
      const now = dayjs().format("YYYY-MM-DD HH:mm:ss");
      this.form = {
        returnReason: "",
        returnTime: now,
        returnAccount: this.operator,
        returnName: this.operator,
      };
    },
    doSave() {
      return callWithErrorMsg(
        postPhysicsInspectionWorkBatchReturnApi,
        {
          rollType: this.rollType,
          idList: this.data.map((item) => item.id),
          returnReason: this.form.returnReason,
          returnTime: this.form.returnTime,
          returnAccount: this.form.returnAccount,
          returnName: this.form.returnName,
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
