import { withMockDelay } from "./delay";

const ROLL_TYPE_MAP = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
};

const INSPECT_TYPE_MAP = {
  PHYSICS: "0",
  HIGH: "1",
};

const PAGE_STATUS_MAP = {
  PENDING: "PENDING",
  COMPLETE: "COMPLETE",
  RETURNED: "RETURNED",
};

const SMALL_STATUS_MAP = {
  PENDING: "0",
  INSPECTING: "1",
  COMPLETE: "2",
  RETURNED: "3",
  INPUT_RETURNED: "4",
};

const GRADE_OPTIONS = ["Q235B", "SPHC", "DC01", "Q355B", "HC340LA"];
const LINE_OPTIONS = ["Hot Line 1", "Hot Line 2", "Cold Line 1", "Cold Line 2"];
const PROJECT_OPTIONS = [
  { name: "拉伸试验", project: "0", type: "ROUTINE" },
  { name: "弯曲试验", project: "1", type: "ROUTINE" },
  { name: "冲击试验", project: "2", type: "ROUTINE" },
  { name: "金相试验", project: "3", type: "ROUTINE" },
  { name: "非金属夹杂检验", project: "4", type: "ROUTINE" },
  { name: "硬度试验", project: "5", type: "ROUTINE" },
  { name: "杯突试验", project: "6", type: "ROUTINE" },
  { name: "粗糙度试验", project: "7", type: "ROUTINE" },
  { name: "塔形发纹试验", project: "8", type: "ROUTINE" },
  { name: "淬透性试验", project: "9", type: "ROUTINE" },
  { name: "低倍检验", project: "10", type: "ROUTINE" },
  { name: "顶锻/锻平试验", project: "11", type: "ROUTINE" },
  { name: "DWTT落锤撕裂试验", project: "12", type: "PROJECT" },
  { name: "探伤试验", project: "13", type: "ROUTINE" },
  { name: "剪切试验", project: "14", type: "ROUTINE" },
  { name: "成分检验", project: "15", type: "ROUTINE" },
];
const GAP_TYPE_OPTIONS = ["V型", "U型", "无"];
const SAMPLE_DIRECTION_OPTIONS = ["LONGITUDINAL", "TRANSVERSE"];
const SAMPLE_LOCATION_LENGTH_OPTIONS = ["ANY", "HEAD", "MIDDLE", "TAIL"];
const SAMPLE_LOCATION_WIDTH_OPTIONS = [
  "ANY",
  "LEFT_SIDE",
  "CENTER",
  "RIGHT_SIDE",
  "LEFT_QUARTER",
  "RIGHT_QUARTER",
  "LEFT_OR_RIGHT_QUARTER",
];
const SAMPLE_LOCATION_THICKNESS_OPTIONS = [
  "ANY",
  "LEFT_SIDE",
  "CENTER",
  "RIGHT_SIDE",
  "LEFT_QUARTER",
  "RIGHT_QUARTER",
  "LEFT_OR_RIGHT_QUARTER",
];
const SAMPLE_TEMPERATURE_OPTIONS = ["20℃", "-20℃", "25℃", "200℃"];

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
  return String(value ?? "").includes(String(keyword));
}

function paginateRows(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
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
  if (!text) return INSPECT_TYPE_MAP.PHYSICS;
  if (text === "PHYSICS" || text === "0") return INSPECT_TYPE_MAP.PHYSICS;
  if (text === "HIGH" || text === "1") return INSPECT_TYPE_MAP.HIGH;
  return text;
}

function normalizeEntrustedType(value) {
  const text = String(value ?? "");
  if (!text) return text;
  if (text === "0") return "1";
  if (text === "1") return "2";
  return text;
}

function parseIdList(input) {
  if (Array.isArray(input)) return input;
  if (Array.isArray(input?.idList)) return input.idList;
  if (Array.isArray(input?.ids)) return input.ids;
  return [];
}

function pick(source, keys) {
  return keys.reduce((acc, key) => {
    acc[key] = source[key];
    return acc;
  }, {});
}

function makeDate(day, hour = 8, minute = 0) {
  return `2026-04-${day} ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`;
}

