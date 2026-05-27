import { withMockDelay } from "./delay";

const ROLL_TYPE_ENUM = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
};

const INSPECT_TYPE_ENUM = {
  PHYSICS: "0",
  METALLOGRAPHY: "1",
};

const PROJECT_META = [
  { experimentProject: "0", experimentProjectName: "拉伸试验", experimentType: "常规拉伸" },
  { experimentProject: "1", experimentProjectName: "弯曲试验", experimentType: "常规弯曲" },
  { experimentProject: "2", experimentProjectName: "冲击试验", experimentType: "常规冲击" },
  { experimentProject: "3", experimentProjectName: "金相试验", experimentType: "常规金相" },
  { experimentProject: "4", experimentProjectName: "非金属夹杂检验", experimentType: "非金属夹杂" },
  { experimentProject: "5", experimentProjectName: "硬度试验", experimentType: "常规硬度" },
  { experimentProject: "6", experimentProjectName: "杯突试验", experimentType: "常规杯突" },
  { experimentProject: "7", experimentProjectName: "粗糙度试验", experimentType: "粗糙度" },
  { experimentProject: "8", experimentProjectName: "塔形发纹试验", experimentType: "塔形发纹" },
  { experimentProject: "9", experimentProjectName: "淬透性试验", experimentType: "淬透性" },
  { experimentProject: "10", experimentProjectName: "低倍检验", experimentType: "常规低倍" },
  { experimentProject: "11", experimentProjectName: "顶锻/锻平试验", experimentType: "顶锻" },
  { experimentProject: "12", experimentProjectName: "DWTT落锤撕裂试验", experimentType: "落锤" },
  { experimentProject: "13", experimentProjectName: "探伤试验", experimentType: "探伤" },
  { experimentProject: "14", experimentProjectName: "剪切试验", experimentType: "剪切" },
  { experimentProject: "15", experimentProjectName: "成分检验", experimentType: "成分" },
];

const SAMPLE_DIRECTION_VALUES = ["LONGITUDINAL", "TRANSVERSE"];
const SAMPLE_POSITION_LENGTH_VALUES = ["ANY", "HEAD", "MIDDLE", "TAIL"];
const SAMPLE_POSITION_WIDTH_VALUES = ["ANY", "OPERATION_SIDE", "CENTER", "DRIVE_SIDE"];
const SAMPLE_POSITION_THICKNESS_VALUES = ["ANY", "UPPER", "CENTER", "LOWER"];
const SAMPLE_TEMPERATURE_VALUES = ["20℃", "-20℃", "25℃", "200℃"];
const NOTCH_TYPE_VALUES = ["V_TYPE", "U_TYPE", "NONE"];
const TEST_CATEGORY_VALUES = ["高温拉伸", "常规冲击", "常规拉伸", "冷酸", "热酸", "硫印"];
const STEEL_GRADE_VALUES = ["Q235B", "SPHC", "DC01", "Q355B", "HC340LA"];
const PRODUCTION_LINES = ["热轧1线", "热轧2线", "冷轧1线", "冷轧2线"];
const THICKNESS_VALUES = ["1.20", "1.50", "2.00", "2.50", "3.00"];
const RETURN_REASONS = ["样品信息不完整", "样品状态异常", "需要补充委托信息"];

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

function normalizeValue(value) {
  return String(value ?? "");
}

function includesText(value, keyword) {
  if (keyword === undefined || keyword === null || keyword === "") return true;
  return normalizeValue(value).includes(normalizeValue(keyword));
}

function normalizeEntrustedType(value) {
  const text = normalizeValue(value);
  if (!text) return "";
  if (text === "0") return "1";
  if (text === "1") return "2";
  return text;
}

