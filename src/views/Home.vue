<template>
  <div class="home-page">
    <el-container class="admin-layout">
      <el-aside class="layout-aside" width="240px">
        <div class="aside-brand">管理后台</div>
        <el-menu
          :default-active="activeMenu"
          class="aside-menu"
          @select="handleMenuSelect"
        >
          <el-menu-item
            v-for="item in navItems"
            :key="item.path"
            :index="item.path"
          >
            <i class="el-icon-menu"></i>
            <span slot="title">{{ item.title }}</span>
          </el-menu-item>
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
        { path: "/inspectWorkSetting/material-qa", title: "原料质检工作台" },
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

.aside-menu ::v-deep .el-menu-item {
  color: #bfcbd9;
}

.aside-menu ::v-deep .el-menu-item:hover {
  background-color: #263445;
  color: #fff;
}

.aside-menu ::v-deep .el-menu-item.is-active {
  background-color: #409eff;
  color: #fff;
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
