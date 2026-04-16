<template>
  <div class="material-qa-page">
    <div class="tabs-container">
      <el-tabs v-model="active">
        <el-tab-pane label="制样作业" name="createSample">
          <CreateSample v-if="active === 'createSample'" />
        </el-tab-pane>
        <el-tab-pane label="检验待接样" name="pendingSamples">
          <PendingSamples v-if="active === 'pendingSamples'" />
        </el-tab-pane>
        <el-tab-pane label="检验作业" name="inspectionWork">
          <InspectionWork v-if="active === 'inspectionWork'" />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import CreateSample from "./createSample/index.vue";
import InspectionWork from "./inspectionWork/index.vue";
import PendingSamples from "./pendingSamples/index.vue";

export default {
  name: "MaterialQa",
  data() {
    return {
      active: "createSample",
    };
  },
  components: {
    CreateSample,
    InspectionWork,
    PendingSamples,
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
