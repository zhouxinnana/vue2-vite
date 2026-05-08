import Vue from "vue";
import VueRouter from "vue-router";
import inspectWorkSettingRoutes from "./inspectWorkSetting";
import qualityControlManagementRoutes from "./qualityControlManagement";
import baseLabManagementRoutes from "./baseLabManagement";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("../views/Home.vue"),
    redirect: "/vxe-table",
    children: [
      {
        path: "vxe-table",
        name: "VxeTable",
        component: () => import("../views/VxeTable.vue"),
      },
      {
        path: "api-test",
        name: "ApiTest",
        component: () => import("../views/ApiTest.vue"),
      },
      {
        path: "print-test",
        name: "PrintTest",
        component: () => import("../views/PrintTest.vue"),
      },
      {
        path: "dict-demo",
        name: "DictDemo",
        component: () => import("../views/DictDemo.vue"),
      },
      {
        path: "test",
        name: "Test",
        component: () => import("../views/Test.vue"),
      },
      {
        path: "vxe-grid-edit",
        name: "VxeGridEdit",
        component: () => import("../views/VxeGridEdit.vue"),
      },
      {
        path: "vxe-grid-footer",
        name: "VxeGridFooter",
        component: () => import("../views/VxeGridFooter.vue"),
      },
      {
        path: "confirm-demo",
        name: "ConfirmDemo",
        component: () => import("../views/ConfirmDemo.vue"),
      },
      {
        path: "el-table-edit1",
        name: "ElTableEdit1",
        component: () => import("../views/ElTableEdit1.vue"),
      },
      {
        path: "el-table-edit",
        name: "ElTableEdit",
        component: () => import("../views/ElTableEdit.vue"),
      },
      {
        path: "empty-page",
        name: "EmptyPage",
        component: () => import("../views/EmptyPage.vue"),
      },
      {
        path: "table-merge",
        name: "TableMerge",
        component: () => import("../views/TableMerge.vue"),
      },
      {
        path: "underline-tabs-demo",
        name: "UnderlineTabsDemo",
        component: () => import("../views/UnderlineTabsDemo/index.vue"),
      },
      ...inspectWorkSettingRoutes,
      ...qualityControlManagementRoutes,
      ...baseLabManagementRoutes,
    ],
  },
];

const router = new VueRouter({
  mode: "history",
  routes,
});

export { routes };
export default router;
