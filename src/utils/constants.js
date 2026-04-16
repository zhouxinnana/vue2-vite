/**
 * 字典常量工具文件
 * 提供统一的字典配置管理和丰富的工具函数，用于处理枚举值
 * 支持下拉框、表格、表单等多种场景的字典数据使用
 */

// 原料质检委托-委托类型
export const RawEntrustmentTypeEnum = {
  SPOT: "SPOT",
  RE_INSPECTION: "RE_INSPECTION",
  SECOND_RE_INSPECTION: "SECOND_RE_INSPECTION",
  ROUTINE: "ROUTINE",
  options: [
    { label: "抽检", value: "SPOT" },
    { label: "复检", value: "RE_INSPECTION" },
    { label: "再复", value: "SECOND_RE_INSPECTION" },
    { label: "常规", value: "ROUTINE" },
  ],
};

// 制样类型枚举
export const SamplePreparationTypeEnum = {
  PHYSICS: "PHYSICS",
  CHEMISTRY: "CHEMISTRY",
  options: [
    { label: "物理", value: "PHYSICS", type: "3" },
    { label: "化学", value: "CHEMISTRY", type: "1" },
  ],
};

// 制样待接样-接样状态枚举
export const SamplePreparationReceiptStatusEnum = {
  NOT_RECEIVED: "NOT_RECEIVED",
  RECEIVED: "RECEIVED",
  RETURNED: "RETURNED",
  options: [
    { label: "未接样", value: "NOT_RECEIVED" },
    { label: "已接样", value: "RECEIVED" },
    { label: "被退回", value: "RETURNED" },
  ],
};

// 制样作业-小样制样状态枚举
export const SmallSamplePreparationStatusEnum = {
  COMPLETE: "COMPLETE",
  INCOMPLETE: "INCOMPLETE",
  RETURNED: "RETURNED",
  options: [
    { label: "已完成", value: "COMPLETE" },
    { label: "待完成", value: "INCOMPLETE" },
    { label: "被退回", value: "RETURNED" },
  ],
};

// 制样作业-小样项目类型枚举
export const RawInspectionProjectType = {
  ROUTINE: "ROUTINE",
  EXTRA: "EXTRA",
  options: [
    { label: "常规", value: "ROUTINE" },
    { label: "附加", value: "EXTRA" },
  ],
};

// 送样清单-大样送样状态枚举
export const SampleSubmissionStatusEnum = {
  NOT_SUBMIT: "NOT_SUBMIT",
  SUBMITTED: "SUBMITTED",
  PARTIALLY_SUBMITTED: "PARTIALLY_SUBMITTED",
  options: [
    { label: "未送样", value: "NOT_SUBMIT" },
    { label: "已送样", value: "SUBMITTED" },
    { label: "部分送样", value: "PARTIALLY_SUBMITTED" },
  ],
};

// 送样清单-大样接样状态
export const SampleSubmissionReceiptStatusEnum = {
  NOT_RECEIPT: "NOT_RECEIPT",
  RECEIVED: "RECEIVED",
  PARTIALLY_RECEIVED: "PARTIALLY_RECEIVED",
  options: [
    { label: "未接样", value: "NOT_RECEIPT" },
    { label: "已接样", value: "RECEIVED" },
    { label: "部分接样", value: "PARTIALLY_RECEIVED" },
  ],
};

// 送样清单-小样接样状态枚举
export const InspectSampleReceiptStatusEnum = {
  NOT_RECEIVED: "NOT_RECEIVED",
  RECEIVED: "RECEIVED",
  RETURNED: "RETURNED",
  options: [
    { label: "未接样", value: "NOT_RECEIPT" },
    { label: "已接样", value: "RECEIVED" },
    { label: "被退回", value: "RETURNED" },
  ],
};

