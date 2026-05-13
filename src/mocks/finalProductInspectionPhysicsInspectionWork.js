import { withMockDelay } from "./delay";
import subInspectionWorkJson from "./SubInspectionWork.json";

const RollingTypeEnum = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
};

const InspectionTypeEnum = {
  RAW_FUEL_AUXILIARY: "0",
  TEMPORARY_SAMPLE: "1",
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

const BASE_TENSILE_RECORD = SOURCE_RECORDS[0] || null;
const BASE_BEND_RECORD = SOURCE_RECORDS.find((record) => String(record.experimentProject || "").includes("弯曲")) || null;

function cloneRecord(record, overrides = {}) {
  return {
    ...record,
    ...overrides,
    projectList: Array.isArray(overrides.projectList)
      ? overrides.projectList
      : Array.isArray(record.projectList)
        ? record.projectList.map((item) => ({ ...item }))
        : [],
    sampleIdList: Array.isArray(overrides.sampleIdList)
      ? overrides.sampleIdList
      : Array.isArray(record.sampleIdList)
        ? [...record.sampleIdList]
        : [],
  };
}

function hasMatchingRow(criteria) {
  return SOURCE_RECORDS.some((record) => {
    const testType = record.testType || resolveTestType(record.experimentProject);
    const rollingType = record.rollingType || resolveRollingType(0);
    const inspectionType = record.inspectionType || resolveInspectionType(1);

    if (criteria.testType && testType !== criteria.testType) return false;
    if (criteria.rollingType && rollingType !== criteria.rollingType) return false;
    if (criteria.inspectionType && inspectionType !== criteria.inspectionType) return false;
    return true;
  });
}

const SUPPLEMENTAL_RECORDS = BASE_TENSILE_RECORD
  ? [
      !hasMatchingRow({
        testType: TestTypeEnum.IMPACT,
        rollingType: RollingTypeEnum.HOT_ROLLING,
        inspectionType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      })
        ? cloneRecord(BASE_TENSILE_RECORD, {
            makeupCode: "H25MOCKIMPACT-01",
            makeupId: "mock-impact-001",
            entrustedCode: "H25MOCKIMPACT",
            entrustedId: "mock-impact-entrust-001",
            experimentProject: "冲击",
            testType: TestTypeEnum.IMPACT,
            projectType: TestTypeEnum.IMPACT,
            rollingType: RollingTypeEnum.HOT_ROLLING,
            inspectionType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
            determineResult: "合格",
            inspectionSubmitTime: "2025-10-18 10:00:00",
            inspectionSubmitName: "mock_user",
            sampleIdList: ["mock-impact-sample-001"],
          })
        : null,
      !hasMatchingRow({
        testType: TestTypeEnum.BEND,
        rollingType: RollingTypeEnum.HOT_ROLLING,
        inspectionType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      }) && (BASE_BEND_RECORD || BASE_TENSILE_RECORD)
        ? cloneRecord(BASE_BEND_RECORD || BASE_TENSILE_RECORD, {
            makeupCode: "H25MOCKBEND-01",
            makeupId: "mock-bend-001",
            entrustedCode: "H25MOCKBEND",
            entrustedId: "mock-bend-entrust-001",
            experimentProject: "弯曲",
            testType: TestTypeEnum.BEND,
            projectType: TestTypeEnum.BEND,
            rollingType: RollingTypeEnum.HOT_ROLLING,
            inspectionType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
            determineResult: "不合格",
            inspectionSubmitTime: "2025-10-18 10:05:00",
            inspectionSubmitName: "mock_user",
            sampleIdList: ["mock-bend-sample-001"],
          })
        : null,
      !hasMatchingRow({
        testType: TestTypeEnum.DROP_WEIGHT,
        rollingType: RollingTypeEnum.HOT_ROLLING,
        inspectionType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
      })
        ? cloneRecord(BASE_TENSILE_RECORD, {
            makeupCode: "H25MOCKDROP-01",
            makeupId: "mock-drop-001",
            entrustedCode: "H25MOCKDROP",
            entrustedId: "mock-drop-entrust-001",
            experimentProject: "落锤",
            testType: TestTypeEnum.DROP_WEIGHT,
            projectType: TestTypeEnum.DROP_WEIGHT,
            rollingType: RollingTypeEnum.HOT_ROLLING,
            inspectionType: InspectionTypeEnum.RAW_FUEL_AUXILIARY,
            determineResult: "合格",
            inspectionSubmitTime: "2025-10-18 10:10:00",
            inspectionSubmitName: "mock_user",
            sampleIdList: ["mock-drop-sample-001"],
          })
        : null,
    ].filter(Boolean)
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
  if (value.includes("\u5f2f\u66f2")) return TestTypeEnum.BEND;
  if (value.includes("\u51b2\u51fb")) return TestTypeEnum.IMPACT;
  if (value.includes("\u843d\u9524")) return TestTypeEnum.DROP_WEIGHT;
  return TestTypeEnum.TENSILE;
}

function resolveRollingType(index) {
  return RollingTypeEnum.HOT_ROLLING;
}

function resolveInspectionType(index) {
  return "0";
}

function normalizeInspectionWorkRow(record, index) {
  const testType = record.testType || resolveTestType(record.experimentProject);

  return {
    id: record.makeupId || record.makeupCode || index + 1,
    rollingType: record.rollingType || resolveRollingType(index),
    inspectionType: record.inspectionType || resolveInspectionType(index),
    projectType: record.projectType || testType,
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
    testStatus: record.inspectionSubmitTime ? "\u5df2\u63d0\u4ea4" : "",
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

const PHYSICS_INSPECTION_WORK_ROWS = [...SOURCE_RECORDS, ...SUPPLEMENTAL_RECORDS].map(
  normalizeInspectionWorkRow,
);

function filterPendingRows(payload = {}) {
  return PHYSICS_INSPECTION_WORK_ROWS.filter((row) => {
    if (payload.rollingType && row.rollingType !== payload.rollingType) return false;
    if (payload.inspectionType && row.inspectionType !== payload.inspectionType) return false;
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
    url: "/mocks/web/finalProductInspection/physics/inspectionWorkPage",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterPendingRows(payload);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionWork",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.sampleIds || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_WORK_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) row.printFlag = "1";
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionWorkReturn",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.sampleIds || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_WORK_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) {
          row.returnReason = reqBody.reason || "";
        }
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionWork/reprintLabel",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.sampleIds || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_WORK_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) row.printFlag = "1";
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/inspectionWorkRetention",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = reqBody.ids || [];
      ids.forEach((id) => {
        const row = PHYSICS_INSPECTION_WORK_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) {
          row.retentionLocation = reqBody.location || "";
          row.retentionExpireTime = reqBody.expireTime || "";
        }
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/fileInfo/fileUpload",
    method: "post",
    response: ({ files }) => {
      const file = files?.file;
      const mockUrl = file ? URL.createObjectURL(file) : "";
      const fileNameParts = (file?.name || "unknown").split(".");
      const extension = fileNameParts.length > 1 ? fileNameParts.pop() : "";

      return createMockResponse({
        id: Date.now(),
        bucket: "default",
        objectName: `mock-file-${Date.now()}`,
        originalName: file?.name || "unknown",
        extension,
        size: file?.size || 0,
        path: "/upload/",
        url: mockUrl,
      });
    },
  },
];

export default withMockDelay(mock);
