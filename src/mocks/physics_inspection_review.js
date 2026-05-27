import { withMockDelay } from "./delay";

const PROJECTS = [
  { experimentProject: "0", experimentProjectName: "拉伸试验" },
  { experimentProject: "1", experimentProjectName: "弯曲试验" },
  { experimentProject: "2", experimentProjectName: "冲击试验" },
  { experimentProject: "3", experimentProjectName: "金相试验" },
  { experimentProject: "4", experimentProjectName: "非金属夹杂检验" },
  { experimentProject: "5", experimentProjectName: "硬度试验" },
  { experimentProject: "6", experimentProjectName: "杯突试验" },
  { experimentProject: "7", experimentProjectName: "粗糙度试验" },
  { experimentProject: "8", experimentProjectName: "塔形发纹试验" },
  { experimentProject: "9", experimentProjectName: "淬透性试验" },
  { experimentProject: "10", experimentProjectName: "低倍检验" },
  { experimentProject: "11", experimentProjectName: "顶锻/锻平试验" },
  { experimentProject: "12", experimentProjectName: "DWTT落锤撕裂试验" },
  { experimentProject: "13", experimentProjectName: "探伤试验" },
  { experimentProject: "14", experimentProjectName: "剪切试验" },
  { experimentProject: "15", experimentProjectName: "成分检验" },
];

const GRADE_OPTIONS = ["Q235B", "SPHC", "Q355B", "HC340LA", "DC01", "S355J2"];
const INSPECTOR_OPTIONS = ["张三", "李四", "王五", "赵六"];
const PRODUCTION_LINE_OPTIONS = ["热轧1线", "热轧2线", "冷轧1线", "冷轧2线"];

const EXPERIMENT_TYPE_OPTIONS = [
  { experimentProject: "0", experimentType: "常规拉伸" },
  { experimentProject: "1", experimentType: "常规弯曲" },
  { experimentProject: "2", experimentType: "常规冲击" },
  { experimentProject: "3", experimentType: "常规金相" },
  { experimentProject: "4", experimentType: "非金属夹杂" },
  { experimentProject: "5", experimentType: "常规硬度" },
  { experimentProject: "6", experimentType: "常规杯突" },
  { experimentProject: "7", experimentType: "粗糙度" },
  { experimentProject: "8", experimentType: "塔形发纹" },
  { experimentProject: "9", experimentType: "淬透性" },
  { experimentProject: "10", experimentType: "常规低倍" },
  { experimentProject: "11", experimentType: "顶锻" },
  { experimentProject: "12", experimentType: "落锤" },
  { experimentProject: "13", experimentType: "探伤" },
  { experimentProject: "14", experimentType: "剪切" },
  { experimentProject: "15", experimentType: "成分" },
];

const ROLL_TYPE_MAP = {
  HOT_ROLLING: "0",
  COLD_ROLLING: "1",
};

const INSPECT_TYPE_MAP = {
  RAW_FUEL_AUXILIARY: "0",
  TEMPORARY_SAMPLE: "1",
};

