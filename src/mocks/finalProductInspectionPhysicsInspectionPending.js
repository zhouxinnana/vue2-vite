import { withMockDelay } from "./delay";

const ROLL_TYPE_ENUM = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
};

const INSPECT_TYPE_ENUM = {
  RAW_FUEL_AUXILIARY: "0",
  TEMPORARY_SAMPLE: "1",
};

const PROJECT_META = [
  { experimentProject: "1", experimentProjectName: "拉伸试验", experimentType: "常规拉伸" },
  { experimentProject: "2", experimentProjectName: "弯曲试验", experimentType: "常规弯曲" },
  { experimentProject: "3", experimentProjectName: "冲击试验", experimentType: "常规冲击" },
  { experimentProject: "4", experimentProjectName: "硬度试验", experimentType: "常规硬度" },
  { experimentProject: "5", experimentProjectName: "金相试验", experimentType: "常规金相" },
  { experimentProject: "6", experimentProjectName: "落锤", experimentType: "落锤" },
  { experimentProject: "7", experimentProjectName: "杯突试验", experimentType: "常规杯突" },
  { experimentProject: "8", experimentProjectName: "非金属夹杂检验", experimentType: "非金属夹杂" },
  { experimentProject: "9", experimentProjectName: "低倍检验", experimentType: "常规低倍" },
  { experimentProject: "10", experimentProjectName: "硫印", experimentType: "硫印" },
];

const SAMPLE_DIRECTION_VALUES = ["LONGITUDINAL", "TRANSVERSE"];
const SAMPLE_LOCATION_LENGTH_VALUES = ["0", "1", "2", "3"];
const SAMPLE_LOCATION_WIDTH_VALUES = ["0", "1", "2", "3", "4", "5", "6"];
const SAMPLE_LOCATION_THICKNESS_VALUES = ["0", "1", "2", "3", "4", "5", "6"];
const SAMPLE_TEMPERATURE_VALUES = ["20℃", "-20℃", "25℃", "200℃"];
const GRADE_VALUES = ["Q235B", "SPHC", "DC01", "Q355B", "HC340LA"];
const COIL_LINES = ["热轧1线", "热轧2线", "冷轧1线", "冷轧2线"];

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
  if (keyword === undefined || keyword === null || keyword === "") return true;
  return String(value ?? "").includes(String(keyword));
}

function toMillis(value) {
  if (!value) return Number.NaN;
  const normalized = String(value).replace(/-/g, "/");
  const time = new Date(normalized).getTime();
  return Number.isNaN(time) ? Number.NaN : time;
}

function inDateTimeRange(value, start, end) {
  if (!start && !end) return true;
  const time = toMillis(value);
  if (Number.isNaN(time)) return false;
  if (start && time < toMillis(start)) return false;
  if (end && time > toMillis(end)) return false;
  return true;
}

function paginateRows(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
}

function makeDate(day, hour = 8, minute = 0) {
  return `2026-04-${String(day).padStart(2, "0")} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`;
}

function makeProjectMeta(index) {
  return PROJECT_META[index % PROJECT_META.length];
}

