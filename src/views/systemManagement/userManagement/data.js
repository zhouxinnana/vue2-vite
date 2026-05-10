import {
  UserStatusEnum,
  createDefaultUserForm,
  createDefaultUserQuery,
} from "@/constants/userManagement";

const selectAttrs = (options = [], extraAttrs = {}) => ({
  options,
  clearable: true,
  "popper-append-to-body": false,
  props: {
    value: "value",
    label: "label",
  },
  ...extraAttrs,
});

export function createSearchColumns() {
  return [
    {
      fieldEnName: "account",
      fieldName: "账号",
      span: 8,
      type: "input",
      attrs: {
        clearable: true,
      },
    },
    {
      fieldEnName: "name",
      fieldName: "姓名",
      span: 8,
      type: "input",
      attrs: {
        clearable: true,
      },
    },
    {
      fieldEnName: "status",
      fieldName: "状态",
      span: 8,
      type: "select",
      attrs: selectAttrs(UserStatusEnum.options),
    },
  ];
}

export function createTableColumns() {
  return [
    {
      prop: "account",
      label: "账号",
      minWidth: 160,
      align: "center",
    },
    {
      prop: "name",
      label: "姓名",
      minWidth: 120,
      align: "center",
    },
    {
      prop: "phone",
      label: "手机号",
      minWidth: 140,
      align: "center",
    },
    {
      prop: "status",
      label: "状态",
      minWidth: 100,
      align: "center",
      type: "select",
      options: UserStatusEnum.options,
    },
    {
      prop: "remark",
      label: "备注",
      minWidth: 200,
      align: "center",
    },
    {
      prop: "rowUpdateTime",
      label: "更新时间",
      minWidth: 180,
      align: "center",
    },
  ];
}

export function createFormColumns() {
  return [
    {
      prop: "account",
      label: "账号",
      span: 12,
      required: true,
      attrs: {
        clearable: true,
      },
    },
    {
      prop: "name",
      label: "姓名",
      span: 12,
      required: true,
      attrs: {
        clearable: true,
      },
    },
    {
      prop: "phone",
      label: "手机号",
      span: 12,
      attrs: {
        clearable: true,
      },
    },
    {
      prop: "status",
      label: "状态",
      span: 12,
      type: "select",
      required: true,
      attrs: selectAttrs(UserStatusEnum.options),
    },
    {
      prop: "remark",
      label: "备注",
      span: 24,
      type: "textarea",
      attrs: {
        rows: 3,
        resize: "none",
        maxlength: 200,
        clearable: true,
      },
    },
  ];
}

export const searchColumns = createSearchColumns();
export const tableColumns = createTableColumns();
export const formColumns = createFormColumns();

export {
  UserStatusEnum,
  createDefaultUserForm,
  createDefaultUserQuery,
};

export default {
  searchColumns,
  tableColumns,
  formColumns,
  createSearchColumns,
  createTableColumns,
  createFormColumns,
  UserStatusEnum,
  createDefaultUserForm,
  createDefaultUserQuery,
};
