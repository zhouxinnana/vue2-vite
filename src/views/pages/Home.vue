<template>
  <imc-main-container class="home-page">
    <section class="hero-card">
      <div class="hero-badge">Layout 壳子</div>
      <h1 class="hero-title">首页</h1>
      <p class="hero-desc">
        这里保留了常用入口，方便你在切换到 Layout 壳子后快速跳到各个模块和 Demo 页面。
      </p>
    </section>

    <el-row :gutter="16" class="shortcut-grid">
      <el-col
        v-for="item in navItems"
        :key="item.title"
        :xs="24"
        :sm="12"
        :lg="12"
      >
        <el-card shadow="never" class="shortcut-card">
          <div slot="header" class="shortcut-card-title">
            {{ item.title }}
          </div>

          <div class="shortcut-links">
            <template v-if="Array.isArray(item.children) && item.children.length">
              <el-button
                v-for="child in item.children"
                :key="child.path"
                type="text"
                class="shortcut-link"
                @click="go(child.path)"
              >
                {{ child.title }}
              </el-button>
            </template>

            <el-button
              v-else
              type="text"
              class="shortcut-link"
              @click="go(item.path)"
            >
              {{ item.title }}
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </imc-main-container>
</template>

<script>
export default {
  name: "DemoHome",
  data() {
    return {
      navItems: [
        {
          title: "检验作业管理",
          children: [
            { path: "/inspectWorkSetting/fnalProductInspection", title: "成品检验" },
            { path: "/inspectWorkSetting/material-qa", title: "原料质检" },
          ],
        },
        {
          title: "质量控制管理",
          children: [
            { path: "/qualityControlManagement/compositionTolerance", title: "成分允许偏差" },
          ],
        },
        {
          title: "基础实验室管理",
          children: [
            { path: "/baseLabManagement/dailyTasks", title: "日常任务管理" },
          ],
        },
        {
          title: "系统管理",
          children: [
            { path: "/systemManagement/userManagement", title: "用户管理" },
          ],
        },
        {
          title: "Demo 页面",
          children: [
            { path: "/demo/home", title: "首页" },
            { path: "/demo/vxe-table", title: "VXE Table" },
            { path: "/demo/api-test", title: "API 测试" },
            { path: "/demo/print-test", title: "打印测试" },
            { path: "/demo/dict-demo", title: "字典示例" },
            { path: "/demo/test", title: "测试" },
            { path: "/demo/test-first", title: "测试一" },
            { path: "/demo/vxe-grid-edit", title: "VXE Grid 编辑" },
            { path: "/demo/vxe-grid-footer", title: "VXE Grid 底部" },
            { path: "/demo/confirm-demo", title: "确认框演示" },
            { path: "/demo/el-table-edit1", title: "ElTable 编辑1" },
            { path: "/demo/el-table-edit", title: "ElTable 编辑" },
            { path: "/demo/empty-page", title: "空页面" },
            { path: "/demo/table-merge", title: "表格合并" },
            { path: "/demo/underline-tabs-demo", title: "下划线Tab Demo" },
          ],
        },
      ],
    };
  },
  methods: {
    go(path) {
      if (!path || path === this.$route.path) {
        return;
      }

      this.$router.push(path);
    },
  },
};
</script>

<style scoped lang="scss">
.home-page {
  min-width: 0;
}

.hero-card {
  padding: 20px 24px;
  margin-bottom: 16px;
  border: 1px solid #e6ebf5;
  border-radius: 12px;
  background: linear-gradient(135deg, #ffffff 0%, #f4f7ff 100%);
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  margin-bottom: 12px;
  border-radius: 999px;
  background: #e8f2ff;
  color: #165dff;
  font-size: 12px;
  font-weight: 600;
}

.hero-title {
  margin: 0;
  font-size: 28px;
  line-height: 1.2;
  color: #1f2329;
}

.hero-desc {
  max-width: 720px;
  margin: 10px 0 0;
  color: #606266;
  line-height: 1.7;
}

.shortcut-grid {
  margin-top: 8px;
}

.shortcut-card {
  min-height: 100%;
  margin-bottom: 16px;
}

.shortcut-card-title {
  font-weight: 600;
  color: #303133;
}

.shortcut-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
}

.shortcut-link {
  padding: 0;
  white-space: normal;
  text-align: left;
}
</style>
