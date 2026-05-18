import { MaterialTypeEnum } from "@/constants/comprehensiveQuery";

export function createRawMaterialQueryColumns() {
  return [
    {
      fieldEnName: "materialName",
      fieldName: "物料名称",
      type: "select",
      attrs: { filterable: true, clearable: true },
    },
    {
      fieldEnName: "materialOwner",
      fieldName: "物料所属",
      type: "select",
      attrs: { clearable: true },
    },
    {
      fieldEnName: "inspectResult",
      fieldName: "检验结果",
      type: "select",
      attrs: { filterable: true, clearable: true },
    },
    {
      fieldEnName: "inspectDate",
      fieldName: "检验日期",
      type: "dateRange",
      attrs: { type: "daterange", valueFormat: "yyyy-MM-dd" },
    },
    {
      fieldEnName: "batchNo",
      fieldName: "批次号/委托编码",
      type: "input",
      attrs: { clearable: true },
    },
    {
      fieldEnName: "sampleName",
      fieldName: "样品名称",
      type: "input",
      attrs: { clearable: true },
    },
  ];
}

export function createCommonQueryColumns() {
  return [
    {
      fieldEnName: "entrustCode",
      fieldName: "委托编码",
      type: "input",
      attrs: { clearable: true },
    },
    {
      fieldEnName: "heatNumber",
      fieldName: "炉/铁次号",
      type: "input",
      attrs: { clearable: true },
    },
    {
      fieldEnName: "materialOwner",
      fieldName: "物料所属",
      type: "select",
      attrs: { clearable: true },
    },
    {
      fieldEnName: "inspectDate",
      fieldName: "检验日期",
      type: "dateRange",
      attrs: { type: "daterange", valueFormat: "yyyy-MM-dd" },
    },
    {
      fieldEnName: "inspectResult",
      fieldName: "检验结果",
      type: "select",
      attrs: { filterable: true, clearable: true },
    },
    {
      fieldEnName: "materialName",
      fieldName: "物料名称",
      type: "select",
      attrs: { filterable: true, clearable: true },
    },
    {
      fieldEnName: "productionLine",
      fieldName: "产线",
      type: "select",
      attrs: { filterable: true, clearable: true },
    },
  ];
}

export function createDefaultQuery() {
  return {
    entrustCode: "",
    batchNo: "",
    materialName: "",
    materialOwner: "",
    inspectResult: "",
    inspectDate: [],
    sampleName: "",
    heatNumber: "",
    productionLine: "",
  };
}

export function createRawMaterialTableColumns() {
  return [
    { fieldEnName: "index", fieldName: "序号", width: 60 },
    { fieldEnName: "entrustCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "批次号", width: 120 },
    { fieldEnName: "entrustType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialOwner", fieldName: "物料所属", width: 120 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 150 },
    { fieldEnName: "entrustSource", fieldName: "委托来源", width: 120 },
    { fieldEnName: "component_C", fieldName: "碳含量", width: 100 },
    { fieldEnName: "component_SI", fieldName: "硅含量", width: 100 },
    { fieldEnName: "inspectResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectTeam", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspector", fieldName: "检验人", width: 100 },
    { fieldEnName: "recheckFlag", fieldName: "是否发起复检", width: 120 },
    { fieldEnName: "inspectTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

export function createCommonTableColumns() {
  return [
    { fieldEnName: "index", fieldName: "序号", width: 60 },
    { fieldEnName: "entrustCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "批次号", width: 120 },
    { fieldEnName: "entrustType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialOwner", fieldName: "物料所属", width: 120 },
    { fieldEnName: "entrustSource", fieldName: "委托来源", width: 120 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 150 },
    { fieldEnName: "heatNumber", fieldName: "炉/铁次号", width: 120 },
    { fieldEnName: "furnaceLine", fieldName: "炉机线", width: 100 },
    { fieldEnName: "subProcess", fieldName: "子工序", width: 100 },
    { fieldEnName: "productionLine", fieldName: "产线", width: 100 },
    { fieldEnName: "sampleType", fieldName: "取样类型", width: 100 },
    { fieldEnName: "component_C", fieldName: "碳含量", width: 100 },
    { fieldEnName: "component_SI", fieldName: "硅含量", width: 100 },
    { fieldEnName: "inspectResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectTeam", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspector", fieldName: "检验人", width: 100 },
    { fieldEnName: "inspectTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

export function getSearchColumnsByType(type) {
  switch (type) {
    case MaterialTypeEnum.RAW_MATERIAL:
      return createRawMaterialQueryColumns();
    case MaterialTypeEnum.MIDDLE_PRODUCT:
    case MaterialTypeEnum.BY_PRODUCT:
    case MaterialTypeEnum.AUXILIARY_MATERIAL:
      return createCommonQueryColumns();
    default:
      return createRawMaterialQueryColumns();
  }
}

export function getTableColumnsByType(type) {
  switch (type) {
    case MaterialTypeEnum.RAW_MATERIAL:
      return createRawMaterialTableColumns();
    case MaterialTypeEnum.MIDDLE_PRODUCT:
    case MaterialTypeEnum.BY_PRODUCT:
    case MaterialTypeEnum.AUXILIARY_MATERIAL:
      return createCommonTableColumns();
    default:
      return createRawMaterialTableColumns();
  }
}

export const TableColumn = createRawMaterialTableColumns();
export const CommonTableColumn = createCommonTableColumns();
export const formData = createRawMaterialQueryColumns();