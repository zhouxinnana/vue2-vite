<template>
  <div>
    <imc-main-container>
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="物理检验岗" name="first"></el-tab-pane>
        <el-tab-pane label="金相检验岗" name="second"></el-tab-pane>
        <el-tab-pane label="低倍检验岗" name="three"></el-tab-pane>
      </el-tabs>
      <component :is="stepComponents[activeName]" :inspect-type="workbenchInspectType"></component>
    </imc-main-container>
  </div>
</template>

<script>
import Physics from "./physics/index.vue";
import Microscopy from "./microscopy/index.vue";
import LowMagnification from "./lowMagnification/index.vue";

export default {
  name: "workbenchInFrontOfTheFurnace",
  components: {
    Physics,
    Microscopy,
    LowMagnification,
  },
  data() {
    return {
      activeName: "first",
      stepComponents: {
        first: Physics,      // 物理检验岗
        second: Microscopy,  // 金相检验岗
        three: LowMagnification, // 低倍检验岗
      },
    };
  },
  computed: {
    workbenchInspectType() {
      const map = {
        first: "0",
        second: "1",
      };

      return map[this.activeName] || "";
    },
  },
  methods: {
    handleClick(val) {
      console.log("val", val);
    },
  },
};
</script>
