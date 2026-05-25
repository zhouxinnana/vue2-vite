import dayjs from "dayjs";
import { withMockDelay } from "./delay";
import {
  MaterialTypeEnum,
  InspectResultEnum,
  EntrustTypeEnum,
  EntrustSourceEnum,
  SmallSampleTypeEnum,
} from "../constants/comprehensiveQuery.js";

const INSPECTION_RESULT_TREE_DATA = [
  {
    id: null,
    code: "BULK_MATERIAL",
    name: "大宗原料",
    parentId: null,
    childrenList: [
      {
        id: "2390849190981917696",
        code: "DZ",
        name: "大宗物料",
        parentId: "0",
        childrenList: [
          {
            id: "2390849191342627843",
            code: "DZ01",
            name: "原料",
            parentId: "2390849190981917696",
            childrenList: [
              {
                id: "2390862331233006592",
                code: "DZ01001",
                name: "粉矿",
                parentId: "2390849191342627843",
                childrenList: [
                  {
                    id: "2390863559778229248",
                    code: "DZ01001001",
                    name: "国外粗粉",
                    parentId: "2390862331233006592",
                    childrenList: [
                      {
                        id: "2391374388239889408",
                        code: "1062623",
                        name: "PB粉",
                        parentId: "2390863559778229248",
                        childrenList: [],
                      },
                      {
                        id: "2391374388239916032",
                        code: "1062622",
                        name: "麦克粉",
                        parentId: "2390863559778229248",
                        childrenList: [],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: null,
    code: "INTERMEDIATE_PRODUCT",
    name: "中间产品",
    parentId: null,
    childrenList: [
      {
        id: "2390849190981917696",
        code: "DZ",
        name: "大宗物料",
        parentId: "0",
        childrenList: [
          {
            id: "2390849191342627843",
            code: "DZ01",
            name: "原料",
            parentId: "2390849190981917696",
            childrenList: [
              {
                id: "2390862331233006592",
                code: "DZ01001",
                name: "粉矿",
                parentId: "2390849191342627843",
                childrenList: [
                  {
                    id: "2390863559778202624",
                    code: "DZ01001002",
                    name: "国外精粉",
                    parentId: "2390862331233006592",
                    childrenList: [
                      {
                        id: "2391374388239889420",
                        code: "1062647",
                        name: "镍矿",
                        parentId: "2390863559778202624",
                        childrenList: [],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: null,
    code: "BY_PRODUCT",
    name: "副产品",
    parentId: null,
    childrenList: null,
  },
  {
    id: null,
    code: "SPARE_PART",
    name: "备品备件",
    parentId: null,
    childrenList: [
      {
        id: "2390849190981917696",
        code: "DZ",
        name: "大宗物料",
        parentId: "0",
        childrenList: [
          {
            id: "2390849191342627843",
            code: "DZ01",
            name: "原料",
            parentId: "2390849190981917696",
            childrenList: [
              {
                id: "2390862331233006592",
                code: "DZ01001",
                name: "粉矿",
                parentId: "2390849191342627843",
                childrenList: [
                  {
                    id: "2390863559778202624",
                    code: "DZ01001002",
                    name: "国外精粉",
                    parentId: "2390862331233006592",
                    childrenList: [
                      {
                        id: "2391374388239889420",
                        code: "1062647",
                        name: "镍矿",
                        parentId: "2390863559778202624",
                        childrenList: [],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: null,
    code: "AUXILIARY_REFRACTORY",
    name: "辅料耐材",
    parentId: null,
    childrenList: [
      {
        id: "2390849190981917696",
        code: "DZ",
        name: "大宗物料",
        parentId: "0",
        childrenList: [
          {
            id: "2390849191342627843",
            code: "DZ01",
            name: "原料",
            parentId: "2390849190981917696",
            childrenList: [
              {
                id: "2390862331233006592",
                code: "DZ01001",
                name: "粉矿",
                parentId: "2390849191342627843",
                childrenList: [
                  {
                    id: "2390863559778202624",
                    code: "DZ01001002",
                    name: "国外精粉",
                    parentId: "2390862331233006592",
                    childrenList: [
                      {
                        id: "2391374388239889420",
                        code: "1062647",
                        name: "镍矿",
                        parentId: "2390863559778202624",
                        childrenList: [],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: null,
    code: "IRON",
    name: "铁样",
    parentId: null,
    childrenList: null,
  },
  {
    id: null,
    code: "STEEL",
    name: "钢样",
    parentId: null,
    childrenList: null,
  },
  {
    id: null,
    code: "7",
    name: "钢材",
    parentId: null,
    childrenList: null,
  },
];

const BASE_TIME = dayjs("2026-05-06T08:00:00");

const MATERIAL_OPTIONS = [
  { label: "铁矿石", value: "RAW_IRON_ORE" },
  { label: "煤炭", value: "RAW_COAL" },
  { label: "石灰石", value: "RAW_LIMESTONE" },
  { label: "烧结矿", value: "MID_SINTER" },
  { label: "球团矿", value: "MID_PELLET" },
  { label: "铁水", value: "MID_HOT_METAL" },
  { label: "炉渣", value: "BY_SLAG" },
  { label: "除尘灰", value: "BY_DUST" },
  { label: "耐火材料", value: "AUX_REFRACTORY" },
  { label: "铁合金", value: "AUX_FERRALLOY" },
  { label: "铁样", value: "SPARE_IRON_SAMPLE" },
  { label: "钢样", value: "SPARE_STEEL_SAMPLE" },
  { label: "钢材", value: "SPARE_STEEL_MATERIAL" },
];

const MATERIAL_OWNER_OPTIONS = [
  { label: "采购部", value: "PURCHASE" },
  { label: "生产部", value: "PRODUCTION" },
  { label: "质量部", value: "QUALITY" },
  { label: "仓储部", value: "WAREHOUSE" },
];

const PRODUCTION_LINE_OPTIONS = [
  { label: "1号线", value: "LINE_1" },
  { label: "2号线", value: "LINE_2" },
  { label: "3号线", value: "LINE_3" },
  { label: "4号线", value: "LINE_4" },
];

const FURNACE_LINE_OPTIONS = [
  { label: "1号炉", value: "F1" },
  { label: "2号炉", value: "F2" },
  { label: "3号炉", value: "F3" },
];

const STEEL_GRADE_OPTIONS = [
  { label: "Q235B", value: "Q235B" },
  { label: "Q355B", value: "Q355B" },
  { label: "HRB400", value: "HRB400" },
];

const SAMPLE_MATERIAL_OPTIONS = [
  { label: "铁样", value: "铁样" },
  { label: "钢样", value: "钢样" },
  { label: "钢材", value: "钢材" },
];

const RAW_MATERIAL_PROJECT_STANDARDS = {
  C: {
    unit: "%",
    purchaseStandardMin: 0.1,
    purchaseStandardMinSymbol: 0,
    purchaseStandardMax: 0.9,
    purchaseStandardMaxSymbol: 1,
  },
  SI: {
    unit: "%",
    purchaseStandardMin: 0.5,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 1.5,
    purchaseStandardMaxSymbol: 1,
  },
  MN: {
    unit: "%",
    purchaseStandardMin: 0.2,
    purchaseStandardMinSymbol: 0,
    purchaseStandardMax: 0.8,
    purchaseStandardMaxSymbol: 0,
  },
};

const INTERMEDIATE_PRODUCT_PROJECT_STANDARDS = {
  B: {
    unit: "%",
    purchaseStandardMin: 0.8,
    purchaseStandardMinSymbol: 0,
    purchaseStandardMax: 1.2,
    purchaseStandardMaxSymbol: 1,
  },
  D: {
    unit: "%",
    purchaseStandardMin: 1.5,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 2.5,
    purchaseStandardMaxSymbol: 1,
  },
  E: {
    unit: "%",
    purchaseStandardMin: 2.4,
    purchaseStandardMinSymbol: 0,
    purchaseStandardMax: 3.5,
    purchaseStandardMaxSymbol: 1,
  },
  F: {
    unit: "%",
    purchaseStandardMin: 2,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 3,
    purchaseStandardMaxSymbol: 1,
  },
  G: {
    unit: "%",
    purchaseStandardMin: 2.5,
    purchaseStandardMinSymbol: 0,
    purchaseStandardMax: 3.5,
    purchaseStandardMaxSymbol: 1,
  },
  TFE: {
    unit: "%",
    purchaseStandardMin: 55,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 58,
    purchaseStandardMaxSymbol: 1,
  },
  CAO: {
    unit: "%",
    purchaseStandardMin: 8,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 11,
    purchaseStandardMaxSymbol: 1,
  },
  SIO2: {
    unit: "%",
    purchaseStandardMin: 4,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 6,
    purchaseStandardMaxSymbol: 1,
  },
  MGO: {
    unit: "%",
    purchaseStandardMin: 1.5,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 2.5,
    purchaseStandardMaxSymbol: 1,
  },
  S: {
    unit: "%",
    purchaseStandardMin: 0,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 0.05,
    purchaseStandardMaxSymbol: 1,
  },
  RDI: {
    unit: "%",
    purchaseStandardMin: 18,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 25,
    purchaseStandardMaxSymbol: 1,
  },
  P: {
    unit: "%",
    purchaseStandardMin: 0,
    purchaseStandardMinSymbol: 1,
    purchaseStandardMax: 0.12,
    purchaseStandardMaxSymbol: 1,
  },
};

const COMPONENT_ITEMS = [
  { code: "C", name: "碳含量" },
  { code: "SI", name: "硅含量" },
  { code: "MN", name: "锰含量" },
  { code: "P", name: "磷含量" },
  { code: "S", name: "硫含量" },
];

const INSPECT_TEAMS = [
  { label: "甲班", value: "TEAM_A" },
  { label: "乙班", value: "TEAM_B" },
  { label: "丙班", value: "TEAM_C" },
];

const INSPECTORS = ["张三", "李四", "王五", "赵六", "钱七"];

function createMockResponse(data = {}, message = "success") {
  return {
    code: "200",
    message,
    traceId: `mock-${Date.now()}`,
    possibleReason: null,
    suggestMeasure: null,
    data,
    success: true,
  };
}

function parseRequestBody(body) {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body;
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createRawMaterialProject(code, name, inspectionResult) {
  return {
    inspectionProjectCode: code,
    inspectionProjectName: name,
    inspectionResult,
    ...(RAW_MATERIAL_PROJECT_STANDARDS[code] || {}),
  };
}

function createIntermediateProductProject(code, name, inspectionResult) {
  return {
    inspectionProjectCode: code,
    inspectionProjectName: name,
    inspectionResult,
    ...(INTERMEDIATE_PRODUCT_PROJECT_STANDARDS[code] || {}),
  };
}

function createRawMaterialSample(code, name, projects = []) {
  return {
    smallSampleCode: code,
    smallSampleName: name,
    projectVOList: projects,
  };
}

function createIronProject(code, name, inspectionResult, unit = "%") {
  return {
    inspectionProjectCode: code,
    inspectionProjectName: name,
    inspectionResult,
    unit,
  };
}

function createIronDetailProject(code, name, inspectionResult, unit = "%") {
  return {
    id: `iron-project-${code}`,
    inspectionProjectCode: code,
    inspectionProjectName: name,
    unit,
    inspectionResult,
    inspectionAccount: "zhangsan",
    inspectionName: "张三",
    inspectionTime: "2026-05-22 09:30:00",
    purchaseStandardMax: 5,
    purchaseStandardMaxSymbol: 1,
    purchaseStandardMin: 0,
    purchaseStandardMinSymbol: 0,
    labelArtStandardMax: 5,
    labelArtStandardMaxSymbol: 1,
    labelArtStandardMin: 0,
    labelArtStandardMinSymbol: 0,
    innerMinValue: 0,
    innerMinSymbol: 0,
    innerMaxValue: 5,
    innerMaxSymbol: 1,
  };
}

function createByProductProject(code, name, inspectionResult, parentProjectName, unit = "") {
  return {
    id: `byproduct-project-${code}`,
    inspectionProjectCode: code,
    inspectionProjectName: name,
    parentProjectName,
    unit,
    inspectionResult,
    inspectionAccount: "zhangsan",
    inspectionName: "张三",
    inspectionTime: "2026-05-25 09:30:00",
    purchaseStandardMax: 3,
    purchaseStandardMaxSymbol: 1,
    purchaseStandardMin: 1,
    purchaseStandardMinSymbol: 1,
    labAlertStandardMax: 3,
    labAlertStandardMaxSymbol: 1,
    labAlertStandardMin: 1,
    labAlertStandardMinSymbol: 1,
    innerMinValue: 1,
    innerMinSymbol: 1,
    innerMaxValue: 3,
    innerMaxSymbol: 1,
  };
}

function createRawMaterialListRow({
  id,
  entrustmentCode,
  batchNo,
  entrustmentType = "0",
  materialCode,
  materialName,
  materialOwner = "PURCHASE",
  entrustSource = "0",
  sampleVOList = [],
  judgementResult = "1",
  inspectionGroup = "TEAM_A",
  inspectorName = "张三",
  reInspectionFlag = "0",
  inspectionTime = "2026-05-06 10:30:00",
  remark = "",
}) {
  return {
    id,
    entrustmentCode,
    batchNo,
    entrustmentType,
    materialType: MaterialTypeEnum.RAW_MATERIAL,
    materialCode,
    materialName,
    materialOwner,
    entrustSource,
    inspectionMaterialCode: materialCode,
    inspectionMaterialName: materialName,
    sampleNames: sampleVOList.map((s) => s.smallSampleName).filter(Boolean).join("、"),
    judgementResult,
    inspectionGroup,
    inspectorAccount: inspectorName,
    inspectorName,
    reInspectionFlag,
    inspectionTime,
    remark,
    sampleVOList,
  };
}

function createIntermediateProductRow({
  id,
  entrustmentCode,
  batchNo,
  entrustmentType = "0",
  materialCode,
  materialName,
  materialOwner = "SELF_PRODUCED",
  entrustSource = "3",
  sampleVOList = [],
  judgementResult = "1",
  inspectionGroup = "TEAM_A",
  inspectorName = "张三",
  reInspectionFlag = "0",
  inspectionTime = "2026-05-06 10:30:00",
  remark = "",
}) {
  return {
    id,
    entrustmentCode,
    batchNo,
    entrustmentType,
    materialType: MaterialTypeEnum.MIDDLE_PRODUCT,
    materialCode,
    materialName,
    materialOwner,
    entrustSource,
    inspectionMaterialCode: materialCode,
    inspectionMaterialName: materialName,
    sampleNames: sampleVOList.map((s) => s.smallSampleName).filter(Boolean).join("、"),
    judgementResult,
    inspectionGroup,
    inspectorAccount: inspectorName,
    inspectorName,
    reInspectionFlag,
    inspectionTime,
    remark,
    sampleVOList,
  };
}

function createInspectionResultRow({
  id,
  type,
  materialType,
  entrustmentCode,
  batchNo,
  entrustmentType = EntrustTypeEnum.ROUTINE,
  materialCode,
  materialName,
  materialOwner = "SELF_PRODUCED",
  entrustSource = EntrustSourceEnum.SELF_PRODUCED,
  sampleVOList = [],
  judgementResult = "1",
  inspectionGroup = "TEAM_A",
  inspectorName = "张三",
  reInspectionFlag = "0",
  inspectionTime = "2026-05-06 10:30:00",
  remark = "",
  heatTapNo,
  lineName,
  subProcessName,
  lineType,
  samplingType,
}) {
  return {
    id,
    type,
    entrustmentCode,
    batchNo,
    entrustmentType,
    materialType,
    materialCode,
    materialName,
    materialOwner,
    entrustSource,
    inspectionMaterialCode: materialCode,
    inspectionMaterialName: materialName,
    sampleNames: sampleVOList.map((s) => s.smallSampleName).filter(Boolean).join("、"),
    judgementResult,
    inspectionGroup,
    inspectorAccount: inspectorName,
    inspectorName,
    reInspectionFlag,
    inspectionTime,
    remark,
    sampleVOList,
    heatTapNo,
    lineName,
    subProcessName,
    lineType,
    samplingType,
    sampleCode: sampleVOList.map((s) => s.smallSampleCode).filter(Boolean).join("、"),
  };
}

function createIronSampleListRow({
  id,
  entrustmentCode,
  entrustmentType = EntrustTypeEnum.ROUTINE,
  materialOwner = "PRODUCTION",
  entrustSource = EntrustSourceEnum.SELF_PRODUCED,
  sampleVOList = [],
  judgementResult = "1",
  inspectionGroup = "TEAM_A",
  inspectorAccount = "zhangsan",
  inspectorName = "张三",
  reInspectionFlag = "0",
  inspectionTime = "2026-05-22 09:30:00",
  remark = "",
  heatTapNo,
  pourNo,
  lineCode,
  lineName,
  lineType,
  samplingPosition,
  entrustCount = 1,
}) {
  return {
    id,
    entrustmentCode,
    batchNo: "-",
    entrustmentType,
    materialType: MaterialTypeEnum.IRON_SAMPLE,
    materialOwner,
    materialCode: "IRON_SAMPLE",
    materialName: "铁样",
    inspectionMaterialCode: "IRON_SAMPLE_QC",
    inspectionMaterialName: "铁样质检样",
    entrustSource,
    sampleNames: sampleVOList.map((s) => s.smallSampleName).filter(Boolean).join("、"),
    judgementResult,
    inspectionGroup,
    inspectorAccount,
    inspectorName,
    reInspectionFlag,
    inspectionTime,
    remark,
    sampleVOList,
    heatTapNo,
    pourNo,
    lineCode,
    lineName,
    lineType,
    sampleCode: sampleVOList.map((s) => s.smallSampleCode).filter(Boolean).join("、"),
    samplingPosition,
    entrustCount,
  };
}

function buildComponentValues() {
  const result = {};
  COMPONENT_ITEMS.forEach((item) => {
    result[`component_${item.code}`] = (Math.random() * 10).toFixed(2) + "%";
  });
  return result;
}

function getOptionLabel(options, value) {
  const option = options.find((item) => item.value === value);
  return option ? option.label : value;
}

function buildSparePartBase(materialCode, materialName, index) {
  const id = index + 1;
  return {
    id: String(id),
    entrustCode: `WT-2026-${String(id).padStart(4, "0")}`,
    batchNo: `PC-2026-${String(id).padStart(4, "0")}`,
    entrustType: randomElement(EntrustTypeEnum.options).value,
    materialCode,
    materialName,
    inspectResult: randomElement(InspectResultEnum.options).value,
    inspectTeam: randomElement(INSPECT_TEAMS).value,
    inspector: randomElement(INSPECTORS),
    inspectTime: BASE_TIME.add(index, "hour").format("YYYY-MM-DD HH:mm:ss"),
    remark: index % 3 === 0 ? `备注信息${index}` : "",
    materialType: MaterialTypeEnum.SPARE_PARTS,
  };
}

function buildSteelSampleRow(index) {
  return {
    ...buildSparePartBase("", "钢样", index),
    materialType: MaterialTypeEnum.STEEL_SAMPLE,
    heatNumber: `L${randomInt(1000, 9999)}`,
    billetNo: `GP-${randomInt(10000, 99999)}`,
    furnaceLine: randomElement(FURNACE_LINE_OPTIONS).value,
    subProcess: randomElement(["转炉", "精炼", "连铸"]),
    sampleCode: `GY-${String(index + 1).padStart(4, "0")}`,
    productionLine: randomElement(PRODUCTION_LINE_OPTIONS).value,
    sampleType: randomElement(["例行", "抽查", "委托"]),
    castingNo: `J${randomInt(100, 999)}`,
    steelGrade: randomElement(STEEL_GRADE_OPTIONS).value,
    versionNo: `V${randomInt(1, 3)}.0`,
    component_1: `${(Math.random() * 2).toFixed(2)}%`,
    component_2: `${(Math.random() * 1).toFixed(2)}%`,
  };
}

function buildSteelMaterialRow(index) {
  return {
    ...buildSparePartBase("", "钢材", index),
    materialType: MaterialTypeEnum.STEEL_MATERIAL,
    batchNo: `GC-PC-${String(index + 1).padStart(4, "0")}`,
    steelCoilNo: `GX-${randomInt(10000, 99999)}`,
    productModel: randomElement(["热轧卷", "冷轧卷", "中厚板"]),
    productionLine: randomElement(PRODUCTION_LINE_OPTIONS).value,
    entrustQuantity: `${randomInt(1, 20)}件`,
    thickness: `${randomInt(2, 20)}mm`,
    samplePreparationCode: `ZY-${String(index + 1).padStart(4, "0")}`,
    sampleType: randomElement(["拉伸", "弯曲", "冲击"]),
    tensile: `${randomInt(350, 650)}MPa`,
    yieldPointType: randomElement(["上屈服", "下屈服"]),
    yieldStrength: `${randomInt(230, 420)}MPa`,
    elongationAfterBreak: `${randomInt(18, 35)}%`,
    gaugeLength: `${randomInt(50, 100)}mm`,
    steelGrade: randomElement(STEEL_GRADE_OPTIONS).value,
  };
}

const RAW_MATERIAL_REGULAR_ROW = {
  id: "raw-regular-001",
  entrustmentCode: "WT-RAW-REG-001",
  batchNo: "WHL1I1E123D00173Y01",
  entrustmentType: EntrustTypeEnum.ROUTINE,
  materialType: MaterialTypeEnum.RAW_MATERIAL,
  materialCode: "1062623",
  materialName: "PB粉",
  materialOwner: "PURCHASE",
  entrustSource: EntrustSourceEnum.INCOMING,
  inspectionMaterialCode: "XXXXXXXX",
  inspectionMaterialName: "质检物料名称",
  sampleNames: "样品A、样品B",
  judgementResult: "1",
  inspectionGroup: "TEAM_A",
  inspectorAccount: "zhangsan",
  inspectorName: "张三",
  reInspectionFlag: "1",
  inspectionTime: "2026-05-06 10:30:00",
  remark: "大宗原料常规委托详情测试数据",
  sampleVOList: [
    {
      smallSampleCode: "XDH123644001",
      smallSampleName: "样品A",
      projectVOList: [
        createRawMaterialProject("C", "碳含量", "1.00%"),
        createRawMaterialProject("SI", "硅含量", "2.00%"),
        createRawMaterialProject("MN", "锰含量", "0.50%"),
      ],
    },
    {
      smallSampleCode: "XDH123644002",
      smallSampleName: "样品B",
      projectVOList: [
        createRawMaterialProject("C", "碳含量", "0.95%"),
        createRawMaterialProject("SI", "硅含量", "1.90%"),
        createRawMaterialProject("MN", "锰含量", "0.48%"),
      ],
    },
  ],
};

const RAW_MATERIAL_TEMPORARY_ROW = {
  id: "raw-temp-001",
  entrustmentCode: "WHL1I1E123D00173Y01",
  batchNo: "WHL1I1E123D00173Y02",
  entrustmentType: EntrustTypeEnum.TEMPORARY,
  materialType: MaterialTypeEnum.RAW_MATERIAL,
  materialCode: "1062622",
  materialName: "麦克粉",
  materialOwner: "PURCHASE",
  entrustSource: EntrustSourceEnum.WAREHOUSED,
  inspectionMaterialCode: "XXXXXXXX",
  inspectionMaterialName: "质检物料名称",
  sampleNames: "样品C",
  judgementResult: "1",
  inspectionGroup: "TEAM_B",
  inspectorAccount: "lisi",
  inspectorName: "李四",
  reInspectionFlag: "0",
  inspectionTime: "2026-05-06 14:00:00",
  remark: "大宗原料临时委托详情测试数据",
  sampleVOList: [
    {
      smallSampleCode: "XDH123645001",
      smallSampleName: "样品C",
      projectVOList: [
        createRawMaterialProject("C", "碳含量", "0.80%"),
        createRawMaterialProject("SI", "硅含量", "1.50%"),
        createRawMaterialProject("MN", "锰含量", "0.40%"),
      ],
    },
  ],
};

const RAW_MATERIAL_DYNAMIC_ROWS = [
  createRawMaterialListRow({
    id: "raw-dynamic-001",
    entrustmentCode: "WT-RAW-DYN-001",
    batchNo: "RAW-BATCH-001",
    materialCode: "RM-001",
    materialName: "PB粉",
    sampleVOList: [
      createRawMaterialSample("SAMPLE-A-001", "样品A", [
        createRawMaterialProject("C", "碳含量", "1.00%"),
        createRawMaterialProject("SI", "硅含量", "2.00%"),
        createRawMaterialProject("MN", "锰含量", "0.50%"),
      ]),
      createRawMaterialSample("SAMPLE-B-001", "样品B", [
        createRawMaterialProject("C", "碳含量", "0.95%"),
        createRawMaterialProject("SI", "硅含量", "1.90%"),
      ]),
    ],
  }),
  createRawMaterialListRow({
    id: "raw-dynamic-002",
    entrustmentCode: "WT-RAW-DYN-002",
    batchNo: "RAW-BATCH-002",
    materialCode: "RM-002",
    materialName: "麦克粉",
    sampleVOList: [
      createRawMaterialSample("SAMPLE-A-002", "样品A", [
        createRawMaterialProject("C", "碳含量", "1.10%"),
        createRawMaterialProject("H2O", "水分", "3.20%"),
      ]),
      createRawMaterialSample("SAMPLE-C-001", "样品C", [
        createRawMaterialProject("GRANULARITY", "粒度", "86.50%"),
        createRawMaterialProject("ASH", "灰分", "8.20%"),
        createRawMaterialProject("S", "硫含量", "0.35%"),
      ]),
    ],
  }),
  createRawMaterialListRow({
    id: "raw-dynamic-003",
    entrustmentCode: "WT-RAW-DYN-003",
    batchNo: "RAW-BATCH-003",
    materialCode: "RM-003",
    materialName: "纽曼粉",
    sampleVOList: [
      createRawMaterialSample("SAMPLE-B-002", "样品B", [
        createRawMaterialProject("MN", "锰含量", "0.62%"),
        createRawMaterialProject("P", "磷含量", "0.08%"),
      ]),
      createRawMaterialSample("SAMPLE-D-001", "样品D", [
        createRawMaterialProject("H2O", "水分", "2.90%"),
      ]),
      createRawMaterialSample("SAMPLE-E-001", "样品E", [
        createRawMaterialProject("C", "碳含量", "0.88%"),
        createRawMaterialProject("VOLATILE", "挥发分", "12.40%"),
      ]),
    ],
  }),
  createRawMaterialListRow({
    id: "raw-dynamic-004",
    entrustmentCode: "WT-RAW-DYN-004",
    batchNo: "RAW-BATCH-004",
    materialCode: "RM-004",
    materialName: "焦煤",
    sampleVOList: [
      createRawMaterialSample("SAMPLE-F-001", "样品F", [
        createRawMaterialProject("ASH", "灰分", "9.10%"),
        createRawMaterialProject("S", "硫含量", "0.41%"),
        createRawMaterialProject("FIXED_C", "固定碳", "72.30%"),
      ]),
    ],
  }),
  createRawMaterialListRow({
    id: "raw-dynamic-005",
    entrustmentCode: "WT-RAW-DYN-005",
    batchNo: "RAW-BATCH-005",
    materialCode: "RM-005",
    materialName: "石灰石",
    sampleVOList: [
      createRawMaterialSample("SAMPLE-A-003", "样品A", [
        createRawMaterialProject("FE", "铁含量", "58.40%"),
        createRawMaterialProject("SIO2", "二氧化硅", "6.70%"),
      ]),
    ],
  }),
];

const RAW_MATERIAL_TEMPORARY_DETAIL = {
  baseInfo: {
    entrustCode: "WHL1I1E123D00173Y01",
    batchNo: "WHL1I1E123D00173Y02",
    materialCode: "XXXXXXXX",
    materialName: "大宗物料",
    entrustSource: "进厂/自产/上仓",
    entrustQuantity: "5",
    samplingPoint: "",
    reportTime: "2026-05-06 14:00:00",
  },
  entrustDetail: {
    fixedColumns: [
      { prop: "entrustCode", label: "委托编码" },
      { prop: "entrustUnit", label: "委托单位" },
      { prop: "entruster", label: "委托人" },
      { prop: "entrustType", label: "委托类型" },
      { prop: "sampleCode", label: "样品编码" },
      { prop: "judgeResult", label: "判定结果" },
    ],
    groups: [
      {
        label: "成分",
        children: [
          { prop: "itemB", label: "检验项目B" },
          { prop: "itemD", label: "检验项目D" },
          { prop: "itemE", label: "检验项目E" },
        ],
      },
      {
        label: "水分",
        children: [
          { prop: "itemF", label: "检验项目F" },
          { prop: "itemG", label: "检验项目G" },
        ],
      },
    ],
    tailColumns: [
      { prop: "issueTime", label: "委托下发时间" },
    ],
    rows: [
      {
        entrustCode: "123644",
        entrustUnit: "",
        entruster: "",
        entrustType: "临时样",
        sampleCode: "CY01230430001、xxx",
        judgeResult: "合格",
        itemB: "1",
        itemD: "2",
        itemE: "3",
        itemF: "2.5",
        itemG: "3",
        issueTime: "",
      },
    ],
  },
  sampleDetail: {
    columns: [
      { prop: "rowLabel", label: "检验项目" },
      { prop: "granularity", label: "粒度0-25mm" },
      { prop: "item2", label: "检验项目2" },
      { prop: "item3", label: "检验项目3" },
      { prop: "item4", label: "检验项目4" },
      { prop: "item5", label: "检验项目5" },
      { prop: "item6", label: "检验项目6" },
      { prop: "item7", label: "检验项目7" },
      { prop: "inspector", label: "检验人" },
      { prop: "inspectTeam", label: "检验班组" },
      { prop: "inspectTime", label: "检验时间" },
    ],
    rows: [
      {
        rowLabel: "单位",
        granularity: "",
        item2: "",
        item3: "",
        item4: "",
        item5: "",
        item6: "",
        item7: "",
        inspector: "",
        inspectTeam: "",
        inspectTime: "",
      },
      {
        rowLabel: "原始数据",
        granularity: "",
        item2: "",
        item3: "",
        item4: "",
        item5: "",
        item6: "",
        item7: "",
        inspector: "",
        inspectTeam: "",
        inspectTime: "",
      },
    ],
  },
};

const RAW_MATERIAL_REGULAR_DETAIL = {
  baseInfo: {
    batchNo: "WHL1I1E123D00173Y01",
    materialCode: "XXXXXXXX",
    materialName: "大宗物料",
    entrustSource: "进厂/自产/上仓",
    entrustQuantity: "3",
    samplingPoint: "",
    reportTime: "2026-05-06 10:30:00",
  },
  reportDetail: {
    fixedColumns: [
      { prop: "batchNo", label: "批次号" },
      { prop: "reportEntrustType", label: "报出委托类型" },
      { prop: "judgeResult", label: "判定结果" },
    ],
    groups: [
      {
        label: "成分",
        children: [
          { prop: "itemB", label: "检验项目B" },
          { prop: "itemD", label: "检验项目D" },
          { prop: "itemE", label: "检验项目E" },
        ],
      },
      {
        label: "粒级",
        children: [
          { prop: "itemF", label: "检验项目F" },
          { prop: "itemG", label: "检验项目G" },
        ],
      },
    ],
    rows: [
      { batchNo: "123644", reportEntrustType: "正样，再复样", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
      { batchNo: "123644", reportEntrustType: "复检样", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
    ],
    standardRow: { batchNo: "123644", reportEntrustType: "", judgeResult: "", itemB: "1<=x<=3", itemD: "1<=x<=3", itemE: "1<=x<=3", itemF: "1<=x<=3", itemG: "1<=x<=3" },
  },
  entrustDetail: {
    fixedColumns: [
      { prop: "entrustCode", label: "委托编码" },
      { prop: "entrustType", label: "委托类型" },
      { prop: "sampleCode", label: "样品编码" },
      { prop: "judgeResult", label: "判定结果" },
    ],
    groups: [
      {
        label: "检验项目",
        children: [
          { prop: "itemB", label: "检验项目B" },
          { prop: "itemD", label: "检验项目D" },
          { prop: "itemE", label: "检验项目E" },
          { prop: "itemF", label: "检验项目F" },
          { prop: "itemG", label: "检验项目G" },
        ],
      },
    ],
    rows: [
      { entrustCode: "CY01230430001", entrustType: "正样", sampleCode: "CY01230430001", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
      { entrustCode: "CY01230430002", entrustType: "复检样", sampleCode: "CY01230430002", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
      { entrustCode: "CY01230430003", entrustType: "再复样", sampleCode: "CY01230430003", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
    ],
    standardRow: { entrustCode: "", entrustType: "", sampleCode: "", judgeResult: "", itemB: "1<=x<=3", itemD: "1<=x<=3", itemE: "1<=x<=3", itemF: "1<=x<=3", itemG: "1<=x<=3" },
  },
  compareDetail: {
    fixedColumns: [
      { prop: "entrustCode", label: "委托编码" },
      { prop: "sampleType", label: "小样类型" },
      { prop: "sampleCode", label: "样品编码" },
      { prop: "judgeResult", label: "判定结果" },
    ],
    groups: [
      {
        label: "检验项目",
        children: [
          { prop: "itemB", label: "检验项目B" },
          { prop: "itemD", label: "检验项目D" },
          { prop: "itemE", label: "检验项目E" },
          { prop: "itemF", label: "检验项目F" },
          { prop: "itemG", label: "检验项目G" },
        ],
      },
    ],
    rows: [
      { entrustCode: "CY01230430001", sampleType: "正样", sampleCode: "CY01230430001", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
      { entrustCode: "CY01230430002", sampleType: "复检样", sampleCode: "CY01230430002", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
      { entrustCode: "CY01230430003", sampleType: "再复样", sampleCode: "CY01230430003", judgeResult: "合格", itemB: "1", itemD: "2", itemE: "3", itemF: "2.5", itemG: "3" },
    ],
    deviationRow: { entrustCode: "", sampleType: "偏差值", sampleCode: "", judgeResult: "", itemB: "0", itemD: "0", itemE: "0", itemF: "0.1", itemG: "0" },
  },
  sampleDetail: {
    columns: [
      { prop: "rowLabel", label: "检验项目" },
      { prop: "granularity", label: "粒度0-25mm" },
      { prop: "item2", label: "检验项目2" },
      { prop: "item3", label: "检验项目3" },
      { prop: "item4", label: "检验项目4" },
      { prop: "item5", label: "检验项目5" },
      { prop: "item6", label: "检验项目6" },
      { prop: "item7", label: "检验项目7" },
      { prop: "inspector", label: "检验人" },
      { prop: "inspectTeam", label: "检验班组" },
      { prop: "inspectTime", label: "检验时间" },
    ],
    rows: [
      { rowLabel: "单位", granularity: "%", item2: "%", item3: "%", item4: "%", item5: "%", item6: "%", item7: "%", inspector: "-", inspectTeam: "-", inspectTime: "-" },
      { rowLabel: "原始数据", granularity: "0.5", item2: "0.8", item3: "1.2", item4: "0.3", item5: "0.1", item6: "0.05", item7: "0.02", inspector: "张三", inspectTeam: "甲班", inspectTime: "2026-05-06 10:30" },
      { rowLabel: "一次复检原始数据", granularity: "0.5", item2: "0.8", item3: "1.2", item4: "0.3", item5: "0.1", item6: "0.05", item7: "0.02", inspector: "李四", inspectTeam: "甲班", inspectTime: "2026-05-06 11:00" },
      { rowLabel: "二次复检原始数据", granularity: "0.5", item2: "0.8", item3: "1.2", item4: "0.3", item5: "0.1", item6: "0.05", item7: "0.02", inspector: "王五", inspectTeam: "乙班", inspectTime: "2026-05-06 11:30" },
      { rowLabel: "审核通过数据", granularity: "0.5", item2: "0.8", item3: "1.2", item4: "0.3", item5: "0.1", item6: "0.05", item7: "0.02", inspector: "赵六", inspectTeam: "丙班", inspectTime: "2026-05-06 12:00" },
    ],
  },
};

const INTERMEDIATE_PRODUCT_DYNAMIC_ROWS = [
  createIntermediateProductRow({
    id: "mid-temp-001",
    entrustmentCode: "WT-MID-TEMP-001",
    batchNo: "MID-TEMP-BATCH-001",
    entrustmentType: EntrustTypeEnum.TEMPORARY,
    materialCode: "XXXXXXXX",
    materialName: "",
    materialOwner: "SELF_PRODUCED",
    entrustSource: EntrustSourceEnum.SELF_PRODUCED,
    judgementResult: "1",
    inspectionGroup: "TEAM_A",
    inspectorName: "",
    inspectionTime: "2026-05-06 14:00:00",
    sampleVOList: [
      createRawMaterialSample("CY01230430001、xxx", "临时样", [
        createIntermediateProductProject("B", "检验项目B", "1"),
        createIntermediateProductProject("D", "检验项目D", "2"),
        createIntermediateProductProject("E", "检验项目E", "3"),
        createIntermediateProductProject("F", "检验项目F", "2.5"),
        createIntermediateProductProject("G", "检验项目G", "3"),
      ]),
    ],
  }),
  createIntermediateProductRow({
    id: "mid-dynamic-001",
    entrustmentCode: "WT-MID-DYN-001",
    batchNo: "MID-BATCH-001",
    materialCode: "MID-001",
    materialName: "烧结矿",
    sampleVOList: [
      createRawMaterialSample("MID-SAMPLE-A-001", "中间样A", [
        createIntermediateProductProject("TFE", "全铁", "56.20%"),
        createIntermediateProductProject("CAO", "氧化钙", "9.80%"),
      ]),
      createRawMaterialSample("MID-SAMPLE-B-001", "中间样B", [
        createIntermediateProductProject("SIO2", "二氧化硅", "5.40%"),
        createIntermediateProductProject("MGO", "氧化镁", "2.10%"),
      ]),
    ],
  }),
  createIntermediateProductRow({
    id: "mid-dynamic-002",
    entrustmentCode: "WT-MID-DYN-002",
    batchNo: "MID-BATCH-002",
    materialCode: "MID-002",
    materialName: "球团矿",
    sampleVOList: [
      createRawMaterialSample("MID-SAMPLE-A-002", "中间样A", [
        createIntermediateProductProject("TFE", "全铁", "57.10%"),
        createIntermediateProductProject("S", "硫含量", "0.03%"),
      ]),
      createRawMaterialSample("MID-SAMPLE-C-001", "中间样C", [
        createIntermediateProductProject("RDI", "低温还原粉化率", "22.50%"),
      ]),
    ],
  }),
  createIntermediateProductRow({
    id: "mid-dynamic-003",
    entrustmentCode: "WT-MID-DYN-003",
    batchNo: "MID-BATCH-003",
    materialCode: "MID-003",
    materialName: "铁水",
    sampleVOList: [
      createRawMaterialSample("MID-SAMPLE-D-001", "中间样D", [
        createIntermediateProductProject("C", "碳含量", "4.50%"),
        createIntermediateProductProject("SI", "硅含量", "0.45%"),
        createIntermediateProductProject("P", "磷含量", "0.09%"),
      ]),
    ],
  }),
];

const AUXILIARY_ROWS = [
  createInspectionResultRow({
    id: "aux-regular-001",
    materialType: MaterialTypeEnum.AUXILIARY_MATERIAL,
    entrustmentCode: "WHL1I1E123D00173Y01",
    batchNo: "WHL1I1E123D00173Y01",
    entrustmentType: EntrustTypeEnum.ROUTINE,
    materialCode: "XXXXXXXX",
    materialName: "辅材耐材",
    entrustSource: EntrustSourceEnum.SELF_PRODUCED,
    sampleVOList: [
      createRawMaterialSample("CY01230430001、xxx", "正样", [
        createRawMaterialProject("B", "检验项目B", "1"),
        createRawMaterialProject("D", "检验项目D", "2"),
        createRawMaterialProject("E", "检验项目E", "3"),
        createRawMaterialProject("F", "检验项目F", "2.5"),
        createRawMaterialProject("G", "检验项目G", "3"),
      ]),
    ],
  }),
  createInspectionResultRow({
    id: "aux-temp-001",
    materialType: MaterialTypeEnum.AUXILIARY_MATERIAL,
    entrustmentCode: "WHL1I1E123D00173Y01",
    batchNo: "-",
    entrustmentType: EntrustTypeEnum.TEMPORARY,
    materialCode: "XXXXXXXX",
    materialName: "辅材耐材",
    entrustSource: EntrustSourceEnum.INCOMING,
    sampleVOList: [
      createRawMaterialSample("CY01230430001、xxx", "临时样", [
        createRawMaterialProject("B", "检验项目B", "1"),
        createRawMaterialProject("D", "检验项目D", "2"),
        createRawMaterialProject("E", "检验项目E", "3"),
        createRawMaterialProject("F", "检验项目F", "2.5"),
        createRawMaterialProject("G", "检验项目G", "3"),
      ]),
    ],
  }),
];

const BY_PRODUCT_ROWS = [
  createInspectionResultRow({
    id: "byproduct-regular-001",
    type: 1,
    materialType: MaterialTypeEnum.BY_PRODUCT,
    entrustmentCode: "WT-BY-20260525001",
    batchNo: "BY-BATCH-001",
    entrustmentType: EntrustTypeEnum.ROUTINE,
    materialCode: "BY_SLAG",
    materialName: "炉渣",
    materialOwner: "PRODUCTION",
    entrustSource: EntrustSourceEnum.SELF_PRODUCED,
    judgementResult: "1",
    inspectionGroup: "TEAM_A",
    inspectorName: "张三",
    inspectionTime: "2026-05-25 09:30:00",
    heatTapNo: "T2026052501",
    lineName: "1号炉",
    subProcessName: "转炉",
    lineType: "LINE_1",
    samplingType: "正样",
    remark: "副产品常规委托 mock 数据",
    sampleVOList: [
      createRawMaterialSample("BY-SAMPLE-001", "炉渣样", [
        createByProductProject("B", "检验项目B", "1", "成分"),
        createByProductProject("D", "检验项目D", "2", "成分"),
        createByProductProject("E", "检验项目E", "3", "成分"),
        createByProductProject("F", "检验项目F", "2.5", "水分"),
        createByProductProject("G", "检验项目G", "3", "水分"),
      ]),
    ],
  }),
  createInspectionResultRow({
    id: "byproduct-temp-001",
    type: 2,
    materialType: MaterialTypeEnum.BY_PRODUCT,
    entrustmentCode: "WT-BY-20260525002",
    batchNo: "BY-BATCH-002",
    entrustmentType: EntrustTypeEnum.TEMPORARY,
    materialCode: "BY_DUST",
    materialName: "除尘灰",
    materialOwner: "PRODUCTION",
    entrustSource: EntrustSourceEnum.IN_PROCESS,
    judgementResult: "0",
    inspectionGroup: "TEAM_B",
    inspectorName: "李四",
    inspectionTime: "2026-05-25 11:10:00",
    heatTapNo: "T2026052502",
    lineName: "2号炉",
    subProcessName: "除尘",
    lineType: "LINE_2",
    samplingType: "临时样",
    remark: "副产品临时委托 mock 数据",
    sampleVOList: [
      createRawMaterialSample("BY-SAMPLE-002", "除尘灰样", [
        createByProductProject("B", "检验项目B", "1", "成分"),
        createByProductProject("D", "检验项目D", "2", "成分"),
        createByProductProject("E", "检验项目E", "3", "成分"),
        createByProductProject("F", "检验项目F", "2.5", "水分"),
        createByProductProject("G", "检验项目G", "3", "水分"),
      ]),
    ],
  }),
];

function buildByProductDetailFromRow(row = {}) {
  const sampleVOList = Array.isArray(row.sampleVOList) ? row.sampleVOList : [];
  const inspectionTime = row.inspectionTime || "";
  const inspectorName = row.inspectorName || "";
  const inspectionGroup = row.inspectionGroup || "";
  const smallSampleCodes = sampleVOList.map((sample) => sample.smallSampleCode).filter(Boolean).join("、");
  const projectVOList = sampleVOList.flatMap((sample) => sample.projectVOList || []);
  const isTemporary = String(row.entrustmentType) === String(EntrustTypeEnum.TEMPORARY);
  const recordVersions = isTemporary ? [0] : [0, 1, 2, 3];

  return {
    batchNo: row.batchNo,
    entrustSource: row.entrustSource,
    materialCode: row.materialCode,
    materialName: row.materialName,
    samplingPosition: row.samplingPosition || "",
    entrustCount: row.entrustCount || 1,
    heatTapNo: row.heatTapNo || "",
    lineName: row.lineName || "",
    subProcessName: row.subProcessName || "",
    lineType: row.lineType || "",
    entrustVOList: [
      {
        id: `${row.id}-entrust-1`,
        entrustmentCode: row.entrustmentCode,
        entrustmentOrg: row.materialOwner,
        entrustmentPerson: inspectorName,
        sampleType: isTemporary
          ? SmallSampleTypeEnum.TEMPORARY_SAMPLE
          : SmallSampleTypeEnum.PRIMARY_SAMPLE,
        smallSampleCodes,
        rowCreate: inspectionTime,
        judgementResult: row.judgementResult,
        sampleVOList,
      },
    ],
    sampleRecordVOMap: {
      [row.entrustmentCode || "byProduct"]: recordVersions.map((inspectionResultVersion) => ({
        inspectionTime,
        inspectorName,
        inspectionGroup,
        inspectionResultVersion,
        auditApproveFlag: inspectionResultVersion === 3 ? "1" : "0",
        projectVOList,
      })),
    },
  };
}

const SPARE_ROWS = [
  createInspectionResultRow({
    id: "spare-regular-001",
    materialType: MaterialTypeEnum.SPARE_PARTS,
    entrustmentCode: "WHL1I1E123D00173Y01",
    batchNo: "WHL1I1E123D00173Y01",
    entrustmentType: EntrustTypeEnum.ROUTINE,
    materialCode: "XXXXXXXX",
    materialName: "备品备件",
    entrustSource: EntrustSourceEnum.SELF_PRODUCED,
    sampleVOList: [
      createRawMaterialSample("CY01230430001、xxx", "正样", [
        createRawMaterialProject("B", "检验项目B", "1"),
        createRawMaterialProject("D", "检验项目D", "2"),
        createRawMaterialProject("E", "检验项目E", "3"),
        createRawMaterialProject("F", "检验项目F", "2.5"),
        createRawMaterialProject("G", "检验项目G", "3"),
      ]),
    ],
  }),
  createInspectionResultRow({
    id: "spare-temp-001",
    materialType: MaterialTypeEnum.SPARE_PARTS,
    entrustmentCode: "WHL1I1E123D00173Y01",
    batchNo: "-",
    entrustmentType: EntrustTypeEnum.TEMPORARY,
    materialCode: "XXXXXXXX",
    materialName: "备品备件",
    entrustSource: EntrustSourceEnum.INCOMING,
    sampleVOList: [
      createRawMaterialSample("CY01230430001、xxx", "临时样", [
        createRawMaterialProject("B", "检验项目B", "1"),
        createRawMaterialProject("D", "检验项目D", "2"),
        createRawMaterialProject("E", "检验项目E", "3"),
        createRawMaterialProject("F", "检验项目F", "2.5"),
        createRawMaterialProject("G", "检验项目G", "3"),
      ]),
    ],
  }),
];

const IRON_SAMPLE_ROWS = [
  createIronSampleListRow({
    id: "iron-regular-001",
    entrustmentCode: "WT-IRON-20260522001",
    entrustmentType: EntrustTypeEnum.ROUTINE,
    entrustSource: EntrustSourceEnum.SELF_PRODUCED,
    materialOwner: "PRODUCTION",
    judgementResult: "1",
    inspectionGroup: "TEAM_A",
    inspectorAccount: "zhangsan",
    inspectorName: "张三",
    reInspectionFlag: "0",
    inspectionTime: "2026-05-22 09:30:00",
    heatTapNo: "T2026052201",
    pourNo: "G01",
    lineCode: "F1",
    lineName: "1号炉",
    lineType: "高炉",
    samplingPosition: "出铁口",
    entrustCount: 2,
    remark: "铁样常规委托 mock 数据",
    sampleVOList: [
      createRawMaterialSample("TY-20260522001", "正样", [
        createIronProject("C", "碳含量", "4.20"),
        createIronProject("SI", "硅含量", "0.45"),
        createIronProject("MN", "锰含量", "0.28"),
      ]),
      createRawMaterialSample("TY-20260522002", "复样", [
        createIronProject("P", "磷含量", "0.085"),
        createIronProject("S", "硫含量", "0.032"),
      ]),
    ],
  }),
  createIronSampleListRow({
    id: "iron-temp-001",
    entrustmentCode: "WT-IRON-20260522002",
    entrustmentType: EntrustTypeEnum.TEMPORARY,
    entrustSource: EntrustSourceEnum.IN_PROCESS,
    materialOwner: "PRODUCTION",
    judgementResult: "0",
    inspectionGroup: "TEAM_B",
    inspectorAccount: "lisi",
    inspectorName: "李四",
    reInspectionFlag: "1",
    inspectionTime: "2026-05-22 11:10:00",
    heatTapNo: "T2026052202",
    pourNo: "G02",
    lineCode: "F2",
    lineName: "2号炉",
    lineType: "高炉",
    samplingPosition: "铁水罐",
    entrustCount: 1,
    remark: "铁样临时委托 mock 数据",
    sampleVOList: [
      createRawMaterialSample("TY-20260522003", "临时样", [
        createIronProject("C", "碳含量", "4.80"),
        createIronProject("SI", "硅含量", "0.82"),
        createIronProject("S", "硫含量", "0.061"),
      ]),
    ],
  }),
];

function buildIronDetailFromRow(row = {}) {
  const sampleVOList = Array.isArray(row.sampleVOList) ? row.sampleVOList : [];
  const inspectionTime = row.inspectionTime || "";
  const projectVOList = sampleVOList.flatMap((sample) => sample.projectVOList || []);
  const detailProjects = projectVOList.map((project) =>
    createIronDetailProject(
      project.inspectionProjectCode,
      project.inspectionProjectName,
      project.inspectionResult,
      project.unit || "%"
    )
  );
  const entrustmentType = row.entrustmentType || EntrustTypeEnum.ROUTINE;
  const sampleTypes = String(entrustmentType) === String(EntrustTypeEnum.TEMPORARY)
    ? [SmallSampleTypeEnum.TEMPORARY_SAMPLE]
    : [SmallSampleTypeEnum.PRIMARY_SAMPLE, SmallSampleTypeEnum.DUPLICATE_SAMPLE];

  return {
    heatTapNo: row.heatTapNo || "",
    pourNo: row.pourNo || "",
    lineType: row.lineType || row.lineName || "",
    entrustSource: row.entrustSource,
    samplingPosition: row.samplingPosition || "",
    entrustCount: row.entrustCount || sampleTypes.length,
    entrustVOList: sampleTypes.map((sampleType, index) => ({
      id: `${row.id}-entrust-${index + 1}`,
      entrustedCode: row.entrustmentCode || "",
      entrustedOrg: row.materialOwner || "PRODUCTION",
      entruster: row.inspectorName || "",
      entrustSource: row.entrustSource,
      entrustedType: entrustmentType,
      samplingType: sampleType,
      sampleCode: sampleVOList[index]?.smallSampleCode || sampleVOList[0]?.smallSampleCode || "",
      sampleName: sampleVOList[index]?.smallSampleName || sampleVOList[0]?.smallSampleName || "",
      entrustedTime: inspectionTime,
      samplingPosition: row.samplingPosition || "",
      heatTapNo: row.heatTapNo || "",
      pourNo: row.pourNo || "",
      lineType: row.lineType || row.lineName || "",
      projectVOList: detailProjects,
    })),
    sampleRecordVOMap: {
      [row.entrustmentCode || "ironSample"]: [0, 1, 2].map((inspectionResultVersion) => ({
        inspectionTime,
        inspectorName: row.inspectorName || "",
        inspectionGroup: row.inspectionGroup || "",
        inspectionResultVersion,
        projectVOList: detailProjects,
      })),
    },
  };
}

const ROW_STORE = [];
ROW_STORE.push(...RAW_MATERIAL_DYNAMIC_ROWS.map((row) => ({ ...row })));
ROW_STORE.push(...INTERMEDIATE_PRODUCT_DYNAMIC_ROWS.map((row) => ({ ...row })));
ROW_STORE.push(...BY_PRODUCT_ROWS.map((row) => ({ ...row })));
ROW_STORE.push(...AUXILIARY_ROWS.map((row) => ({ ...row })));
ROW_STORE.push(...SPARE_ROWS.map((row) => ({ ...row })));
ROW_STORE.push(...IRON_SAMPLE_ROWS.map((row) => ({ ...row })));
ROW_STORE.push({ ...RAW_MATERIAL_REGULAR_ROW });
ROW_STORE.push({ ...RAW_MATERIAL_TEMPORARY_ROW });

for (let i = 1; i < 50; i++) {
  const materialType = randomElement([
    MaterialTypeEnum.STEEL_SAMPLE,
    MaterialTypeEnum.STEEL_MATERIAL,
  ]);
  let row;
  if (materialType === MaterialTypeEnum.STEEL_SAMPLE) {
    row = buildSteelSampleRow(i);
  } else {
    row = buildSteelMaterialRow(i);
  }
  const componentValues = buildComponentValues();
  ROW_STORE.push({ ...row, ...componentValues });
}

for (let i = 50; i < 65; i++) {
  const spareRows = [
    buildSteelSampleRow(i),
    buildSteelMaterialRow(i),
  ];
  spareRows.forEach((row) => {
    ROW_STORE.push({ ...row, ...buildComponentValues() });
  });
}

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value ?? "").includes(String(keyword));
}

function matchesSelected(value, selected) {
  if (!Array.isArray(selected) || !selected.length) return true;
  return selected.includes(value);
}

function matchesMaterialName(row, materialName) {
  if (!materialName) return true;
  return includesText(row.materialName, materialName);
}

function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

function buildBulkDetailFromRow(row = {}) {
  const sampleVOList = Array.isArray(row.sampleVOList) ? row.sampleVOList : [];
  const firstSampleProjects = sampleVOList[0]?.projectVOList || [];
  const smallSampleCodes = sampleVOList.map((sample) => sample.smallSampleCode).filter(Boolean).join("、");
  const inspectionTime = row.inspectionTime || row.inspectTime || "";
  const inspectorName = row.inspectorName || row.inspector || "";
  const inspectionGroup = row.inspectionGroup || row.inspectTeam || "";
  const judgementResult = row.judgementResult || row.inspectResult || "";
  const entrustmentCode = row.entrustmentCode || row.entrustCode || "";
  const entrustmentType = row.entrustmentType || row.entrustType || "";
  const isTemporary = String(entrustmentType) === String(EntrustTypeEnum.TEMPORARY);
  const sampleTypes = isTemporary
    ? [SmallSampleTypeEnum.TEMPORARY_SAMPLE]
    : [
        SmallSampleTypeEnum.PRIMARY_SAMPLE,
        SmallSampleTypeEnum.DUPLICATE_SAMPLE,
        SmallSampleTypeEnum.RE_SAMPLE,
      ];

  return {
    batchNo: row.batchNo,
    entrustSource: row.entrustSource,
    materialCode: row.materialCode,
    materialName: row.materialName,
    samplingPosition: row.samplingPosition || "",
    entrustCount: row.entrustQuantity || "",
    reportTime: inspectionTime,
    reportInfo: {
      id: row.id,
      batchNo: row.batchNo,
      entrustmentCode,
      entrustmentOrg: row.materialOwner,
      entrustmentPerson: inspectorName,
      sampleType: entrustmentType,
      smallSampleCodes,
      rowCreate: inspectionTime,
      judgementResult,
      sampleVOList,
    },
    sampleResultList: sampleVOList.map((sample) => ({
      id: sample.id || sample.smallSampleCode,
      smallSampleCode: sample.smallSampleCode,
      smallSampleName: sample.smallSampleName,
      judgementResult,
      projectVOList: sample.projectVOList || [],
    })),
    entrustVOList: sampleTypes.map((sampleType, index) => ({
        id: `${row.id}-entrust-${index}`,
        batchNo: row.batchNo,
        entrustmentCode,
        entrustmentOrg: row.materialOwner,
        entrustmentPerson: inspectorName,
        sampleType,
        smallSampleCodes,
        rowCreate: inspectionTime,
        judgementResult,
        sampleVOList,
      })),
    sampleRecordVOMap: {
      [entrustmentCode]: [0, 1, 2, 3].map((inspectionResultVersion) => ({
        inspectionTime,
        inspectorName,
        inspectionGroup,
        inspectionResultVersion,
        projectVOList: firstSampleProjects,
      })),
    },
  };
}

function filterRows(payload = {}) {
  return ROW_STORE.filter((row) => {
    if (payload.materialType && row.materialType !== payload.materialType) return false;

    if (!includesText(row.entrustCode, payload.entrustCode)) return false;
    if (!includesText(row.entrustmentCode, payload.entrustmentCode)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    if (!matchesMaterialName(row, payload.materialName)) return false;
    if (payload.materialOwner && row.materialOwner !== payload.materialOwner) return false;

    if (payload.judgementResult && row.judgementResult !== payload.judgementResult) return false;
    if (payload.inspectResult && row.inspectResult !== payload.inspectResult) return false;

    if (!includesText(row.sampleName, payload.sampleName)) return false;
    if (!includesText(row.sampleNames, payload.sampleNames)) return false;
    if (!includesText(row.heatNumber, payload.heatNumber)) return false;
    if (!includesText(row.heatTapNo, payload.heatTapNo)) return false;
    if (!includesText(row.tankNo, payload.tankNo)) return false;
    if (!includesText(row.pourNo, payload.pourNo)) return false;
    if (!includesText(row.sampleCode, payload.sampleCode)) return false;
    if (!includesText(row.billetNo, payload.billetNo)) return false;
    if (!includesText(row.castingNo, payload.castingNo)) return false;
    if (!includesText(row.steelCoilNo, payload.steelCoilNo)) return false;
    if (!includesText(row.samplePreparationCode, payload.samplePreparationCode)) return false;
    if (!matchesSelected(row.furnaceLine, payload.furnaceLine)) return false;
    if (!includesText(row.lineCode, payload.lineCode)) return false;
    if (!matchesSelected(row.steelGrade, payload.steelGrade)) return false;
    if (!matchesSelected(row.entrustType, payload.entrustType)) return false;
    if (payload.productionLine && row.productionLine !== payload.productionLine) return false;

    if (payload.inspectionTimeStart) {
      const rowDate = dayjs(row.inspectionTime || row.inspectTime).format("YYYY-MM-DD");
      if (rowDate < payload.inspectionTimeStart) return false;
    }
    if (payload.inspectionTimeEnd) {
      const rowDate = dayjs(row.inspectionTime || row.inspectTime).format("YYYY-MM-DD");
      if (rowDate > payload.inspectionTimeEnd) return false;
    }
    if (payload.inspectDateStart) {
      const rowDate = dayjs(row.inspectTime).format("YYYY-MM-DD");
      if (rowDate < payload.inspectDateStart) return false;
    }
    if (payload.inspectDateEnd) {
      const rowDate = dayjs(row.inspectTime).format("YYYY-MM-DD");
      if (rowDate > payload.inspectDateEnd) return false;
    }
    return true;
  });
}

function filterInspectionResultRows(payload = {}) {
  return ROW_STORE.filter((row) => {
    if (!includesText(row.entrustmentCode || row.entrustCode, payload.entrustmentCode || payload.entrustCode)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    if (!matchesMaterialName(row, payload.materialName)) return false;
    if (payload.materialOwner && row.materialOwner !== payload.materialOwner) return false;
    if ((payload.judgementResult || payload.inspectResult) && (row.judgementResult || row.inspectResult) !== (payload.judgementResult || payload.inspectResult)) return false;
    if (!includesText(row.sampleNames, payload.sampleName)) return false;
    if (!includesText(row.heatTapNo || row.heatNumber, payload.heatTapNo || payload.heatNumber)) return false;
    if (!includesText(row.pourNo || row.tankNo, payload.pourNo || payload.tankNo)) return false;
    if (!includesText(row.sampleCode, payload.sampleCode)) return false;
    if (!includesText(row.lineCode || row.furnaceLine || row.productionLine, payload.lineCode || payload.furnaceLine || payload.productionLine)) return false;
    if (!includesText(row.lineName || row.furnaceLine || row.productionLine, payload.lineName)) return false;

    if (payload.inspectionTimeStart) {
      const rowDate = dayjs(row.inspectionTime).format("YYYY-MM-DD");
      if (rowDate < payload.inspectionTimeStart) return false;
    }
    if (payload.inspectionTimeEnd) {
      const rowDate = dayjs(row.inspectionTime).format("YYYY-MM-DD");
      if (rowDate > payload.inspectionTimeEnd) return false;
    }
    return true;
  });
}

function filterStandardInspectionResultRows(payload = {}) {
  return ROW_STORE.filter((row) => {
    if (!includesText(row.entrustmentCode, payload.entrustmentCode)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    if (!matchesMaterialName(row, payload.materialName)) return false;
    if (payload.materialOwner && row.materialOwner !== payload.materialOwner) return false;
    if (payload.judgementResult && row.judgementResult !== payload.judgementResult) return false;
    if (!includesText(row.sampleNames, payload.sampleName)) return false;
    if (!includesText(row.heatTapNo, payload.heatTapNo)) return false;
    if (!includesText(row.pourNo, payload.pourNo)) return false;
    if (!includesText(row.sampleCode, payload.sampleCode)) return false;
    if (!includesText(row.lineCode, payload.lineCode)) return false;
    if (!includesText(row.lineName, payload.lineName)) return false;
    if (!includesText(row.lineType, payload.lineType)) return false;

    if (payload.inspectionTimeStart) {
      const rowDate = dayjs(row.inspectionTime).format("YYYY-MM-DD");
      if (rowDate < payload.inspectionTimeStart) return false;
    }
    if (payload.inspectionTimeEnd) {
      const rowDate = dayjs(row.inspectionTime).format("YYYY-MM-DD");
      if (rowDate > payload.inspectionTimeEnd) return false;
    }
    return true;
  });
}

function filterIronSampleRows(payload = {}) {
  return ROW_STORE.filter((row) => {
    if (!includesText(row.entrustmentCode, payload.entrustmentCode)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    if (!matchesMaterialName(row, payload.materialName)) return false;
    if (payload.materialOwner && row.materialOwner !== payload.materialOwner) return false;
    if (payload.judgementResult && row.judgementResult !== payload.judgementResult) return false;
    if (!includesText(row.sampleNames, payload.sampleName)) return false;
    if (!includesText(row.heatTapNo, payload.heatTapNo)) return false;
    if (!includesText(row.pourNo, payload.pourNo)) return false;
    if (!includesText(row.sampleCode, payload.sampleCode)) return false;
    if (!includesText(row.lineCode, payload.lineCode)) return false;
    if (!includesText(row.lineName, payload.lineName)) return false;

    if (payload.inspectionTimeStart) {
      const rowDate = dayjs(row.inspectionTime).format("YYYY-MM-DD");
      if (rowDate < payload.inspectionTimeStart) return false;
    }
    if (payload.inspectionTimeEnd) {
      const rowDate = dayjs(row.inspectionTime).format("YYYY-MM-DD");
      if (rowDate > payload.inspectionTimeEnd) return false;
    }
    return true;
  });
}

const mock = [
  {
    url: "/mocks/web/inspectionResult/tree",
    method: "get",
    response: () => createMockResponse(cloneJson(INSPECTION_RESULT_TREE_DATA)),
  },
  {
    url: "/mocks/web/inspectionResult/bulk/pageList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterStandardInspectionResultRows(payload).filter(
        (row) => row.materialType === MaterialTypeEnum.RAW_MATERIAL
      );
      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/inspectionResult/intermediate/pageList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterStandardInspectionResultRows(payload).filter(
        (row) => row.materialType === MaterialTypeEnum.MIDDLE_PRODUCT
      );
      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/inspectionResult/auxiliary/pageList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterStandardInspectionResultRows(payload).filter(
        (row) => row.materialType === MaterialTypeEnum.AUXILIARY_MATERIAL
      );
      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/inspectionResult/spare/pageList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterStandardInspectionResultRows(payload).filter(
        (row) => row.materialType === MaterialTypeEnum.SPARE_PARTS
      );
      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/inspectionResult/byproduct/pageList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterStandardInspectionResultRows(payload).filter(
        (row) => row.materialType === MaterialTypeEnum.BY_PRODUCT
      );
      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/inspectionResult/iron/pageList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterIronSampleRows(payload).filter(
        (row) => row.materialType === MaterialTypeEnum.IRON_SAMPLE
      );
      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/inspectionResult/bulk/detail",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = ROW_STORE.find((item) => String(item.id) === String(reqBody.id));
      if (!row) {
        return createMockResponse(null, "记录不存在");
      }
      return createMockResponse(buildBulkDetailFromRow(row));
    },
  },
  {
    url: "/mocks/web/inspectionResult/intermediate/detail",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = ROW_STORE.find(
        (item) =>
          String(item.id) === String(reqBody.id) &&
          item.materialType === MaterialTypeEnum.MIDDLE_PRODUCT
      );
      if (!row) {
        return createMockResponse(null, "记录不存在");
      }
      return createMockResponse(buildBulkDetailFromRow(row));
    },
  },
  {
    url: "/mocks/web/inspectionResult/auxiliary/detail",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = ROW_STORE.find(
        (item) =>
          String(item.id) === String(reqBody.id) &&
          item.materialType === MaterialTypeEnum.AUXILIARY_MATERIAL
      );
      if (!row) {
        return createMockResponse(null, "记录不存在");
      }
      return createMockResponse(buildBulkDetailFromRow(row));
    },
  },
  {
    url: "/mocks/web/inspectionResult/spare/detail",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = ROW_STORE.find(
        (item) =>
          String(item.id) === String(reqBody.id) &&
          item.materialType === MaterialTypeEnum.SPARE_PARTS
      );
      if (!row) {
        return createMockResponse(null, "记录不存在");
      }
      return createMockResponse(buildBulkDetailFromRow(row));
    },
  },
  {
    url: "/mocks/web/inspectionResult/byproduct/detail",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = ROW_STORE.find(
        (item) =>
          String(item.id) === String(reqBody.id) &&
          String(item.type) === String(reqBody.type) &&
          item.materialType === MaterialTypeEnum.BY_PRODUCT
      );
      if (!row) {
        return createMockResponse(null, "记录不存在");
      }
      return createMockResponse(buildByProductDetailFromRow(row));
    },
  },
  {
    url: "/mocks/web/inspectionResult/iron/detail",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = ROW_STORE.find(
        (item) =>
          String(item.id) === String(reqBody.id) &&
          item.materialType === MaterialTypeEnum.IRON_SAMPLE
      );
      if (!row) {
        return createMockResponse(null, "记录不存在");
      }
      return createMockResponse(buildIronDetailFromRow(row));
    },
  },
  {
    url: "/mocks/web/inspectionResult/comprehensiveQuery/tree",
    method: "get",
    response: () => createMockResponse(cloneJson(INSPECTION_RESULT_TREE_DATA)),
  },
  {
    url: "/mocks/web/inspectionResult/comprehensiveQuery/materialOptions",
    method: "get",
    response: ({ url }) => {
      const params = new URLSearchParams(url.split("?")[1] || "");
      const keyword = params.get("keyword") || "";
      const filtered = MATERIAL_OPTIONS.filter((item) =>
        keyword ? item.label.includes(keyword) : true
      );
      return createMockResponse(filtered);
    },
  },
  {
    url: "/mocks/web/inspectionResult/comprehensiveQuery/materialOwnerOptions",
    method: "get",
    response: () => createMockResponse(cloneJson(MATERIAL_OWNER_OPTIONS)),
  },
  {
    url: "/mocks/web/inspectionResult/comprehensiveQuery/productionLineOptions",
    method: "get",
    response: () => createMockResponse(cloneJson(PRODUCTION_LINE_OPTIONS)),
  },
  {
    url: "/mocks/web/inspectionResult/comprehensiveQuery/getList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterRows(payload);
      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: /\/mocks\/web\/inspectionResult\/comprehensiveQuery\/detail\/([^/?]+)(?:\?.*)?$/,
    method: "get",
    response: ({ url }) => {
      const match = String(url).match(/detail\/([^/?]+)(?:\?.*)?$/);
      const id = match?.[1];
      const row = ROW_STORE.find((r) => String(r.id) === String(id));
      if (!row) {
        return createMockResponse(null, "记录不存在");
      }
      if (row.materialType === MaterialTypeEnum.RAW_MATERIAL && row.entrustType === "常规委托") {
        return createMockResponse(RAW_MATERIAL_REGULAR_DETAIL);
      }
      if (row.materialType === MaterialTypeEnum.RAW_MATERIAL && row.entrustType === "临时委托") {
        return createMockResponse(RAW_MATERIAL_TEMPORARY_DETAIL);
      }
      const componentList = COMPONENT_ITEMS.map((item) => ({
        itemName: item.name,
        value: row[`component_${item.code}`] || "-",
      }));
      const historyList = [
        {
          operateTime: row.inspectTime,
          operator: row.inspector,
          result: row.inspectResult,
          remark: row.remark || "",
        },
      ];
      return createMockResponse({
        baseInfo: cloneJson(row),
        componentList,
        historyList,
        attachmentList: [],
      });
    },
  },
  {
    url: "/mocks/web/inspectionResult/comprehensiveQuery/export",
    method: "post",
    response: () => createMockResponse(true, "导出成功"),
  },
];

export default withMockDelay(mock);
