import { withMockDelay } from "./delay";
import {
  EXPERIMENT_PROJECT_OPTIONS,
  INSPECT_TYPE_OPTIONS,
  ROLL_TYPE_OPTIONS,
  SAMPLE_STATUS_OPTIONS,
} from "../constants/inspectionWork.js";
import { TestCategoryEnum } from "../constants/finalProductInspection";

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
    { projectCode: "fixedA12-01", projectName: "厚度_值1", parentProjectName: "厚度", valueType: 0 },
    { projectCode: "fixedA12-02", projectName: "厚度_值2", parentProjectName: "厚度", valueType: 0 },
    { projectCode: "fixedA12-03", projectName: "厚度_值3", parentProjectName: "厚度", valueType: 0 },
    { projectCode: "fixedA12-04", projectName: "厚度_均值", parentProjectName: "厚度", valueType: 0 },
    { projectCode: "A01-02", projectName: "屈服点种类", parentProjectName: "屈服强度", valueType: 2, passOptions: JSON.stringify([{ name: "RP0.2", typeCode: "surrender_point_type", value: "1" }, { name: "Rt0.5", typeCode: "surrender_point_type", value: "2" }, { name: "ReH-上屈服", typeCode: "surrender_point_type", value: "3" }, { name: "ReL-下屈服", typeCode: "surrender_point_type", value: "4" }]) },
    { projectCode: "A01-03", projectName: "屈服点种类(复验)", parentProjectName: "屈服强度", valueType: 3, passOptions: JSON.stringify([{ name: "RP0.2", typeCode: "surrender_point_type", value: "1" }, { name: "Rt0.5", typeCode: "surrender_point_type", value: "2" }, { name: "ReH-上屈服", typeCode: "surrender_point_type", value: "3" }, { name: "ReL-下屈服", typeCode: "surrender_point_type", value: "4" }]) },
    { projectCode: "A01-01", projectName: "屈服强度", parentProjectName: "屈服强度", valueType: 4, rangeType: 2, lowOpsValue: 200, lowOpsType: 1, upOpsValue: 500, upOpsType: 1 },
    { projectCode: "A02-01", projectName: "抗拉强度", parentProjectName: "抗拉强度", valueType: 4, rangeType: 2, lowOpsValue: 300, lowOpsType: 1, upOpsValue: 800, upOpsType: 1 },
    { projectCode: "A03-02", projectName: "标距mm", parentProjectName: "断后伸长率", valueType: 0 },
    { projectCode: "A03-01", projectName: "断后伸长率", parentProjectName: "断后伸长率", valueType: 4, rangeType: 2, lowOpsValue: 20, lowOpsType: 1, upOpsValue: 50, upOpsType: 1 },
  ],
  "1": [
    { projectCode: "B01-01", projectName: "弯曲类型", parentProjectName: "弯曲试验", valueType: 3, passOptions: JSON.stringify([{ name: "三点弯曲", typeCode: "bending_type", value: "1" }, { name: "四点弯曲", typeCode: "bending_type", value: "2" }, { name: "侧弯", typeCode: "bending_type", value: "3" }, { name: "背弯", typeCode: "bending_type", value: "4" }]) },
    { projectCode: "B01-02", projectName: "弯曲角度", parentProjectName: "弯曲试验", valueType: 4, rangeType: 2, lowOpsValue: 180, lowOpsType: 1, upOpsValue: 180, upOpsType: 1 },
    { projectCode: "B01-03", projectName: "弯心直径", parentProjectName: "弯曲试验", valueType: 1, defaultText: "2a" },
    { projectCode: "B01-04", projectName: "试样宽度", parentProjectName: "弯曲试验", valueType: 0 },
  ],
};

const PROJECT_LABEL_MAP = Object.fromEntries(
  EXPERIMENT_PROJECT_OPTIONS.map((item) => [String(item.value), item.label]),
);

const STEEL_GRADE_VALUES = ["Q235B", "Q355B", "SPHC", "DC01", "HC340LA", "HC420LA"];
const TEST_CATEGORY_VALUES = (TestCategoryEnum.options || []).map((item) => item.value);

