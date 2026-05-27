export const ROLL_TYPE_OPTIONS = [
  { label: "热轧", value: "0" },
  { label: "冷轧", value: "1" },
];

export const INSPECT_TYPE_OPTIONS = [
  { label: "常规样", value: "0" },
  { label: "临时样", value: "1" },
];

export const EXPERIMENT_PROJECT_OPTIONS = [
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
];

export const DEFAULT_ROLL_TYPE = ROLL_TYPE_OPTIONS[0].value;
export const DEFAULT_INSPECT_TYPE = INSPECT_TYPE_OPTIONS[0].value;
export const DEFAULT_EXPERIMENT_PROJECT = EXPERIMENT_PROJECT_OPTIONS[0].value;

export const ENTRUST_DEPT_OPTIONS = [
  { label: "常规样", value: "2" },
  { label: "临时样", value: "1" },
];

export const SAMPLE_STATUS_OPTIONS = {
  options: [
    { label: "待制样", value: "WAITING_FOR_MAKEUP_SAMPLE" },
    { label: "待接样", value: "SAMPLE_PREPARATION_WAITING_FOR_RECEIPT" },
    { label: "待检验", value: "SAMPLE_PREPARATION_IN_PROGRESS" },
    { label: "已检验", value: "TESTING_COMPLETED" },
    { label: "样品退回", value: "SAMPLE_RETURNED" },
    { label: "检验录入退回", value: "DELEGATE_RETURNED" },
    { label: "待审核", value: "TO_APPROVE" },
    { label: "审核通过", value: "APPROVED" },
  ],
  config: {},
};

export const SAMPLE_FLAG_OPTIONS = {
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
  config: {},
};

export const RETURN_FLAG_OPTIONS = {
  options: [
    { label: "未退回", value: "0" },
    { label: "已退回", value: "1" },
  ],
  config: {},
};

export const DETERMINE_RESULT_OPTIONS = {
  options: [
    { label: "合格", value: "0" },
    { label: "不合格", value: "1" },
  ],
  config: {},
};

export const RETENTION_LOCATION_OPTIONS = [
  { label: "上层", value: "top" },
  { label: "中层", value: "middle" },
  { label: "下层", value: "bottom" },
];