const PENDING_ROWS = Array.from({ length: 96 }).map((_, index) => {
  const id = index + 1;
  const day = (id % 28) + 1;
  const projectMeta = makeProjectMeta(index);
  const rollType = id % 2 === 0 ? ROLL_TYPE_ENUM.HOT_ROLLING : ROLL_TYPE_ENUM.COLD_ROLLING;
  const inspectType = id % 4 === 0 ? INSPECT_TYPE_ENUM.TEMPORARY_SAMPLE : INSPECT_TYPE_ENUM.RAW_FUEL_AUXILIARY;
  const experimentProject = projectMeta.experimentProject;
  const entrustDept = id % 2 === 0 ? "1" : "2";

  return {
    id,
    entrustId: 100000 + id,
    entrustCode: `WT${String(300000 + id)}`,
    makeNo: `MNO${String(240000 + id)}`,
    makeCode: `MK${String(240000 + id)}`,
    batchNo: `B${String(900000 + id)}`,
    entrustDept,
    entrustDeptCode: `DEPT${String(5000 + (id % 12))}`,
    inspectType,
    rollType,
    sampleFlag: id % 3 === 0 ? "1" : "0",
    tagPrintFlag: id % 4 === 0 ? "1" : "0",
    gwpTypeNum: ["V型", "U型", "无"][index % 3],
    sampleStatus: "0",
    experimentProjectName: projectMeta.experimentProjectName,
    experimentProject,
    experimentType: projectMeta.experimentType,
    determineResult: id % 5 === 0 ? "1" : "0",
    returnFlag: "0",
    returnReason: "",
    returnName: "",
    returnId: "",
    returnTime: "",
    makeupSubmitTime: makeDate(day, 7, (id % 6) * 10),
    makeupSubmitId: `makeup-${id}`,
    makeupSubmitName: `制样员${(id % 8) + 1}`,
    inspectionSubmitTime: makeDate(day, 9, (id % 6) * 10),
    inspectionSubmitId: `submit-${id}`,
    inspectionSubmitName: `提交人${(id % 8) + 1}`,
    inspectSendId: `send-${id}`,
    inspectSendName: `送样人${(id % 6) + 1}`,
    inspectReceiveNumber: "0",
    inspectReceiveTime: "",
    inspectReceiveId: "",
    inspectReceiveName: "",
    sampleDirection: SAMPLE_DIRECTION_VALUES[index % SAMPLE_DIRECTION_VALUES.length],
    sampleLocationLength: SAMPLE_LOCATION_LENGTH_VALUES[index % SAMPLE_LOCATION_LENGTH_VALUES.length],
    sampleLocationWidth: SAMPLE_LOCATION_WIDTH_VALUES[index % SAMPLE_LOCATION_WIDTH_VALUES.length],
    sampleLocationThickness: SAMPLE_LOCATION_THICKNESS_VALUES[index % SAMPLE_LOCATION_THICKNESS_VALUES.length],
    sampleTemperature: SAMPLE_TEMPERATURE_VALUES[index % SAMPLE_TEMPERATURE_VALUES.length],
    coilNo: `${rollType === ROLL_TYPE_ENUM.HOT_ROLLING ? "HR" : "CR"}${String(540000 + id)}`,
    remark: id % 7 === 0 ? "需要复核委托信息" : "",
    grade: GRADE_VALUES[index % GRADE_VALUES.length],
    equipmentName: COIL_LINES[index % COIL_LINES.length],
    testingMachineCode: `TM${String(7000 + (id % 16))}`,
    auditAccount: "",
    auditName: "",
    auditTime: "",
    auditRejectReason: "",
  };
});

function normalizePathValue(value) {
  return String(value ?? "");
}

function filterPendingRows(payload = {}, context = {}) {
  return PENDING_ROWS.filter((row) => {
    if (row.sampleStatus !== "0") return false;
    if (context.experimentProject && normalizePathValue(row.experimentProject) !== normalizePathValue(context.experimentProject)) {
      return false;
    }
    if (context.inspectType && normalizePathValue(row.inspectType) !== normalizePathValue(context.inspectType)) {
      return false;
    }
    if (context.rollType && normalizePathValue(row.rollType) !== normalizePathValue(context.rollType)) {
      return false;
    }

    if (payload.experimentProject && normalizePathValue(row.experimentProject) !== normalizePathValue(payload.experimentProject)) {
      return false;
    }
    if (payload.inspectType && normalizePathValue(row.inspectType) !== normalizePathValue(payload.inspectType)) {
      return false;
    }
    if (payload.entrustId && !includesText(row.entrustId, payload.entrustId)) return false;
    if (payload.entrustCode && !includesText(row.entrustCode, payload.entrustCode)) return false;
    if (payload.makeNo && !includesText(row.makeNo, payload.makeNo)) return false;
    if (payload.makeCode && !includesText(row.makeCode, payload.makeCode)) return false;
    if (payload.batchNo && !includesText(row.batchNo, payload.batchNo)) return false;
    if (payload.entrustDept && !includesText(row.entrustDept, payload.entrustDept)) return false;
    if (payload.entrustDeptCode && !includesText(row.entrustDeptCode, payload.entrustDeptCode)) return false;
    if (
      !inDateTimeRange(
        row.inspectionSubmitTime,
        payload.inspectionTimeStart,
        payload.inspectionTimeEnd,
      )
    ) {
      return false;
    }

    return true;
  });
}

function findRowsByIds(ids = []) {
  return ids
    .map((id) => PENDING_ROWS.find((item) => String(item.id) === String(id)))
    .filter(Boolean);
}

function resolveIds(reqBody = {}) {
  if (Array.isArray(reqBody.idList)) return reqBody.idList;
  if (Array.isArray(reqBody.ids)) return reqBody.ids;
  if (Array.isArray(reqBody.sampleIds)) return reqBody.sampleIds;
  return [];
}

