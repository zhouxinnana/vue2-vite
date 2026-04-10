<template>
  <imc-dialog width="25%" :title="title">
    <div class="info-wrapper">
      <p>共{{ len }}条样品数据，是否对选中样品进行接样？</p>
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
import { batchReceiveSamplesApi } from "@/api/inspectWorkSetting/pendingSamples";
import PrintDialog from "@/components/print/PrintDialog.vue";

export default {
  name: "BatchReceive",
  mixins: [BaseFormDialog],
  props: {
    data: Object,
    title: String,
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
          reason: "请输入",
        }),
      },
    };
  },
  computed: {
    userName() {
      return this.userInfo?.userName;
    },
    len() {
      return this.data && this.data.length ? this.data.length : "";
    },
    ids() {
      return this.data.map((el) => el.id);
    },
  },
  methods: {
    onShow() {},
    async handleSamples() {
      callWithErrorMsg(batchReceiveSamplesApi, this.ids, () => {
        this.$message.success("接样成功");
        this.$parent.handleReset();
        this.handleClose();
      });
    },
    async dosave() {
      if (this.isPrint == "1") {
        this.printVisible = true;
        this.PrintData = this.ids.map((el) => {
          return {
            code: el,
            material: "xxxxxx",
            date: "xx",
          };
        });
        console.log("~ BatchReceive.vue:86 ~ this.PrintData:", this.PrintData);
      } else {
        await this.handleSamples();
      }
    },
    async printConfirm() {
      await this.handleSamples();
    },
  },
};
</script>

<style scoped lang="scss">
.info-wrapper {
  text-align: center;
  p {
    margin-bottom: 10px;
  }
  .p-red {
    color: red;
  }
}
</style>