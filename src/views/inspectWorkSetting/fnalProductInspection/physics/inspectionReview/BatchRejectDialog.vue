<template>
  <imc-dialog width="620px" :title="title">
    <el-form ref="form" :model="form" :rules="rules" label-width="120px" size="small">
      <el-form-item :label="reviewMessage.batchRejectSelectedLabel">
        <el-input :value="selectedCodes" type="textarea" :rows="3" disabled />
      </el-form-item>
      <el-form-item :label="reviewMessage.batchRejectReasonLabel" prop="auditRejectReason">
        <el-input
          v-model.trim="form.auditRejectReason"
          type="textarea"
          :rows="4"
          :placeholder="reviewMessage.batchRejectReasonPlaceholder"
        />
      </el-form-item>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { reviewMessage } from "./data";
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
      default: reviewMessage.batchRejectTitle,
    },
  },
  data() {
    return {
      reviewMessage,
      form: {
        auditRejectReason: "",
      },
      rules: {
        ...makeRequiredRules({
          auditRejectReason: reviewMessage.batchRejectReasonPlaceholder,
        }),
      },
    };
  },
  computed: {
    selectedCodes() {
      return this.data
        .map((item) => item.samplePreparationCode || item.makeupCode || item.entrustmentCode || item.id)
        .filter(Boolean)
        .join("、");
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