const SAMPLE_STATUS_PENDING = SAMPLE_STATUS_OPTIONS.options?.[2]?.value || "SAMPLE_PREPARATION_IN_PROGRESS";
const SAMPLE_STATUS_SUBMITTED = SAMPLE_STATUS_OPTIONS.options?.[3]?.value || "TESTING_COMPLETED";
const SAMPLE_STATUS_RETURNED = SAMPLE_STATUS_OPTIONS.options?.[5]?.value || "DELEGATE_RETURNED";

const MAIN_ROW_FIELDS = [
  "id",
  "entrustedId",
  "entrustedCode",
  "makeupCode",
  "makeupId",
  "entrustedType",
  "sampleFlag",
  "tagPrintFlag",
  "gapTypeName",
  "sampleStatus",
  "experimentProjectName",
  "experimentProject",
  "experimentType",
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
  "firstCheckName",
  "firstCheckTime",
  "secondCheckName",
  "secondCheckTime",
  "inspectSendId",
  "inspectSendName",
  "inspectReceiveNumber",
  "inspectReceiveTime",
  "inspectReceiveId",
  "inspectReceiveName",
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
  "equipmentName",
  "testingMachineCode",
  "makeupSampleNum",
  "thick",
  "productionLineName",
  "sampleCode",
  "auditAccount",
  "auditName",
  "auditTime",
  "auditRejectReason",
  "sampleIdList",
  "subVOList",
];

const SUB_ROW_FIELDS = [
  "id",
  "projectCode",
  "sampleCode",
  "parentProjectName",
  "projectName",
  "valueType",
  "passOptions",
  "rangeType",
  "lowOpsValue",
  "lowOpsType",
  "upOpsValue",
  "upOpsType",
  "valueNum",
  "valueText",
  "upOpsOptionKey",
  "lowOpsOptionKey",
  "giveResult",
];

function pad(num) {
  return String(num).padStart(2, "0");
}

function formatDate(date) {
  const target = date instanceof Date ? date : new Date(date);
  return [
    target.getFullYear(),
    pad(target.getMonth() + 1),
    pad(target.getDate()),
  ].join("-") + ` ${pad(target.getHours())}:${pad(target.getMinutes())}:${pad(target.getSeconds())}`;
}

function addMinutes(base, minutes) {
  return new Date(base.getTime() + minutes * 60 * 1000);
}

function pickFields(source, fields) {
  const target = {};
  fields.forEach((key) => {
    if (source[key] !== undefined) {
      target[key] = source[key];
    }
  });
  return target;
}

function cloneMainRow(row) {
  return pickFields(row, MAIN_ROW_FIELDS);
}

function cloneSubRow(row) {
  return pickFields(row, SUB_ROW_FIELDS);
}

function buildInspectionTime(index) {
  return formatDate(addMinutes(new Date("2026-05-01T08:00:00"), index * 17));
}

function buildSubList({ row, seq, projectIndex, experimentProject }) {
  const projectList = SUB_PROJECT_OPTIONS[String(experimentProject)] || [];
  return projectList.map((project, index) => {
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
      id: `${row.id}-${index + 1}`,
      projectCode: project.projectCode,
      sampleCode: row.makeupCode,
      parentProjectName: project.parentProjectName,
      projectName: project.projectName,
      valueType,
      passOptions,
      rangeType: project.rangeType || null,
      lowOpsValue: project.lowOpsValue || null,
      lowOpsType: project.lowOpsType || null,
      upOpsValue: project.upOpsValue || null,
      upOpsType: project.upOpsType || null,
      valueNum,
      valueText,
      upOpsOptionKey: null,
      lowOpsOptionKey: null,
      giveResult: 0,
    };
  });
}

