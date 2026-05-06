const selectProps = {
  props: {
    value: "value",
    label: "label",
  },
  "popper-append-to-body": false,
};

export const RollingTypeEnum = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
  options: [
    { label: "热轧", value: "0" },
    { label: "冷轧", value: "1" },
  ],
};

export const InspectionTypeEnum = {
  RAW_FUEL_AUXILIARY: "0",
  TEMPORARY_SAMPLE: "1",
  options: [
    { label: "常规样", value: "0" },
    { label: "临时样", value: "1" },
  ],
};

export const TestTypeEnum = {
  TENSILE: "TENSILE",
  BEND: "BEND",
  IMPACT: "IMPACT",
  METALLOGRAPHY: "METALLOGRAPHY",
  INCLUSION: "INCLUSION",
  HARDNESS: "HARDNESS",
  GAS: "GAS",
  ROUGHNESS: "ROUGHNESS",
  LOW_POWER: "LOW_POWER",
  DROP_WEIGHT: "DROP_WEIGHT",
  FLAW_DETECTION: "FLAW_DETECTION",
  COMPOSITION: "COMPOSITION",
  options: [
    { label: "拉伸", value: "TENSILE" },
    { label: "弯曲", value: "BEND" },
    { label: "冲击", value: "IMPACT" },
    { label: "金相", value: "METALLOGRAPHY" },
    { label: "夹杂", value: "INCLUSION" },
    { label: "硬度", value: "HARDNESS" },
    { label: "成品气体", value: "GAS" },
    { label: "粗糙度", value: "ROUGHNESS" },
    { label: "低倍", value: "LOW_POWER" },
    { label: "落锤", value: "DROP_WEIGHT" },
    { label: "探伤", value: "FLAW_DETECTION" },
    { label: "成分", value: "COMPOSITION" },
  ],
};

export const ExperimentProjectEnum = {
  TENSILE: "1",
  BEND: "2",
  IMPACT: "3",
  HARDNESS: "4",
  METALLOGRAPHY: "5",
  DROP_WEIGHT: "6",
  CUPPING: "7",
  NON_METALLIC_INCLUSION: "8",
  LOW_POWER: "9",
  EMBEDDING: "10",
  options: [
    { label: "拉伸试验", value: "1" },
    { label: "弯曲试验", value: "2" },
    { label: "冲击试验", value: "3" },
    { label: "硬度试验", value: "4" },
    { label: "金相试验", value: "5" },
    { label: "落锤", value: "6" },
    { label: "杯突试验", value: "7" },
    { label: "非金属夹杂检验", value: "8" },
    { label: "低倍检验", value: "9" },
    { label: "嵌印", value: "10" },
  ],
};

export const DetermineResultEnum = {
  QUALIFIED: "0",
  UNQUALIFIED: "1",
  options: [
    { label: "合格", value: "0" },
    { label: "不合格", value: "1" },
  ],
};

export const SampleStatusEnum = {
  NOT_RECEIVED: "0",
  TO_INSPECT: "1",
  INSPECTED: "2",
  RETURNED: "3",
  INPUT_RETURNED: "4",
  options: [
    { label: "待接样", value: "0" },
    { label: "待检验", value: "1" },
    { label: "已检验", value: "2" },
    { label: "样品退回", value: "3" },
    { label: "检验录入退回", value: "4" },
  ],
};

