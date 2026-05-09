import {
  ExperimentProjectEnum,
  InspectionTypeEnum,
  RetentionFlagEnum,
  RollingTypeEnum,
  SampleDirectionEnum,
  NotchTypeEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
  TagPrintFlagEnum,
  TestTypeEnum,
} from "@/constants/finalProductInspection";

const selectProps = {
  props: {
    value: "value",
    fieldName: "fieldName",
  },
  "popper-append-to-body": false,
};

export const shiftTabs = [
  { label: "\u767d", value: "DAY" },
  { label: "\u665a", value: "NIGHT" },
  { label: "\u5168\u90e8", value: "ALL" },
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
    shiftType: "DAY",
    inspectionTimeRange: [],
  };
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
    shiftType,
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
    shiftType: String(shiftType ?? "").trim(),
    inspectionTimeStart: String(inspectionTimeStart ?? rangeStart ?? "").trim(),
    inspectionTimeEnd: String(inspectionTimeEnd ?? rangeEnd ?? "").trim(),
  };
}

export const rollingTabs = RollingTypeEnum.options;

export const inspectionTypeTabs = InspectionTypeEnum.options;

export const experimentProjectTabs = ExperimentProjectEnum.options;

export const experimentTypeOptions = TestTypeEnum.options;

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

export const queryColumns = [
  {
    fieldEnName: "entrustCode",
    fieldName: "委托编码",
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
    fieldName: "钢卷号",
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
    span: 8,
    type: "datePicker",
    defaultValue: [],
    attrs: {
      type: "datetimerange",
      isRange: true,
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
    fieldName: "委托编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "makeupCode",
    fieldName: "制样编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "makeNo",
    fieldName: "制样编号",
    columnWidth: 150,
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
    fieldName: "钢卷号",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "grade",
    fieldName: "牌号",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "entrustedBy",
    fieldName: "委托人",
    columnWidth: 110,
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
    fieldName: "留样",
    columnWidth: 90,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: RetentionFlagEnum,
  },
];

export const detailTabs = [
  { label: "基本信息", value: "basic" },
  { label: "检验项目结果", value: "project" },
  { label: "历史记录", value: "history" },
  { label: "附件列表", value: "files" },
];

export const detailBasicColumns = [
  {
    fieldEnName: "experimentProject",
    fieldName: "试验项目",
    span: 1,
    options: ExperimentProjectEnum,
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验类型",
    span: 1,
    options: TestTypeEnum,
  },
  {
    fieldEnName: "inspectType",
    fieldName: "检验类型",
    span: 1,
    options: InspectionTypeEnum,
  },
  {
    fieldEnName: "entrustCode",
    fieldName: "委托编码",
    span: 1,
  },
  {
    fieldEnName: "grade",
    fieldName: "牌号",
    span: 1,
  },
  {
    fieldEnName: "makeupCode",
    fieldName: "制样编码",
    span: 1,
  },
  {
    fieldEnName: "makeNo",
    fieldName: "制样编号",
    span: 1,
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    span: 1,
  },
  {
    fieldEnName: "coilNo",
    fieldName: "钢卷号",
    span: 1,
  },
  {
    fieldEnName: "entrustedBy",
    fieldName: "委托人",
    span: 1,
  },
  {
    fieldEnName: "entrustDept",
    fieldName: "委托部门",
    span: 1,
  },
  {
    fieldEnName: "inspectionSubmitTime",
    fieldName: "检验时间",
    span: 1,
  },
  {
    fieldEnName: "determineResult",
    fieldName: "判定结果",
    span: 1,
    options: DetermineResultEnum,
  },
  {
    fieldEnName: "sampleStatus",
    fieldName: "样品状态",
    span: 1,
    options: SampleStatusEnum,
  },
  {
    fieldEnName: "sampleFlag",
    fieldName: "是否留样",
    span: 1,
    options: RetentionFlagEnum,
  },
  {
    fieldEnName: "tagPrintFlag",
    fieldName: "是否打印标签",
    span: 1,
    options: TagPrintFlagEnum,
  },
  {
    fieldEnName: "returnFlag",
    fieldName: "是否退回",
    span: 1,
    options: RetentionFlagEnum,
  },
  {
    fieldEnName: "sampleDirection",
    fieldName: "试样方向",
    span: 1,
    options: SampleDirectionEnum,
  },
  {
    fieldEnName: "sampleLocationLength",
    fieldName: "试样位置-长度",
    span: 1,
    options: SamplePositionLengthEnum,
  },
  {
    fieldEnName: "sampleLocationWidth",
    fieldName: "试样位置-宽度",
    span: 1,
    options: SamplePositionWidthEnum,
  },
  {
    fieldEnName: "sampleLocationThickness",
    fieldName: "试样位置-厚度",
    span: 1,
    options: SamplePositionThicknessEnum,
  },
  {
    fieldEnName: "sampleTemperature",
    fieldName: "试样温度",
    span: 1,
  },
  {
    fieldEnName: "notchType",
    fieldName: "缺口类型",
    span: 1,
    options: NotchTypeEnum,
  },
  {
    fieldEnName: "equipmentName",
    fieldName: "设备名称",
    span: 1,
  },
  {
    fieldEnName: "testingMachineCode",
    fieldName: "试验机编码",
    span: 1,
  },
  {
    fieldEnName: "auditAccount",
    fieldName: "审核账号",
    span: 1,
  },
  {
    fieldEnName: "auditName",
    fieldName: "审核人",
    span: 1,
  },
  {
    fieldEnName: "auditTime",
    fieldName: "审核时间",
    span: 1,
  },
  {
    fieldEnName: "auditRejectReason",
    fieldName: "审核不通过原因",
    span: 2,
  },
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
    fieldEnName: "remark",
    fieldName: "备注",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
];

export const historyColumns = [
  {
    fieldEnName: "operateModuleName",
    fieldName: "操作模块",
    columnWidth: 140,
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
    fieldEnName: "content",
    fieldName: "操作内容",
    columnWidth: 240,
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
  {
    fieldEnName: "remark",
    fieldName: "备注",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
];

export default {
  DetermineResultEnum,
  SampleStatusEnum,
  detailBasicColumns,
  detailTabs,
  experimentProjectTabs,
  experimentTypeOptions,
  historyColumns,
  inspectionTypeTabs,
  queryColumns,
  resultTableColumns,
  rollingTabs,
  projectResultColumns,
};
