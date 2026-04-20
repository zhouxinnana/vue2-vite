import { withMockDelay } from "./delay";
import subInspectionWorkJson from "./SubInspectionWork.json";

const RollingTypeEnum = {
  HOT_ROLLING: "HOT_ROLLING",
  COLD_ROLLING: "COLD_ROLLING",
};

const InspectionTypeEnum = {
  RAW_FUEL_AUXILIARY: "RAW_FUEL_AUXILIARY",
  TEMPORARY_SAMPLE: "TEMPORARY_SAMPLE",
};

const TestTypeEnum = {
  TENSILE: "TENSILE",
  IMPACT: "IMPACT",
  BEND: "BEND",
  DROP_WEIGHT: "DROP_WEIGHT",
};

const SOURCE_RECORDS = Array.isArray(subInspectionWorkJson?.data?.records)
  ? subInspectionWorkJson.data.records
  : [];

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

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value || "").includes(String(keyword));
}

function paginateRows(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
}

function resolveTestType(experimentProject) {
  const value = String(experimentProject || "");
  if (value.includes("弯曲")) return TestTypeEnum.BEND;
  if (value.includes("冲击")) return TestTypeEnum.IMPACT;
  if (value.includes("落锤")) return TestTypeEnum.DROP_WEIGHT;
  return TestTypeEnum.TENSILE;
}

function resolveRollingType() {
  return RollingTypeEnum.HOT_ROLLING;
}

function resolveInspectionType() {
  return InspectionTypeEnum.RAW_FUEL_AUXILIARY;
}

function resolveShiftType(index) {
  return index % 2 === 0 ? "DAY" : "NIGHT";
}

function normalizeInspectionQueryRow(record, index) {
  const testType = resolveTestType(record.experimentProject);

  return {
    id: record.makeupId || record.makeupCode || index + 1,
    rollingType: resolveRollingType(),
    inspectionType: resolveInspectionType(),
    shiftType: resolveShiftType(index),
    projectType: testType,
    testItem: record.experimentProject || "",
    testType,
    testCategory: record.experimentProject || "",
    entrustmentCode: record.entrustedCode || "",
    steelGrade: record.experimentProject || "",
    samplePreparationCode: record.makeupCode || "",
    coilNumber: "",
    batchNo: "",
    productionLine: "",
    thickness: "",
    testQuantity: "",
    testCode: "",
    sampleDirection: "",
    testTemperature: "",
    notchType: "",
    samplePositionLength: "",
    samplePositionWidth: "",
    samplePositionThickness: "",
    samplePreparationCompletedAt: "",
    returnReason: "",
    printFlag: "0",
    retentionLocation: "",
    retentionExpireTime: "",
    retentionFlag: "",
    testStatus: record.inspectionSubmitTime ? "已提交" : "",
    testResult: record.determineResult || "",
    makeupCode: record.makeupCode || "",
    makeupId: record.makeupId || "",
    entrustedCode: record.entrustedCode || "",
    entrustedId: record.entrustedId || "",
    experimentProject: record.experimentProject || "",
    determineResult: record.determineResult || "",
    inspectionSubmitName: record.inspectionSubmitName || "",
    inspectionSubmitTime: record.inspectionSubmitTime || "",
    firstCheckName: record.firstCheckName || "",
    firstCheckTime: record.firstCheckTime || "",
    secondCheckName: record.secondCheckName || "",
    secondCheckTime: record.secondCheckTime || "",
    sampleList: record.sampleList || null,
    sampleIdList: Array.isArray(record.sampleIdList) ? record.sampleIdList : [],
    projectList: Array.isArray(record.projectList) ? record.projectList : [],
  };
}

const PHYSICS_INSPECTION_QUERY_ROWS = SOURCE_RECORDS.map(normalizeInspectionQueryRow);

function filterQueryRows(payload = {}) {
  return PHYSICS_INSPECTION_QUERY_ROWS.filter((row) => {
    if (payload.rollingType && row.rollingType !== payload.rollingType) return false;
    if (payload.inspectionType && row.inspectionType !== payload.inspectionType) return false;
    if (payload.shiftType && payload.shiftType !== "ALL" && row.shiftType !== payload.shiftType) return false;
    if (payload.testType && row.testType !== payload.testType) return false;
    if (payload.testCategory && row.testCategory !== payload.testCategory) return false;
    if (!includesText(row.entrustmentCode, payload.entrustmentCode)) return false;
    if (!includesText(row.steelGrade, payload.steelGrade)) return false;
    if (!includesText(row.samplePreparationCode, payload.samplePreparationCode)) return false;
    if (!includesText(row.coilNumber, payload.coilNumber)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    return true;
  });
}

const mock = [
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionQueryPage",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterQueryRows(payload);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionQuerySubmit",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.sampleIds || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_QUERY_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) row.printFlag = "1";
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionQueryReturn",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.sampleIds || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_QUERY_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) {
          row.returnReason = reqBody.reason || "";
        }
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionQuery/reprintLabel",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.sampleIds || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_QUERY_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) row.printFlag = "1";
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionQueryRetention",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.ids || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_QUERY_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) {
          row.retentionLocation = reqBody.location || "";
          row.retentionExpireTime = reqBody.expireTime || "";
        }
      });
      return createMockResponse(true, "success");
    },
  },
];

export default withMockDelay(mock);