function makePageRecord(index) {
  const id = index + 1;
  const day = String((id % 28) + 1).padStart(2, "0");
  const rollType = id % 2 === 0 ? ROLL_TYPE_MAP.HOT_ROLLING : ROLL_TYPE_MAP.COLD_ROLLING;
  const inspectType = id % 3 === 0 ? INSPECT_TYPE_MAP.HIGH : INSPECT_TYPE_MAP.PHYSICS;
  const grade = GRADE_OPTIONS[index % GRADE_OPTIONS.length];
  const status =
    id % 7 === 0
      ? PAGE_STATUS_MAP.RETURNED
      : id % 3 === 0
        ? PAGE_STATUS_MAP.COMPLETE
        : PAGE_STATUS_MAP.PENDING;

  return {
    id,
    rollType,
    inspectType,
    batchNo: `B${String(900000 + id)}`,
    entrustedCode: `WT${String(320000 + id)}`,
    entrustedType: id % 2 === 0 ? 1 : 2,
    entrustedKind: [0, 1, 2][index % 3],
    entrustedStatus: status,
    urgent: id % 3 === 0 ? 1 : 0,
    coilNo: `${rollType === ROLL_TYPE_MAP.HOT_ROLLING ? "HR" : "CR"}${String(540000 + id)}`,
    grade,
    thick: Number((1.2 + (index % 5) * 0.3).toFixed(1)),
    sampleNum: (index % 4) + 1,
    entrustedTime: makeDate(day, 8, (id % 6) * 10),
    productionLineName: LINE_OPTIONS[index % LINE_OPTIONS.length],
    productTime: makeDate(day, 9, (id % 6) * 10),
    samplingTime: makeDate(day, 10, (id % 6) * 10),
    returnReason: status === PAGE_STATUS_MAP.RETURNED ? "标签信息不完整" : "",
    returnName: status === PAGE_STATUS_MAP.RETURNED ? "mock_user" : "",
    returnId: status === PAGE_STATUS_MAP.RETURNED ? `return-${id}` : "",
    returnTime: status === PAGE_STATUS_MAP.RETURNED ? makeDate(day, 11, (id % 6) * 10) : "",
    remark: id % 5 === 0 ? "需要补充制样信息" : "",
  };
}

