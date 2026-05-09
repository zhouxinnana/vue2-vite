import { TestCategoryEnum } from "@/constants/finalProductInspection";

import {
  ROLL_TYPE_OPTIONS,
  INSPECT_TYPE_OPTIONS,
  SAMPLE_STATUS_OPTIONS,
  SAMPLE_FLAG_OPTIONS,
  DETERMINE_RESULT_OPTIONS,
} from "@/constants/inspectionWork.js";

const selectProps = {
  props: {
    value: "value",
    fieldName: "fieldName",
  },
  "popper-append-to-body": false,
};

export const rollingTabs = ROLL_TYPE_OPTIONS;

export const sampleTabs = INSPECT_TYPE_OPTIONS;

export const projectTabs = [
  { label: "拉伸", value: "TENSILE" },
  { label: "冲击", value: "IMPACT" },
  { label: "弯曲", value: "BEND" },
  { label: "落锤", value: "DROP_WEIGHT" },
];

export const formData = [
  {
    fieldEnName: "entrustedCode",
    fieldName: "委托编码",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "grade",
    fieldName: "炼钢牌号",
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
    fieldEnName: "coilNo",
    fieldName: "钢卷号",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "makeupCode",
    fieldName: "制样编码",
    isHide: false,
    type: "input",
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验种类",
    isHide: false,
    type: "select",
    attrs: {
      ...selectProps,
      options: TestCategoryEnum.options,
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
    fieldEnName: "entrustedCode",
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
    fieldEnName: "coilNo",
    fieldName: "钢卷号",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "grade",
    fieldName: "炼钢牌号",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "equipmentName",
    fieldName: "产线",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "testingMachineCode",
    fieldName: "试验编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验种类",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: TestCategoryEnum,
  },
  {
    fieldEnName: "thick",
    fieldName: "厚度mm",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    // 文档未定义该字段，保留为空列占位。
  },
  {
    fieldEnName: "sampleFlag",
    fieldName: "是否留样",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: SAMPLE_FLAG_OPTIONS,
  },
  {
    fieldEnName: "sampleStatus",
    fieldName: "试验状态",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: SAMPLE_STATUS_OPTIONS,
  },
  {
    fieldEnName: "determineResult",
    fieldName: "试验结果",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: DETERMINE_RESULT_OPTIONS,
  },
];

export function buildExperimentProjectTabs(list = []) {
  return (Array.isArray(list) ? list : []).map((item) => ({
    ...item,
    label: item.experimentProjectName || item.label || "",
    value:
      item.experimentProject !== undefined && item.experimentProject !== null
        ? String(item.experimentProject)
        : item.value !== undefined && item.value !== null
          ? String(item.value)
          : "",
    count: Number(item.experimentProjectCount || 0),
  }));
}