// 送样清单-小样送样状态枚举
export const InspectSamplesubmissionStatusEnum = {
  NOT_SUBMISSION: "NOT_SUBMISSION",
  SUBMISSION: "SUBMISSION",
  RETURNED: "RETURNED",
  RETURN: "RETURN",
  options: [
    { label: "未送样", value: "NOT_SUBMISSION" },
    { label: "已送样", value: "SUBMISSION" },
    { label: "被退回", value: "RETURNED" }, // 被下游（检验作业或检验待接样）退回
    { label: "已退回", value: "RETURN" }, // 已退回给上游（制样作业）
  ],
};

// 委托检验类型字典
export const InspectionTypeEnum = {
  RAW_FUEL_AUXILIARY: "RAW_FUEL_AUXILIARY",
  TEMPORARY_SAMPLE: "TEMPORARY_SAMPLE",
  options: [
    { label: "常规样", value: "RAW_FUEL_AUXILIARY" },
    // { label: "原燃辅料", value: "RAW_FUEL_AUXILIARY" },
    { label: "临时样", value: "TEMPORARY_SAMPLE" },
  ],
};

export const InspectionTypeCopyEnum = {
  BULK_MATERIAL: "BULK_MATERIAL",
  INTERMEDIATE_PRODUCT: "INTERMEDIATE_PRODUCT",
  BY_PRODUCT: "BY_PRODUCT",
  AUXILIARY_REFRACTORY: "AUXILIARY_REFRACTORY",
  SPARE_PART: "SPARE_PART",
  options: [
    { value: "BULK_MATERIAL", label: "大宗原料" },
    { value: "INTERMEDIATE_PRODUCT", label: "中间产品" },
    { value: "BY_PRODUCT", label: "副产品" },
    { value: "AUXILIARY_REFRACTORY", label: "辅材、耐材" },
    { value: "SPARE_PART", label: "备品备件" },
  ],
};

