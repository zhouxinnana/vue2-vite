import {
  ExperimentProjectEnum,
  InspectionTypeEnum,
  NotchTypeEnum,
  RollingTypeEnum,
  TestCategoryEnum,
  SampleDirectionEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
} from "@/constants/finalProductInspection";

const selectProps = {
  props: {
    value: "value",
    fieldName: "fieldName",
  },
  "popper-append-to-body": false,
};

const testCategoryOptions = [
  { label: "全部", value: "" },
  ...TestCategoryEnum.options.map((item) => ({
    label: item.label,
    value: item.label,
  })),
];

const PROJECT_TABS = [
  { value: ExperimentProjectEnum.TENSILE, label: "拉伸试验" },
  { value: ExperimentProjectEnum.BEND, label: "弯曲试验" },
  { value: ExperimentProjectEnum.IMPACT, label: "冲击试验" },
  { value: ExperimentProjectEnum.HARDNESS, label: "硬度试验" },
  { value: ExperimentProjectEnum.METALLOGRAPHY, label: "金相试验" },
  { value: ExperimentProjectEnum.DROP_WEIGHT, label: "落锤" },
  { value: ExperimentProjectEnum.CUPPING, label: "杯突试验" },
  { value: ExperimentProjectEnum.NON_METALLIC_INCLUSION, label: "非金属夹杂检验" },
  { value: ExperimentProjectEnum.LOW_POWER, label: "低倍检验" },
  { value: ExperimentProjectEnum.EMBEDDING, label: "嵌印" },
];

const BASE_SEARCH_COLUMNS = [
  {
    fieldEnName: "entrustmentCode",
    fieldName: "委托编码",
    type: "input",
    span: 6,
  },
  {
    fieldEnName: "steelGrade",
    fieldName: "炼钢牌号",
    type: "input",
    span: 6,
  },
  {
    fieldEnName: "testCategory",
    fieldName: "试验种类",
    type: "select",
    span: 6,
    attrs: {
      ...selectProps,
      options: testCategoryOptions,
    },
  },
  {
    fieldEnName: "samplePreparationCode",
    fieldName: "制样编码",
    type: "input",
    span: 6,
  },
  {
    fieldEnName: "coilNumber",
    fieldName: "钢卷号",
    type: "input",
    span: 6,
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    type: "input",
    span: 6,
  },
];

const BASE_TABLE_COLUMNS = [
  {
    fieldEnName: "samplePreparationCode",
    fieldName: "制样编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "entrustmentCode",
    fieldName: "委托编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "coilNumber",
    fieldName: "钢卷号",
    columnWidth: 140,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "batchNo",
    fieldName: "批次号",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "steelGrade",
    fieldName: "炼钢牌号",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "productionLine",
    fieldName: "产线",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "thickness",
    fieldName: "厚度mm",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "testCategory",
    fieldName: "试验种类",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    options: TestCategoryEnum,
  },
  {
    fieldEnName: "testItem",
    fieldName: "试验项目",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "testQuantity",
    fieldName: "样品数量",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "sampleCode",
    fieldName: "试样编码",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "sampleDirection",
    fieldName: "试样方向",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
    options: SampleDirectionEnum,
  },
  {
    fieldEnName: "testTemperature",
    fieldName: "试验温度",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "notchType",
    fieldName: "缺口类型",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
    options: NotchTypeEnum,
  },
  {
    fieldEnName: "samplePositionGroup",
    fieldName: "试样位置",
    align: "center",
    children: [
      {
        fieldEnName: "samplePositionLength",
        fieldName: "长度方向",
        columnWidth: 110,
        align: "center",
        showOverflowTooltip: true,
        options: SamplePositionLengthEnum,
      },
      {
        fieldEnName: "samplePositionWidth",
        fieldName: "宽度方向",
        columnWidth: 110,
        align: "center",
        showOverflowTooltip: true,
        options: SamplePositionWidthEnum,
      },
      {
        fieldEnName: "samplePositionThickness",
        fieldName: "厚度方向",
        columnWidth: 110,
        align: "center",
        showOverflowTooltip: true,
        options: SamplePositionThicknessEnum,
      },
    ],
  },
  {
    fieldEnName: "samplePreparationCompletedAt",
    fieldName: "制样完成时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "returnReason",
    fieldName: "退回原因",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
  },
];

function cloneColumn(column) {
  const next = {
    ...column,
  };

  if (column.attrs) {
    next.attrs = { ...column.attrs };
  }

  if (Array.isArray(column.children)) {
    next.children = column.children.map((child) => cloneColumn(child));
  }

  return next;
}

export const rollingTabs = RollingTypeEnum.options;

export const sampleTabs = InspectionTypeEnum.options;

export const projectTabs = [
  { label: "拉伸", value: "TENSILE" },
  { label: "冲击", value: "IMPACT" },
  { label: "弯曲", value: "BEND" },
  { label: "落锤", value: "DROP_WEIGHT" },
];

export const formData = BASE_SEARCH_COLUMNS.map((column) => cloneColumn(column));

export const TableColumn = BASE_TABLE_COLUMNS.map((column) => cloneColumn(column));

export function buildProjectTabs(countList = []) {
  const countMap = new Map();
  const nameMap = new Map();

  countList.forEach((item) => {
    const key = String(item?.experimentProject ?? "");
    if (!key) return;
    countMap.set(key, Number(item?.experimentProjectCount || 0));
    if (item?.experimentProjectName) {
      nameMap.set(key, item.experimentProjectName);
    }
  });

  return PROJECT_TABS.map((item) => {
    const key = String(item.value);
    return {
      label: nameMap.get(key) || item.label,
      value: item.value,
      count: countMap.get(key) || 0,
    };
  });
}

export function getPendingSamplesSearchColumns() {
  return BASE_SEARCH_COLUMNS.map((column) => cloneColumn(column));
}

export function getPendingSamplesTableColumns() {
  return BASE_TABLE_COLUMNS.map((column) => cloneColumn(column));
}

export default {
  rollingTabs,
  sampleTabs,
  projectTabs,
  formData,
  TableColumn,
  buildProjectTabs,
  getPendingSamplesSearchColumns,
  getPendingSamplesTableColumns,
};
