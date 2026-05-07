import { TestCategoryEnum } from "@/constants/finalProductInspection";

import {
  ROLL_TYPE_OPTIONS,
  INSPECT_TYPE_OPTIONS,
  EXPERIMENT_PROJECT_OPTIONS,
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
    fieldEnName: "entrustmentCode",
    fieldName: "委托编码",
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
    fieldEnName: "testCategory",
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
    options: SAMPLE_FLAG_OPTIONS,
  },
  {
    fieldEnName: "testStatus",
    fieldName: "试验状态",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: SAMPLE_STATUS_OPTIONS,
  },
  {
    fieldEnName: "testResult",
    fieldName: "试验结果",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
    isHide: false,
    options: DETERMINE_RESULT_OPTIONS,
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
