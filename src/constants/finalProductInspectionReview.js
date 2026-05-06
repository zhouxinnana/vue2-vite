import { InspectionTypeEnum, RollingTypeEnum } from "@/constants/finalProductInspection";

export const rollingTabs = RollingTypeEnum.options;

export const sampleTabs = InspectionTypeEnum.options;

export const projectTabs = [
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
  { label: "磁粉", value: "12" },
];

export const reviewMessage = {
  singleReviewTip: "单条审核入口已保留，当前仅支持批量审核",
  batchApproveConfirm: "是否确认批量审核通过？",
  batchApproveSuccess: "审核通过成功",
  batchRejectSuccess: "审核不通过成功",
  noSelection: "请选择数据",
};

export const SampleStatusEnum = {
  WAIT_RECEIVE: "0",
  WAIT_INSPECT: "1",
  INSPECTED: "2",
  SAMPLE_RETURNED: "3",
  INPUT_RETURNED: "4",
  options: [
    { label: "待接样", value: "0" },
    { label: "待检验", value: "1" },
    { label: "已检验", value: "2" },
    { label: "样品退回", value: "3" },
    { label: "检验录入退回", value: "4" },
  ],
};

export const DetermineResultEnum = {
  PASS: "0",
  FAIL: "1",
  options: [
    { label: "合格", value: "0" },
    { label: "不合格", value: "1" },
  ],
};

export const formData = [
  {
    fieldEnName: "grade",
    fieldName: "牌号",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "entrustCode",
    fieldName: "委托信息编码",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "coilNo",
    fieldName: "卷号",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "entrustedBy",
    fieldName: "委托人",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验种类",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "inspectionTime",
    fieldName: "检验时间",
    isHide: false,
    type: "datePicker",
    labelWidth: "110px",
    attrs: {
      type: "datetimerange",
      "range-separator": "至",
      "start-placeholder": "开始时间",
      "end-placeholder": "结束时间",
      "value-format": "yyyy-MM-dd HH:mm:ss",
    },
  },
];

export const TableColumn = [
  {
    fieldEnName: "makeupCode",
    fieldName: "制样编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "entrustCode",
    fieldName: "委托信息编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "experimentProjectName",
    fieldName: "试验项目",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验种类",
    columnWidth: 120,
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
    fieldEnName: "coilNo",
    fieldName: "卷号",
    columnWidth: 130,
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
    fieldEnName: "inspectionSubmitName",
    fieldName: "检验提交人",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "inspectionSubmitTime",
    fieldName: "检验提交时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "sampleStatus",
    fieldName: "样品状态",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: SampleStatusEnum,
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
    fieldEnName: "auditName",
    fieldName: "审核人",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "auditTime",
    fieldName: "审核时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "auditRejectReason",
    fieldName: "审核不通过原因",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
];

export default {
  rollingTabs,
  sampleTabs,
  projectTabs,
  reviewMessage,
  SampleStatusEnum,
  DetermineResultEnum,
  formData,
  TableColumn,
};
