<template>
  <div class="home-page">
    <el-container class="admin-layout">
      <el-aside class="layout-aside" width="240px">
        <div class="aside-brand">管理后台</div>
        <el-menu
          :default-active="activeMenu"
          :default-openeds="defaultOpeneds"
          class="aside-menu"
          @select="handleMenuSelect"
        >
          <template v-for="item in navItems">
            <el-submenu
              v-if="item.children"
              :key="item.index"
              :index="item.index"
            >
              <template slot="title">
                <i class="el-icon-menu"></i>
                <span>{{ item.title }}</span>
              </template>
              <el-menu-item
                v-for="child in item.children"
                :key="child.path"
                :index="child.path"
              >
                {{ child.title }}
              </el-menu-item>
            </el-submenu>
            <el-menu-item
              v-else
              :key="item.path"
              :index="item.path"
            >
              <i class="el-icon-menu"></i>
              <span slot="title">{{ item.title }}</span>
            </el-menu-item>
          </template>
        </el-menu>
      </el-aside>

      <el-main class="layout-main">
        <div class="main-header">
          <h1>首页导航</h1>
        </div>
        <div class="main-content">
          <router-view />
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
export default {
  name: "Home",
  data() {
    return {
      navItems: [
        {
          index: "inspect-work-setting",
          title: "检验作业管理",
          children: [
            { path: "/inspectWorkSetting/fnalProductInspection", title: "成品检验" },
            { path: "/inspectWorkSetting/material-qa", title: "原料质检" },
          ],
        },
        {
          index: "quality-control-management",
          title: "质量控制管理",
          children: [
            {
              path: "/qualityControlManagement/compositionAllowableDeviation",
              title: "成分允许偏差",
            },
          ],
        },
        {
          index: "baseLabManagement",
          title: "基础实验室管理",
          children: [
            { path: "/baseLabManagement/dailyTasks", title: "日常任务管理" },
          ],
        },
        { path: "/underline-tabs-demo", title: "下划线Tab Demo" },
        { path: "/vxe-table", title: "VXE Table" },
        { path: "/api-test", title: "API 测试" },
        { path: "/print-test", title: "打印测试" },
        { path: "/dict-demo", title: "字典示例" },
        { path: "/confirm-demo", title: "确认框演示" },
        { path: "/test", title: "测试" },
        { path: "/vxe-grid-edit", title: "VXE Grid 编辑" },
        { path: "/el-table-edit", title: "ElTable 编辑" },
        { path: "/empty-page", title: "空页面" },
        { path: "/table-merge", title: "表格合并" },
        { path: "/vxe-grid-footer", title: "VXE Grid 底部" },
        { path: "/el-table-edit1", title: "ElTable 编辑1" },
      ]
    };
  },
  computed: {
    activeMenu() {
      return this.$route.path;
    },
    defaultOpeneds() {
      return this.$route.path.startsWith("/inspectWorkSetting/")
        ? ["inspect-work-setting"]
        : this.$route.path.startsWith("/qualityControlManagement/")
        ? ["quality-control-management"]
        : [];
    }
  },
  methods: {
    handleMenuSelect(path) {
      if (path !== this.$route.path) {
        this.$router.push(path);
      }
    }
  }
};
</script>

<style scoped>
.home-page {
  width: 100%;
  min-height: calc(100vh - 32px);
  box-sizing: border-box;
}

.admin-layout {
  min-height: calc(100vh - 32px);
  border: 1px solid #ebeef5;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.layout-aside {
  background: #304156;
  color: #fff;
  border-right: 1px solid #263445;
}

.aside-brand {
  height: 56px;
  line-height: 56px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  border-bottom: 1px solid #263445;
}

.aside-menu {
  border-right: none;
  background: transparent;
}

.aside-menu ::v-deep .el-menu {
  background-color: #304156;
}

.aside-menu ::v-deep .el-submenu__title,
.aside-menu ::v-deep .el-menu-item {
  color: #bfcbd9;
  background-color: transparent;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.aside-menu ::v-deep .el-submenu__title:hover,
.aside-menu ::v-deep .el-menu-item:hover {
  background-color: #263445;
  color: #fff;
}

.aside-menu ::v-deep .el-submenu.is-active > .el-submenu__title,
.aside-menu ::v-deep .el-menu-item.is-active {
  background-color: #409eff;
  color: #fff;
}

.aside-menu ::v-deep .el-submenu .el-menu-item {
  padding-left: 48px !important;
  min-width: auto;
}

.layout-main {
  background: #f5f7fa;
  padding: 0;
}

.main-header {
  padding: 20px 24px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
}

.main-header h1 {
  margin: 0;
  font-size: 22px;
  color: #303133;
}

.main-header p {
  margin: 8px 0 0;
  font-size: 14px;
  color: #909399;
}

.main-content {
  min-height: calc(100vh - 32px - 72px);
  box-sizing: border-box;
}
</style>
