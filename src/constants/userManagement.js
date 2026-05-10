export const UserStatusEnum = {
  ENABLED: "1",
  DISABLED: "0",
  options: [
    { label: "启用", value: "1" },
    { label: "停用", value: "0" },
  ],
};

export function createDefaultUserQuery() {
  return {
    account: "",
    name: "",
    status: "",
  };
}

export function createDefaultUserForm() {
  return {
    id: "",
    account: "",
    name: "",
    phone: "",
    status: UserStatusEnum.ENABLED,
    remark: "",
  };
}

export function getUserStatusLabel(value) {
  const matched = UserStatusEnum.options.find(
    (item) => String(item.value) === String(value)
  );
  return matched ? matched.label : value || "-";
}

export default {
  UserStatusEnum,
  createDefaultUserQuery,
  createDefaultUserForm,
  getUserStatusLabel,
};
