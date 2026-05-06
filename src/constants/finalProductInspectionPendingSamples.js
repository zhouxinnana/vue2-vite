import {
  ExperimentProjectEnum,
  InspectionTypeEnum,
  RollingTypeEnum,
} from "@/constants/finalProductInspection";

const selectProps = {
  props: {
    value: "value",
    fieldName: "fieldName",
  },
  "popper-append-to-body": false,
};

export const rollingTabs = [
  { label: "热轧", value: RollingTypeEnum.HOT_ROLLING },
  { label: "冷轧", value: RollingTypeEnum.COLD_ROLLING },
];

export const sampleTabs = [
  { label: "常规样", value: InspectionTypeEnum.RAW_FUEL_AUXILIARY },
  { label: "临时样", value: InspectionTypeEnum.TEMPORARY_SAMPLE },
];

export const TagPrintFlagEnum = {
  NO: "0",
  YES: "1",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const SampleDirectionEnum = {
  LONGITUDINAL: "LONGITUDINAL",
  TRANSVERSE: "TRANSVERSE",
  options: [
    { label: "纵向", value: "LONGITUDINAL" },
    { label: "横向", value: "TRANSVERSE" },
  ],
};

export const SamplePositionLengthEnum = {
  ANY: "0",
  HEAD: "1",
  MIDDLE: "2",
  TAIL: "3",
  options: [
    { label: "任意", value: "0" },
    { label: "头部", value: "1" },
    { label: "中部", value: "2" },
    { label: "尾部", value: "3" },
  ],
};

export const SamplePositionWidthEnum = {
  ANY: "0",
  LEFT: "1",
  CENTER: "2",
  RIGHT: "3",
  LEFT_QUARTER: "4",
  RIGHT_QUARTER: "5",
  LEFT_OR_RIGHT_EIGHTH: "6",
  options: [
    { label: "任意", value: "0" },
    { label: "左侧位置", value: "1" },
    { label: "中心位置", value: "2" },
    { label: "右侧位置", value: "3" },
    { label: "距左侧1/4宽度", value: "4" },
    { label: "距右侧1/4宽度", value: "5" },
    { label: "距左侧或右侧1/8宽度", value: "6" },
  ],
};

export const SamplePositionThicknessEnum = {
  ANY: "0",
  LEFT: "1",
  CENTER: "2",
  RIGHT: "3",
  LEFT_QUARTER: "4",
  RIGHT_QUARTER: "5",
  LEFT_OR_RIGHT_EIGHTH: "6",
  options: [
    { label: "任意", value: "0" },
    { label: "左侧位置", value: "1" },
    { label: "中心位置", value: "2" },
    { label: "右侧位置", value: "3" },
    { label: "距左侧1/4宽度", value: "4" },
    { label: "距右侧1/4宽度", value: "5" },
    { label: "距左侧或右侧1/8宽度", value: "6" },
  ],
};

export const EntrustDeptEnum = {
  TEMPORARY: "1",
  ROUTINE: "2",
  options: [
    { label: "临时样", value: "1" },
    { label: "常规样", value: "2" },
  ],
};

export const SampleFlagEnum = {
  NO: "0",
  YES: "1",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
  ],
};

