export const RawInspectionProjectType = {
  ROUTINE: "ROUTINE",
  EXTRA: "EXTRA",
  options: [
    { label: "常规", value: "ROUTINE" },
    { label: "附加", value: "EXTRA" },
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
  RAW_FUEL_AUXILIARY: "RAW_FUEL_AUXILIARY",
  TEMPORARY_SAMPLE: "TEMPORARY_SAMPLE",
  options: [
    { label: "常规样", value: "RAW_FUEL_AUXILIARY" },
    { label: "临时样", value: "TEMPORARY_SAMPLE" },
  ],
};

export const RollingTypeEnum = {
  HOT_ROLLING: "HOT_ROLLING",
  COLD_ROLLING: "COLD_ROLLING",
  options: [
    { label: "热轧", value: "HOT_ROLLING" },
    { label: "冷轧", value: "COLD_ROLLING" },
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
  SampleDirectionEnum,
  NotchTypeEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
};