function makeSmallRecord(pageRecord, index) {
  const day = String((pageRecord.id % 28) + 1).padStart(2, "0");
  const childId = Number(`${pageRecord.id}${index + 1}`);
  const sampleStatus =
    pageRecord.entrustedStatus === PAGE_STATUS_MAP.RETURNED
      ? SMALL_STATUS_MAP.RETURNED
      : index === 0
        ? SMALL_STATUS_MAP.COMPLETE
        : index % 2 === 0
          ? SMALL_STATUS_MAP.INSPECTING
          : SMALL_STATUS_MAP.PENDING;

  return {
    id: childId,
    parentId: pageRecord.id,
    rollType: pageRecord.rollType,
    entrustedId: pageRecord.id,
    entrustedCode: pageRecord.entrustedCode,
    makeupCode: `MK${String(800000 + childId)}`,
    entrustedType: pageRecord.entrustedType,
    sampleFlag: 1,
    tagPrintFlag: index % 2 === 0 ? "1" : "0",
    gapTypeName: GAP_TYPE_OPTIONS[index % GAP_TYPE_OPTIONS.length],
    sampleStatus,
    experimentProjectName: PROJECT_OPTIONS[index % PROJECT_OPTIONS.length].name,
    experimentProject: PROJECT_OPTIONS[index % PROJECT_OPTIONS.length].project,
    experimentType: PROJECT_OPTIONS[index % PROJECT_OPTIONS.length].type,
    // Backward compatibility for historical typo fields.
    experiamtProjectName: PROJECT_OPTIONS[index % PROJECT_OPTIONS.length].name,
    experiamtProject: PROJECT_OPTIONS[index % PROJECT_OPTIONS.length].project,
    experiamtType: PROJECT_OPTIONS[index % PROJECT_OPTIONS.length].type,
    determineResult: sampleStatus === SMALL_STATUS_MAP.COMPLETE ? 1 : 0,
    returnFlag: sampleStatus === SMALL_STATUS_MAP.RETURNED ? 1 : 0,
    returnReason: sampleStatus === SMALL_STATUS_MAP.RETURNED ? pageRecord.returnReason : "",
    returnName: sampleStatus === SMALL_STATUS_MAP.RETURNED ? pageRecord.returnName : "",
    returnId: sampleStatus === SMALL_STATUS_MAP.RETURNED ? pageRecord.returnId : "",
    returnTime: sampleStatus === SMALL_STATUS_MAP.RETURNED ? pageRecord.returnTime : "",
    makeupSubmitTime: makeDate(day, 7, index * 10),
    makeupSubmitId: `makeup-${childId}`,
    makeupSubmitName: "mock_user",
    inspectionSubmitTime: sampleStatus === SMALL_STATUS_MAP.COMPLETE ? makeDate(day, 12, index * 10) : "",
    inspectionSubmitId: sampleStatus === SMALL_STATUS_MAP.COMPLETE ? `inspect-${childId}` : "",
    inspectionSubmitName: sampleStatus === SMALL_STATUS_MAP.COMPLETE ? "mock_inspector" : "",
    inspectSendId: `send-${childId}`,
    inspectSendName: "mock_sender",
    inspectReciveNumber: index + 1,
    inspectReciveTime: makeDate(day, 13, index * 10),
    inspectReciveId: `receive-${childId}`,
    inspectReciveName: "mock_receiver",
    sampleDirection: SAMPLE_DIRECTION_OPTIONS[index % SAMPLE_DIRECTION_OPTIONS.length],
    sampleLocationLength: SAMPLE_LOCATION_LENGTH_OPTIONS[index % SAMPLE_LOCATION_LENGTH_OPTIONS.length],
    sampleLocationWidth: SAMPLE_LOCATION_WIDTH_OPTIONS[index % SAMPLE_LOCATION_WIDTH_OPTIONS.length],
    sampleLocationThickness: SAMPLE_LOCATION_THICKNESS_OPTIONS[index % SAMPLE_LOCATION_THICKNESS_OPTIONS.length],
    sampleTemperature: SAMPLE_TEMPERATURE_OPTIONS[index % SAMPLE_TEMPERATURE_OPTIONS.length],
    coilNo: pageRecord.coilNo,
    remark: index % 3 === 0 ? "需要关注" : "",
    batchNo: pageRecord.batchNo,
    inspectType: pageRecord.inspectType,
    grade: pageRecord.grade,
  };
}

function toPageRow(record) {
  return pick(record, [
    "id",
    "inspectType",
    "batchNo",
    "entrustedCode",
    "entrustedType",
    "entrustedKind",
    "entrustedStatus",
    "urgent",
    "coilNo",
    "grade",
    "thick",
    "sampleNum",
    "entrustedTime",
    "productionLineName",
    "productTime",
    "samplingTime",
    "returnReason",
    "returnName",
    "returnId",
    "returnTime",
    "remark",
  ]);
}

function toSmallRow(record) {
  return pick(record, [
    "id",
    "entrustedId",
    "entrustedCode",
    "makeupCode",
    "entrustedType",
    "sampleFlag",
    "tagPrintFlag",
    "gapTypeName",
    "sampleStatus",
    "experimentProjectName",
    "experimentProject",
    "experimentType",
    "experiamtProjectName",
    "experiamtProject",
    "experiamtType",
    "determineResult",
    "returnFlag",
    "returnReason",
    "returnName",
    "returnId",
    "returnTime",
    "makeupSubmitTime",
    "makeupSubmitId",
    "makeupSubmitName",
    "inspectionSubmitTime",
    "inspectionSubmitId",
    "inspectionSubmitName",
    "inspectSendId",
    "inspectSendName",
    "inspectReciveNumber",
    "inspectReciveTime",
    "inspectReciveId",
    "inspectReciveName",
    "sampleDirection",
    "sampleLocationLength",
    "sampleLocationWidth",
    "sampleLocationThickness",
    "sampleTemperature",
    "coilNo",
    "remark",
    "batchNo",
    "inspectType",
    "grade",
  ]);
}

