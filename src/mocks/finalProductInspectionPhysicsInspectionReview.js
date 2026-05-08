import { withMockDelay } from "./delay";

const PROJECTS = [
  { experimentProject: "1", experimentProjectName: "拉伸试验" },
  { experimentProject: "2", experimentProjectName: "弯曲试验" },
  { experimentProject: "3", experimentProjectName: "冲击试验" },
  { experimentProject: "4", experimentProjectName: "硬度试验" },
  { experimentProject: "5", experimentProjectName: "金相试验" },
  { experimentProject: "6", experimentProjectName: "落锤" },
  { experimentProject: "7", experimentProjectName: "杯突试验" },
  { experimentProject: "8", experimentProjectName: "非金属夹杂检验" },
  { experimentProject: "9", experimentProjectName: "低倍检验" },
  { experimentProject: "10", experimentProjectName: "硫印" },
  { experimentProject: "11", experimentProjectName: "超声检验" },
  { experimentProject: "12", experimentProjectName: "磁粉" },
];

const GRADE_OPTIONS = ["Q235B", "SPHC", "Q355B", "HC340LA", "DC01", "S355J2"];
const INSPECTOR_OPTIONS = ["张三", "李四", "王五", "赵六"];
const ENTRESTED_BY_OPTIONS = ["宝武集团", "鞍钢股份", "首钢集团", "河钢集团", "本钢集团"];
const PRODUCTION_LINE_OPTIONS = ["热轧1线", "热轧2线", "冷轧1线", "冷轧2线"];

const ROLL_TYPE_MAP = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
};

const INSPECT_TYPE_MAP = {
  RAW_FUEL_AUXILIARY: "0",
  TEMPORARY_SAMPLE: "1",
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

function parseQueryFromUrl(url = "") {
  const queryIndex = String(url || "").indexOf("?");
  if (queryIndex < 0) return {};

  const query = new URLSearchParams(String(url || "").slice(queryIndex + 1));
  const result = {};

  for (const [key, value] of query.entries()) {
    result[key] = value;
  }

  return result;
}

function paginateRows(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
}

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value ?? "").includes(String(keyword));
}

function normalizeRollType(value) {
  const text = String(value ?? "");
  if (!text) return ROLL_TYPE_MAP.HOT_ROLLING;
  if (text === "HOT_ROLLING" || text === "0") return ROLL_TYPE_MAP.HOT_ROLLING;
  if (text === "COLD_ROLLING" || text === "1") return ROLL_TYPE_MAP.COLD_ROLLING;
  return text;
}

function normalizeInspectType(value) {
  const text = String(value ?? "");
  if (!text) return INSPECT_TYPE_MAP.RAW_FUEL_AUXILIARY;
  if (text === "RAW_FUEL_AUXILIARY" || text === "0") return INSPECT_TYPE_MAP.RAW_FUEL_AUXILIARY;
  if (text === "TEMPORARY_SAMPLE" || text === "1") return INSPECT_TYPE_MAP.TEMPORARY_SAMPLE;
  return text;
}

function makeDate(day, hour = 8, minute = 0) {
  return `2026-05-${String(day).padStart(2, "0")} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`;
}