function buildInspectionWorkRow({
  id,
  rollType,
  rollIndex,
  inspectType,
  project,
  projectIndex,
  seq,
  inspectionTime,
  entrustedTypeOverride,
}) {
  const codeSeed = `${rollType.value}${inspectType.value}${project.value}${seq}`;
  const entrustedCode = `EC-${codeSeed}`;
  const makeupCode = `MC-${codeSeed}`;
  const coilNo = `MN-${project.value}-${seq}`;
  const grade = STEEL_GRADE_VALUES[(rollIndex + projectIndex + seq - 1) % STEEL_GRADE_VALUES.length];
  const experimentType = TEST_CATEGORY_VALUES[(projectIndex + seq - 1) % TEST_CATEGORY_VALUES.length] || "";
  const finalEntrustedType = entrustedTypeOverride !== undefined ? String(entrustedTypeOverride) : String(inspectType.value);

  const row = {
    id,
    entrustedId: `ENT-${codeSeed}`,
    entrustedCode,
    makeupCode,
    makeupId: id,
    entrustedType: finalEntrustedType,
    sampleFlag: "0",
    tagPrintFlag: seq % 2 === 0 ? "1" : "0",
    gapTypeName: project.label,
    sampleStatus: SAMPLE_STATUS_PENDING,
    experimentProjectName: project.label,
    experimentProject: String(project.value),
    experimentType,
    determineResult: seq === 1 ? "0" : "1",
    returnFlag: "0",
    returnReason: "",
    returnName: "",
    returnId: "",
    returnTime: "",
    makeupSubmitTime: inspectionTime,
    makeupSubmitId: "system",
    makeupSubmitName: "system",
    inspectionSubmitTime: "",
    inspectionSubmitId: "",
    inspectionSubmitName: "",
    firstCheckName: "",
    firstCheckTime: "",
    secondCheckName: "",
    secondCheckTime: "",
    inspectSendId: "",
    inspectSendName: "",
    inspectReceiveNumber: 0,
    inspectReceiveTime: "",
    inspectReceiveId: "",
    inspectReceiveName: "",
    sampleDirection: seq === 1 ? "TRANSVERSE" : "LONGITUDINAL",
    sampleLocationLength: seq === 1 ? "HEAD" : "MIDDLE",
    sampleLocationWidth: seq === 1 ? "CENTER" : "ANY",
    sampleLocationThickness: seq === 1 ? "UPPER" : "LOWER",
    sampleTemperature: seq === 1 ? "20" : "25",
    coilNo,
    remark: "",
    batchNo: `BATCH-${project.value}-${seq}`,
    inspectType: String(inspectType.value),
    grade,
    equipmentName: `检验设备${project.value}-${seq}`,
    testingMachineCode: `TM-${project.value}-${seq}`,
    makeupSampleNum: 0,
    thick: 0,
    productionLineName: `产线${project.value}`,
    sampleCode: makeupCode,
    auditAccount: "",
    auditName: "",
    auditTime: "",
    auditRejectReason: "",
    sampleIdList: [],
    rollType: String(rollType.value),
  };

  row.subVOList = buildSubList({ row, seq, projectIndex, experimentProject: project.value });
  return row;
}

function buildMockRows() {
  const rows = [];
  let id = 1;
  let timeIndex = 0;

  ROLL_TYPE_OPTIONS.forEach((rollType, rollIndex) => {
    INSPECT_TYPE_OPTIONS.forEach((inspectType) => {
      EXPERIMENT_PROJECT_OPTIONS.forEach((project, projectIndex) => {
        for (let seq = 1; seq <= 2; seq += 1) {
          const inspectionTime = buildInspectionTime(timeIndex);
          timeIndex += 1;

          if (inspectType.value === "1") {
            rows.push(
              buildInspectionWorkRow({
                id,
                rollType,
                rollIndex,
                inspectType,
                project,
                projectIndex,
                seq,
                inspectionTime,
                entrustedTypeOverride: "0",
              }),
            );
            id += 1;

            const inspectionTime2 = buildInspectionTime(timeIndex);
            timeIndex += 1;
            rows.push(
              buildInspectionWorkRow({
                id,
                rollType,
                rollIndex,
                inspectType,
                project,
                projectIndex,
                seq: seq + 0.5,
                inspectionTime: inspectionTime2,
                entrustedTypeOverride: "1",
              }),
            );
            id += 1;
          } else {
            rows.push(
              buildInspectionWorkRow({
                id,
                rollType,
                rollIndex,
                inspectType,
                project,
                projectIndex,
                seq,
                inspectionTime,
              }),
            );
            id += 1;
          }
        }
      });
    });
  });

  return rows;
}

const WORK_ROWS = buildMockRows();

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
  if (body === undefined || body === null) return {};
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

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value ?? "").includes(String(keyword));
}