function toMillis(value) {
  if (!value) return Number.NaN;
  const normalized = normalizeValue(value).replace(/-/g, "/");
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
  const inspectType = INSPECT_TYPE_ENUM.PHYSICS;
  const entrustedType = id % 2 === 0 ? "1" : "2";
  const experimentProject = projectMeta.experimentProject;
  const samplePreparationCompletedAt = makeDate(day, 7, (id % 6) * 10);

  return {
    id,
    rollType,
    inspectType,
    entrustedType,
    experimentProject,
    experimentProjectName: projectMeta.experimentProjectName,
    experimentType: projectMeta.experimentType,
    testCategory: TEST_CATEGORY_VALUES[index % TEST_CATEGORY_VALUES.length],
    testItem: projectMeta.experimentProjectName,
    entrustCode: `WT${String(300000 + id)}`,
    entrustmentCode: `WT${String(300000 + id)}`,
    makeNo: `MNO${String(240000 + id)}`,
    makeCode: `MK${String(240000 + id)}`,
    samplePreparationCode: `ZY${String(240000 + id)}`,
    batchNo: `B${String(900000 + id)}`,
    coilNo: `${rollType === ROLL_TYPE_ENUM.HOT_ROLLING ? "HR" : "CR"}${String(540000 + id)}`,
    coilNumber: `${rollType === ROLL_TYPE_ENUM.HOT_ROLLING ? "HR" : "CR"}${String(540000 + id)}`,
    grade: STEEL_GRADE_VALUES[index % STEEL_GRADE_VALUES.length],
    steelGrade: STEEL_GRADE_VALUES[index % STEEL_GRADE_VALUES.length],
    equipmentName: PRODUCTION_LINES[index % PRODUCTION_LINES.length],
    productionLine: PRODUCTION_LINES[index % PRODUCTION_LINES.length],
    thickness: THICKNESS_VALUES[index % THICKNESS_VALUES.length],
    testQuantity: (index % 3) + 1,
    sampleCode: `SY${String(780000 + id)}`,
    sampleDirection: SAMPLE_DIRECTION_VALUES[index % SAMPLE_DIRECTION_VALUES.length],
    sampleTemperature: SAMPLE_TEMPERATURE_VALUES[index % SAMPLE_TEMPERATURE_VALUES.length],
    testTemperature: SAMPLE_TEMPERATURE_VALUES[index % SAMPLE_TEMPERATURE_VALUES.length],
    notchType: NOTCH_TYPE_VALUES[index % NOTCH_TYPE_VALUES.length],
    samplePositionLength: SAMPLE_POSITION_LENGTH_VALUES[index % SAMPLE_POSITION_LENGTH_VALUES.length],
    samplePositionWidth: SAMPLE_POSITION_WIDTH_VALUES[index % SAMPLE_POSITION_WIDTH_VALUES.length],
    samplePositionThickness: SAMPLE_POSITION_THICKNESS_VALUES[index % SAMPLE_POSITION_THICKNESS_VALUES.length],
    sampleLocationLength: SAMPLE_POSITION_LENGTH_VALUES[index % SAMPLE_POSITION_LENGTH_VALUES.length],
    sampleLocationWidth: SAMPLE_POSITION_WIDTH_VALUES[index % SAMPLE_POSITION_WIDTH_VALUES.length],
    sampleLocationThickness: SAMPLE_POSITION_THICKNESS_VALUES[index % SAMPLE_POSITION_THICKNESS_VALUES.length],
    samplePreparationCompletedAt,
    makeupSubmitTime: samplePreparationCompletedAt,
    inspectionSubmitTime: makeDate(day, 9, (id % 6) * 10),
    sampleStatus: "0",
    sampleFlag: id % 3 === 0 ? "1" : "0",
    tagPrintFlag: id % 4 === 0 ? "1" : "0",
    returnFlag: "0",
    returnReason: id % 7 === 0 ? RETURN_REASONS[index % RETURN_REASONS.length] : "",
    returnName: "",
    returnId: "",
    returnTime: "",
    inspectReceiveNumber: "0",
    inspectReceiveTime: "",
    inspectReceiveId: "",
    inspectReceiveName: "",
    makeupSubmitId: `makeup-${id}`,
    makeupSubmitName: `制样员${(id % 8) + 1}`,
    inspectionSubmitId: `submit-${id}`,
    inspectionSubmitName: `提交人${(id % 8) + 1}`,
    inspectSendId: `send-${id}`,
    inspectSendName: `送样人${(id % 6) + 1}`,
    remark: id % 7 === 0 ? "需要复核委托信息" : "",
    auditAccount: "",
    auditName: "",
    auditTime: "",
    auditRejectReason: "",
  };
});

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

function findRowsByIds(ids = []) {
  return ids
    .map((id) => PENDING_ROWS.find((item) => String(item.id) === String(id)))
    .filter(Boolean);
}

function findRowByCode(code) {
  return PENDING_ROWS.find((row) =>
    [
      row.sampleCode,
      row.samplePreparationCode,
      row.makeCode,
      row.makeNo,
      row.entrustmentCode,
      row.entrustCode,
    ].some((item) => normalizeValue(item) === normalizeValue(code)),
  );
}