export const ReturnFlagEnum = {
  NO: "0",
  YES: "1",
  options: [
    { label: "否", value: "0" },
    { label: "是", value: "1" },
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

export const SampleStatusEnum = {
  PENDING_RECEIVE: "0",
  PENDING_INSPECTION: "1",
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
  { value: ExperimentProjectEnum.EMBEDDING, label: "硫印" },
];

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
  return [
    {
      fieldEnName: "entrustCode",
      fieldName: "委托信息编码",
      type: "input",
      span: 6,
    },
    {
      fieldEnName: "makeNo",
      fieldName: "制样编号",
      type: "input",
      span: 6,
    },
    {
      fieldEnName: "makeCode",
      fieldName: "制样编码",
      type: "input",
      span: 6,
    },
    {
      fieldEnName: "batchNo",
      fieldName: "批次号",
      type: "input",
      span: 6,
    },
    {
      fieldEnName: "entrustDept",
      fieldName: "委托部门",
      type: "select",
      span: 6,
      attrs: {
        ...selectProps,
        options: EntrustDeptEnum.options,
      },
    },
    {
      fieldEnName: "entrustDeptCode",
      fieldName: "委托部门编码",
      type: "input",
      span: 6,
    },
    {
      fieldEnName: "inspectionTime",
      fieldName: "检验时间",
      type: "datePicker",
      span: 8,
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
}

export function getPendingSamplesTableColumns() {
  return [
    {
      fieldEnName: "makeCode",
      fieldName: "制样编码",
      columnWidth: 150,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "makeNo",
      fieldName: "制样编号",
      columnWidth: 150,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "entrustCode",
      fieldName: "委托信息编码",
      columnWidth: 160,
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
      fieldEnName: "entrustDept",
      fieldName: "委托部门",
      columnWidth: 110,
      align: "center",
      showOverflowTooltip: true,
      options: EntrustDeptEnum,
    },
    {
      fieldEnName: "sampleStatus",
      fieldName: "样品状态",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
      options: SampleStatusEnum,
    },
    {
      fieldEnName: "sampleFlag",
      fieldName: "是否留样",
      columnWidth: 100,
      align: "center",
      showOverflowTooltip: true,
      options: SampleFlagEnum,
    },
    {
      fieldEnName: "tagPrintFlag",
      fieldName: "标签是否打印",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
      options: TagPrintFlagEnum,
    },
    {
      fieldEnName: "experimentProjectName",
      fieldName: "试验项目名称",
      columnWidth: 140,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "experimentType",
      fieldName: "试验种类",
      columnWidth: 140,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "gwpTypeNum",
      fieldName: "缺口类型",
      columnWidth: 100,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "determineResult",
      fieldName: "判定结果",
      columnWidth: 100,
      align: "center",
      showOverflowTooltip: true,
      options: DetermineResultEnum,
    },
    {
      fieldEnName: "returnFlag",
      fieldName: "样品退回",
      columnWidth: 100,
      align: "center",
      showOverflowTooltip: true,
      options: ReturnFlagEnum,
    },
    {
      fieldEnName: "returnReason",
      fieldName: "退回原因",
      columnWidth: 180,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "returnName",
      fieldName: "退回人",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "returnTime",
      fieldName: "退回时间",
      columnWidth: 170,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "sampleDirection",
      fieldName: "试样方向",
      columnWidth: 100,
      align: "center",
      showOverflowTooltip: true,
      options: SampleDirectionEnum,
    },
    {
      fieldEnName: "sampleLocation",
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
      fieldEnName: "sampleTemperature",
      fieldName: "试样温度℃",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "coilNo",
      fieldName: "卷号",
      columnWidth: 140,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "grade",
      fieldName: "牌号",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "equipmentName",
      fieldName: "设备名称",
      columnWidth: 140,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "testingMachineCode",
      fieldName: "试验机编码",
      columnWidth: 150,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "inspectReceiveNumber",
      fieldName: "接样份数",
      columnWidth: 100,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "inspectReceiveName",
      fieldName: "接样人",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "inspectReceiveTime",
      fieldName: "接样时间",
      columnWidth: 170,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "auditName",
      fieldName: "审核人",
      columnWidth: 120,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "auditTime",
      fieldName: "审核时间",
      columnWidth: 170,
      align: "center",
      showOverflowTooltip: true,
    },
    {
      fieldEnName: "remark",
      fieldName: "备注",
      columnWidth: 180,
      align: "center",
      showOverflowTooltip: true,
    },
  ];
}

export default {
  rollingTabs,
  sampleTabs,
  TagPrintFlagEnum,
  SampleDirectionEnum,
  SamplePositionLengthEnum,
  SamplePositionWidthEnum,
  SamplePositionThicknessEnum,
  EntrustDeptEnum,
  SampleFlagEnum,
  ReturnFlagEnum,
  DetermineResultEnum,
  SampleStatusEnum,
  buildProjectTabs,
  getPendingSamplesSearchColumns,
  getPendingSamplesTableColumns,
};
