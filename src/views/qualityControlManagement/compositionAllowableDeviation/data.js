import {
  ComparisonMethodEnum,
  EQUIPMENT_OPTIONS,
  LABORATORY_OPTIONS,
  MAINTENANCE_PROJECT_OPTIONS,
  MATERIAL_TREE_SEED,
  createEmptyDetailRow,
  flattenMaterialTreeOptions,
} from "@/constants/qualityControlManagementCompositionAllowableDeviation";

const selectProps = {
  props: {
    value: "value",
    label: "label",
  },
  "popper-append-to-body": false,
};

function createSelectAttrs(options = [], extraAttrs = {}) {
  return {
    ...selectProps,
    options,
    clearable: true,
    ...extraAttrs,
  };
}

export function createDefaultQuery() {
  return {
    materialCode: "",
    materialName: "",
    comparisonMethod: [],
  };
}

export function createDefaultDialogForm() {
  return {
    id: "",
    comparisonMethod: ComparisonMethodEnum.LABORATORY_IN,
    materialCode: "",
    materialName: "",
    comparisonLabCodes: [],
    comparisonLab: "",
    testEquipmentCode: "",
    testEquipment: "",
    remark: "",
  };
}

export function createQueryColumns(materialOptions = flattenMaterialTreeOptions(MATERIAL_TREE_SEED)) {
  return [
    {
      fieldEnName: "materialCode",
      fieldName: "物料名称",
      isHide: false,
      span: 8,
      type: "select",
      attrs: createSelectAttrs(materialOptions, {
        filterable: true,
        placeholder: "请选择物料名称",
      }),
    },
    {
      fieldEnName: "comparisonMethod",
      fieldName: "比对方式",
      isHide: false,
      span: 8,
      type: "select",
      attrs: createSelectAttrs(ComparisonMethodEnum.options, {
        multiple: true,
        "collapse-tags": true,
        placeholder: "请选择，可多选",
      }),
    },
  ];
}

export function createDialogTopColumns(materialOptions = flattenMaterialTreeOptions(MATERIAL_TREE_SEED)) {
  return [
    {
      fieldEnName: "comparisonMethod",
      fieldName: "比对类型",
      span: 12,
      type: "select",
      required: true,
      attrs: createSelectAttrs(ComparisonMethodEnum.options, {
        placeholder: "请选择比对类型",
      }),
    },
    {
      fieldEnName: "materialCode",
      fieldName: "物料名称",
      span: 12,
      type: "select",
      required: true,
      attrs: createSelectAttrs(materialOptions, {
        filterable: true,
        placeholder: "请选择",
      }),
    },
    {
      fieldEnName: "comparisonLabCodes",
      fieldName: "实验室",
      span: 12,
      type: "select",
      required: true,
      attrs: createSelectAttrs(LABORATORY_OPTIONS, {
        multiple: true,
        "collapse-tags": true,
        placeholder: "请选择，支持多选",
      }),
    },
    {
      fieldEnName: "testEquipmentCode",
      fieldName: "设备",
      span: 12,
      type: "select",
      required: true,
      attrs: createSelectAttrs(EQUIPMENT_OPTIONS, {
        placeholder: "请选择",
      }),
    },
  ];
}

export function createMainTableColumns() {
  return [
    {
      fieldEnName: "materialName",
      fieldName: "物料名称",
      columnWidth: 140,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "comparisonMethod",
      fieldName: "比对方式",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
      options: ComparisonMethodEnum.options,
    },
    {
      fieldEnName: "testEquipment",
      fieldName: "检验设备",
      columnWidth: 180,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "comparisonLab",
      fieldName: "比对实验室",
      columnWidth: 180,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "rowUpdateTime",
      fieldName: "维护时间",
      columnWidth: 180,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "rowUpdateName",
      fieldName: "维护人",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "remark",
      fieldName: "备注",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
  ];
}

export function createExpandTableColumns() {
  return [
    {
      fieldEnName: "itemName",
      fieldName: "检验项目",
      columnWidth: 180,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "minValue",
      fieldName: "min",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "maxValue",
      fieldName: "max",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
    {
      fieldEnName: "tolerance",
      fieldName: "允许偏差范围",
      columnWidth: 160,
      align: "center",
      showOverflowTooltip: true,
      isHide: false,
    },
  ];
}

export function createDialogDetailColumns(projectOptions = MAINTENANCE_PROJECT_OPTIONS) {
  return [
    {
      fieldEnName: "itemCode",
      fieldName: "项目名称",
      columnWidth: 240,
      align: "center",
      type: "select",
      required: true,
      attrs: createSelectAttrs(projectOptions, {
        filterable: true,
        placeholder: "请选择检验项目",
      }),
    },
    {
      fieldEnName: "minValue",
      fieldName: "Min",
      columnWidth: 140,
      align: "center",
      type: "input",
      attrs: {
        placeholder: "自动带出",
        disabled: true,
      },
    },
    {
      fieldEnName: "maxValue",
      fieldName: "Max",
      columnWidth: 140,
      align: "center",
      type: "input",
      attrs: {
        placeholder: "自动带出",
        disabled: true,
      },
    },
    {
      fieldEnName: "upperDeviation",
      fieldName: "上偏差",
      columnWidth: 140,
      align: "center",
      type: "input",
      attrs: {
        placeholder: "请输入",
      },
    },
    {
      fieldEnName: "lowerDeviation",
      fieldName: "下偏差",
      columnWidth: 140,
      align: "center",
      type: "input",
      attrs: {
        placeholder: "请输入",
      },
    },
  ];
}

export const formData = createQueryColumns();
export const TableColumn = createMainTableColumns();
export const ExpandTableColumn = createExpandTableColumns();
export const DialogTopColumn = createDialogTopColumns();
export const DialogDetailColumn = createDialogDetailColumns();

export {
  ComparisonMethodEnum,
  EQUIPMENT_OPTIONS,
  LABORATORY_OPTIONS,
  MAINTENANCE_PROJECT_OPTIONS,
  createEmptyDetailRow,
};

export default {
  createDefaultQuery,
  createDefaultDialogForm,
  createQueryColumns,
  createDialogTopColumns,
  createMainTableColumns,
  createExpandTableColumns,
  createDialogDetailColumns,
  formData,
  TableColumn,
  ExpandTableColumn,
  DialogTopColumn,
  DialogDetailColumn,
  ComparisonMethodEnum,
  EQUIPMENT_OPTIONS,
  LABORATORY_OPTIONS,
  MAINTENANCE_PROJECT_OPTIONS,
  createEmptyDetailRow,
};