function findRowsByCodes(codes = []) {
  return codes.map((code) => findRowByCode(code)).filter(Boolean);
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

function filterPendingRows(payload = {}, context = {}) {
  const entrustedType = payload.entrustedType ?? payload.inspectType;

  return PENDING_ROWS.filter((row) => {
    if (row.sampleStatus !== "0") return false;
    if (context.experimentProject && normalizeValue(row.experimentProject) !== normalizeValue(context.experimentProject)) {
      return false;
    }
    if (context.inspectType && normalizeValue(row.inspectType) !== normalizeValue(context.inspectType)) {
      return false;
    }
    if (context.rollType && normalizeValue(row.rollType) !== normalizeValue(context.rollType)) {
      return false;
    }

    if (payload.experimentProject && normalizeValue(row.experimentProject) !== normalizeValue(payload.experimentProject)) {
      return false;
    }
    if (entrustedType !== undefined && entrustedType !== null) {
      if (normalizeValue(row.entrustedType) !== normalizeEntrustedType(entrustedType)) return false;
    }
    if (payload.rollType && normalizeValue(row.rollType) !== normalizeValue(payload.rollType)) {
      return false;
    }
    if (payload.samplePreparationCode && !includesText(row.samplePreparationCode, payload.samplePreparationCode)) return false;
    if (payload.entrustmentCode && !includesText(row.entrustmentCode, payload.entrustmentCode)) return false;
    if (payload.coilNumber && !includesText(row.coilNumber, payload.coilNumber)) return false;
    if (payload.batchNo && !includesText(row.batchNo, payload.batchNo)) return false;
    if (payload.steelGrade && !includesText(row.steelGrade, payload.steelGrade)) return false;
    if (payload.productionLine && !includesText(row.productionLine, payload.productionLine)) return false;
    if (payload.thickness && !includesText(row.thickness, payload.thickness)) return false;
    if (payload.testCategory && !includesText(row.testCategory, payload.testCategory)) return false;
    if (payload.testItem && !includesText(row.testItem, payload.testItem)) return false;
    if (payload.sampleCode && !includesText(row.sampleCode, payload.sampleCode)) return false;
    if (payload.sampleDirection && !includesText(row.sampleDirection, payload.sampleDirection)) return false;
    if (payload.testTemperature && !includesText(row.testTemperature, payload.testTemperature)) return false;
    if (payload.notchType && !includesText(row.notchType, payload.notchType)) return false;
    if (
      !inDateTimeRange(
        row.samplePreparationCompletedAt,
        payload.inspectionTimeStart,
        payload.inspectionTimeEnd,
      )
    ) {
      return false;
    }

    return true;
  });
}

function buildProjectCounts(context = {}) {
  const filtered = PENDING_ROWS.filter((row) => {
    if (row.sampleStatus !== "0") return false;
    if (context.inspectType && normalizeValue(row.inspectType) !== normalizeValue(context.inspectType)) return false;
    if (context.rollType && normalizeValue(row.rollType) !== normalizeValue(context.rollType)) return false;
    return true;
  });

  return PROJECT_META.map((item) => ({
    experimentProjectName: item.experimentProjectName,
    experimentProject: item.experimentProject,
    experimentProjectCount: filtered.filter(
      (row) => normalizeValue(row.experimentProject) === normalizeValue(item.experimentProject),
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
      return createMockResponse(
        buildProjectCounts({
          inspectType: match?.[1],
          rollType: match?.[2],
        }),
      );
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
      const matchedRows = ids.length ? findRowsByIds(ids) : findRowsByCodes(codes);
      const rows = matchedRows.filter(
        (row) => normalizeValue(row.sampleStatus) === "0" && normalizeValue(row.rollType) === normalizeValue(match?.[1]),
      );

      updateReceivedRows(rows, reqBody);

      return createMockResponse(
        {
          ids,
          codes,
        },
        "接样成功",
      );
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
        (row) => normalizeValue(row.sampleStatus) === "0" && normalizeValue(row.rollType) === normalizeValue(match?.[1]),
      );

      updateReturnedRows(rows, reqBody);

      return createMockResponse(
        {
          idList: ids,
          returnReason: reqBody.returnReason || "",
        },
        "退回成功",
      );
    },
  },
];

export default withMockDelay(mock);