export const PROJECT_CODE_OPTIONS = [
  {
    key: "IMPACT_SINGLE_PROJECT_CODE_1",
    name: "冲击单项值1",
    code: "C01-01",
  },
  {
    key: "IMPACT_AVERAGE_PROJECT_CODE_1",
    name: "冲击平均值1",
    code: "C02-01",
  },
  {
    key: "IMPACT_SINGLE_PROJECT_CODE_2",
    name: "冲击单项值2",
    code: "C04-01",
  },
  {
    key: "IMPACT_AVERAGE_PROJECT_CODE_2",
    name: "冲击平均值2",
    code: "C05-01",
  },
  {
    key: "IMPACT_SINGLE_PROJECT_CODE_3",
    name: "冲击单项值3",
    code: "C06-01",
  },
  {
    key: "IMPACT_AVERAGE_PROJECT_CODE_3",
    name: "冲击平均值3",
    code: "C07-01",
  },
  {
    key: "IMPACT_SINGLE_PROJECT_CODE_4",
    name: "冲击单项值4",
    code: "C08-01",
  },
  {
    key: "IMPACT_AVERAGE_PROJECT_CODE_4",
    name: "冲击平均值4",
    code: "C09-01",
  },
  {
    key: "IMPACT_SLOTTING_ANGLE_PROJECT_CODE",
    name: "冲击开槽角度",
    code: "fixedB01-01",
  },
  {
    key: "LENGTH_GAUGE_PROJECT_CODE",
    name: "引伸计标距",
    code: "A03-02",
  },
  {
    key: "TENSILE_STRENGTH_PROJECT_CODE",
    name: "抗拉强度",
    code: "A02-01",
  },
  {
    key: "YIELD_POINT_TYPE_PROJECT_CODE",
    name: "屈服点类型",
    code: "A01-02",
  },
  {
    key: "FIXED_GAUGE_LENGTH",
    name: "固定标距",
    code: "fixedA05-01",
  },
  {
    key: "STRETCH_TEST_MACHINE_PROJECT_CODE",
    name: "拉伸试验机",
    code: "fixedA07-01",
  },
  {
    key: "IMPACT_TEST_MACHINE_PROJECT_CODE",
    name: "冲击试验机",
    code: "fixedB02-01",
  },
  {
    key: "IMPACT_LOWER_LIMIT_PROJECT_CODE",
    name: "冲击下限值",
    code: "C01-02",
  },
  {
    key: "STRETCH_THICKNESS_AVG_ACTUAL_CODE",
    name: "拉伸厚度实际平均值",
    code: "fixedA01-01",
  },
  {
    key: "STRETCH_WIDTH_AVG_ACTUAL_CODE",
    name: "拉伸宽度实际平均值",
    code: "fixedA02-01",
  },
  {
    key: "STRETCH_THICKNESS_ACTUAL_ONE_CODE",
    name: "拉伸厚度实际值1",
    code: "fixedA12-01",
  },
  {
    key: "STRETCH_THICKNESS_ACTUAL_TWO_CODE",
    name: "拉伸厚度实际值2",
    code: "fixedA12-02",
  },
  {
    key: "STRETCH_THICKNESS_ACTUAL_THREE_CODE",
    name: "拉伸厚度实际值3",
    code: "fixedA12-03",
  },
  {
    key: "STRETCH_WIDTH_ACTUAL_ONE_CODE",
    name: "拉伸宽度实际值1",
    code: "fixedA08-01",
  },
  {
    key: "STRETCH_WIDTH_ACTUAL_TWO_CODE",
    name: "拉伸宽度实际值2",
    code: "fixedA08-02",
  },
  {
    key: "STRETCH_WIDTH_ACTUAL_THREE_CODE",
    name: "拉伸宽度实际值3",
    code: "fixedA08-03",
  },
  {
    key: "PERCENT_SIGN",
    name: "百分号",
    code: "%",
  },
  {
    key: "HARDNESS_SINGLE_VALUE",
    name: "硬度单项值",
    code: "F01-02",
  },
  {
    key: "HARDNESS_SINGLE_LOW_OPS",
    name: "硬度单项下限",
    code: "F01-03",
  },
  {
    key: "HARDNESS_AVG_VALUE",
    name: "硬度平均值",
    code: "F02-01",
  },
  {
    key: "HARDNESS_TEST_MACHINE_PROJECT_CODE",
    name: "硬度试验机",
    code: "fixedF01-01",
  },
  {
    key: "DROP_SINGLE_VALUE",
    name: "跌落单项值",
    code: "O01-01",
  },
  {
    key: "DROP_SINGLE_LOW_OPS",
    name: "跌落单项下限",
    code: "O01-02",
  },
  {
    key: "DROP_AVG_VALUE",
    name: "跌落平均值",
    code: "O02-01",
  },
  {
    key: "DROP_TEST_MACHINE_PROJECT_CODE",
    name: "跌落试验机",
    code: "fixedG01-01",
  },
  {
    key: "STRETCH_R0_DEGREE",
    name: "拉伸塑性应变比0°",
    code: "A13-01",
  },
  {
    key: "STRETCH_R45_DEGREE",
    name: "拉伸塑性应变比45°",
    code: "A13-02",
  },
  {
    key: "STRETCH_R90_DEGREE",
    name: "拉伸塑性应变比90°",
    code: "A13-03",
  },
  {
    key: "STRETCH_N0_DEGREE",
    name: "拉伸硬化指数0°",
    code: "A14-01",
  },
  {
    key: "STRETCH_N45_DEGREE",
    name: "拉伸硬化指数45°",
    code: "A14-02",
  },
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
