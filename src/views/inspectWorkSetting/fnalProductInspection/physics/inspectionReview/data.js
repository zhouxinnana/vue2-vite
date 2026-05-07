import { InspectionTypeEnum, RollingTypeEnum, RetentionFlagEnum } from "@/constants/finalProductInspection";

export const rollingTabs = RollingTypeEnum.options;

export const sampleTabs = InspectionTypeEnum.options;

export const projectTabs = [
  { label: "拉伸", value: "1" },
  { label: "弯曲", value: "2" },
  { label: "冲击", value: "3" },
  { label: "硬度", value: "4" },
  { label: "金相", value: "5" },
  { label: "落锤", value: "6" },
  { label: "杯突", value: "7" },
  { label: "非金属夹杂检验", value: "8" },
  { label: "低倍检验", value: "9" },
  { label: "硫印", value: "10" },
  { label: "超声检验", value: "11" },
  { label: "磁粉", value: "12" },
];

export const reviewMessage = {
  singleReviewTip: "单条审核入口已保留，当前仅支持批量审核",
  batchApproveTitle: "批量审核通过",
  batchApproveConfirm: "是否确认批量审核通过所选数据？",
  batchApproveSuccess: "审核通过成功",
  batchRejectTitle: "批量审核不通过",
  batchRejectSuccess: "审核不通过成功",
  batchRejectSelectedLabel: "待审核样品",
  batchRejectReasonLabel: "审核不通过原因",
  batchRejectReasonPlaceholder: "请输入审核不通过原因",
  noSelection: "请选择数据",
};

export const formData = [
  {
    fieldEnName: "entrustmentCode",
    fieldName: "委托编码",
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
    fieldEnName: "coilNumber",
    fieldName: "钢卷号",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "samplePreparationCode",
    fieldName: "制样编码",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "steelGrade",
    fieldName: "炼钢牌号",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "testCategory",
    fieldName: "试验种类",
    isHide: false,
    type: "input",
  },
];

export const TableColumn = [
  {
    fieldEnName: "samplePreparationCode",
    fieldName: "制样编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "entrustmentCode",
    fieldName: "委托编码",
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
    fieldEnName: "coilNumber",
    fieldName: "钢卷号",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "steelGrade",
    fieldName: "炼钢牌号",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "productionLine",
    fieldName: "产线",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "thickness",
    fieldName: "厚度mm",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "testCode",
    fieldName: "试验编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "testCategory",
    fieldName: "试验种类",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "retentionFlag",
    fieldName: "检验完成时间",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: RetentionFlagEnum,
  },
  {
    fieldEnName: "testStatus",
    fieldName: "审核类型",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "testResult",
    fieldName: "检验人",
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
  formData,
  TableColumn,
};