function makeReviewRecord(project, index, rowIndex) {
  const rollType = rowIndex % 2 === 0 ? ROLL_TYPE_MAP.HOT_ROLLING : ROLL_TYPE_MAP.COLD_ROLLING;
  const inspectType = rowIndex % 3 === 0 ? INSPECT_TYPE_MAP.RAW_FUEL_AUXILIARY : INSPECT_TYPE_MAP.TEMPORARY_SAMPLE;
  const jobInspectType = projectIndexMap[project.experimentProject] % 2 === 0 ? "0" : "1";
  const day = ((projectIndexMap[project.experimentProject] + 1) % 28) + 1;
  const serial = String(1000 + rowIndex + 1).padStart(4, "0");
  const grade = GRADE_OPTIONS[(projectIndexMap[project.experimentProject] + index) % GRADE_OPTIONS.length];
  const entrustedBy = ENTRESTED_BY_OPTIONS[(projectIndexMap[project.experimentProject] + index) % ENTRESTED_BY_OPTIONS.length];
  const inspectionSubmitName = INSPECTOR_OPTIONS[index % INSPECTOR_OPTIONS.length];
  const sampleStatus = "2";
  const determineResult = rowIndex % 2 === 0 ? "0" : "1";
  const productionLine = PRODUCTION_LINE_OPTIONS[(projectIndexMap[project.experimentProject] + index) % PRODUCTION_LINE_OPTIONS.length];
  const testStatus = "待审核";
  const testResult = determineResult === "0" ? "合格" : "不合格";

  const record = {
    id: rowIndex + 1,
    rollType,
    inspectType,
    entrustedType: inspectType,
    jobInspectType,
    experimentProject: project.experimentProject,
    experimentProjectName: project.experimentProjectName,
    experimentType: projectIndexMap[project.experimentProject] < 10 ? "ROUTINE" : "PROJECT",
    makeupCode: `MK202605${serial}`,
    entrustCode: `WT202605${serial}`,
    entrustId: `ENT-${serial}`,
    entrustedBy,
    grade,
    coilNo: `${rollType === ROLL_TYPE_MAP.HOT_ROLLING ? "HR" : "CR"}202605${serial}`,
    batchNo: `B202605${serial}`,
    productionLine,
    testCode: `TC202605${serial}`,
    thickness: Number((1.2 + (index % 5) * 0.25).toFixed(2)),
    retentionFlag: index % 2 === 0 ? "1" : "0",
    testStatus,
    testResult,
    sampleStatus,
    determineResult,
    inspectionSubmitName,
    inspectionSubmitTime: makeDate((projectIndexMap[project.experimentProject] % 28) + 1, 9 + (index % 3), index * 10),
    inspectionTime: makeDate((projectIndexMap[project.experimentProject] % 28) + 1, 9 + (index % 3), index * 10),
    auditAccount: "",
    auditName: "",
    auditTime: "",
    auditRejectReason: "",
    auditStatus: "0",
  };

  return record;
}

const projectIndexMap = PROJECTS.reduce((map, project, index) => {
  map[project.experimentProject] = index;
  return map;
}, {});

const REVIEW_ROWS = PROJECTS.flatMap((project, projectIndex) => {
  return Array.from({ length: 6 }).map((_, index) => makeReviewRecord(project, index, projectIndex * 6 + index));
});

function findRowById(id) {
  return REVIEW_ROWS.find((item) => String(item.id) === String(id));
}

function updateRowsByIds(ids, updater) {
  ids.forEach((id) => {
    const row = findRowById(id);
    if (row) updater(row);
  });
}

function parseIdList(input) {
  if (Array.isArray(input)) return input;
  if (Array.isArray(input?.idList)) return input.idList;
  if (Array.isArray(input?.ids)) return input.ids;
  return [];
}

function resolvePayloadValue(payload, ...keys) {
  for (const key of keys) {
    const value = payload?.[key];
    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }
  return "";
}

function toDateValue(value) {
  return String(value ?? "");
}

function isWithinRange(value, start, end) {
  const target = toDateValue(value);
  if (start && target < start) return false;
  if (end && target > end) return false;
  return true;
}