export const BinaryFlagEnum = {
  NO: "0",
  YES: "1",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const SampleDirectionEnum = {
  TRANSVERSE: "TRANSVERSE",
  LONGITUDINAL: "LONGITUDINAL",
  options: [
    { label: "横向", value: "TRANSVERSE" },
    { label: "纵向", value: "LONGITUDINAL" },
  ],
};

export const NotchTypeEnum = {
  V_TYPE: "V_TYPE",
  U_TYPE: "U_TYPE",
  NONE: "NONE",
  options: [
    { label: "V型", value: "V_TYPE" },
    { label: "U型", value: "U_TYPE" },
    { label: "无", value: "NONE" },
  ],
};

export const SamplePositionLengthEnum = {
  ANY: "ANY",
  HEAD: "HEAD",
  MIDDLE: "MIDDLE",
  TAIL: "TAIL",
  options: [
    { label: "任意", value: "ANY" },
    { label: "头部", value: "HEAD" },
    { label: "中部", value: "MIDDLE" },
    { label: "尾部", value: "TAIL" },
  ],
};

export const SamplePositionWidthEnum = {
  ANY: "ANY",
  OPERATION_SIDE: "OPERATION_SIDE",
  CENTER: "CENTER",
  DRIVE_SIDE: "DRIVE_SIDE",
  options: [
    { label: "任意位置", value: "ANY" },
    { label: "操作侧", value: "OPERATION_SIDE" },
    { label: "中心位置", value: "CENTER" },
    { label: "传动侧", value: "DRIVE_SIDE" },
  ],
};

export const SamplePositionThicknessEnum = {
  ANY: "ANY",
  UPPER: "UPPER",
  CENTER: "CENTER",
  LOWER: "LOWER",
  options: [
    { label: "任意", value: "ANY" },
    { label: "上表", value: "UPPER" },
    { label: "中心", value: "CENTER" },
    { label: "下表", value: "LOWER" },
  ],
};

export const rollingTabs = RollingTypeEnum.options;
export const inspectionTypeTabs = InspectionTypeEnum.options;
export const experimentProjectTabs = ExperimentProjectEnum.options;

export const detailTabs = [
  { label: "基本信息", value: "basic" },
  { label: "检验项目结果", value: "project" },
  { label: "历史记录", value: "history" },
  { label: "附件列表", value: "files" },
];

export const queryColumns = [
  {
    fieldEnName: "entrustCode",
    fieldName: "委托信息编码",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "grade",
    fieldName: "牌号",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "makeupCode",
    fieldName: "制样编码",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "makeNo",
    fieldName: "制样编号",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "coilNo",
    fieldName: "卷号",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "entrustedBy",
    fieldName: "委托人",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "entrustDept",
    fieldName: "委托部门",
    isHide: false,
    span: 6,
    type: "input",
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验类型",
    isHide: false,
    span: 6,
    type: "select",
    attrs: {
      ...selectProps,
      options: TestTypeEnum.options,
    },
  },
  {
    fieldEnName: "inspectionTimeRange",
    fieldName: "检验时间",
    isHide: false,
    span: 12,
    type: "datePicker",
    defaultValue: [],
    attrs: {
      clearable: true,
      type: "datetimerange",
      "range-separator": "至",
      "start-placeholder": "开始时间",
      "end-placeholder": "结束时间",
      "value-format": "yyyy-MM-dd HH:mm:ss",
      format: "yyyy-MM-dd HH:mm:ss",
    },
  },
];

export const resultTableColumns = [
  {
    fieldEnName: "experimentProject",
    fieldName: "试验项目",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: ExperimentProjectEnum,
  },
  {
    fieldEnName: "entrustCode",
    fieldName: "委托信息编码",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "grade",
    fieldName: "牌号",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "makeupCode",
    fieldName: "制样编码",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "makeNo",
    fieldName: "制样编号",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "coilNo",
    fieldName: "卷号",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "entrustedBy",
    fieldName: "委托人",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "entrustDept",
    fieldName: "委托部门",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验类型",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: TestTypeEnum,
  },
  {
    fieldEnName: "inspectType",
    fieldName: "检验类型",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: InspectionTypeEnum,
  },
  {
    fieldEnName: "inspectionSubmitTime",
    fieldName: "检验时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "determineResult",
    fieldName: "判定结果",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: DetermineResultEnum,
  },
  {
    fieldEnName: "sampleStatus",
    fieldName: "样品状态",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: SampleStatusEnum,
  },
  {
    fieldEnName: "sampleFlag",
    fieldName: "是否留样",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: BinaryFlagEnum,
  },
  {
    fieldEnName: "tagPrintFlag",
    fieldName: "是否打印标签",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: BinaryFlagEnum,
  },
  {
    fieldEnName: "returnFlag",
    fieldName: "是否退回",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: BinaryFlagEnum,
  },
];

export const detailBasicFields = [
  { fieldEnName: "experimentProject", fieldName: "试验项目", span: 1, options: ExperimentProjectEnum },
  { fieldEnName: "experimentType", fieldName: "试验类型", span: 1, options: TestTypeEnum },
  { fieldEnName: "inspectType", fieldName: "检验类型", span: 1, options: InspectionTypeEnum },
  { fieldEnName: "entrustCode", fieldName: "委托信息编码", span: 1 },
  { fieldEnName: "grade", fieldName: "牌号", span: 1 },
  { fieldEnName: "makeupCode", fieldName: "制样编码", span: 1 },
  { fieldEnName: "makeNo", fieldName: "制样编号", span: 1 },
  { fieldEnName: "batchNo", fieldName: "批次号", span: 1 },
  { fieldEnName: "coilNo", fieldName: "卷号", span: 1 },
  { fieldEnName: "entrustedBy", fieldName: "委托人", span: 1 },
  { fieldEnName: "entrustDept", fieldName: "委托部门", span: 1 },
  { fieldEnName: "inspectionSubmitTime", fieldName: "检验时间", span: 1 },
  { fieldEnName: "determineResult", fieldName: "判定结果", span: 1, options: DetermineResultEnum },
  { fieldEnName: "sampleStatus", fieldName: "样品状态", span: 1, options: SampleStatusEnum },
  { fieldEnName: "sampleFlag", fieldName: "是否留样", span: 1, options: BinaryFlagEnum },
  { fieldEnName: "tagPrintFlag", fieldName: "是否打印标签", span: 1, options: BinaryFlagEnum },
  { fieldEnName: "returnFlag", fieldName: "是否退回", span: 1, options: BinaryFlagEnum },
  { fieldEnName: "sampleDirection", fieldName: "试样方向", span: 1, options: SampleDirectionEnum },
  { fieldEnName: "sampleLocationLength", fieldName: "试样位置-长度", span: 1, options: SamplePositionLengthEnum },
  { fieldEnName: "sampleLocationWidth", fieldName: "试样位置-宽度", span: 1, options: SamplePositionWidthEnum },
  { fieldEnName: "sampleLocationThickness", fieldName: "试样位置-厚度", span: 1, options: SamplePositionThicknessEnum },
  { fieldEnName: "sampleTemperature", fieldName: "试样温度", span: 1 },
  { fieldEnName: "notchType", fieldName: "缺口类型", span: 1, options: NotchTypeEnum },
  { fieldEnName: "equipmentName", fieldName: "设备名称", span: 1 },
  { fieldEnName: "testingMachineCode", fieldName: "试验机编码", span: 1 },
  { fieldEnName: "makeupSubmitTime", fieldName: "制样提交时间", span: 1 },
  { fieldEnName: "makeupSubmitName", fieldName: "制样提交人", span: 1 },
  { fieldEnName: "inspectSendName", fieldName: "检验送样人", span: 1 },
  { fieldEnName: "inspectReceiveTime", fieldName: "检验接样时间", span: 1 },
  { fieldEnName: "inspectReceiveName", fieldName: "检验接样人", span: 1 },
  { fieldEnName: "auditAccount", fieldName: "审核账号", span: 1 },
  { fieldEnName: "auditName", fieldName: "审核人", span: 1 },
  { fieldEnName: "auditTime", fieldName: "审核时间", span: 1 },
  { fieldEnName: "auditRejectReason", fieldName: "审核不通过原因", span: 2 },
  { fieldEnName: "remark", fieldName: "备注", span: 2 },
];

export const projectResultColumns = [
  {
    fieldEnName: "projectCode",
    fieldName: "项目编码",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "projectName",
    fieldName: "项目名称",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "originInspectionResult",
    fieldName: "原始结果",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "modifyInspectionResult",
    fieldName: "最终结果",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "qualified",
    fieldName: "判定结果",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: DetermineResultEnum,
  },
  {
    fieldEnName: "valueNum",
    fieldName: "标准值",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "valueText",
    fieldName: "文本值",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "inspectionName",
    fieldName: "检验人",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "inspectionTime",
    fieldName: "检验时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "modifyRule",
    fieldName: "修约规则",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
];

export const historyTableColumns = [
  {
    fieldEnName: "operateModuleName",
    fieldName: "操作模块",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "content",
    fieldName: "操作内容",
    columnWidth: 220,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "remark",
    fieldName: "备注",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "operateName",
    fieldName: "操作人",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "rowCreate",
    fieldName: "操作时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
];

export const attachmentTableColumns = [
  {
    fieldEnName: "fileName",
    fieldName: "附件名称",
    columnWidth: 220,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "filePath",
    fieldName: "附件地址",
    columnWidth: 360,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "fileType",
    fieldName: "类型",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
];

export function createDefaultQuery() {
  return {
    entrustCode: "",
    grade: "",
    makeupCode: "",
    makeNo: "",
    batchNo: "",
    coilNo: "",
    entrustedBy: "",
    entrustDept: "",
    experimentType: "",
    inspectionTimeRange: [],
  };
}

export function createProjectCountMap() {
  return experimentProjectTabs.reduce((acc, item) => {
    acc[item.value] = 0;
    return acc;
  }, {});
}

export function normalizeQueryPayload(query = {}) {
  const {
    entrustCode,
    entrustedCode,
    entrustmentCode,
    grade,
    steelGrade,
    makeupCode,
    samplePreparationCode,
    makeNo,
    makeupNo,
    batchNo,
    coilNo,
    coilNumber,
    entrustedBy,
    entrustDept,
    experimentType,
    inspectionTimeRange,
    inspectionTimeStart,
    inspectionTimeEnd,
  } = query || {};

  const range = Array.isArray(inspectionTimeRange) ? inspectionTimeRange : [];
  const [rangeStart, rangeEnd] = range;

  return {
    entrustCode: String(entrustCode ?? entrustedCode ?? entrustmentCode ?? "").trim(),
    grade: String(grade ?? steelGrade ?? "").trim(),
    makeupCode: String(makeupCode ?? samplePreparationCode ?? "").trim(),
    makeNo: String(makeNo ?? makeupNo ?? "").trim(),
    batchNo: String(batchNo ?? "").trim(),
    coilNo: String(coilNo ?? coilNumber ?? "").trim(),
    entrustedBy: String(entrustedBy ?? "").trim(),
    entrustDept: String(entrustDept ?? "").trim(),
    experimentType: String(experimentType ?? "").trim(),
    inspectionTimeStart: String(inspectionTimeStart ?? rangeStart ?? "").trim(),
    inspectionTimeEnd: String(inspectionTimeEnd ?? rangeEnd ?? "").trim(),
  };
}

export default {
  RollingTypeEnum,
  InspectionTypeEnum,
  TestTypeEnum,
  ExperimentProjectEnum,
  DetermineResultEnum,
  SampleStatusEnum,
  BinaryFlagEnum,
  SampleDirectionEnum,
  NotchTypeEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
  rollingTabs,
  inspectionTypeTabs,
  experimentProjectTabs,
  detailTabs,
  queryColumns,
  resultTableColumns,
  detailBasicFields,
  projectResultColumns,
  historyTableColumns,
  attachmentTableColumns,
  createDefaultQuery,
  createProjectCountMap,
  normalizeQueryPayload,
};
