import CompositionTolerance from "@/views/qualityControlManagement/compositionTolerance/index.vue";

export default [
  {
    path: "qualityControlManagement/compDev",
    redirect: { name: "CompositionTolerance" },
  },
  {
    path: "qualityControlManagement/compositionTolerance",
    name: "CompositionTolerance",
    component: CompositionTolerance,
    meta: {
      title: "成分允许偏差",
    },
  },
];
