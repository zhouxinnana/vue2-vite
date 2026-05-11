import {
  RoleStatusEnum,
  createDefaultRoleForm,
  createDefaultRoleQuery,
} from "@/constants/roleManagement";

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
      fieldEnName: "roleName",
      fieldName: "角色名称",
      span: 8,
      type: "input",
      attrs: {
        clearable: true,
      },
    },
    {
      fieldEnName: "roleCode",
      fieldName: "角色编码",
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
      attrs: selectAttrs(RoleStatusEnum.options),
    },
  ];
}

export function createTableColumns() {
  return [
    {
      prop: "roleName",
      label: "角色名称",
      minWidth: 160,
      align: "center",
    },
    {
      prop: "roleCode",
      label: "角色编码",
      minWidth: 140,
      align: "center",
    },
    {
      prop: "sort",
      label: "排序",
      minWidth: 80,
      align: "center",
    },
    {
      prop: "status",
      label: "状态",
      minWidth: 100,
      align: "center",
      type: "select",
      options: RoleStatusEnum.options,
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
      prop: "roleName",
      label: "角色名称",
      span: 12,
      required: true,
      attrs: {
        clearable: true,
      },
    },
    {
      prop: "roleCode",
      label: "角色编码",
      span: 12,
      required: true,
      attrs: {
        clearable: true,
      },
    },
    {
      prop: "sort",
      label: "排序",
      span: 12,
      attrs: {
        clearable: true,
        type: "number",
      },
    },
    {
      prop: "status",
      label: "状态",
      span: 12,
      type: "select",
      required: true,
      attrs: selectAttrs(RoleStatusEnum.options),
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
  RoleStatusEnum,
  createDefaultRoleForm,
  createDefaultRoleQuery,
};

export default {
  searchColumns,
  tableColumns,
  formColumns,
  createSearchColumns,
  createTableColumns,
  createFormColumns,
  RoleStatusEnum,
  createDefaultRoleForm,
  createDefaultRoleQuery,
};