const PAGE_ROWS = Array.from({ length: 72 }).map((_, index) => makePageRecord(index));
const SMALL_ROWS = PAGE_ROWS.flatMap((pageRow) => {
  const childCount = 2 + (pageRow.id % 3);
  return Array.from({ length: childCount }).map((_, index) => makeSmallRecord(pageRow, index));
});

function findPageRowById(id) {
  return PAGE_ROWS.find((item) => String(item.id) === String(id));
}

function findSmallRowById(id) {
  return SMALL_ROWS.find((item) => String(item.id) === String(id));
}

function findSmallRowsByParentId(parentId, rollType) {
  return SMALL_ROWS.filter(
    (item) => String(item.parentId) === String(parentId) && String(item.rollType) === String(rollType),
  );
}

function filterPageRows(payload = {}) {
  return PAGE_ROWS.filter((row) => {
    if (payload.inspectType !== undefined && payload.inspectType !== null) {
      if (String(row.inspectType) !== String(payload.inspectType)) return false;
    }
    if (payload.rollType && String(row.rollType) !== String(normalizeRollType(payload.rollType))) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    if (!includesText(row.entrustedCode, payload.entrustedCode)) return false;
    if (payload.entrustedType !== undefined && payload.entrustedType !== null) {
      if (String(row.entrustedType) !== String(normalizeEntrustedType(payload.entrustedType))) return false;
    }
    if (payload.entrustedKind !== undefined && payload.entrustedKind !== null) {
      if (String(row.entrustedKind) !== String(payload.entrustedKind)) return false;
    }
    if (payload.entrustedStatus && String(row.entrustedStatus) !== String(payload.entrustedStatus)) return false;
    if (payload.urgent !== undefined && payload.urgent !== null) {
      if (String(row.urgent) !== String(payload.urgent)) return false;
    }
    if (!includesText(row.coilNo, payload.coilNo)) return false;
    if (!includesText(row.grade, payload.grade)) return false;
    if (!includesText(row.thick, payload.thick)) return false;
    if (!includesText(row.sampleNum, payload.sampleNum)) return false;
    if (!includesText(row.entrustedTime, payload.entrustedTime)) return false;
    if (!includesText(row.productionLineName, payload.productionLineName)) return false;
    if (!includesText(row.productTime, payload.productTime)) return false;
    if (!includesText(row.samplingTime, payload.samplingTime)) return false;
    if (!includesText(row.returnReason, payload.returnReason)) return false;
    if (!includesText(row.returnName, payload.returnName)) return false;
    if (!includesText(row.returnId, payload.returnId)) return false;
    if (!includesText(row.returnTime, payload.returnTime)) return false;
    if (!includesText(row.remark, payload.remark)) return false;
    return true;
  });
}

function updatePageRowsByIds(ids, updater) {
  ids.forEach((id) => {
    const row = findPageRowById(id);
    if (row) updater(row);
  });
}

function updateSmallRowsByIds(ids, updater) {
  ids.forEach((id) => {
    const row = findSmallRowById(id);
    if (row) updater(row);
  });
}

function updateSmallRowsByParentIds(parentIds, updater) {
  parentIds.forEach((parentId) => {
    SMALL_ROWS.filter((item) => String(item.parentId) === String(parentId)).forEach((row) => updater(row));
  });
}

