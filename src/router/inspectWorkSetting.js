export default [
//   {
//     path: "/",
//     name: "原料质检工作台",
//     component: () => import("@/views/inspectWorkSetting/material-qa/index.vue")
//   },
  {
    path: "/inspectWorkSetting",
    name: "检验作业管理",
    redirect: "/",
    component: () => import("@/views/Layout/index.vue"),
    children: [
      {
        path: "material-qa",
        name: "原料质检工作台",
        component: () =>
          import("@/views/inspectWorkSetting/material-qa/index.vue"),
        meta: {
          // keepAlive:true, //是否缓存
          // aliveName:'postTeamSetting' //缓存标识
        },
      },
    ],
  },
];
