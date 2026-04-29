<template>
  <div>
    <imc-main-container>
      <el-tabs v-model="active">
        <el-tab-pane
          v-for="tab in taskTabs"
          :key="tab.value"
          :label="tab.label"
          :name="tab.value"
        >
          <component :is="tabComponents[tab.value]" v-if="active === tab.value" />
        </el-tab-pane>
      </el-tabs>
    </imc-main-container>
  </div>
</template>

<script>
import MaintenancePage from "./maintenance/index.vue";
import RecordsPage from "./records/index.vue";
import { taskTabs } from "./data";

export default {
  name: "DailyTasks",
  components: {
    MaintenancePage,
    RecordsPage,
  },
  data() {
    return {
      active: "maintenance",
      taskTabs,
      tabComponents: {
        maintenance: MaintenancePage,
        records: RecordsPage,
      },
    };
  },
};
</script>
