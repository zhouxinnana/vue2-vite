import {
  MaterialTypeEnum,
  InspectResultEnum,
  EntrustTypeEnum,
} from "@/constants/comprehensiveQuery";

const FURNACE_LINE_OPTIONS = [
  { label: "1号炉", value: "F1" },
  { label: "2号炉", value: "F2" },
  { label: "3号炉", value: "F3" },
];

const PRODUCTION_LINE_OPTIONS = [
  { label: "1号线", value: "LINE_1" },
  { label: "2号线", value: "LINE_2" },
  { label: "3号线", value: "LINE_3" },
  { label: "4号线", value: "LINE_4" },
];

const STEEL_GRADE_OPTIONS = [
  { label: "Q235B", value: "Q235B" },
  { label: "Q355B", value: "Q355B" },
  { label: "HRB400", value: "HRB400" },
];

const SAMPLE_MATERIAL_OPTIONS = [
  { label: "铁样", value: "铁样" },
  { label: "钢样", value: "钢样" },
  { label: "钢材", value: "钢材" },
];

function createInputColumn(fieldEnName, fieldName) {
  return {
    fieldEnName,
    fieldName,
    type: "input",
    attrs: { clearable: true },
  };
}

function createSelectColumn(fieldEnName, fieldName, options = [], attrs = {}) {
  return {
    fieldEnName,
    fieldName,
    type: "select",
    attrs: {
      filterable: true,
      clearable: true,
      options,
      ...attrs,
    },
  };
}

function createGroupColumn(fieldName, children) {
  return {
    fieldEnName: `${fieldName}Group`,
    fieldName,
    children,
  };
}

function createLeafColumn(fieldEnName, fieldName, width = 100) {
  return { fieldEnName, fieldName, width };
}

function createInspectDateColumn() {
  return {
    fieldEnName: "inspectDate",
    fieldName: "检验日期",
    type: "datePicker",
    attrs: {
      type: "daterange",
      isRange: true,
      rangeSeparator: "至",
      startPlaceholder: "开始日期",
      endPlaceholder: "结束日期",
      valueFormat: "yyyy-MM-dd",
      clearable: true,
    },
  };
}

function createInspectResultColumn() {
  return createSelectColumn("inspectResult", "检验结果", InspectResultEnum.options);
}

export function createRawMaterialQueryColumns() {
  return [
    createSelectColumn("materialName", "物料名称"),
    createSelectColumn("materialOwner", "物料所属", [], { filterable: false }),
    createInspectResultColumn(),
    createInspectDateColumn(),
    createInputColumn("batchNo", "批次号"),
    createInputColumn("entrustmentCode", "委托编码"),
    createInputColumn("sampleName", "样品名称"),
  ];
}

export function createCommonQueryColumns() {
  return [
    createInputColumn("entrustCode", "委托编码"),
    createInputColumn("heatNumber", "炉/铁次号"),
    createSelectColumn("materialOwner", "物料所属", [], { filterable: false }),
    createInspectDateColumn(),
    createInspectResultColumn(),
    createSelectColumn("materialName", "物料名称"),
    createSelectColumn("productionLine", "产线", PRODUCTION_LINE_OPTIONS),
  ];
}

export function createIronSampleQueryColumns() {
  return [
    createInputColumn("heatNumber", "炉/铁次号"),
    createInputColumn("tankNo", "罐号"),
    createInputColumn("sampleCode", "样品编码"),
    createSelectColumn("furnaceLine", "炉机线", FURNACE_LINE_OPTIONS, { multiple: true }),
    createInspectDateColumn(),
    createInspectResultColumn(),
    createInputColumn("entrustCode", "委托编码"),
  ];
}

export function createSteelSampleQueryColumns() {
  return [
    createInputColumn("billetNo", "钢坯号"),
    createInputColumn("heatNumber", "炉次号/脱硫处理号"),
    createInputColumn("entrustCode", "委托编码"),
    createSelectColumn("furnaceLine", "炉机线", FURNACE_LINE_OPTIONS, { multiple: true }),
    createInputColumn("sampleCode", "样品编码"),
    createInputColumn("castingNo", "浇次号"),
    createInputColumn("productionLine", "产线"),
    createInspectResultColumn(),
    createSelectColumn("steelGrade", "炼钢牌号", STEEL_GRADE_OPTIONS, { multiple: true }),
    createInspectDateColumn(),
    createSelectColumn("materialName", "物料名称", SAMPLE_MATERIAL_OPTIONS),
  ];
}

export function createSteelMaterialQueryColumns() {
  return [
    createInputColumn("batchNo", "批次号"),
    createInputColumn("entrustCode", "委托编码"),
    createInputColumn("steelCoilNo", "钢卷号"),
    createInspectDateColumn(),
    createInputColumn("samplePreparationCode", "制样编码"),
    createSelectColumn("steelGrade", "炼钢牌号", STEEL_GRADE_OPTIONS, { multiple: true }),
    createSelectColumn("entrustType", "委托类型", EntrustTypeEnum.options, { multiple: true }),
    createInspectResultColumn(),
    createSelectColumn("productionLine", "产线", PRODUCTION_LINE_OPTIONS),
  ];
}

export function createDefaultQuery() {
  return {
    entrustCode: "",
    entrustmentCode: "",
    batchNo: "",
    materialName: "",
    materialOwner: "",
    inspectResult: "",
    inspectDate: [],
    sampleName: "",
    heatNumber: "",
    productionLine: "",
    tankNo: "",
    sampleCode: "",
    furnaceLine: [],
    billetNo: "",
    castingNo: "",
    steelGrade: [],
    steelCoilNo: "",
    samplePreparationCode: "",
    entrustType: [],
  };
}

