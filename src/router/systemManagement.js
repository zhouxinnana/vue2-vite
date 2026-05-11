import UserManagement from "@/views/systemManagement/userManagement/index.vue";
import RoleManagement from "@/views/systemManagement/roleManagement/index.vue";

export default [
  {
    path: "systemManagement/userManagement",
    name: "UserManagement",
    component: UserManagement,
    meta: {
      title: "用户管理",
    },
  },
  {
    path: "systemManagement/roleManagement",
    name: "RoleManagement",
    component: RoleManagement,
    meta: {
      title: "角色管理",
    },
  },
];
