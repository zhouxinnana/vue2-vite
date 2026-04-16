<template>
  <imc-dialog width="25%" :title="title" :visible.sync="dialogVisible" @close="handleClose">
    <div class="info-waper">
      <p>共 {{ len }} 条样品数据，是否对选中样品进行接样？</p>
      <p class="p-red">是否对样品打印标签？</p>
      <el-radio-group v-model="isPrint">
        <el-radio label="1">是</el-radio>
        <el-radio label="0">否</el-radio>
      </el-radio-group>
    </div>

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="doSave">确定</el-button>
    </template>

    <!-- 打印弹窗 -->
    <PrintDialog
      :visible.sync="printVisible"
      title="补打印一次加密标签"
      :barcodes="PrintData"
      @print-confirm="printConfirm"
      @cancel="printVisible = false"
    />
  </imc-dialog>
</template>

<script>
import { BaseFormDialog } from "@/mixins";
import { callWithErrorMsg, makeRequiredRules } from "@/utils";
import { batchCreateSampleApi } from "@/api/inspectWorkSetting/createSamples";
import PrintDialog from "@/components/print/PrintDialog.vue";

export default {
  name: "BatchReceive",
  mixins: [BaseFormDialog],
  components: {
    PrintDialog,
  },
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
      isPrint: "0",
      printVisible: false,
      PrintData: [],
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
      return this.data && this.data.length
        ? this.data.map((el) => el.sampleName)?.join("、")
        : "";
    },
    len() {
      return this.data && this.data.length ? this.data.length : 0;
    },
    ids() {
      return this.data.map((el) => el.id);
    },
  },
  methods: {
    onShow() {},
    async handleSamples() {
      callWithErrorMsg(batchCreateSampleApi, this.ids, () => {
        this.printVisible = false;
        this.$message.success("大样制样完成");
        this.$parent.handleReset?.();
        this.handleClose();
      });
    },
    async doSave() {
      if (this.isPrint == "1") {
        this.printVisible = true;
        this.PrintData = this.data.map((el) => ({
          code: el.primaryEncryptionCode || el.id,
          material: el.qualityMaterialName || "未知物料",
          date: el.primaryEncryptionTime || new Date().toLocaleString(),
        }));
      } else {
        await this.handleSamples();
      }
    },
    async printConfirm() {
      await this.handleSamples();
    },
    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
    },
  },
};
</script>

<style scoped lang="scss">
.info-waper {
  text-align: center;
  p {
    margin-bottom: 10px;
  }
  .p-red {
    color: red;
  }
}
</style>