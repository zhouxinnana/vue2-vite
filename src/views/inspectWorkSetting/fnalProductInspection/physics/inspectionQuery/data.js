import {
  InspectionTypeEnum,
  RollingTypeEnum,
  TestCategoryEnum,
  TestTypeEnum,
  SampleDirectionEnum,
  NotchTypeEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
  RetentionFlagEnum,
} from "@/constants/finalProductInspection";

const selectProps = {
  props: {
    value: "value",
    fieldName: "fieldName",
  },
  "popper-append-to-body": false,
};

export const rollingTabs = RollingTypeEnum.options;

export const sampleTabs = InspectionTypeEnum.options;

export const shiftTabs = [
  { label: "白", value: "DAY" },
  { label: "晚", value: "NIGHT" },
  { label: "全部", value: "ALL" },
];

export const projectTabs = [
  { label: "拉伸", value: "TENSILE" },
  { label: "冲击", value: "IMPACT" },
  { label: "弯曲", value: "BEND" },
  { label: "落锤", value: "DROP_WEIGHT" },
];

export const formData = [
  {
    fieldEnName: "entrustmentCode",
    fieldName: "委托编码",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "steelGrade",
    fieldName: "钢种牌号",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "testCategory",
    fieldName: "试验种类",
    isHide: false,
    type: "select",
    attrs: {
      ...selectProps,
      options: TestCategoryEnum.options,
    },
  },
  {
    fieldEnName: "samplePreparationCode",
    fieldName: "制样编码",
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
    fieldEnName: "batchNo",
    fieldName: "批次号",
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
    options: TestCategoryEnum,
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
    fieldEnName: "retentionFlag",
    fieldName: "是否留样",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: RetentionFlagEnum,
  },
  {
    fieldEnName: "testStatus",
    fieldName: "试验状态",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "testResult",
    fieldName: "试验结果",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
];
