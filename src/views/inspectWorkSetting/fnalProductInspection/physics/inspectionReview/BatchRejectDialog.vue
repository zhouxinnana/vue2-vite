<template>
  <imc-dialog width="620px" :title="title">
    <el-form ref="form" :model="form" :rules="rules" label-width="120px" size="small">
      <el-form-item label="待审核样品">
        <el-input :value="selectedCodes" type="textarea" :rows="3" disabled />
      </el-form-item>
      <el-form-item label="审核不通过原因" prop="auditRejectReason">
        <el-input
          v-model.trim="form.auditRejectReason"
          type="textarea"
          :rows="4"
          placeholder="请输入审核不通过原因"
        />
      </el-form-item>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { reviewMessage } from "@/constants/finalProductInspectionReview";
import { batchPhysicsInspectionReviewRejectApi } from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionReview";

export default {
  name: "PhysicsInspectionReviewBatchRejectDialog",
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
      default: "审核不通过",
    },
  },
  data() {
    return {
      form: {
        auditRejectReason: "",
      },
      rules: {
        ...makeRequiredRules({
          auditRejectReason: "请输入审核不通过原因",
        }),
      },
    };
  },
  computed: {
    selectedCodes() {
      return this.data
        .map((item) => item.makeupCode || item.entrustCode || item.id)
        .filter(Boolean)
        .join("，");
    },
  },
  methods: {
    onShow() {
      this.form = {
        auditRejectReason: "",
      };
    },
    doSave() {
      return callWithErrorMsg(
        batchPhysicsInspectionReviewRejectApi,
        this.rollType,
        {
          idList: this.data.map((item) => item.id),
          auditRejectReason: this.form.auditRejectReason,
        },
        () => {
          this.$message.success(reviewMessage.batchRejectSuccess);
          this.$emit("success");
          this.handleClose();
        },
      );
    },
  },
};
</script>