const SUB_PROJECT_OPTIONS = {
  "0": [
    { projectCode: "fixedA01-01", projectName: "试样实测厚度", parentProjectName: "试样实测厚度", valueType: 0 },
    { projectCode: "fixedA02-01", projectName: "试样实测宽度", parentProjectName: "试样实测宽度", valueType: 0 },
    { projectCode: "fixedA03-01", projectName: "屈服点力值", parentProjectName: "屈服点力值", valueType: 0 },
    { projectCode: "fixedA04-01", projectName: "断裂点力值", parentProjectName: "断裂点力值", valueType: 0 },
    { projectCode: "fixedA05-01", projectName: "标距", parentProjectName: "标距", valueType: 0 },
    { projectCode: "fixedA06-01", projectName: "断后标距", parentProjectName: "断后标距", valueType: 0 },
    { projectCode: "fixedA07-01", projectName: "试验机编号", parentProjectName: "试验机编号", valueType: 1, defaultText: "SL30TX" },
    { projectCode: "fixedA08-01", projectName: "宽度_值1", parentProjectName: "宽度", valueType: 0 },
    { projectCode: "fixedA08-02", projectName: "宽度_值2", parentProjectName: "宽度", valueType: 0 },
    { projectCode: "fixedA08-03", projectName: "宽度_值3", parentProjectName: "宽度", valueType: 0 },
    { projectCode: "fixedA08-04", projectName: "宽度_均值", parentProjectName: "宽度", valueType: 0 },
    { projectCode: "A01-01", projectName: "屈服强度", parentProjectName: "屈服强度", valueType: 4, rangeType: 2, lowOpsValue: 200, lowOpsType: 1, upOpsValue: 500, upOpsType: 1 },
    { projectCode: "A02-01", projectName: "抗拉强度", parentProjectName: "抗拉强度", valueType: 4, rangeType: 2, lowOpsValue: 300, lowOpsType: 1, upOpsValue: 800, upOpsType: 1 },
    { projectCode: "A03-01", projectName: "断后伸长率", parentProjectName: "断后伸长率", valueType: 4, rangeType: 2, lowOpsValue: 20, lowOpsType: 1, upOpsValue: 50, upOpsType: 1 },
  ],
  "1": [
    { projectCode: "fixedB01-01", projectName: "弯曲类型", parentProjectName: "弯曲试验", valueType: 2, passOptions: JSON.stringify([{ name: "三点弯曲", typeCode: "bending_type", value: "1" }, { name: "四点弯曲", typeCode: "bending_type", value: "2" }, { name: "侧弯", typeCode: "bending_type", value: "3" }, { name: "背弯", typeCode: "bending_type", value: "4" }]) },
    { projectCode: "fixedB01-02", projectName: "弯曲角度", parentProjectName: "弯曲试验", valueType: 4, rangeType: 2, lowOpsValue: 180, lowOpsType: 1, upOpsValue: 180, upOpsType: 1 },
    { projectCode: "fixedB01-03", projectName: "弯心直径", parentProjectName: "弯曲试验", valueType: 1, defaultText: "2a" },
    { projectCode: "fixedB01-04", projectName: "试样宽度", parentProjectName: "弯曲试验", valueType: 0 },
  ],
  "2": [
    { projectCode: "fixedC01-01", projectName: "冲击吸收能量", parentProjectName: "冲击试验", valueType: 4, rangeType: 2, lowOpsValue: 47, lowOpsType: 1, upOpsValue: 1000, upOpsType: 1 },
    { projectCode: "fixedC01-02", projectName: "冲击温度", parentProjectName: "冲击试验", valueType: 0 },
  ],
};

const projectIndexMap = PROJECTS.reduce((map, project, index) => {
  map[project.experimentProject] = index;
  return map;
}, {});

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

function buildProjectListItem(experimentProject, recordId, index, itemIndex) {
  const projectOptions = SUB_PROJECT_OPTIONS[String(experimentProject)] || [];
  const projectIndex = (index + itemIndex) % projectOptions.length;
  const project = projectOptions[projectIndex];
  if (!project) return null;

  const valueType = project.valueType || 0;
  let valueNum = null;
  let valueText = null;
  let passOptions = null;

  if (valueType === 0) {
    valueNum = Number((Math.random() * 50 + 10).toFixed(2));
  } else if (valueType === 1) {
    valueText = project.defaultText || "";
  } else if (valueType === 2 || valueType === 3) {
    passOptions = project.passOptions || null;
  }

  return {
    id: recordId * 100 + itemIndex + 1,
    entrustedId: recordId,
    sampleId: recordId,
    resultId: recordId,
    standardId: `STD-${experimentProject}-${itemIndex}`,
    projectId: `PROJ-${experimentProject}-${itemIndex}`,
    projectCode: project.projectCode,
    parentProjectName: project.parentProjectName,
    projectName: project.projectName,
    roundDigits: 2,
    roundRule: 1,
    valueType,
    passOptions,
    checkedOptions: "",
    rangeType: project.rangeType || null,
    lowOpsValue: project.lowOpsValue || null,
    lowOpsType: project.lowOpsType || null,
    upOpsValue: project.upOpsValue || null,
    upOpsType: project.upOpsType || null,
    qualified: index % 2,
    valueNum,
    valueText,
    upOpsOptionKey: "",
    lowOpsOptionKey: "",
    giveResult: 1,
    originInspectionResult: valueNum ? String(valueNum.toFixed(2)) : valueText,
    modifyInspectionResult: valueNum ? String((valueNum * (0.95 + Math.random() * 0.1)).toFixed(2)) : valueText,
    inspectionTime: makeDate(18, 10, 30),
    inspectionId: `USER-${recordId}`,
    inspectionName: INSPECTOR_OPTIONS[index % INSPECTOR_OPTIONS.length],
    modifyRule: "",
    orderNum: itemIndex + 1,
    projectFlag: 2,
    projectldFlag: 0,
    makeupId: recordId,
    makeupCode: `MK2026${String(recordId).padStart(4, "0")}`,
    remark: "",
  };
}

