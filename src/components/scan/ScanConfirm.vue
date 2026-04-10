<template>
  <imc-dialog width="25%" :title="title" destroy-on-close>
    <div class="info-wrapper">
      <p><i class="el-icon-warning"></i>请使用扫码枪对准条形码</p>
      <el-form ref="form" :model="form" label-width="80px" :rules="rules">
        <el-form-item label="扫码接样" prop="sampleCode" required>
          <el-input v-model="form.sampleCode"></el-input>
        </el-form-item>
      </el-form>
      <p class="p-red">是否对样品打印标签？</p>
      <el-radio-group v-model="isPrint">
        <el-radio label="1">是</el-radio>
        <el-radio label="0">否</el-radio>
      </el-radio-group>
    </div>
    <PrintDialog :barcodes="PrintData" :visible.sync="printVisible" v-if="printVisible" @print-confirm="printConfirm" />
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { cloneDeep } from "lodash";
import { batchReceiveSamplesApi } from "@/api/inspectWorkSetting/pendingSamples";
import PrintDialog from "@/components/print/PrintDialog.vue";

export default {
  name: "ScanConfirm",
  mixins: [BaseFormDialog],
  props: {
    data: Object,
    title: String,
    scanConfirmMethod: [Function, String],
  },
  inject: ["userInfo"],
  components: {
    PrintDialog,
  },
  data() {
    return {
      isPrint: "0",
      printVisible: false,
      PrintData: [],
      rules: {
        ...makeRequiredRules({
          sampleCode: "请输入",
        }),
      },
    };
  },
  computed: {
    userName() {
      return this.userInfo?.userName;
    },
  },
  methods: {
    onShow() {},
    async doSave() {
      if (this.isPrint === "1") {
        this.printVisible = true;
        this.PrintData = [
          {
            code: this.form.sampleCode,
            material: "xxxxx",
            date: "xx",
          },
        ];
      } else {
        console.log("~ ScanConfirm.vue:69 ~ this.scanConfirmMethod:", this.scanConfirmMethod);
        if (this.scanConfirmMethod) {
          await this.scanConfirmMethod(this.form);
          this.handleClose();
        }
      }
    },
    async printConfirm() {
      if (this.scanConfirmMethod) {
        await this.scanConfirmMethod(this.form);
        this.handleClose();
      }
    },
  },
};
</script>

<style scoped lang="scss">
.info-wrapper {
  text-align: center;
  margin-bottom: 10px;
}
.p-red {
  color: red;
}
</style>