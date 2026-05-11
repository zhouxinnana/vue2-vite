export const RoleStatusEnum = {
  ENABLED: "1",
  DISABLED: "0",
  options: [
    { label: "启用", value: "1" },
    { label: "停用", value: "0" },
  ],
};

export function createDefaultRoleQuery() {
  return {
    roleName: "",
    roleCode: "",
    status: "",
  };
}

export function createDefaultRoleForm() {
  return {
    id: "",
    roleName: "",
    roleCode: "",
    status: RoleStatusEnum.ENABLED,
    sort: 0,
    remark: "",
  };
}

export function getRoleStatusLabel(value) {
  const matched = RoleStatusEnum.options.find(
    (item) => String(item.value) === String(value)
  );
  return matched ? matched.label : value || "-";
}

export default {
  RoleStatusEnum,
  createDefaultRoleQuery,
  createDefaultRoleForm,
  getRoleStatusLabel,
};