function applyReturn(reqBody) {
  const ids = parseIdList(reqBody);
  const returnReason = reqBody.returnReason || "";
  const returnName = reqBody.returnName || "";
  const returnAccount = reqBody.returnAccount || "";
  const returnTime = reqBody.returnTime || "";

  updatePageRowsByIds(ids, (row) => {
    row.entrustedStatus = PAGE_STATUS_MAP.RETURNED;
    row.returnReason = returnReason;
    row.returnName = returnName;
    row.returnId = returnAccount || row.returnId;
    row.returnTime = returnTime;
  });

  updateSmallRowsByIds(ids, (row) => {
    row.sampleStatus = SMALL_STATUS_MAP.RETURNED;
    row.returnFlag = 1;
    row.returnReason = returnReason;
    row.returnName = returnName;
    row.returnId = returnAccount || row.returnId;
    row.returnTime = returnTime;
    row.determineResult = 0;
  });

  updateSmallRowsByParentIds(ids, (row) => {
    row.sampleStatus = SMALL_STATUS_MAP.RETURNED;
    row.returnFlag = 1;
    row.returnReason = returnReason;
    row.returnName = returnName;
    row.returnId = returnAccount || row.returnId;
    row.returnTime = returnTime;
    row.determineResult = 0;
  });
}

function applyRetention(reqBody) {
  const ids = parseIdList(reqBody);
  const _estimatedOutBoundTime = reqBody.estimatedOutBoundTime || "";
  const _location = reqBody.location || "";

  // The Swagger response does not expose retention fields, so we keep this as a no-op.
  void ids;
  void _estimatedOutBoundTime;
  void _location;
}

function applyPageComplete(ids) {
  updatePageRowsByIds(ids, (row) => {
    row.entrustedStatus = PAGE_STATUS_MAP.COMPLETE;
  });

  updateSmallRowsByParentIds(ids, (row) => {
    row.sampleStatus = SMALL_STATUS_MAP.COMPLETE;
    row.determineResult = 1;
    row.returnFlag = 0;
    row.returnReason = "";
    row.returnName = "";
    row.returnId = "";
    row.returnTime = "";
    row.inspectionSubmitTime = row.inspectionSubmitTime || row.makeupSubmitTime;
  });
}

function applySmallComplete(ids) {
  updateSmallRowsByIds(ids, (row) => {
    row.sampleStatus = SMALL_STATUS_MAP.COMPLETE;
    row.determineResult = 1;
    row.returnFlag = 0;
    row.returnReason = "";
    row.returnName = "";
    row.returnId = "";
    row.returnTime = "";
    row.inspectionSubmitTime = row.inspectionSubmitTime || row.makeupSubmitTime;
  });
}

function applyPrintFlagToSmall(ids) {
  updateSmallRowsByIds(ids, (row) => {
    row.tagPrintFlag = "1";
  });
}

function applyPrintFlagToEntrustment(ids) {
  updateSmallRowsByParentIds(ids, (row) => {
    row.tagPrintFlag = "1";
  });
}

const mock = [
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/samplePreparationReturn\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applyReturn(reqBody);
      return createMockResponse({});
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/samplePreparationRetentionSample\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applyRetention(reqBody);
      return createMockResponse({});
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/samplePreparationPage\/([^/]+)\/([^/]+)$/,
    method: "post",
    response: ({ body, url }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const match = url.match(/samplePreparationPage\/([^/]+)\/([^/]+)$/);
      const inspectType = normalizeInspectType(match?.[1]);
      const rollType = normalizeRollType(match?.[2]);

      const filtered = filterPageRows({
        ...payload,
        inspectType,
        rollType,
      });

      return createMockResponse({
        list: paginateRows(filtered.map(toPageRow), current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/updatePrintFlag\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applyPrintFlagToSmall(parseIdList(reqBody));
      return createMockResponse({});
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/samplePreparationUpdatePrintFlag\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applyPrintFlagToEntrustment(parseIdList(reqBody));
      return createMockResponse({});
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/samplePreparationSmallComplete\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applySmallComplete(parseIdList(reqBody));
      return createMockResponse({});
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/samplePreparationListComplete\/([^/]+)$/,
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      applyPageComplete(parseIdList(reqBody));
      return createMockResponse({});
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionEntrusted\/samplePreparationListSmall\/([^/]+)\/([^/]+)$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/samplePreparationListSmall\/([^/]+)\/([^/]+)$/);
      const entrustmentId = match?.[1];
      const rollType = normalizeRollType(match?.[2]);
      const list = findSmallRowsByParentId(entrustmentId, rollType).map(toSmallRow);

      return createMockResponse(list);
    },
  },
];

export default withMockDelay(mock);
