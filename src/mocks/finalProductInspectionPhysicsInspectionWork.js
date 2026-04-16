import { withMockDelay } from "./delay";

/**
 * 物理检验作业 mock
 * 对应 /inspectWorkSetting/finalProductInspection 下的 inspectionWork 模块
 */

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

const TestCategoryEnum = {
  HIGH_TEMPERATURE_TENSILE: "HIGH_TEMPERATURE_TENSILE",
  ROUTINE_TENSILE: "ROUTINE_TENSILE",
  ROUTINE_IMPACT: "ROUTINE_IMPACT",
  COLD_ACID: "COLD_ACID",
  HOT_ACID: "HOT_ACID",
  SULPHUR_PRINT: "SULPHUR_PRINT",
};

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

const PROJECT_TYPE_MAP = {
  IMPACT: {
    testItem: "冲击试验",
    testType: TestTypeEnum.IMPACT,
    categories: [TestCategoryEnum.ROUTINE_IMPACT],
  },
  TENSILE: {
    testItem: "拉伸试验",
    testType: TestTypeEnum.TENSILE,
    categories: [TestCategoryEnum.HIGH_TEMPERATURE_TENSILE, TestCategoryEnum.ROUTINE_TENSILE],
  },
  BEND: {
    testItem: "弯曲试验",
    testType: TestTypeEnum.BEND,
    categories: [TestCategoryEnum.COLD_ACID, TestCategoryEnum.HOT_ACID],
  },
  DROP_WEIGHT: {
    testItem: "落锤试验",
    testType: TestTypeEnum.DROP_WEIGHT,
    categories: [TestCategoryEnum.SULPHUR_PRINT],
  },
};

const PRODUCTION_LINES = ["热轧一线", "冷轧一线", "镀锌线", "平整线"];
const THICKNESS_VALUES = ["1.20", "1.50", "2.00", "2.50", "3.00"];
const TEMPERATURE_VALUES = ["20℃", "-20℃"];
const RETURN_REASONS = ["待确认样品信息", "样品状态异常", "需要补充委托信息"];
const TEST_STATUS_OPTIONS = ["待试验", "试验中", "已完成"];
const TEST_RESULT_OPTIONS = ["待判定", "合格", "不合格"];

const PHYSICS_INSPECTION_WORK_ROWS = Array.from({ length: 96 }).map((_, index) => {
  const id = index + 1;
  const rollingType = id % 2 === 0 ? RollingTypeEnum.HOT_ROLLING : RollingTypeEnum.COLD_ROLLING;
  const inspectionType =
    id % 4 === 0 ? InspectionTypeEnum.TEMPORARY_SAMPLE : InspectionTypeEnum.RAW_FUEL_AUXILIARY;
  const projectKey = Object.keys(PROJECT_TYPE_MAP)[index % Object.keys(PROJECT_TYPE_MAP).length];
  const projectConfig = PROJECT_TYPE_MAP[projectKey];
  const category = projectConfig.categories[index % projectConfig.categories.length];
  const day = String((id % 28) + 1).padStart(2, "0");

  return {
    id,
    rollingType,
    inspectionType,
    projectType: projectKey,
    testItem: projectConfig.testItem,
    testType: projectConfig.testType,
    testCategory: category,
    entrustmentCode: `WT${String(410000 + id)}`,
    steelGrade: ["Q235B", "SPHC", "DC01", "Q355B", "HC340LA"][index % 5],
    samplePreparationCode: `ZY${String(340000 + id)}`,
    coilNumber: `${rollingType === RollingTypeEnum.HOT_ROLLING ? "HR" : "CR"}${String(620000 + id)}`,
    batchNo: `PC${String(9100 + id)}`,
    productionLine: PRODUCTION_LINES[index % PRODUCTION_LINES.length],
    thickness: THICKNESS_VALUES[index % THICKNESS_VALUES.length],
    testQuantity: (index % 3) + 1,
    testCode: `SY${String(880000 + id)}`,
    sampleDirection: index % 2 === 0 ? "LONGITUDINAL" : "TRANSVERSE",
    testTemperature: TEMPERATURE_VALUES[index % TEMPERATURE_VALUES.length],
    notchType: ["V_TYPE", "U_TYPE", "NONE"][index % 3],
    samplePositionLength: ["ANY", "HEAD", "MIDDLE"][index % 3],
    samplePositionWidth: ["ANY", "OPERATION_SIDE", "CENTER"][index % 3],
    samplePositionThickness: ["ANY", "UPPER", "CENTER"][index % 3],
    samplePreparationCompletedAt: `2026-04-${day} 08:${String((id % 6) * 10).padStart(2, "0")}:00`,
    returnReason: id % 7 === 0 ? RETURN_REASONS[index % RETURN_REASONS.length] : "",
    printFlag: id % 5 === 0 ? "1" : "0",
    retentionLocation: "",
    retentionExpireTime: "",
    retentionFlag: id % 4 === 0 ? "1" : "0",
    testStatus: TEST_STATUS_OPTIONS[index % TEST_STATUS_OPTIONS.length],
    testResult: TEST_RESULT_OPTIONS[index % TEST_RESULT_OPTIONS.length],
  };
});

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
    url: "/web/finalProductInspection/physics/inspectionWorkPage",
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
    url: "/web/finalProductInspection/physics/inspectionWork",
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
    url: "/web/finalProductInspection/physics/inspectionWorkReturn",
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
    url: "/web/finalProductInspection/physics/inspectionWork/reprintLabel",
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
    url: "/web/finalProductInspection/physics/inspectionWorkRetention",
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
      return createMockResponse(true, "留样成功");
    },
  },
];

export default withMockDelay(mock);
