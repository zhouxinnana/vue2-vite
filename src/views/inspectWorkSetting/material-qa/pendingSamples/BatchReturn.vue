<template>
  <imc-dialog width="25%" :title="title">
    <el-form ref="form" size="small" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="返回组件" prop="projectCode">
        <el-input disabled v-model.trim="sampleNames" placeholder="检验项目编码" />
      </el-form-item>
      <el-form-item label="返回人" prop="operator">
        <el-input disabled v-model.trim="userName" placeholder="检验项目编码" />
      </el-form-item>
      <el-form-item label="返回原因" prop="reason" required>
        <el-input type="textarea" v-model.trim="form.reason" placeholder="请输入返回原因"></el-input>
      </el-form-item>
    </el-form>
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { batchReturnSamplesApi } from "@/api/inspectWorkSetting/pendingSamples";

export default {
  name: "BatchReturn",
  mixins: [BaseFormDialog],
  props: {
    data: Array,
    title: String,
  },
  inject: ["userInfo"],
  data() {
    return {
      rules: {
        ...makeRequiredRules({
          reason: "请输入",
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
        return this.data.map((el) => el.sampleName)?.join(" ");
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
      let params = this.ids.map((el) => {
        return {
          id: el,
          samplePreparationReceiptReturnReason: this.form.reason,
          samplePreparationReceiptReturnName: this.userName,
        };
      });
      callWithErrorMsg(batchReturnSamplesApi, params, () => {
        this.$message.success("返回成功");
        this.$parent.handleReset();
        this.handleClose();
      });
    },
  },
};
</script>

<style scoped></style>