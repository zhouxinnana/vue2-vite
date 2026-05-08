import {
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
    fieldEnName: "makeupCode",
    fieldName: "制样编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "entrustedCode",
    fieldName: "委托编码",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "coilNo",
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
    fieldEnName: "grade",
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
    fieldEnName: "",
    fieldName: "厚度mm",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "experimentType",
    fieldName: "试验种类",
    columnWidth: 150,
    align: "center",
    showOverflowTooltip: true,
    options: TestCategoryEnum,
  },
  {
    fieldEnName: "experimentProjectName",
    fieldName: "试验项目",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "makeSampleNum",
    fieldName: "样品数量",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "testingMachineCode",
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
    fieldEnName: "sampleTemperature",
    fieldName: "试验温度",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "gapTypeName",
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
        fieldEnName: "sampleLocationLength",
        fieldName: "长度方向",
        columnWidth: 110,
        align: "center",
        showOverflowTooltip: true,
        options: SamplePositionLengthEnum,
      },
      {
        fieldEnName: "sampleLocationWidth",
        fieldName: "宽度方向",
        columnWidth: 110,
        align: "center",
        showOverflowTooltip: true,
        options: SamplePositionWidthEnum,
      },
      {
        fieldEnName: "sampleLocationThickness",
        fieldName: "厚度方向",
        columnWidth: 110,
        align: "center",
        showOverflowTooltip: true,
        options: SamplePositionThicknessEnum,
      },
    ],
  },
  {
    fieldEnName: "makeupSubmitTime",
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
  return (Array.isArray(countList) ? countList : [])
    .map((item) => {
      const value = item?.experimentProject;
      if (value === undefined || value === null || value === "") {
        return null;
      }

      return {
        label: item?.experimentProjectName || "",
        value: String(value),
        count: Number(item?.experimentProjectCount || 0),
      };
    })
    .filter(Boolean);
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
