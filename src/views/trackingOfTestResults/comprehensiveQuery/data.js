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

/**
 * 创建输入框类型的搜索列配置
 * @param {string} fieldEnName - 字段英文名（接口字段）
 * @param {string} fieldName - 字段中文名（展示用）
 * @returns {object} 列配置对象
 */
function createInputColumn(fieldEnName, fieldName) {
  return {
    fieldEnName,
    fieldName,
    type: "input",
    attrs: { clearable: true },
  };
}

/**
 * 创建下拉选择类型的搜索列配置
 * @param {string} fieldEnName - 字段英文名（接口字段）
 * @param {string} fieldName - 字段中文名（展示用）
 * @param {array} options - 下拉选项列表，默认空数组
 * @param {object} attrs - 额外属性，会覆盖默认属性
 * @returns {object} 列配置对象
 */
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

/**
 * 创建表头分组列（多级表头父节点）
 * @param {string} fieldName - 分组名称中文名
 * @param {array} children - 子列配置数组
 * @returns {object} 分组列配置，含 fieldEnName、fieldName、children
 */
function createGroupColumn(fieldName, children) {
  return {
    fieldEnName: `${fieldName}Group`,
    fieldName,
    children,
  };
}

/**
 * 创建表头叶子列（多级表叶子节点）
 * @param {string} fieldEnName - 字段英文名
 * @param {string} fieldName - 字段中文名
 * @param {number} width - 列宽，默认 100
 * @returns {object} 叶子列配置
 */
function createLeafColumn(fieldEnName, fieldName, width = 100) {
  return { fieldEnName, fieldName, width };
}

/**
 * 创建检验日期范围搜索列（el-date-picker，daterange 模式）
 * @returns {object} 日期范围列配置
 */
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

/**
 * 创建检验结果下拉搜索列
 * @returns {object} 下拉列配置，选项来源于 InspectResultEnum
 */
function createInspectResultColumn(fieldEnName = "judgementResult") {
  return createSelectColumn(fieldEnName, "检验结果", InspectResultEnum.options);
}

/**
 * 创建大宗原料搜索表单列配置
 * @returns {array} 搜索列配置数组
 */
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

/**
 * 创建通用搜索表单列配置（中间产品/副产品/辅材耐材/备品备件共用）
 * @returns {array} 搜索列配置数组
 */
export function createCommonQueryColumns() {
  return [
    createInputColumn("entrustCode", "委托编码"),
    createInputColumn("heatNumber", "炉/铁次号"),
    createSelectColumn("materialOwner", "物料所属", [], { filterable: false }),
    createInspectDateColumn(),
    createInspectResultColumn("inspectResult"),
    createSelectColumn("materialName", "物料名称"),
    createSelectColumn("productionLine", "产线（待后端确认）", PRODUCTION_LINE_OPTIONS),
  ];
}

/**
 * 创建副产品搜索表单列配置
 * @returns {array} 搜索列配置数组
 */
export function createByProductQueryColumns() {
  return [
    createInputColumn("entrustmentCode", "委托编码"),
    createInputColumn("heatTapNo", "炉/铁次号"),
    createSelectColumn("materialOwner", "物料所属", [], { filterable: false }),
    createInspectDateColumn(),
    createInspectResultColumn(),
    createSelectColumn("materialName", "物料名称"),
    createSelectColumn("lineType", "产线", PRODUCTION_LINE_OPTIONS),
  ];
}

/**
 * 创建中间产品搜索表单列配置
 * @returns {array} 搜索列配置数组
 */
export function createIntermediateQueryColumns() {
  return [
    createInputColumn("entrustmentCode", "委托编码"),
    createInputColumn("heatTapNo", "炉/铁次号"),
    createSelectColumn("materialOwner", "物料所属", [], { filterable: false }),
    createInspectDateColumn(),
    createInspectResultColumn(),
    createSelectColumn("materialName", "物料名称"),
    createSelectColumn("productionLine", "产线", PRODUCTION_LINE_OPTIONS),
  ];
}

/**
 * 创建辅材耐材/备品备件搜索表单列配置
 * @returns {array} 搜索列配置数组
 */
