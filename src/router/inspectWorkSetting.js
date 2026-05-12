import MaterialQA from "@/views/inspectWorkSetting/material-qa/index.vue";
import FinalProductInspection from "@/views/inspectWorkSetting/fnalProductInspection/index.vue";

export default [
  {
    path: "inspectWorkSetting/material-qa",
    name: "MaterialQA",
    component: MaterialQA,
    meta: {title: "原料质检" },
  },
  {
    path: "inspectWorkSetting/fnalProductInspection",
    name: "FnalProductInspection",
    component: FinalProductInspection,
    meta: { title: "成品检验" },
  },
];