// 是否加急
export const UrgentFlagEnum = {
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

// 是否打印标签
export const TagPrintFlagEnum = {
  YES: "1",
  NO: "0",
  options: [
      { label: "否", value: "0" },
      { label: "是", value: "1" },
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

export const RetentionFlagEnum = {
  YES: "1",
  NO: "0",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const TestTypeEnum = {
  TENSILE: "A",
  BEND: "B",
  IMPACT: "C",
  METALLOGRAPHY: "D",
  INCLUSION: "E",
  HARDNESS: "F",
  COMPOSITION: "Z",
  GAS: "G",
  ROUGHNESS: "I",
  LOW_POWER: "M",
  DROP_WEIGHT: "O",
  FLAW_DETECTION: "P",
  options: [
    { label: "拉伸", value: "TENSILE" },
    { label: "弯曲", value: "BEND" },
    { label: "冲击", value: "IMPACT" },
    { label: "金相", value: "METALLOGRAPHY" },
    { label: "夹杂", value: "INCLUSION" },
    { label: "硬度", value: "HARDNESS" },
    { label: "粗糙度", value: "ROUGHNESS" },
    { label: "低倍", value: "LOW_POWER" },
    { label: "落锤", value: "DROP_WEIGHT" },
    { label: "探伤", value: "FLAW_DETECTION" },
    { label: "成品气体", value: "GAS" },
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

// 审核结果状态
export const ReviewResult = {
  PASS: "0",
  REJECT: "1",
  RECHECK: "2",
  options: [
    { label: "通过", value: "0" },
    { label: "不通过", value: "1" },
    { label: "复检", value: "2" },
  ],
};

export const InspectionTypesEnum = {
  RAW_FUEL_AUXILIARY: "RAW_FUEL_AUXILIARY",
  TEMPORARY_SAMPLE: "TEMPORARY_SAMPLE",
  INTERNAL_RE_INSPECTION: "INTERNAL_RE_INSPECTION",
  options: [
    { label: "常规样", value: "RAW_FUEL_AUXILIARY" },
    // { label: "原燃料样", value: "RAW_FUEL_AUXILIARY" },
    { label: "临时样", value: "TEMPORARY_SAMPLE" },
    { label: "内部复检样", value: "INTERNAL_RE_INSPECTION" },
  ],
};

// 原料质检-检验作业-判定结果
export const JudgmentResultEnum = {
  NOT_MATCH_PURCHASE: "NOT_MATCH_PURCHASE",
  NOT_MATCH_LAB_WARNING: "NOT_MATCH_LAB_WARNING",
  NOT_MATCH_BOTH: "NOT_MATCH_BOTH",
  MATCH_BOTH: "MATCH_BOTH",
  options: [
    { label: "不满足采购标准", value: "NOT_MATCH_PURCHASE" },
    { label: "不满足实验室预警标准", value: "NOT_MATCH_LAB_WARNING" },
    { label: "都不满足", value: "NOT_MATCH_BOTH" },
    { label: "都满足", value: "MATCH_BOTH" },
  ],
};

// 交接班-交班状态
export const RawShiftTakeoverStatusEnum = {
  not_takeover: "not_takeover",
  TEMPORARY_SAMPLE: "TEMPORARY_SAMPLE",
  options: [
    { label: "未接班", value: "not_takeover" },
    { label: "已接班", value: "takeover" },
  ],
};

// 交接班-任务详情状态
export const RawShiftDetailStatusEnum = {
  COMPLETE: "COMPLETE",
  INCOMPLETE: "INCOMPLETE",
  NOT_TAKEOVER: "NOT_TAKEOVER",
  options: [
    { label: "已完成", value: "COMPLETE" },
    { label: "待完成", value: "INCOMPLETE" },
    { label: "未接班", value: "NOT_TAKEOVER" },
  ],
};

// 原料铁前发布审核 - 发布选择
export const MatchEnum = {
  NOT_MATCH_PURCHASE_STANDARD: "NOT_MATCH_PURCHASE_STANDARD",
  NOT_MATCH_REINSPECT_STANDARD: "NOT_MATCH_REINSPECT_STANDARD",
  NOT_MATCH_ALL: "NOT_MATCH_ALL",
  options: [
    { value: "NOT_MATCH_PURCHASE_STANDARD", label: "不满足采购标准", color: "#75b527" },
    { value: "NOT_MATCH_REINSPECT_STANDARD", label: "不满足复检标准", color: "#f19939" },
    { value: "NOT_MATCH_ALL", label: "均不满足", color: "#d30027" },
  ],
};

export const AuditStatusEnum = {
  NOT_SUBMIT: "NOT_SUBMIT",
  RE_INSPECTION_CONFIRM: "RE_INSPECTION_CONFIRM",
  RE_INSPECTION: "RE_INSPECTION",
  RETURNED: "RETURNED",
  TO_RELEASE: "TO_RELEASE",
  TO_MODIFY_APPROVE: "TO_MODIFY_APPROVE",
  RELEASE: "RELEASE",
  options: [
    { value: "NOT_SUBMIT", label: "待提交" },
    { value: "RE_INSPECTION_CONFIRM", label: "待复核确认" },
    { value: "RE_INSPECTION", label: "已提交复核" },
    { value: "RETURNED", label: "被退回" },
    { value: "TO_RELEASE", label: "待发布" },
    { value: "TO_MODIFY_APPROVE", label: "待修改审核" },
    { value: "RELEASE", label: "已发布" },
  ],
};

// 选择类型
export const MaterialTypeDictEnum = {
  ALLOY: "1",
  NO_ALLOY: "0",
  options: [
    { label: "合金", value: "1" },
    { label: "非合金", value: "0" },
  ],
};

export const PublishSelectionStatusEnum = {
  PENDING_SUBMIT: "PENDING_SUBMIT",
  RECHECK_PENDING: "RECHECK_PENDING",
  options: [
    { label: "待提交", value: "PENDING_SUBMIT" },
    { label: "复核确认", value: "RECHECK_PENDING" },
  ],
};

export const SampleTypeEnum = {
  REGULAR: "REGULAR",
  RECHECK: "RECHECK",
  RE_RCHECK: "RE_RCHECK",
  options: [
    { label: "正样", value: "REGULAR" },
    { label: "复检样", value: "RECHECK" },
    { label: "再复样", value: "RE_RCHECK" },
  ],
};

export const SmallSampleTypeEnum = {
  PRIMARY_SAMPLE: "0",
  RANDOM_SAMPLE: "1",
  DUPLICATE_SAMPLE: "2",
  RE_SAMPLE: "3",
  options: [
    { value: "0", label: "正样" },
    { value: "1", label: "抽样" },
    { value: "2", label: "复检样" },
    { value: "3", label: "再复样" },
  ],
};

export const SymbolEnum = {
  lessThan: "0",
  lessThanOrEqualTo: "1",
  options: [
    { value: "0", label: "<" },
    { value: "1", label: "≤" },
  ],
};

// ---------- 字典工具对象 ----------
export const dict = {
  /**
   * 获取字典的选项数组
   * @param {Object} dict - 字典对象
   * @returns {Array} 选项数组，格式为 [{ label, value }, ...]
   */
  getOptions(dict) {
    return dict.options || [];
  },

  /**
   * 根据值获取对应的标签
   * @param {Object} dict - 字典对象
   * @param {string} value - 字典值
   * @returns {string} 对应的标签，如果找不到则返回原值
   */
  getLabel(dict, value) {
    if (dict.config?.[value]?.label) {
      return dict.config[value].label;
    }
    const option = dict.options?.find((o) => o.value === value);
    return option?.label || value;
  },

  /**
   * 根据标签获取对应的值
   * @param {Object} dict - 字典对象
   * @param {string} label - 字典标签
   * @returns {string|null} 对应的值，如果找不到则返回 null
   */
  getValue(dict, label) {
    const option = dict.options?.find((o) => o.label === label);
    return option?.value || null;
  },

  getConfig(dict, value) {
    return dict.config?.[value] || null;
  },

  /**
   * 判断值是否为字典的有效值
   * @param {Object} dict - 字典对象
   * @param {string} value - 待验证的值
   * @returns {Boolean} 是否为有效值
   */
  isValid(dict, value) {
    return dict.options?.some((o) => o.value === value);
  },

  /**
   * 判断值是否在字典中 (isValid 的别名)
   * @param {Object} dict - 字典对象
   * @param {string} value - 待验证的值
   * @returns {Boolean} 是否在字典中
   */
  includes(dict, value) {
    return this.isValid(dict, value);
  },

  /**
   * 判断值是否在指定的值列表中
   * @param {Object} dict - 字典对象（未使用，保留参数以保持接口一致）
   * @param {string} value - 待验证的值
   * @param {Array} valueList - 值列表
   * @returns {Boolean} 是否在列表中
   */
  isInList(dict, value, valueList) {
    return valueList.includes(value);
  },

  /**
   * 将字典转换为 Map 对象，key 为值，value 为标签
   * @param {Object} dict - 字典对象
   * @returns {Object} Map 对象，格式为 { '1': '在职', '2': '离职' }
   */
  toMap(dict) {
    const map = {};
    dict.options?.forEach((o) => {
      map[o.value] = o.label;
    });
    return map;
  },

  /**
   * 将字典转换为反向 Map 对象，key 为标签，value 为值
   * @param {Object} dict - 字典对象
   * @returns {Object} 反向 Map 对象，格式为 { '在职': '1', '离职': '2' }
   */
  toReverseMap(dict) {
    const map = {};
    dict.options?.forEach((o) => {
      map[o.label] = o.value;
    });
    return map;
  },

  /**
   * 根据值获取对应的枚举键名
   * @param {Object} dict - 字典对象
   * @param {String} value - 字典值
   * @returns {String|null} 对应的键名，如 'ACTIVE', 'INACTIVE' 等
   */
  getKey(dict, value) {
    for (const [key, val] of Object.entries(dict)) {
      if (val === value && typeof val === "string") {
        return key;
      }
    }
    return null;
  },

  /**
   * 获取字典的所有值
   * @param {Object} dict - 字典对象
   * @returns {Array} 值数组，如 ['1', '2', '3']
   */
  getValues(dict) {
    return dict.options?.map((o) => o.value) || [];
  },

  /**
   * 获取字典的所有标签
   * @param {Object} dict - 字典对象
   * @returns {Array} 标签数组，如 ['在职', '离职', '休假']
   */
  getLabels(dict) {
    return dict.options?.map((o) => o.label) || [];
  },

  /**
   * 根据指定字段的值获取对应的目标字段值
   * @param {Object} dict - 字典对象
   * @param {string} sourceField - 源字段名（用于匹配）
   * @param {*} sourceValue - 源字段的值
   * @param {string} targetField - 目标字段名（要获取的字段）
   * @returns {*} 对应的目标字段值，如果找不到则返回 null
   */
  getFieldByField(dict, sourceField, sourceValue, targetField) {
    const option = dict.options?.find((o) => o[sourceField] === sourceValue);
    return option?.[targetField] || null;
  },

  /**
   * 根据条件过滤选项
   * @param {Object} dict - 字典对象
   * @param {Function} predicate - 过滤函数，接收选项对象作为参数
   * @returns {Array} 过滤后的选项数组
   */
  filterOptions(dict, predicate) {
    return dict.options?.filter(predicate) || [];
  },

  /**
   * 根据条件查找第一个匹配的选项
   * @param {Object} dict - 字典对象
   * @param {Function} predicate - 查找函数，接收选项对象作为参数
   * @returns {Object|null} 匹配的选项对象，如果找不到则返回 null
   */
  findOption(dict, predicate) {
    return dict.options?.find(predicate) || null;
  },

  /**
   * 根据条件查找所有匹配的选项（filterOptions 的别名）
   * @param {Object} dict - 字典对象
   * @param {Function} predicate - 查找函数，接收选项对象作为参数
   * @returns {Array} 匹配的选项数组
   */
  findOptions(dict, predicate) {
    return dict.options?.filter(predicate) || [];
  },

  /**
   * 创建标签的计算属性函数
   * @param {Object} dict - 字典对象
   * @returns {Function} 接收值作为参数，返回对应的标签
   */
  computedLabel(dict) {
    return (value) => this.getLabel(dict, value);
  },
};

// 兼容旧版本的函数
export const getDictLabel = (options, value) => {
  const option = options.find((item) => item.value === value);
  return option ? option.label : value;
};

export const getDictValue = (options, label) => {
  const option = options.find((item) => item.label === label);
  return option ? option.value : null;
};

export const isDictValue = (enumObj, value) => {
  return Object.values(enumObj).includes(value);
};

// 默认导出所有枚举和工具
export default {
  RawEntrustmentTypeEnum,
  SamplePreparationTypeEnum,
  SamplePreparationReceiptStatusEnum,
  SmallSamplePreparationStatusEnum,
  RawInspectionProjectType,
  SampleSubmissionStatusEnum,
  SampleSubmissionReceiptStatusEnum,
  InspectSampleReceiptStatusEnum,
  InspectSamplesubmissionStatusEnum,
  InspectionTypeEnum,
  InspectionTypeCopyEnum,
  UrgentFlagEnum,
  TagPrintFlagEnum,
  RollingTypeEnum,
  RetentionFlagEnum,
  TestTypeEnum,
  TestCategoryEnum,
  SampleDirectionEnum,
  NotchTypeEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
  ReviewResult,
  InspectionTypesEnum,
  JudgmentResultEnum,
  RawShiftTakeoverStatusEnum,
  RawShiftDetailStatusEnum,
  MatchEnum,
  AuditStatusEnum,
  MaterialTypeDictEnum,
  PublishSelectionStatusEnum,
  SampleTypeEnum,
  SmallSampleTypeEnum,
  SymbolEnum,
  dict,
  getDictLabel,
  getDictValue,
  isDictValue,
};