export function createAuxiliarySpareQueryColumns() {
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

/**
 * 创建铁样搜索表单列配置
 * @returns {array} 搜索列配置数组
 */
export function createIronSampleQueryColumns() {
  return [
    createSelectColumn("materialName", "物料名称"),
    createSelectColumn("materialOwner", "物料所属", [], { filterable: false }),
    createInspectResultColumn(),
    createInspectDateColumn(),
    createInputColumn("batchNo", "批次号"),
    createInputColumn("entrustmentCode", "委托编码"),
    createInputColumn("sampleName", "样品名称"),
    createInputColumn("heatTapNo", "炉/铁次号"),
    createInputColumn("pourNo", "铁水罐号"),
    createInputColumn("sampleCode", "样品编码"),
    createSelectColumn("lineCode", "炉机线编码", FURNACE_LINE_OPTIONS, { multiple: true }),
    createInputColumn("lineName", "炉机线名称"),
  ];
}

/**
 * 创建钢样搜索表单列配置
 * @returns {array} 搜索列配置数组
 */
export function createSteelSampleQueryColumns() {
  return [
    createInputColumn("billetNo", "钢坯号"),
    createInputColumn("heatNumber", "炉次号/脱硫处理号"),
    createInputColumn("entrustCode", "委托编码"),
    createSelectColumn("furnaceLine", "炉机线", FURNACE_LINE_OPTIONS, { multiple: true }),
    createInputColumn("sampleCode", "样品编码"),
    createInputColumn("castingNo", "浇次号"),
    createInputColumn("productionLine", "产线"),
    createInspectResultColumn("inspectResult"),
    createSelectColumn("steelGrade", "炼钢牌号", STEEL_GRADE_OPTIONS, { multiple: true }),
    createInspectDateColumn(),
    createSelectColumn("materialName", "物料名称", SAMPLE_MATERIAL_OPTIONS),
  ];
}

/**
 * 创建钢材搜索表单列配置
 * @returns {array} 搜索列配置数组
 */
export function createSteelMaterialQueryColumns() {
  return [
    createInputColumn("batchNo", "批次号"),
    createInputColumn("entrustCode", "委托编码"),
    createInputColumn("steelCoilNo", "钢卷号"),
    createInspectDateColumn(),
    createInputColumn("samplePreparationCode", "制样编码"),
    createSelectColumn("steelGrade", "炼钢牌号", STEEL_GRADE_OPTIONS, { multiple: true }),
    createSelectColumn("entrustType", "委托类型", EntrustTypeEnum.options, { multiple: true }),
    createInspectResultColumn("inspectResult"),
    createSelectColumn("productionLine", "产线", PRODUCTION_LINE_OPTIONS),
  ];
}

/**
 * 创建默认搜索表单初始值（重置用）
 * @returns {object} 默认查询参数对象
 */
export function createDefaultQuery() {
  return {
    ...createInspectionResultQuery(),
    entrustCode: "",
    inspectResult: "",
    heatNumber: "",
    productionLine: "",
    tankNo: "",
    furnaceLine: [],
    billetNo: "",
    castingNo: "",
    steelGrade: [],
    steelCoilNo: "",
    samplePreparationCode: "",
    entrustType: [],
  };
}

export function createInspectionResultQuery() {
  return {
    materialName: "",
    materialOwner: "",
    judgementResult: "",
    inspectDate: [],
    batchNo: "",
    entrustmentCode: "",
    sampleName: "",
    heatTapNo: "",
    pourNo: "",
    sampleCode: "",
    lineCode: [],
    lineName: "",
  };
}

export function createAuxiliarySpareQuery() {
  return {
    materialName: "",
    materialOwner: "",
    judgementResult: "",
    inspectDate: [],
    batchNo: "",
    entrustmentCode: "",
    sampleName: "",
  };
}

export function createIronSampleQuery() {
  return createInspectionResultQuery();
}

export function createByProductQuery() {
  return {
    ...createInspectionResultQuery(),
    lineType: "",
  };
}

/**
 * 创建大宗原料表格列配置
 * @returns {array} 表格列配置数组
 */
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

/**
 * 创建通用表格列配置（中间产品/副产品/辅材耐材/备品备件共用）
 * 注：辅材耐材和备品备件在有动态小样/检验项目列时，index.vue 会过滤"成分"分组避免重复；无动态列时保留。
 * @returns {array} 表格列配置数组
 */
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

/**
 * 创建中间产品表格列配置
 * @returns {array} 表格列配置数组
 */
export function createIntermediateTableColumns() {
  return [
    { fieldEnName: "entrustmentCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "批次号", width: 120 },
    { fieldEnName: "entrustmentType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialOwner", fieldName: "物料所属", width: 120 },
    { fieldEnName: "entrustSource", fieldName: "委托来源", width: 120 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 150 },
    { fieldEnName: "heatTapNo", fieldName: "炉/铁次号（待后端确认）", width: 170 },
    { fieldEnName: "lineName", fieldName: "炉机线（待后端确认）", width: 150 },
    { fieldEnName: "subProcess", fieldName: "子工序（待后端确认）", width: 150 },
    { fieldEnName: "productionLine", fieldName: "产线（待后端确认）", width: 150 },
    { fieldEnName: "sampleType", fieldName: "取样类型", width: 100 },
    { fieldEnName: "judgementResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectionGroup", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspectorName", fieldName: "检验人", width: 100 },
    { fieldEnName: "inspectionTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

/**
 * 创建辅材耐材/备品备件表格列配置
 * @returns {array} 表格列配置数组
 */
export function createAuxiliarySpareTableColumns() {
  return [
    { fieldEnName: "entrustmentCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "批次号", width: 120 },
    { fieldEnName: "entrustmentType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialOwner", fieldName: "物料所属", width: 120 },
    { fieldEnName: "entrustSource", fieldName: "委托来源", width: 120 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 150 },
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

/**
 * 创建副产品表格列配置
 * @returns {array} 表格列配置数组
 */
export function createByProductTableColumns() {
  return [
    { fieldEnName: "entrustmentCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "组批号", width: 120 },
    { fieldEnName: "entrustmentType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialOwner", fieldName: "物料所属", width: 120 },
    { fieldEnName: "entrustSource", fieldName: "委托来源", width: 120 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 150 },
    { fieldEnName: "heatTapNo", fieldName: "炉/铁次号", width: 120 },
    { fieldEnName: "lineName", fieldName: "炉机线", width: 120 },
    { fieldEnName: "subProcessName", fieldName: "子工序", width: 120 },
    { fieldEnName: "lineType", fieldName: "产线", width: 100 },
    { fieldEnName: "samplingType", fieldName: "取样类型", width: 100 },
    { fieldEnName: "judgementResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectionGroup", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspectorName", fieldName: "检验人", width: 100 },
    { fieldEnName: "inspectionTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

/**
 * 创建铁样表格列配置
 * @returns {array} 表格列配置数组
 */
export function createIronSampleTableColumns() {
  return [
    { fieldEnName: "entrustmentCode", fieldName: "委托编码", width: 150 },
    { fieldEnName: "batchNo", fieldName: "批次号", width: 120 },
    { fieldEnName: "entrustmentType", fieldName: "委托类型", width: 100 },
    { fieldEnName: "materialOwner", fieldName: "物料所属", width: 120 },
    { fieldEnName: "materialCode", fieldName: "物料编码", width: 120 },
    { fieldEnName: "materialName", fieldName: "物料名称", width: 120 },
    { fieldEnName: "inspectionMaterialCode", fieldName: "检验物料编码", width: 140 },
    { fieldEnName: "inspectionMaterialName", fieldName: "检验物料名称", width: 140 },
    { fieldEnName: "entrustSource", fieldName: "委托来源", width: 120 },
    { fieldEnName: "sampleNames", fieldName: "样品名称", width: 150 },
    { fieldEnName: "judgementResult", fieldName: "检验结果", width: 100 },
    { fieldEnName: "inspectionGroup", fieldName: "检验班组", width: 100 },
    { fieldEnName: "inspectorAccount", fieldName: "检验人账号", width: 120 },
    { fieldEnName: "inspectorName", fieldName: "检验人", width: 100 },
    { fieldEnName: "reInspectionFlag", fieldName: "是否发起复检", width: 120 },
    { fieldEnName: "inspectionTime", fieldName: "检验时间", width: 160 },
    { fieldEnName: "remark", fieldName: "备注", minWidth: 150 },
    { fieldEnName: "action", fieldName: "操作", width: 100, fixed: "right" },
  ];
}

/**
 * 创建钢样表格列配置
 * @returns {array} 表格列配置数组
 */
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

/**
 * 创建钢材表格列配置
 * @returns {array} 表格列配置数组
 */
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

/**
 * 根据物料类型获取对应的搜索表单列配置
 * @param {string} type - 物料类型枚举值（MaterialTypeEnum）
 * @returns {array} 搜索列配置数组
 */
export function getSearchColumnsByType(type) {
  switch (type) {
    case MaterialTypeEnum.RAW_MATERIAL:
      return createRawMaterialQueryColumns();
    case MaterialTypeEnum.MIDDLE_PRODUCT:
      return createIntermediateQueryColumns();
    case MaterialTypeEnum.BY_PRODUCT:
      return createByProductQueryColumns();
    case MaterialTypeEnum.AUXILIARY_MATERIAL:
      return createAuxiliarySpareQueryColumns();
    case MaterialTypeEnum.SPARE_PARTS:
      return createAuxiliarySpareQueryColumns();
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

/**
 * 根据物料类型获取对应的表格列配置
 * @param {string} type - 物料类型枚举值（MaterialTypeEnum）
 * @returns {array} 表格列配置数组
 */
export function getTableColumnsByType(type) {
  switch (type) {
    case MaterialTypeEnum.RAW_MATERIAL:
      return createRawMaterialTableColumns();
    case MaterialTypeEnum.MIDDLE_PRODUCT:
      return createIntermediateTableColumns();
    case MaterialTypeEnum.BY_PRODUCT:
      return createByProductTableColumns();
    case MaterialTypeEnum.AUXILIARY_MATERIAL:
      return createAuxiliarySpareTableColumns();
    case MaterialTypeEnum.SPARE_PARTS:
      return createAuxiliarySpareTableColumns();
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