function normalizeEntrustedType(value) {
  const text = String(value ?? "");
  if (!text) return "";
  if (text === "RAW_FUEL_AUXILIARY" || text === "0") return "0";
  if (text === "TEMPORARY_SAMPLE" || text === "1") return "1";
  return text;
}

function isInRange(value, start, end) {
  if (!start && !end) return true;
  if (!value) return false;
  if (start && String(value) < String(start)) return false;
  if (end && String(value) > String(end)) return false;
  return true;
}

function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current || 1), 1);
  const pageSize = Math.max(Number(size || 15), 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

function getPendingRows() {
  return WORK_ROWS.filter((row) => String(row.sampleStatus) === String(SAMPLE_STATUS_PENDING));
}

function filterRowsForPage(payload = {}, experimentProject, inspectType, rollType) {
  const entrustedType = normalizeEntrustedType(payload.entrustedType);
  const entrustedCodeKeyword = payload.entrustedCode ?? "";
  const gradeKeyword = payload.grade ?? "";
  const batchNoKeyword = payload.batchNo ?? "";
  const makeupCodeKeyword = payload.makeupCode ?? "";
  const coilNoKeyword = payload.coilNo ?? "";
  const experimentTypeKeyword = payload.experimentType ?? "";

  return getPendingRows().filter((row) => {
    if (String(row.experimentProject) !== String(experimentProject)) return false;
    if (String(row.inspectType) !== String(inspectType)) return false;
    if (String(row.rollType) !== String(rollType)) return false;
    if (entrustedType && String(row.entrustedType) !== String(entrustedType)) return false;
    if (!includesText(row.entrustedCode, entrustedCodeKeyword)) return false;
    if (!includesText(row.grade, gradeKeyword)) return false;
    if (!includesText(row.batchNo, batchNoKeyword)) return false;
    if (!includesText(row.makeupCode, makeupCodeKeyword)) return false;
    if (!includesText(row.coilNo, coilNoKeyword)) return false;
    if (!includesText(row.experimentType, experimentTypeKeyword)) return false;
    if (!includesText(row.equipmentName, payload.equipmentName)) return false;
    if (!includesText(row.testingMachineCode, payload.testingMachineCode)) return false;
    if (!isInRange(row.inspectionTime, payload.inspectionTimeStart, payload.inspectionTimeEnd)) {
      return false;
    }
    return true;
  });
}

function updateRowsByIds(ids = [], handler) {
  ids.forEach((id) => {
    const row = WORK_ROWS.find((item) => String(item.id) === String(id));
    if (row) handler(row);
  });
}

function buildExperimentProjectCountList(inspectType, rollType) {
  return EXPERIMENT_PROJECT_OPTIONS.map((project) => {
    const count = WORK_ROWS.filter(
      (row) =>
        String(row.sampleStatus) === String(SAMPLE_STATUS_PENDING) &&
        String(row.inspectType) === String(inspectType) &&
        String(row.rollType) === String(rollType) &&
        String(row.experimentProject) === String(project.value),
    ).length;

    return {
      experimentProjectName: PROJECT_LABEL_MAP[String(project.value)] || project.label,
      experimentProject: String(project.value),
      experimentProjectCount: count,
    };
  });
}

function parsePathParams(url = "") {
  const path = String(url).replace(/^\/mocks/, "");
  const pageListMatch = path.match(
    /\/web\/heatRollInspectionManuf\/inspectionWork\/pageList\/([^/]+)\/([^/]+)\/([^/?#]+)/,
  );
  if (pageListMatch) {
    return {
      experimentProject: decodeURIComponent(pageListMatch[1]),
      inspectType: decodeURIComponent(pageListMatch[2]),
      rollType: decodeURIComponent(pageListMatch[3]),
      type: "pageList",
    };
  }

  const countMatch = path.match(
    /\/web\/heatRollInspectionManuf\/inspectionWork\/experimentProjectCount\/([^/]+)\/([^/?#]+)/,
  );
  if (countMatch) {
    return {
      inspectType: decodeURIComponent(countMatch[1]),
      rollType: decodeURIComponent(countMatch[2]),
      type: "count",
    };
  }

  const retentionMatch = path.match(
    /\/web\/heatRollInspectionManuf\/inspectionWork\/retentionSample\/([^/?#]+)/,
  );
  if (retentionMatch) {
    return {
      rollType: decodeURIComponent(retentionMatch[1]),
      type: "retention",
    };
  }

  const returnMatch = path.match(
    /\/web\/heatRollInspectionManuf\/inspectionWork\/batchReturn\/([^/?#]+)/,
  );
  if (returnMatch) {
    return {
      rollType: decodeURIComponent(returnMatch[1]),
      type: "batchReturn",
    };
  }

  const submitMatch = path.match(/\/web\/heatRollInspectionManuf\/inspectionWork\/submit\/([^/?#]+)/);
  if (submitMatch) {
    return {
      rollType: decodeURIComponent(submitMatch[1]),
      type: "submit",
    };
  }

  const subListMatch = path.match(
    /\/web\/heatRollInspectionManuf\/inspectionWork\/subList\/([^/]+)\/([^/?#]+)/,
  );
  if (subListMatch) {
    return {
      makeupId: decodeURIComponent(subListMatch[1]),
      rollType: decodeURIComponent(subListMatch[2]),
      type: "subList",
    };
  }

  return { type: "unknown" };
}

function getNowString() {
  return formatDate(new Date());
}

const mock = [
  {
    url: "/mocks/web/heatRollInspectionManuf/inspectionWork/pageList/:experimentProject/:inspectType/:rollType",
    method: "post",
    response: ({ url, body }) => {
      const reqBody = parseRequestBody(body);
      const { experimentProject, inspectType, rollType } = parsePathParams(url);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};

      const filtered = filterRowsForPage(payload, experimentProject, inspectType, rollType);

      return createMockResponse({
        list: paginateRows(filtered, current, size).map(cloneMainRow),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/heatRollInspectionManuf/inspectionWork/experimentProjectCount/:inspectType/:rollType",
    method: "get",
    response: ({ url }) => {
      const { inspectType, rollType } = parsePathParams(url);
      return createMockResponse(buildExperimentProjectCountList(inspectType, rollType));
    },
  },
  {
    url: "/mocks/web/heatRollInspectionManuf/inspectionWork/retentionSample/:rollType",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = Array.isArray(reqBody.ids) ? reqBody.ids : [];
      const now = getNowString();

      updateRowsByIds(ids, (row) => {
        row.sampleFlag = "1";
        row.tagPrintFlag = row.tagPrintFlag || "0";
        row.retentionTime = now;
      });

      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/heatRollInspectionManuf/inspectionWork/batchReturn/:rollType",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const ids = Array.isArray(reqBody.idList) ? reqBody.idList : [];
      const returnReason = reqBody.returnReason || "";
      const returnTime = reqBody.returnTime || getNowString();
      const returnAccount = reqBody.returnAccount || "system";
      const returnName = reqBody.returnName || "system";

      updateRowsByIds(ids, (row) => {
        row.sampleStatus = SAMPLE_STATUS_RETURNED;
        row.returnFlag = "1";
        row.returnReason = returnReason;
        row.returnTime = returnTime;
        row.returnId = returnAccount;
        row.returnName = returnName;
      });

      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/heatRollInspectionManuf/inspectionWork/submit/:rollType",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const rows = Array.isArray(reqBody.data) ? reqBody.data : Array.isArray(reqBody) ? reqBody : [];
      const now = getNowString();

      rows.forEach((item) => {
        const row = WORK_ROWS.find((record) => String(record.id) === String(item.id));
        if (!row) return;

        row.sampleStatus = SAMPLE_STATUS_SUBMITTED;
        row.inspectionSubmitTime = now;
        row.inspectionSubmitId = "system";
        row.inspectionSubmitName = "system";
      });

      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/heatRollInspectionManuf/inspectionWork/subList/:makeupId/:rollType",
    method: "post",
    response: ({ url }) => {
      const { makeupId, rollType } = parsePathParams(url);
      const row = WORK_ROWS.find(
        (item) => String(item.id) === String(makeupId) && String(item.rollType) === String(rollType),
      );

      return createMockResponse(row ? row.subList.map(cloneSubRow) : []);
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
