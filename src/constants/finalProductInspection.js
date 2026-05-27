export const RawInspectionProjectType = {
  ROUTINE: "0",
  EXTRA: "1",
  options: [
    { label: "常规", value: "0" },
    { label: "附加", value: "1" },
  ],
};

export const SamplePreparationTypeEnum = {
  PHYSICS: "PHYSICS",
  CHEMISTRY: "CHEMISTRY",
  options: [
    { label: "物理", value: "PHYSICS", type: "3" },
    { label: "化学", value: "CHEMISTRY", type: "1" },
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

export const RollingTypeEnum = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
  options: [
    { label: "热轧", value: "0" },
    { label: "冷轧", value: "1" },
  ],
};

export const UrgentFlagEnum = {
  YES: "1",
  NO: "0",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const TagPrintFlagEnum = {
  YES: "1",
  NO: "0",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const RetentionFlagEnum = {
  YES: "1",
  NO: "0",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const InspectionPendingReceiptStatusEnum = {
  NOT_RECEIVED: "NOT_RECEIVED",
  RECEIVED: "RECEIVED",
  RETURNED: "RETURNED",
  options: [
    { label: "未接样", value: "NOT_RECEIVED" },
    { label: "已接样", value: "RECEIVED" },
    { label: "已退回", value: "RETURNED" },
  ],
};

export const TestTypeEnum = {
  TENSILE: "A",
  BEND: "B",
  IMPACT: "C",
  METALLOGRAPHY: "D",
  INCLUSION: "E",
  HARDNESS: "F",
  GAS: "G",
  ROUGHNESS: "I",
  LOW_POWER: "M",
  DROP_WEIGHT: "O",
  FLAW_DETECTION: "P",
  COMPOSITION: "Z",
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

export const TestCategoryEnum = {
  HIGH_TEMPERATURE_TENSILE: "HIGH_TEMPERATURE_TENSILE",
  ROUTINE_IMPACT: "ROUTINE_IMPACT",
  ROUTINE_TENSILE: "ROUTINE_TENSILE",
  COLD_ACID: "COLD_ACID",
  HOT_ACID: "HOT_ACID",
  SULPHUR_PRINT: "SULPHUR_PRINT",
  options: [
    { label: "高温拉伸", value: "HIGH_TEMPERATURE_TENSILE" },
    { label: "常规冲击", value: "ROUTINE_IMPACT" },
    { label: "常规拉伸", value: "ROUTINE_TENSILE" },
    { label: "冷酸", value: "COLD_ACID" },
    { label: "热酸", value: "HOT_ACID" },
    { label: "硫印", value: "SULPHUR_PRINT" },
  ],
};

export const ExperimentProjectEnum = {
  TENSILE: "0",
  BEND: "1",
  IMPACT: "2",
  METALLOGRAPHY: "3",
  NON_METALLIC_INCLUSION: "4",
  HARDNESS: "5",
  CUPPING: "6",
  ROUGHNESS: "7",
  TOWER_HAIR: "8",
  HARDENED: "9",
  LOW_POWER: "10",
  TOP_FORGE: "11",
  DROP_WEIGHT: "12",
  FLAW_DETECTION: "13",
  CUT: "14",
  COMPOSITION: "15",
  options: [
    { label: "拉伸试验", value: "0" },
    { label: "弯曲试验", value: "1" },
    { label: "冲击试验", value: "2" },
    { label: "金相试验", value: "3" },
    { label: "非金属夹杂检验", value: "4" },
    { label: "硬度试验", value: "5" },
    { label: "杯突试验", value: "6" },
    { label: "粗糙度试验", value: "7" },
    { label: "塔形发纹试验", value: "8" },
    { label: "淬透性试验", value: "9" },
    { label: "低倍检验", value: "10" },
    { label: "顶锻/锻平试验", value: "11" },
    { label: "DWTT落锤撕裂试验", value: "12" },
    { label: "探伤试验", value: "13" },
    { label: "剪切试验", value: "14" },
    { label: "成分检验", value: "15" },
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

export default {
  RawInspectionProjectType,
  SamplePreparationTypeEnum,
  InspectionTypeEnum,
  RollingTypeEnum,
  UrgentFlagEnum,
  TagPrintFlagEnum,
  RetentionFlagEnum,
  InspectionPendingReceiptStatusEnum,
  TestTypeEnum,
  TestCategoryEnum,
  ExperimentProjectEnum,
  SampleDirectionEnum,
  NotchTypeEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
};
