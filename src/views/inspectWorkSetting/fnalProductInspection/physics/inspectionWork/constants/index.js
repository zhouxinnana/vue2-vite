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
  { label: "硫印", value: "10" },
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
  { label: "待检验", value: "1" },
  { label: "已检验", value: "2" },
  { label: "检验退回", value: "4" },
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

export const INSPECTION_WORK_SEARCH_COLUMNS = [
  {
    fieldEnName: "entrustCode",
    fieldName: "委托编码",
    type: "input",
  },
  {
    fieldEnName: "entrustDept",
    fieldName: "委托类型",
    type: "select",
    attrs: {
      options: ENTRUST_DEPT_OPTIONS,
    },
  },
  {
    fieldEnName: "entrustDeptCode",
    fieldName: "委托部门编码",
    type: "input",
  },
  {
    fieldEnName: "makeNo",
    fieldName: "制样编号",
    type: "input",
  },
  {
    fieldEnName: "makeCode",
    fieldName: "制样编码",
    type: "input",
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    type: "input",
  },
  {
    fieldEnName: "equipmentName",
    fieldName: "设备名称",
    type: "input",
  },
  {
    fieldEnName: "testingMachineCode",
    fieldName: "试验机编号",
    type: "input",
  },
  {
    fieldEnName: "inspectionTimeRange",
    fieldName: "检验时间",
    type: "datePicker",
    defaultValue: [],
    attrs: {
      type: "datetimerange",
      "range-separator": "至",
      "start-placeholder": "开始时间",
      "end-placeholder": "结束时间",
      "value-format": "yyyy-MM-dd HH:mm:ss",
    },
  },
];

export const INSPECTION_WORK_TABLE_COLUMNS = [
  {
    fieldEnName: "sampleStatus",
    fieldName: "样品状态",
    columnWidth: 100,
    align: "center",
    fixColumn: "leftFixed",
    showOverflowTooltip: true,
    options: SAMPLE_STATUS_OPTIONS,
  },
  {
    fieldEnName: "makeCode",
    fieldName: "制样编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "makeNo",
    fieldName: "制样编号",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "entrustCode",
    fieldName: "委托编码",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "entrustDept",
    fieldName: "委托类型",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    options: ENTRUST_DEPT_OPTIONS,
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "experimentProjectName",
    fieldName: "试验项目",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验种类",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "equipmentName",
    fieldName: "设备名称",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "testingMachineCode",
    fieldName: "试验机编号",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "sampleFlag",
    fieldName: "是否留样",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    options: SAMPLE_FLAG_OPTIONS,
  },
  {
    fieldEnName: "determineResult",
    fieldName: "判定结果",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    options: DETERMINE_RESULT_OPTIONS,
  },
  {
    fieldEnName: "returnFlag",
    fieldName: "退回状态",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    options: RETURN_FLAG_OPTIONS,
  },
  {
    fieldEnName: "returnReason",
    fieldName: "退回原因",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "inspectionTime",
    fieldName: "检验时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "retentionDuration",
    fieldName: "留样时长(天)",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "retentionLocation",
    fieldName: "留样位置",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    options: RETENTION_LOCATION_OPTIONS,
  },
];

export function buildExperimentProjectTabs(list = []) {
  const countMap = new Map(
    (Array.isArray(list) ? list : []).map((item) => [
      String(item.experimentProject),
      Number(item.experimentProjectCount || 0),
    ]),
  );

  return EXPERIMENT_PROJECT_OPTIONS.map((item) => {
    const match = Array.isArray(list)
      ? list.find((entry) => String(entry.experimentProject) === String(item.value))
      : null;

    return {
      ...item,
      label: match?.experimentProjectName || item.label,
      count: countMap.get(String(item.value)) ?? 0,
    };
  });
}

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
  INSPECTION_WORK_SEARCH_COLUMNS,
  INSPECTION_WORK_TABLE_COLUMNS,
  buildExperimentProjectTabs,
};
