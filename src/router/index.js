import Vue from "vue";
import VueRouter from "vue-router";
import inspectWorkSettingRoutes from "./inspectWorkSetting";
import trackingOfTestResultsRoutes from "./trackingOfTestResults";
import qualityControlManagementRoutes from "./qualityControlManagement";
import baseLabManagementRoutes from "./baseLabManagement";
import systemManagementRoutes from "./systemManagement";

Vue.use(VueRouter);

function stripPrefix(path, prefix) {
  const rawPath = String(path || "");
  if (prefix && rawPath.startsWith(prefix)) {
    return rawPath.slice(prefix.length);
  }

  return rawPath.replace(/^\//, "");
}

function createMenuItem(route, prefix) {
  const menuItem = {
    path: stripPrefix(route.path, prefix),
    name: route.name,
    meta: { ...(route.meta || {}) },
  };

  if (Array.isArray(route.children) && route.children.length > 0) {
    menuItem.children = route.children.map((child) => createMenuItem(child, ""));
  }

  return menuItem;
}

function createMenuGroup(path, title, routes, prefix) {
  return {
    path,
    name: `${title}Menu`,
    meta: {
      title,
    },
    children: routes.map((route) => createMenuItem(route, prefix)),
  };
}

const demoPageRoutes = [
  {
    path: "demo/home",
    name: "DemoHome",
    component: () => import("../views/pages/Home.vue"),
    meta: {
      title: "首页",
    },
  },
  {
    path: "demo/vxe-table",
    name: "VxeTable",
    component: () => import("../views/pages/VxeTable.vue"),
    meta: {
      title: "VXE Table",
    },
  },
  {
    path: "demo/api-test",
    name: "ApiTest",
    component: () => import("../views/pages/ApiTest.vue"),
    meta: {
      title: "API 测试",
    },
  },
  {
    path: "demo/print-test",
    name: "PrintTest",
    component: () => import("../views/pages/PrintTest.vue"),
    meta: {
      title: "打印测试",
    },
  },
  {
    path: "demo/table-export",
    name: "TableExportDemo",
    component: () => import("../views/pages/TableExportDemo.vue"),
    meta: {
      title: "表格导出测试",
    },
  },
  {
    path: "demo/dict-demo",
    name: "DictDemo",
    component: () => import("../views/pages/DictDemo.vue"),
    meta: {
      title: "字典示例",
    },
  },
  {
    path: "demo/tree-select",
    name: "TreeSelectDemo",
    component: () => import("../views/pages/TreeSelectDemo.vue"),
    meta: {
      title: "TreeSelect 下拉树",
    },
  },
  {
    path: "demo/test",
    name: "Test",
    component: () => import("../views/pages/Test.vue"),
    meta: {
      title: "测试",
    },
  },
  {
    path: "demo/test-first",
    name: "TestFirst",
    component: () => import("../views/pages/Test-first.vue"),
    meta: {
      title: "测试一",
    },
  },
  {
    path: "demo/vxe-grid-edit",
    name: "VxeGridEdit",
    component: () => import("../views/pages/VxeGridEdit.vue"),
    meta: {
      title: "VXE Grid 编辑",
    },
  },
  {
    path: "demo/vxe-grid-footer",
    name: "VxeGridFooter",
    component: () => import("../views/pages/VxeGridFooter.vue"),
    meta: {
      title: "VXE Grid 底部",
    },
  },
  {
    path: "demo/confirm-demo",
    name: "ConfirmDemo",
    component: () => import("../views/pages/ConfirmDemo.vue"),
    meta: {
      title: "确认框演示",
    },
  },
  {
    path: "demo/el-table-edit1",
    name: "ElTableEdit1",
    component: () => import("../views/pages/ElTableEdit1.vue"),
    meta: {
      title: "ElTable 编辑1",
    },
  },
  {
    path: "demo/el-table-edit",
    name: "ElTableEdit",
    component: () => import("../views/pages/ElTableEdit.vue"),
    meta: {
      title: "ElTable 编辑",
    },
  },
  {
    path: "demo/empty-page",
    name: "EmptyPage",
    component: () => import("../views/pages/EmptyPage.vue"),
    meta: {
      title: "空页面",
    },
  },
  {
    path: "demo/table-merge",
    name: "TableMerge",
    component: () => import("../views/pages/TableMerge.vue"),
    meta: {
      title: "表格合并",
    },
  },
  {
    path: "demo/globe-demo",
    name: "GlobeDemo",
    component: () => import("../views/pages/GlobeDemo.vue"),
    meta: {
      title: "3D地球可视化",
    },
  },
  {
    path: "demo/world-map-drill",
    name: "WorldMapDrill",
    component: () => import("../views/pages/WorldMapDrill.vue"),
    meta: {
      title: "世界地图下钻",
    },
  },
  {
    path: "demo/underline-tabs-demo",
    name: "UnderlineTabsDemo",
    component: () => import("../views/UnderlineTabsDemo/index.vue"),
    meta: {
      title: "下划线Tab Demo",
    },
  },
];

const appRoutes = [
  {
    path: "/",
    name: "Layout",
    component: () => import("../views/Layout/index.vue"),
    redirect: "/demo/home",
    children: [
      ...demoPageRoutes,
      ...inspectWorkSettingRoutes,
      ...trackingOfTestResultsRoutes,
      ...qualityControlManagementRoutes,
      ...baseLabManagementRoutes,
      ...systemManagementRoutes,
    ],
  },
];

const routes = [
  createMenuGroup("/demo", "Demo 页面", demoPageRoutes, "demo/"),
  createMenuGroup(
    "/inspectWorkSetting",
    "检验作业管理",
    inspectWorkSettingRoutes,
    "inspectWorkSetting/"
  ),
  createMenuGroup(
    "/trackingOfTestResults",
    "检验结果跟踪",
    trackingOfTestResultsRoutes,
    "trackingOfTestResults/"
  ),
  createMenuGroup(
    "/qualityControlManagement",
    "质量控制管理",
    qualityControlManagementRoutes,
    "qualityControlManagement/"
  ),
  createMenuGroup(
    "/baseLabManagement",
    "基础实验室管理",
    baseLabManagementRoutes,
    "/baseLabManagement/"
  ),
  createMenuGroup(
    "/systemManagement",
    "系统管理",
    systemManagementRoutes,
    "systemManagement/"
  ),
];

const router = new VueRouter({
  mode: "history",
  routes: appRoutes,
});

export { routes };
export default router;
