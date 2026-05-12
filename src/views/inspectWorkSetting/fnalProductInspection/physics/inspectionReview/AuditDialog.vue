<template>
  <imc-dialog width="620px" :title="title" :visible.sync="dialogVisible">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="130px" size="small">
      <el-form-item label="审核结果" prop="auditResult">
        <el-select v-model="form.auditResult" placeholder="请选择" style="width: 100%">
          <el-option :label="auditApprove" value="approve" />
          <el-option :label="auditReject" value="reject" />
        </el-select>
      </el-form-item>

      <el-form-item
        v-if="form.auditResult === 'reject'"
        label="审核不通过原因"
        prop="auditRejectReason"
      >
        <el-input
          v-model.trim="form.auditRejectReason"
          type="textarea"
          :rows="4"
          :placeholder="auditRejectReasonPlaceholder"
        />
      </el-form-item>

      <div v-if="form.auditResult" class="confirm-warning">
        {{ confirmText }}
      </div>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg } from "@/utils";
import { reviewMessage } from "@/constants/finalProductInspectionReview";
import {
  batchPhysicsInspectionReviewApproveApi,
  batchPhysicsInspectionReviewRejectApi,
} from "@/api/inspectWorkSetting/fnalProductInspection/physics/inspectionReview";

export default {
  name: "PhysicsInspectionReviewAuditDialog",
  mixins: [BaseFormDialog],
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: reviewMessage.auditTitle,
    },
    data: {
      type: Array,
      default: () => [],
    },
    rollType: {
      type: [String, Number],
      default: "",
    },
  },
  data() {
    return {
      reviewMessage,
      form: {
        auditResult: "",
        auditRejectReason: "",
      },
      rules: {
        auditResult: [
          { required: true, message: "请选择审核结果", trigger: "change" },
        ],
        auditRejectReason: [
          { required: true, message: "请输入审核不通过原因", trigger: "blur" },
        ],
      },
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(value) {
        this.$emit("update:visible", value);
      },
    },
    auditApprove() {
      return reviewMessage.auditApprove;
    },
    auditReject() {
      return reviewMessage.auditReject;
    },
    auditRejectReasonPlaceholder() {
      return reviewMessage.auditRejectReasonPlaceholder;
    },
    confirmText() {
      const count = this.data.length;
      if (this.form.auditResult === "reject") {
        return `确认已选中的${count}条数据是否批量审核不通过？`;
      }
      return `确认已选中的${count}条数据是否批量审核通过？`;
    },
  },
  methods: {
    onShow() {
      this.form = {
        auditResult: "",
        auditRejectReason: "",
      };
      this.$nextTick(() => {
        this.$refs.formRef?.resetFields();
      });
    },
    async doSave() {
      await this.$refs.formRef.validate();

      const idList = this.data.map((item) => item.id);

      if (this.form.auditResult === "reject") {
        await callWithErrorMsg(
          batchPhysicsInspectionReviewRejectApi,
          this.rollType,
          {
            idList,
            auditRejectReason: this.form.auditRejectReason,
          },
          () => {
            this.$message.success(reviewMessage.auditRejectSuccess);
            this.$emit("success");
            this.handleClose();
          }
        );
      } else {
        await callWithErrorMsg(
          batchPhysicsInspectionReviewApproveApi,
          this.rollType,
          { idList },
          () => {
            this.$message.success(reviewMessage.auditApproveSuccess);
            this.$emit("success");
            this.handleClose();
          }
        );
      }
    },
  },
};
</script>

<style scoped lang="scss">
.confirm-warning {
  padding: 12px;
  /* background-color: #fef0f0;
  border: 1px solid #fde2e2;
  border-radius: 4px; */
  color: #f56c6c;
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
}
</style>