function buildProjectList(experimentProject, recordId, index) {
  const result = [];
  for (let i = 0; i < 3; i++) {
    const projectItem = buildProjectListItem(experimentProject, recordId, index, i);
    if (projectItem) {
      result.push(projectItem);
    }
  }
  return result;
}

function makeReviewRecord(project, index, rowIndex) {
  const projectIdx = projectIndexMap[project.experimentProject];
  const day = ((projectIdx + 1) % 28) + 1;
  const serial = String(1000 + rowIndex + 1).padStart(4, "0");
  const grade = GRADE_OPTIONS[(projectIdx + index) % GRADE_OPTIONS.length];
  const inspectionSubmitName = INSPECTOR_OPTIONS[index % INSPECTOR_OPTIONS.length];
  const inspectType = index % 2 === 0 ? INSPECT_TYPE_MAP.RAW_FUEL_AUXILIARY : INSPECT_TYPE_MAP.TEMPORARY_SAMPLE;
  const rollType = rowIndex % 2 === 0 ? ROLL_TYPE_MAP.HOT_ROLLING : ROLL_TYPE_MAP.COLD_ROLLING;
  const determineResult = rowIndex % 2 === 0 ? 0 : 1;

  const record = {
    id: rowIndex + 1,
    entrustedId: rowIndex + 1,
    entrustedCode: `WT2026${serial}`,
    makeupCode: `MK2026${serial}`,
    entrustedType: parseInt(inspectType),
    sampleFlag: index % 2,
    tagPrintFlag: String(index % 2),
    gapTypeName: project.experimentProject === "0" ? "V型" : project.experimentProject === "1" ? "U型" : "无",
    sampleStatus: "2",
    experimentProjectName: project.experimentProjectName,
    experimentProject: project.experimentProject,
    experimentType: EXPERIMENT_TYPE_OPTIONS.find(item => item.experimentProject === project.experimentProject)?.experimentType || "",
    determineResult,
    returnFlag: 0,
    returnReason: "",
    returnName: "",
    returnId: "",
    returnTime: "",
    makeupSubmitTime: makeDate(day, 10, index * 5),
    makeupSubmitId: `USER-${1000 + rowIndex}`,
    makeupSubmitName: inspectionSubmitName,
    inspectionSubmitTime: makeDate(day, 9 + (index % 3), index * 10),
    inspectionSubmitId: `USER-${1001 + rowIndex}`,
    inspectionSubmitName: inspectionSubmitName,
    inspectSendId: `USER-${1002 + rowIndex}`,
    inspectSendName: INSPECTOR_OPTIONS[(index + 1) % INSPECTOR_OPTIONS.length],
    inspectReceiveNumber: 3,
    inspectReceiveTime: makeDate(day, 11, index * 5),
    inspectReceiveId: `USER-${1003 + rowIndex}`,
    inspectReceiveName: INSPECTOR_OPTIONS[(index + 2) % INSPECTOR_OPTIONS.length],
    sampleDirection: index % 2 === 0 ? "TRANSVERSE" : "LONGITUDINAL",
    sampleLocationLength: String(index % 4),
    sampleLocationWidth: String(index % 7),
    sampleLocationThickness: String(index % 4),
    sampleTemperature: "常温",
    coilNo: `${rollType === ROLL_TYPE_MAP.HOT_ROLLING ? "HR" : "CR"}2026${serial}`,
    remark: index % 4 === 0 ? "备注信息" : "",
    batchNo: `B2026${serial}`,
    inspectType: inspectType,
    grade,
    equipmentName: "万能试验机",
    testingMachineCode: `YM-${2020 + rowIndex}`,
    auditAccount: "",
    auditName: "",
    auditTime: "",
    auditRejectReason: "",
    makeupSampleNum: 3,
    sampleCode: `TC2026${serial}`,
    thick: Number((1.2 + (index % 5) * 0.25).toFixed(2)),
    productionLineName: PRODUCTION_LINE_OPTIONS[(projectIdx + index) % PRODUCTION_LINE_OPTIONS.length],
  };

  record.projectList = buildProjectList(project.experimentProject, record.id, index);

  return record;
}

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
  const resolvedInspectType = String(inspectType ?? "");
  const resolvedRollType = normalizeRollType(rollType);
  const entrustedType = resolvedInspectType;
  const inspectionTimeStart = resolvePayloadValue(payload, "inspectionTimeStart");
  const inspectionTimeEnd = resolvePayloadValue(payload, "inspectionTimeEnd");
  const entrustCode = resolvePayloadValue(payload, "entrustCode", "entrustmentCode");
  const grade = resolvePayloadValue(payload, "grade", "steelGrade");
  const experimentType = resolvePayloadValue(payload, "experimentType", "testCategory");
  const makeupCode = resolvePayloadValue(payload, "makeupCode", "samplePreparationCode");
  const coilNo = resolvePayloadValue(payload, "coilNo", "coilNumber");
  const batchNo = resolvePayloadValue(payload, "batchNo");
  const entrustedKind = resolvePayloadValue(payload, "entrustedKind");
  const sampleStatus = resolvePayloadValue(payload, "sampleStatus");
  const shiftType = resolvePayloadValue(payload, "shiftType");

  return REVIEW_ROWS.filter((row) => {
    if (resolvedProject && String(row.experimentProject) !== resolvedProject) return false;
    if (entrustedType && String(row.entrustedType) !== entrustedType) return false;
    if (!includesText(row.grade, grade)) return false;
    if (!includesText(row.entrustedCode, entrustCode)) return false;
    if (!includesText(row.coilNo, coilNo)) return false;
    if (!includesText(row.batchNo, batchNo)) return false;
    if (!includesText(row.makeupCode, makeupCode)) return false;
    if (!includesText(row.experimentType, experimentType)) return false;
    if (!isWithinRange(row.inspectionSubmitTime, inspectionTimeStart, inspectionTimeEnd)) return false;
    if (entrustedKind && String(row.entrustedKind || "") !== String(entrustedKind)) return false;
    if (sampleStatus && String(row.sampleStatus) !== String(sampleStatus)) return false;
    if (shiftType && String(row.shiftType || "") !== String(shiftType)) return false;
    return true;
  });
}

function getCountRows(inspectType, rollType) {
  const resolvedInspectType = String(inspectType ?? "");
  const resolvedRollType = normalizeRollType(rollType);

  return PROJECTS.map((project) => {
    const count = REVIEW_ROWS.filter((row) => {
      const matchInspectType = !resolvedInspectType || String(row.inspectType) === resolvedInspectType;
      return (
        String(row.experimentProject) === String(project.experimentProject) &&
        matchInspectType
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
  });
}

function applyReject(ids, reason) {
  const auditTime = buildAuditTime();
  updateRowsByIds(ids, (row) => {
    row.auditAccount = "mock_auditor";
    row.auditName = "mock_auditor";
    row.auditTime = auditTime;
    row.auditRejectReason = reason;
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
