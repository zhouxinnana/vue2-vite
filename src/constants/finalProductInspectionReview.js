import { InspectionTypeEnum, RollingTypeEnum } from "@/constants/finalProductInspection";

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

export const reviewRetentionFlagEnum = {
  YES: "1",
  NO: "0",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const reviewFieldMap = {
  entrustmentCode: "entrustCode",
  steelGrade: "grade",
  testCategory: "experimentType",
  samplePreparationCode: "makeupCode",
  coilNumber: "coilNo",
};

export const reviewTableColumnOptions = {
  retentionFlag: reviewRetentionFlagEnum,
};

export const reviewAuditStatus = {
  PENDING: "0",
  APPROVED: "1",
  REJECTED: "2",
};

export default {
  rollingTabs,
  sampleTabs,
  projectTabs,
  reviewMessage,
  reviewRetentionFlagEnum,
  reviewFieldMap,
  reviewTableColumnOptions,
  reviewAuditStatus,
};
