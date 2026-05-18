import dayjs from "dayjs";
import { withMockDelay } from "./delay";
import {
  MaterialTypeEnum,
  InspectResultEnum,
  MATERIAL_TREE_SEED,
  cloneMaterialTree,
} from "../constants/comprehensiveQuery.js";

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

function buildComponentValues() {
  const result = {};
  COMPONENT_ITEMS.forEach((item) => {
    result[`component_${item.code}`] = (Math.random() * 10).toFixed(2) + "%";
  });
  return result;
}

function buildRow(materialType, index) {
  const id = index + 1;
  const base = {
    id: String(id),
    entrustCode: `WT-2026-${String(id).padStart(4, "0")}`,
    batchNo: `PC-2026-${String(id).padStart(4, "0")}`,
    entrustType: randomElement(["内部委托", "外部委托"]),
    materialOwner: randomElement(MATERIAL_OWNER_OPTIONS).value,
    materialName: randomElement(MATERIAL_OPTIONS).label,
    entrustSource: randomElement(["来料检验", "过程检验", "出厂检验"]),
    inspectResult: randomElement(InspectResultEnum.options).value,
    inspectTeam: randomElement(INSPECT_TEAMS).value,
    inspector: randomElement(INSPECTORS),
    recheckFlag: randomElement(["YES", "NO"]),
    inspectTime: BASE_TIME.add(index, "hour").format("YYYY-MM-DD HH:mm:ss"),
    remark: index % 3 === 0 ? `备注信息${index}` : "",
    materialType,
  };

  if (materialType === MaterialTypeEnum.RAW_MATERIAL) {
    return {
      ...base,
      sampleName: `样品${index}`,
    };
  }

  return {
    ...base,
    heatNumber: `H${randomInt(1000, 9999)}`,
    furnaceLine: `F${randomInt(1, 3)}`,
    subProcess: randomElement(["预处理", "主工序", "后处理"]),
    productionLine: randomElement(PRODUCTION_LINE_OPTIONS).value,
    sampleType: randomElement(["例行", "抽查", "委托"]),
  };
}

const ROW_STORE = [];
for (let i = 0; i < 50; i++) {
  const materialType = randomElement([
    MaterialTypeEnum.RAW_MATERIAL,
    MaterialTypeEnum.MIDDLE_PRODUCT,
    MaterialTypeEnum.BY_PRODUCT,
    MaterialTypeEnum.AUXILIARY_MATERIAL,
  ]);
  const row = buildRow(materialType, i);
  const componentValues = buildComponentValues();
  ROW_STORE.push({ ...row, ...componentValues });
}

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value ?? "").includes(String(keyword));
}

function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

function filterRows(payload = {}) {
  return ROW_STORE.filter((row) => {
    if (payload.materialType && row.materialType !== payload.materialType) return false;
    if (!includesText(row.entrustCode, payload.entrustCode)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    if (!includesText(row.materialName, payload.materialName)) return false;
    if (payload.materialOwner && row.materialOwner !== payload.materialOwner) return false;
    if (payload.inspectResult && row.inspectResult !== payload.inspectResult) return false;
    if (!includesText(row.sampleName, payload.sampleName)) return false;
    if (!includesText(row.heatNumber, payload.heatNumber)) return false;
    if (payload.productionLine && row.productionLine !== payload.productionLine) return false;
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

const mock = [
  {
    url: "/mocks/web/inspectionResult/comprehensiveQuery/tree",
    method: "get",
    response: () => createMockResponse(cloneMaterialTree(MATERIAL_TREE_SEED)),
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