function filterRows(projectValue, inspectType, rollType, payload = {}) {
  const resolvedProject = String(projectValue ?? "");
  const resolvedJobInspectType = String(inspectType ?? "");
  const resolvedRollType = normalizeRollType(rollType);
  const rawEntrustedType = payload.entrustedType ?? payload.inspectType;
  const entrustedType = rawEntrustedType ? normalizeInspectType(rawEntrustedType) : "";
  const inspectionTimeStart = resolvePayloadValue(payload, "inspectionTimeStart");
  const inspectionTimeEnd = resolvePayloadValue(payload, "inspectionTimeEnd");
  const entrustCode = resolvePayloadValue(payload, "entrustCode", "entrustmentCode");
  const grade = resolvePayloadValue(payload, "grade", "steelGrade");
  const experimentType = resolvePayloadValue(payload, "experimentType", "testCategory");
  const makeupCode = resolvePayloadValue(payload, "makeupCode", "samplePreparationCode");
  const coilNo = resolvePayloadValue(payload, "coilNo", "coilNumber");
  const batchNo = resolvePayloadValue(payload, "batchNo");

  return REVIEW_ROWS.filter((row) => {
    if (resolvedProject && String(row.experimentProject) !== resolvedProject) return false;
    if (resolvedJobInspectType && String(row.jobInspectType) !== resolvedJobInspectType) return false;
    if (resolvedRollType && String(row.rollType) !== resolvedRollType) return false;
    if (entrustedType && String(row.entrustedType) !== String(entrustedType)) return false;
    if (!includesText(row.grade, grade)) return false;
    if (!includesText(row.entrustCode, entrustCode)) return false;
    if (!includesText(row.coilNo, coilNo)) return false;
    if (!includesText(row.batchNo, batchNo)) return false;
    if (!includesText(row.makeupCode, makeupCode)) return false;
    if (!includesText(row.experimentType, experimentType)) return false;
    if (!isWithinRange(row.inspectionSubmitTime, inspectionTimeStart, inspectionTimeEnd)) return false;
    return true;
  });
}

function getCountRows(inspectType, rollType) {
  const resolvedJobInspectType = String(inspectType ?? "");
  const resolvedRollType = normalizeRollType(rollType);

  return PROJECTS.map((project) => {
    const count = REVIEW_ROWS.filter((row) => {
      return (
        String(row.experimentProject) === String(project.experimentProject) &&
        String(row.jobInspectType) === resolvedJobInspectType &&
        String(row.rollType) === resolvedRollType
      );
    }).length;

    return {
      experimentProject: project.experimentProject,
      experimentProjectName: project.experimentProjectName,
      experimentProjectCount: count,
    };
  });
}

function buildAuditTime() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(
    now.getMinutes(),
  )}:${pad(now.getSeconds())}`;
}

function applyApprove(ids) {
  const auditTime = buildAuditTime();
  updateRowsByIds(ids, (row) => {
    row.auditAccount = "mock_auditor";
    row.auditName = "mock_auditor";
    row.auditTime = auditTime;
    row.auditRejectReason = "";
    row.auditStatus = "1";
    row.testStatus = "已通过";
  });
}

function applyReject(ids, reason) {
  const auditTime = buildAuditTime();
  updateRowsByIds(ids, (row) => {
    row.auditAccount = "mock_auditor";
    row.auditName = "mock_auditor";
    row.auditTime = auditTime;
    row.auditRejectReason = reason;
    row.auditStatus = "2";
    row.testStatus = "已驳回";
  });
}

const mock = [
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/audit\/pageList\/([^/]+)\/([^/]+)\/([^/]+)$/,
    method: "post",
    response: ({ body, url }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const match = url.match(/pageList\/([^/]+)\/([^/]+)\/([^/]+)$/);
      const projectValue = match?.[1];
      const inspectType = match?.[2];
      const rollType = match?.[3];
      const filtered = filterRows(projectValue, inspectType, rollType, payload);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/audit\/experimentProjectCount\/([^/]+)\/([^/]+)(?:\?.*)?$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/experimentProjectCount\/([^/]+)\/([^/]+)(?:\?.*)?$/);
      const inspectType = match?.[1];
      const rollType = match?.[2];

      return createMockResponse(getCountRows(inspectType, rollType));
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/audit\/approve\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applyApprove(parseIdList(reqBody));
      return createMockResponse({});
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/audit\/reject\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applyReject(parseIdList(reqBody), reqBody.auditRejectReason || "");
      return createMockResponse({});
    },
  },
];

export default withMockDelay(mock);
