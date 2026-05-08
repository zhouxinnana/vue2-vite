export const ROLL_TYPE_OPTIONS = [
  { label: "热轧", value: "0" },
  { label: "冷轧", value: "1" },
];

export const INSPECT_TYPE_OPTIONS = [
  { label: "常规样", value: "0" },
  { label: "临时样", value: "1" },
];

export const EXPERIMENT_PROJECT_OPTIONS = [
  { label: "拉伸试验", value: "1" },
  { label: "弯曲试验", value: "2" },
  { label: "冲击试验", value: "3" },
  { label: "硬度试验", value: "4" },
  { label: "金相试验", value: "5" },
  { label: "落锤", value: "6" },
  { label: "杯突试验", value: "7" },
  { label: "非金属夹杂检验", value: "8" },
  { label: "低倍检验", value: "9" },
  { label: "纤印", value: "10" },
  { label: "超声检验", value: "11" },
  { label: "磁粉检验", value: "12" },
];

export const DEFAULT_ROLL_TYPE = ROLL_TYPE_OPTIONS[0].value;
export const DEFAULT_INSPECT_TYPE = INSPECT_TYPE_OPTIONS[0].value;
export const DEFAULT_EXPERIMENT_PROJECT = EXPERIMENT_PROJECT_OPTIONS[0].value;

export const ENTRUST_DEPT_OPTIONS = [
  { label: "常规样", value: "2" },
  { label: "临时样", value: "1" },
];

export const SAMPLE_STATUS_OPTIONS = [
  { label: "待制样", value: "WAITING_FOR_MAKEUP_SAMPLE" },
  { label: "待接样", value: "SAMPLE_PREPARATION_WAITING_FOR_RECEIPT" },
  { label: "待检验", value: "SAMPLE_PREPARATION_IN_PROGRESS" },
  { label: "已检验", value: "TESTING_COMPLETED" },
  { label: "样品退回", value: "SAMPLE_RETURNED" },
  { label: "检验录入退回", value: "DELEGATE_RETURNED" },
  { label: "待审核", value: "TO_APPROVE" },
  { label: "审核通过", value: "APPROVED" },
];

export const SAMPLE_FLAG_OPTIONS = [
  { label: "否", value: "0" },
  { label: "是", value: "1" },
];

export const RETURN_FLAG_OPTIONS = [
  { label: "未退回", value: "0" },
  { label: "已退回", value: "1" },
];

export const DETERMINE_RESULT_OPTIONS = [
  { label: "合格", value: "0" },
  { label: "不合格", value: "1" },
];

export const RETENTION_LOCATION_OPTIONS = [
  { label: "上层", value: "top" },
  { label: "中层", value: "middle" },
  { label: "下层", value: "bottom" },
];

export default {
  DEFAULT_ROLL_TYPE,
  DEFAULT_INSPECT_TYPE,
  DEFAULT_EXPERIMENT_PROJECT,
  ROLL_TYPE_OPTIONS,
  INSPECT_TYPE_OPTIONS,
  EXPERIMENT_PROJECT_OPTIONS,
  ENTRUST_DEPT_OPTIONS,
  SAMPLE_STATUS_OPTIONS,
  SAMPLE_FLAG_OPTIONS,
  RETURN_FLAG_OPTIONS,
  DETERMINE_RESULT_OPTIONS,
  RETENTION_LOCATION_OPTIONS,
};