function resolveCodes(reqBody = {}) {
  if (Array.isArray(reqBody.codes)) return reqBody.codes;
  if (Array.isArray(reqBody.codeList)) return reqBody.codeList;
  return [];
}

function updateReceivedRows(rows, reqBody = {}) {
  const receiveName = reqBody.sampleReceiptPersonName || "";
  const receiveAccount = reqBody.sampleReceiptPersonAccount || "";
  const receiveTime = makeDate(6, 10, 0);

  rows.forEach((row) => {
    row.sampleStatus = "1";
    row.inspectReceiveNumber = "1";
    row.inspectReceiveTime = receiveTime;
    row.inspectReceiveId = receiveAccount;
    row.inspectReceiveName = receiveName;
    row.returnFlag = "0";
    row.returnReason = "";
    row.returnName = "";
    row.returnId = "";
    row.returnTime = "";
  });
}

function updateReturnedRows(rows, reqBody = {}) {
  const returnName = reqBody.returnName || "";
  const returnAccount = reqBody.returnAccount || "";
  const returnReason = reqBody.returnReason || "";
  const returnTime = reqBody.returnTime || makeDate(6, 11, 0);

  rows.forEach((row) => {
    row.sampleStatus = "4";
    row.returnFlag = "1";
    row.returnReason = returnReason;
    row.returnName = returnName;
    row.returnId = returnAccount;
    row.returnTime = returnTime;
  });
}

function buildProjectCounts(context = {}) {
  const filtered = PENDING_ROWS.filter((row) => {
    if (row.sampleStatus !== "0") return false;
    if (context.inspectType && normalizePathValue(row.inspectType) !== normalizePathValue(context.inspectType)) return false;
    if (context.rollType && normalizePathValue(row.rollType) !== normalizePathValue(context.rollType)) return false;
    return true;
  });

  return PROJECT_META.map((item) => ({
    experimentProjectName: item.experimentProjectName,
    experimentProject: item.experimentProject,
    experimentProjectCount: filtered.filter(
      (row) => normalizePathValue(row.experimentProject) === normalizePathValue(item.experimentProject),
    ).length,
  }));
}

const mock = [
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/inspectionPending\/getList\/([^/]+)\/([^/]+)\/([^/]+)$/,
    method: "post",
    response: ({ body, url }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const match = url.match(/inspectionPending\/getList\/([^/]+)\/([^/]+)\/([^/]+)$/);
      const context = {
        experimentProject: match?.[1],
        inspectType: match?.[2],
        rollType: match?.[3],
      };

      const filtered = filterPendingRows(payload, context);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/experimentProjectCount\/([^/]+)\/([^/]+)$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/experimentProjectCount\/([^/]+)\/([^/]+)$/);
      return createMockResponse(buildProjectCounts({
        inspectType: match?.[1],
        rollType: match?.[2],
      }));
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/inspectionPending\/batchAccept\/([^/]+)$/,
    method: "post",
    response: ({ body, url }) => {
      const reqBody = parseRequestBody(body);
      const ids = resolveIds(reqBody);
      const codes = resolveCodes(reqBody);
      const match = url.match(/batchAccept\/([^/]+)$/);
      const rows = findRowsByIds(ids.length ? ids : codes.map((code) => PENDING_ROWS.find((row) => row.makeCode === code || row.makeNo === code)?.id).filter(Boolean));
      const filteredRows = rows.filter((row) => normalizePathValue(row.sampleStatus) === "0" && normalizePathValue(row.rollType) === normalizePathValue(match?.[1]));

      updateReceivedRows(filteredRows, reqBody);

      return createMockResponse({
        ids,
        codes,
      }, "接样成功");
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/inspectionPending\/batchReturn\/([^/]+)$/,
    method: "post",
    response: ({ body, url }) => {
      const reqBody = parseRequestBody(body);
      const ids = resolveIds(reqBody);
      const match = url.match(/batchReturn\/([^/]+)$/);
      const rows = findRowsByIds(ids).filter(
        (row) => normalizePathValue(row.sampleStatus) === "0" && normalizePathValue(row.rollType) === normalizePathValue(match?.[1]),
      );

      updateReturnedRows(rows, reqBody);

      return createMockResponse({
        idList: ids,
        returnReason: reqBody.returnReason || "",
      }, "退回成功");
    },
  },
];

export default withMockDelay(mock);
