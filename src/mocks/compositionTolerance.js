// 成分允许偏差 mock
import dayjs from "dayjs";
import { withMockDelay } from "./delay";
import {
  ComparisonMethodEnum,
  TREE_ROOT_CODE,
  cloneMaterialTree,
  flattenMaterialTreeOptions,
} from "../constants/compositionTolerance.js";

const BASE_TIME = dayjs("2026-05-06T08:00:00");

const MATERIAL_TREE_DATA = [
  {
    id: "800000000000000000",
    name: "自定义物料",
    code: "ZJ-01",
    level: 0,
    parentId: "0",
    materials: [
      {
        id: "100000000144071",
        name: "260323测试大类",
        code: "2",
        level: 1,
        parentId: "800000000000000000",
        materials: [
          {
            id: "100000000144072",
            name: "260323测试中类",
            code: "2001",
            level: 2,
            parentId: "100000000144071",
            materials: [
              {
                id: "100000000144073",
                name: "260328测试叶类",
                code: "2001001",
                level: 3,
                parentId: "100000000144072",
                materials: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "800000000000000001",
    name: "原料中心",
    code: "ZJ-02",
    level: 0,
    parentId: "0",
    materials: [
      {
        id: "100000000144081",
        name: "烧结矿",
        code: "SINTER",
        level: 1,
        parentId: "800000000000000001",
        materials: [],
      },
      {
        id: "100000000144082",
        name: "球团矿",
        code: "PELLET",
        level: 1,
        parentId: "800000000000000001",
        materials: [],
      },
    ],
  },
];

const MATERIAL_OPTIONS = flattenMaterialTreeOptions(MATERIAL_TREE_DATA);
const MATERIAL_NODE_LIST = MATERIAL_OPTIONS.map((item) => ({
  code: item.value,
  label: item.label,
}));

const LAB_OPTIONS = [
  { code: "LAB_1", name: "实验室1" },
  { code: "LAB_2", name: "实验室2" },
  { code: "LAB_3", name: "实验室3" },
  { code: "LAB_4", name: "实验室4" },
];

const INSPECTION_OPTIONS = [
  { projectCode: "C", projectName: "碳含量", type: 1, demoName: "碳检测" },
  { projectCode: "SI", projectName: "硅含量", type: 1, demoName: "硅检测" },
  { projectCode: "MN", projectName: "锰含量", type: 1, demoName: "锰检测" },
  { projectCode: "P", projectName: "磷含量", type: 1, demoName: "磷检测" },
  { projectCode: "S", projectName: "硫含量", type: 1, demoName: "硫检测" },
];

const EQUIPMENT_OPTIONS = [
  {
    id: "100000000000144006",
    equipmentTreeId: "100000000000144002",
    equipmentTreeCode: "1081001001",
    truthEquipment: "1#8860直读光谱仪",
    status: "0",
    deviceId: "10000030",
    equipmentCode: "zl_1g_8860_dgy_1",
    equipmentName: "P800_2锅炉理化室_8860直读光谱仪_1",
  },
  {
    id: "100000000000144007",
    equipmentTreeId: "100000000000144002",
    equipmentTreeCode: "1081001001",
    truthEquipment: "3#8860直读光谱仪",
    status: "0",
    deviceId: "10000029",
    equipmentCode: "zl_1g_8860_dgy_3",
    equipmentName: "P800_2锅炉理化室_8860直读光谱仪_3",
  },
  {
    id: "100000000000144008",
    equipmentTreeId: "100000000000144002",
    equipmentTreeCode: "1081001001",
    truthEquipment: "2#8860直读光谱仪",
    status: "0",
    deviceId: "10000031",
    equipmentCode: "zl_1g_8860_dgy_2",
    equipmentName: "P800_2锅炉理化室_8860直读光谱仪_2",
  },
];

const PROJECT_ITEM_OPTIONS = [
  { code: "C", name: "C" },
  { code: "SI", name: "SI" },
  { code: "MN", name: "Mn" },
  { code: "P", name: "P" },
  { code: "S", name: "S" },
];

const DETAIL_ROW_SEEDS = [
  { minValue: "0.000", maxValue: "0.010", tolerance: "±0.005" },
  { minValue: "0.010", maxValue: "0.020", tolerance: "±0.010" },
  { minValue: "0.020", maxValue: "0.030", tolerance: "+0.010/-0.020" },
  { minValue: "0.030", maxValue: "0.040", tolerance: "+0.020/-0.010" },
];

const ROW_VARIANTS = [
  {
    comparisonMethod: ComparisonMethodEnum.LABORATORY_IN,
    testEquipment: "设备1、设备2",
    comparisonLab: "-",
    remark: "0.05",
    rowUpdateName: "张三",
  },
  {
    comparisonMethod: ComparisonMethodEnum.LABORATORY_OUT,
    testEquipment: "-",
    comparisonLab: "实验室1、实验室2",
    remark: "±0.01",
    rowUpdateName: "李四",
  },
  {
    comparisonMethod: ComparisonMethodEnum.LABORATORY_IN,
    testEquipment: "设备3、设备4",
    comparisonLab: "-",
    remark: "0.03",
    rowUpdateName: "王五",
  },
  {
    comparisonMethod: ComparisonMethodEnum.LABORATORY_OUT,
    testEquipment: "-",
    comparisonLab: "实验室3、实验室4",
    remark: "±0.02",
    rowUpdateName: "赵六",
  },
  {
    comparisonMethod: ComparisonMethodEnum.SPOT_CHECK,
    testEquipment: "-",
    comparisonLab: "-",
    remark: "抽查",
    rowUpdateName: "钱七",
  },
];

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
    } catch (error) {
      return {};
    }
  }
  return body;
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function buildToleranceText(upNum = "", lowNum = "") {
  const upper = String(upNum ?? "").trim();
  const lower = String(lowNum ?? "").trim();

  if (!upper && !lower) {
    return "";
  }

  if (upper && lower && upper === lower) {
    return `±${upper}`;
  }

  if (upper && lower) {
    return `+${upper}/-${lower}`;
  }

  return upper || lower || "";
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

function createDetailSeedRows(row) {
  return PROJECT_ITEM_OPTIONS.slice(0, 4).map((item, index) => ({
    id: Number(row.id) * 100 + index + 1,
    itemCode: item.code,
    itemName: item.name,
    minValue: DETAIL_ROW_SEEDS[index]?.minValue || "",
    maxValue: DETAIL_ROW_SEEDS[index]?.maxValue || "",
    tolerance: DETAIL_ROW_SEEDS[index]?.tolerance || "",
  }));
}

function buildDetailRows(row) {
  const seedRows = createDetailSeedRows(row);

  return seedRows.map((item, index) => ({
    ...item,
    id: Number(row.id) * 100 + index + 1,
  }));
}

function buildRow(materialNode, variant, index) {
  const id = index + 1;
  return {
    id,
    code: `TOL-${String(id).padStart(4, "0")}`,
    materialCode: materialNode.code,
    materialName: materialNode.label,
    comparisonMethod: variant.comparisonMethod,
    testEquipment: variant.testEquipment,
    comparisonLab: variant.comparisonLab,
    remark: variant.remark,
    rowUpdateTime: BASE_TIME.add(index, "minute").format("YYYY-MM-DD HH:mm:ss"),
    rowUpdateName: variant.rowUpdateName,
  };
}

const ROW_STORE = [];
const DETAIL_STORE = new Map();

MATERIAL_NODE_LIST.forEach((materialNode) => {
  ROW_VARIANTS.forEach((variant, variantIndex) => {
    const row = buildRow(materialNode, variant, ROW_STORE.length);
    row.rowUpdateTime = BASE_TIME.add(ROW_STORE.length + variantIndex, "minute").format("YYYY-MM-DD HH:mm:ss");
    ROW_STORE.push(row);
    DETAIL_STORE.set(String(row.id), buildDetailRows(row));
  });
});

let rowIdSeed = ROW_STORE.length + 1;

function matchComparisonMethods(rowValue, payloadValue) {
  if (!payloadValue) return true;

  const filters = Array.isArray(payloadValue)
    ? payloadValue
    : String(payloadValue)
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  if (!filters.length) return true;
  const rowMethods = Array.isArray(rowValue)
    ? rowValue
    : String(rowValue ?? "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  return filters.some((item) => rowMethods.includes(String(item)));
}

function filterRows(payload = {}) {
  return ROW_STORE.filter((row) => {
    if (payload.id && String(row.id) !== String(payload.id)) return false;
    if (!includesText(row.code, payload.code)) return false;
    if (payload.materialCode && String(row.materialCode) !== String(payload.materialCode)) return false;
    if (!includesText(row.materialName, payload.materialName)) return false;
    if (!matchComparisonMethods(row.comparisonMethod, payload.comparisonMethod)) return false;
    if (!includesText(row.testEquipment, payload.testEquipment)) return false;
    if (!includesText(row.comparisonLab, payload.comparisonLab)) return false;
    if (!includesText(row.remark, payload.remark)) return false;
    return true;
  });
}

function updateDetailRowsFromPayload(rowId, payload = {}) {
  if (!Array.isArray(payload.item)) {
    return;
  }

  const detailRows = payload.item.map((item, index) => ({
    id: Number(rowId) * 100 + index + 1,
    itemCode: item.itemCode || "",
    itemName: item.itemName || "",
    minValue: item.minValue !== undefined ? item.minValue : "",
    maxValue: item.maxValue !== undefined ? item.maxValue : "",
    tolerance: item.tolerance || buildToleranceText(item.upNum, item.lowNum),
  }));

  DETAIL_STORE.set(String(rowId), detailRows);
}

function upsertRow(payload = {}) {
  const normalized = cloneJson(payload);
  const targetId = normalized.id ? Number(normalized.id) : rowIdSeed++;
  const existing = ROW_STORE.find((item) => String(item.id) === String(targetId));

  const materialCode = normalized.materialCode || existing?.materialCode || MATERIAL_NODE_LIST[0]?.code || TREE_ROOT_CODE;
  const materialName =
    normalized.materialName ||
    existing?.materialName ||
    MATERIAL_NODE_LIST.find((item) => String(item.code) === String(materialCode))?.label ||
    "";

  const comparisonLab =
    normalized.comparisonLab ||
    (Array.isArray(normalized.comparisonLabCodes) ? normalized.comparisonLabCodes.join("、") : existing?.comparisonLab || "");

  const testEquipment =
    normalized.testEquipment ||
    (Array.isArray(normalized.testEquipmentCodes) ? normalized.testEquipmentCodes.join("、") : "") ||
    existing?.testEquipment ||
    "";

  const row = {
    id: targetId,
    code: normalized.code || existing?.code || `TOL-${String(targetId).padStart(4, "0")}`,
    materialCode,
    materialName,
    comparisonMethod: normalized.comparisonMethod || existing?.comparisonMethod || ComparisonMethodEnum.LABORATORY_IN,
    testEquipment,
    testEquipmentCode:
      normalized.testEquipmentCode ||
      (Array.isArray(normalized.testEquipmentCodes) ? normalized.testEquipmentCodes.join(",") : "") ||
      existing?.testEquipmentCode ||
      "",
    comparisonLab,
    comparisonLabCode:
      normalized.comparisonLabCode ||
      (Array.isArray(normalized.comparisonLabCodes) ? normalized.comparisonLabCodes.join(",") : "") ||
      existing?.comparisonLabCode ||
      "",
    remark: normalized.remark || existing?.remark || "",
    rowUpdateTime: BASE_TIME.add(ROW_STORE.length + 1, "minute").format("YYYY-MM-DD HH:mm:ss"),
    rowUpdateName: normalized.rowUpdateName || existing?.rowUpdateName || "系统",
  };

  const index = ROW_STORE.findIndex((item) => String(item.id) === String(targetId));
  if (index >= 0) {
    ROW_STORE[index] = row;
  } else {
    ROW_STORE.push(row);
  }

  updateDetailRowsFromPayload(row.id, normalized);
  if (!DETAIL_STORE.has(String(row.id))) {
    DETAIL_STORE.set(String(row.id), buildDetailRows(row));
  }

  return row;
}

function upsertRows(payload) {
  if (Array.isArray(payload)) {
    return payload.map((item) => upsertRow(item));
  }

  return upsertRow(payload);
}

function removeRow(id) {
  const index = ROW_STORE.findIndex((item) => String(item.id) === String(id));
  if (index >= 0) {
    ROW_STORE.splice(index, 1);
  }
  DETAIL_STORE.delete(String(id));
}

const mock = [
  {
    url: "/mocks/web/tolerance/materialsTree",
    method: "get",
    response: () => createMockResponse(cloneMaterialTree(MATERIAL_TREE_DATA)),
  },
  {
    url: "/mocks/web/tolerance/materials",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const code = String(reqBody.code ?? "").trim();
      const data = MATERIAL_NODE_LIST.filter((item) => {
        if (!code) return true;
        return String(item.code).includes(code) || String(item.label).includes(code);
      }).map((item) => ({
        code: item.code,
        name: item.label,
      }));

      return createMockResponse(data);
    },
  },
  {
    url: "/mocks/web/tolerance/labs",
    method: "get",
    response: () => createMockResponse(cloneJson(LAB_OPTIONS)),
  },
  {
    url: "/mocks/web/tolerance/inspection",
    method: "get",
    response: () => createMockResponse(cloneJson(INSPECTION_OPTIONS)),
  },
  {
    url: "/mocks/web/tolerance/equipment",
    method: "get",
    response: () => createMockResponse(cloneJson(EQUIPMENT_OPTIONS)),
  },
  {
    url: "/mocks/web/tolerance/items",
    method: "get",
    response: () => createMockResponse(cloneJson(PROJECT_ITEM_OPTIONS)),
  },
  {
    url: "/mocks/web/tolerance/getList",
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
    url: /\/mocks\/web\/tolerance\/getItem\/([^/?]+)(?:\?.*)?$/,
    method: "get",
    response: ({ url }) => {
      const match = String(url).match(/getItem\/([^/?]+)(?:\?.*)?$/);
      const id = match?.[1];
      return createMockResponse(cloneJson(DETAIL_STORE.get(String(id)) || []));
    },
  },
  {
    url: "/mocks/web/tolerance/save",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      upsertRows(reqBody);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/tolerance/update",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      upsertRow(reqBody);
      return createMockResponse(true, "success");
    },
  },
  {
    url: /\/mocks\/web\/tolerance\/delete\/([^/?]+)(?:\?.*)?$/,
    method: "delete",
    response: ({ url }) => {
      const match = String(url).match(/delete\/([^/?]+)(?:\?.*)?$/);
      const id = match?.[1];
      removeRow(id);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/tolerance/export",
    method: "post",
    response: () => createMockResponse(true, "success"),
  },
];

export default withMockDelay(mock);
