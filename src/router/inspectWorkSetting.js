import MaterialQA from "@/views/inspectWorkSetting/material-qa/index.vue";
import FinalProductInspection from "@/views/inspectWorkSetting/fnalProductInspection/index.vue";

export default [
  {
    path: "inspectWorkSetting/material-qa",
    name: "MaterialQA",
    component: MaterialQA,
    meta: {},
  },
  {
    path: "inspectWorkSetting/fnalProductInspection",
    name: "FnalProductInspection",
    component: FinalProductInspection,
    meta: { title: "成品检验" },
  },
];
