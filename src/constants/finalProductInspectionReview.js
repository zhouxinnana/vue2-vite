import { InspectionTypeEnum, RollingTypeEnum } from "./finalProductInspection";

export const rollingTabs = RollingTypeEnum.options;

export const sampleTabs = InspectionTypeEnum.options;

export const projectTabs = [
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

export const reviewMessage = {
  singleReviewTip: "单条审核入口已保留，当前仅支持批量审核",
  auditTitle: "批量审核",
  auditApprove: "通过",
  auditReject: "不通过",
  auditRejectReasonLabel: "审核不通过原因",
  auditRejectReasonPlaceholder: "请输入审核不通过原因",
  auditApproveSuccess: "审核通过成功",
  auditRejectSuccess: "审核不通过成功",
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
