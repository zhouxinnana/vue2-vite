const selectProps = {
  props: {
    value: "value",
    label: "label",
  },
  "popper-append-to-body": false,
};

export { selectProps };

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
export const sampleTabs = InspectionTypeEnum.options;
export const inspectionTypeTabs = InspectionTypeEnum.options;
export const shiftTabs = [
  { label: "白", value: "DAY" },
  { label: "晚", value: "NIGHT" },
  { label: "全部", value: "ALL" },
];
export const projectTabs = [
  { label: "拉伸", value: "TENSILE" },
  { label: "冲击", value: "IMPACT" },
  { label: "弯曲", value: "BEND" },
  { label: "落锤", value: "DROP_WEIGHT" },
];
export const experimentProjectTabs = ExperimentProjectEnum.options;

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
  sampleTabs,
  inspectionTypeTabs,
  shiftTabs,
  projectTabs,
  experimentProjectTabs,
  selectProps,
  createDefaultQuery,
  createProjectCountMap,
  normalizeQueryPayload,
};
