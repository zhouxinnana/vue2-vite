<template>
  <div class="material-qa-page">
    <div class="tabs-container">
      <el-tabs v-model="active">
        <el-tab-pane label="制样作业" name="createSample" v-if="inspectType === '0'">
          <CreateSample v-if="active === 'createSample'" />
        </el-tab-pane>
        <el-tab-pane label="检验待接样" name="pendingSamples">
          <PendingSamples v-if="active === 'pendingSamples'" :inspect-type="inspectType" />
        </el-tab-pane>
        <el-tab-pane label="检验作业" name="inspectionWork">
          <InspectionWork v-if="active === 'inspectionWork'" :inspect-type="inspectType" />
        </el-tab-pane>
        <el-tab-pane label="检验结果审核" name="inspectionReview">
          <InspectionReview v-if="active === 'inspectionReview'" :inspect-type="inspectType" />
        </el-tab-pane>
        <el-tab-pane label="检验结果查询" name="inspectionQuery">
          <InspectionQuery v-if="active === 'inspectionQuery'" :inspect-type="inspectType" />
        </el-tab-pane>
        <el-tab-pane label="交接班管理" name="shiftHandover">
          <ShiftHandover v-if="active === 'shiftHandover'" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import CreateSample from "./createSample/index.vue";
import InspectionWork from "./inspectionWork/index.vue";
import PendingSamples from "./pendingSamples/index.vue";
import InspectionReview from "./inspectionReview/index.vue";
import InspectionQuery from "./inspectionQuery/index.vue";
import ShiftHandover from "./shiftHandover/index.vue";

export default {
  name: "MaterialQa",
  props: {
    inspectType: {
      type: [String, Number],
      default: "",
    },
  },
  components: {
    CreateSample,
    InspectionWork,
    PendingSamples,
    InspectionReview,
    InspectionQuery,
    ShiftHandover,
  },
  data() {
    return {
      active: "createSample",
    };
  },
  watch: {
    inspectType: {
      immediate: true,
      handler(val) {
        if (val === "0") {
          this.active = "createSample";
        } else {
          this.active = "pendingSamples";
        }
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.material-qa-page {
  /* padding: 20px; */

  h1 {
    color: #303133;
    margin-bottom: 20px;
  }
}
</style>