export function createRawMaterialTableColumns() {
  return [
    { fieldEnName: "entrustmentCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "批次号", width: 120 },
    { fieldEnName: "entrustmentType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialOwner", fieldName: "物料所属", width: 120 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 150 },
    { fieldEnName: "entrustSource", fieldName: "委托来源", width: 120 },
    { fieldEnName: "sampleNames", fieldName: "样品名称", width: 150 },
    { fieldEnName: "judgementResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectionGroup", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspectorName", fieldName: "检验人", width: 100 },
    { fieldEnName: "reInspectionFlag", fieldName: "是否发起复检", width: 120 },
    { fieldEnName: "inspectionTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

export function createCommonTableColumns() {
  return [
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
    createGroupColumn("成分", [
      createLeafColumn("component_C", "碳含量", 100),
      createLeafColumn("component_SI", "硅含量", 100),
    ]),
    { fieldEnName: "inspectResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectTeam", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspector", fieldName: "检验人", width: 100 },
    { fieldEnName: "inspectTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

export function createIronSampleTableColumns() {
  return [
    { fieldEnName: "heatNumber", fieldName: "铁次号", width: 140 },
    { fieldEnName: "tankNo", fieldName: "罐号", width: 100 },
    { fieldEnName: "entrustCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "entrustType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 120 },
    { fieldEnName: "tapOrder", fieldName: "出铁次序", width: 100 },
    { fieldEnName: "furnaceLine", fieldName: "炉机线", width: 100 },
    { fieldEnName: "sampleType", fieldName: "取样类型", width: 100 },
    createGroupColumn("成分", [
      createLeafColumn("component_1", "检验项目1", 110),
      createLeafColumn("component_2", "检验项目2", 110),
    ]),
    { fieldEnName: "inspectResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectTeam", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspector", fieldName: "检验人", width: 100 },
    { fieldEnName: "inspectTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

export function createSteelSampleTableColumns() {
  return [
    { fieldEnName: "heatNumber", fieldName: "炉次号/脱硫处理号", width: 160 },
    { fieldEnName: "billetNo", fieldName: "钢坯号", width: 130 },
    { fieldEnName: "furnaceLine", fieldName: "炉机线", width: 100 },
    { fieldEnName: "subProcess", fieldName: "子工序", width: 100 },
    { fieldEnName: "entrustType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "entrustCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "sampleCode", fieldName: "样品编码", width: 130 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 120 },
    { fieldEnName: "productionLine", fieldName: "产线", width: 100 },
    { fieldEnName: "sampleType", fieldName: "取样类型", width: 100 },
    { fieldEnName: "castingNo", fieldName: "浇次号", width: 120 },
    { fieldEnName: "steelGrade", fieldName: "炼钢牌号", width: 120 },
    { fieldEnName: "versionNo", fieldName: "版本号", width: 100 },
    createGroupColumn("成分", [
      createLeafColumn("component_1", "检验项目1", 110),
      createLeafColumn("component_2", "检验项目2", 110),
    ]),
    { fieldEnName: "inspectResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectTeam", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspector", fieldName: "检验人", width: 100 },
    { fieldEnName: "inspectTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

export function createSteelMaterialTableColumns() {
  return [
    { fieldEnName: "entrustCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "批次号", width: 130 },
    { fieldEnName: "steelCoilNo", fieldName: "钢卷号", width: 130 },
    { fieldEnName: "productModel", fieldName: "产品尅行", width: 120 },
    { fieldEnName: "productionLine", fieldName: "产线", width: 100 },
    { fieldEnName: "entrustQuantity", fieldName: "委托数量", width: 100 },
    { fieldEnName: "thickness", fieldName: "厚度", width: 100 },
    { fieldEnName: "samplePreparationCode", fieldName: "制样编码", width: 140 },
    { fieldEnName: "sampleType", fieldName: "试样类型", width: 100 },
    createGroupColumn("拉伸", [
      createLeafColumn("tensile", "拉伸", 100),
    ]),
    createGroupColumn("屈服强度", [
      createLeafColumn("yieldPointType", "屈服点种类", 120),
      createLeafColumn("yieldStrength", "屈服强度", 120),
    ]),
    createGroupColumn("断后伸长率", [
      createLeafColumn("elongationAfterBreak", "断后伸长率", 120),
      createLeafColumn("gaugeLength", "标距", 100),
    ]),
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
    case MaterialTypeEnum.SPARE_PARTS:
      return createCommonQueryColumns();
    case MaterialTypeEnum.IRON_SAMPLE:
      return createIronSampleQueryColumns();
    case MaterialTypeEnum.STEEL_SAMPLE:
      return createSteelSampleQueryColumns();
    case MaterialTypeEnum.STEEL_MATERIAL:
      return createSteelMaterialQueryColumns();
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
    case MaterialTypeEnum.SPARE_PARTS:
      return createCommonTableColumns();
    case MaterialTypeEnum.IRON_SAMPLE:
      return createIronSampleTableColumns();
    case MaterialTypeEnum.STEEL_SAMPLE:
      return createSteelSampleTableColumns();
    case MaterialTypeEnum.STEEL_MATERIAL:
      return createSteelMaterialTableColumns();
    default:
      return createRawMaterialTableColumns();
  }
}

export const TableColumn = createRawMaterialTableColumns();
export const CommonTableColumn = createCommonTableColumns();
export const formData = createRawMaterialQueryColumns();
