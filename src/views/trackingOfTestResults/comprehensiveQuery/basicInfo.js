function formatText(value, fallback = "-") {
  if (value === undefined || value === null || value === "") return fallback;
  return String(value);
}

function pickValue(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== "");
}

export const rawMaterialBasicInfoFields = [
  {
    label: "批次号",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.batchNo, rowData.batchNo),
  },
  {
    label: "委托来源",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.entrustSource, rowData.entrustSource),
  },
  {
    label: "物料名称",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.materialName, rowData.materialName),
  },
  {
    label: "物料编码",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.materialCode, rowData.materialCode),
  },
  {
    label: "委托数量",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.entrustCount, baseInfo.entrustQuantity, rowData.entrustCount, rowData.entrustQuantity),
  },
  {
    label: "取样点",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.samplingPosition, baseInfo.samplingPoint, baseInfo.samplePoint, rowData.samplingPosition, rowData.samplingPoint),
  },
  {
    label: "报出时间",
    span: 3,
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.reportTime, baseInfo.publishTime, rowData.reportTime),
  },
];

export const intermediateBasicInfoFields = [
  {
    label: "批次号",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.batchNo, rowData.batchNo),
  },
  {
    label: "委托来源",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.entrustSource, rowData.entrustSource),
  },
  {
    label: "物料名称",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.materialName, rowData.materialName),
  },
  {
    label: "物料编码",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.materialCode, rowData.materialCode),
  },
  {
    label: "委托数量",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.entrustCount, baseInfo.entrustQuantity, rowData.entrustCount, rowData.entrustQuantity),
  },
  {
    label: "取样点",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.samplingPosition, baseInfo.samplingPoint, baseInfo.samplePoint, rowData.samplingPosition, rowData.samplingPoint),
  },
  {
    label: "炉/铁次号",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.heatTapNo, baseInfo.heatNumber, rowData.heatTapNo, rowData.heatNumber),
  },
  {
    label: "炉机线",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.lineName, baseInfo.furnaceLine, rowData.lineName, rowData.furnaceLine),
  },
  {
    label: "子工序",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.subProcess, rowData.subProcess),
  },
  {
    label: "产线",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.productionLine, rowData.productionLine),
  },
];

export const auxiliarySpareBasicInfoFields = [
  {
    label: "批次号",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.batchNo, rowData.batchNo),
  },
  {
    label: "委托来源",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.entrustSource, rowData.entrustSource),
  },
  {
    label: "物料名称",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.materialName, rowData.materialName),
  },
  {
    label: "物料编码",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.materialCode, rowData.materialCode),
  },
  {
    label: "委托数量",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.entrustCount, baseInfo.entrustQuantity, rowData.entrustCount, rowData.entrustQuantity),
  },
  {
    label: "取样点",
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.samplingPosition, baseInfo.samplingPoint, baseInfo.samplePoint, rowData.samplingPosition, rowData.samplingPoint),
  },
  {
    label: "报出时间",
    span: 3,
    getValue: ({ baseInfo, rowData }) => pickValue(baseInfo.reportTime, baseInfo.publishTime, rowData.reportTime),
  },
];

export function buildBasicInfoItems(fields = [], context = {}) {
  return fields.map((field) => ({
    label: field.label,
    span: field.span || 1,
    value: formatText(field.getValue(context)),
  }));
}

export default {
  rawMaterialBasicInfoFields,
  intermediateBasicInfoFields,
  auxiliarySpareBasicInfoFields,
  buildBasicInfoItems,
};
