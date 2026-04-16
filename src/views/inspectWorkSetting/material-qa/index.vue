<template>
  <div class="material-qa-page">
    <div class="tabs-container">
      <el-tabs v-model="active">
        <el-tab-pane label="制样待接样" name="pendingSamples">
          <PendingSamples></PendingSamples>
        </el-tab-pane>
        <el-tab-pane label="制样作业" name="createSample">
          <CreateSample></CreateSample>
        </el-tab-pane>
        <el-tab-pane label="送样清单" name="sendSamples">
          <SendSamples></SendSamples>
        </el-tab-pane>
        <el-tab-pane label="检验作业" name="inspectionWork">
          <InspectionWork></InspectionWork>
        </el-tab-pane>
        <el-tab-pane label="检验结果审核" name="inspectionReview">
          <InspectionReview></InspectionReview>
        </el-tab-pane>
        <el-tab-pane label="检验结果查询" name="inspectionQuery">
          <InspectionQuery></InspectionQuery>
        </el-tab-pane>
        <el-tab-pane label="班次交接" name="shiftHandover">
          <ShiftHandover></ShiftHandover>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import InspectionQuery from "./inspectionQuery/index.vue";
import CreateSample from "./createSample/index.vue";
import InspectionWork from "./inspectionWork/index.vue";
import InspectionReview from "./inspectionReview/index.vue";
import PendingSamples from "./pendingSamples/index.vue";
import SendSamples from "./sendSamples/index.vue";
import ShiftHandover from "./shiftHandover/index.vue";

export default {
  name: "MaterialQa",
  data() {
    return {
      active: "pendingSamples",
    };
  },
  components: {
    InspectionQuery,
    CreateSample,
    InspectionWork,
    InspectionReview,
    PendingSamples,
    SendSamples,
    ShiftHandover,
  },
};
</script>

<style lang="scss" scoped>
.material-qa-page {
  padding: 20px;

  h1 {
    color: #303133;
    margin-bottom: 20px;
  }
}
</style>
