<template>
  <imc-dialog
    width="25%"
    :title="title"
    :visible.sync="dialogVisible"
    @close="handleClose"
  >
    <el-form
      ref="form"
      size="small"
      :model="form"
      :rules="rules"
      label-width="120px"
    >
      <el-form-item label="退回样品" prop="projectCode">
        <el-input
          disabled
          v-model.trim="sampleNames"
          placeholder="退回样品名称"
        />
      </el-form-item>
      <el-form-item label="退回人" prop="operator">
        <el-input disabled v-model.trim="userName" placeholder="退回人" />
      </el-form-item>
      <el-form-item label="退回原因" prop="reason" required>
        <el-input
          type="textarea"
          v-model.trim="form.reason"
          placeholder="请输入退回原因"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="doSave">确定</el-button>
    </template>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { batchReturnCreateSampleApi } from "@/api/inspectWorkSetting/createSamples";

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
        return this.data.map((el) => el.sampleNames)?.join("、");
      } else {
        return "";
      }
    },
    ids() {
      return this.data.map((el) => el.id);
    },
  },
  methods: {
    onShow() {},
    async doSave() {
      const params = {
        idList: this.ids,
        returnName: this.userName,
        returnReason: this.form.reason,
      };
      callWithErrorMsg(batchReturnCreateSampleApi, params, () => {
        this.$message.success("退回成功");
        this.$parent.handleReset?.();
        this.handleClose();
      });
    },
    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
    },
  },
};
</script>

<style scoped></style>