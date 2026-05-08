import { withMockDelay } from "./delay";
import {
  EXPERIMENT_PROJECT_OPTIONS,
  INSPECT_TYPE_OPTIONS,
  ROLL_TYPE_OPTIONS,
  SAMPLE_STATUS_OPTIONS,
} from "../constants/inspectionWork.js";
import { TestCategoryEnum } from "../constants/finalProductInspection";
import { normalizeQueryPayload } from "../views/inspectWorkSetting/fnalProductInspection/physics/inspectionQuery/constants/index.js";

const PROJECT_LABEL_MAP = Object.fromEntries(
  EXPERIMENT_PROJECT_OPTIONS.map((item) => [String(item.value), item.label]),
);
const STEEL_GRADE_VALUES = ["Q235B", "Q355B", "SPHC", "DC01", "HC340LA", "HC420LA"];
const TEST_CATEGORY_VALUES = (TestCategoryEnum.options || []).map((item) => item.value);
const SAMPLE_STATUS_PENDING = SAMPLE_STATUS_OPTIONS[2]?.value || "SAMPLE_PREPARATION_IN_PROGRESS";
const SAMPLE_STATUS_SUBMITTED = SAMPLE_STATUS_OPTIONS[3]?.value || "TESTING_COMPLETED";
const SAMPLE_STATUS_RETURNED = SAMPLE_STATUS_OPTIONS[5]?.value || "DELEGATE_RETURNED";

function pad(num) {
  return String(num).padStart(2, "0");
}

function formatDate(date) {
  const target = date instanceof Date ? date : new Date(date);
  return [
    target.getFullYear(),
    pad(target.getMonth() + 1),
    pad(target.getDate()),
  ].join("-") +
    ` ${pad(target.getHours())}:${pad(target.getMinutes())}:${pad(target.getSeconds())}`;
}

function addMinutes(base, minutes) {
  return new Date(base.getTime() + minutes * 60 * 1000);
}

function cloneProjectList(projectList = []) {
  return projectList.map((item) => ({ ...item }));
}

function buildProjectList(projectValue, seq) {
  return [
    {
      id: `${projectValue}-${seq}-1`,
      projectCode: `P-${projectValue}-01`,
      checkedOptions: "A",
      originInspectionResult: "合格",
      modifyInspectionResult: seq % 2 === 0 ? "合格" : "复核合格",
    },
    {
      id: `${projectValue}-${seq}-2`,
      projectCode: `P-${projectValue}-02`,
      checkedOptions: "B",
      originInspectionResult: seq % 2 === 0 ? "合格" : "不合格",
      modifyInspectionResult: seq % 2 === 0 ? "合格" : "复核合格",
    },
  ];
}

function buildInspectionTime(index) {
  return formatDate(addMinutes(new Date("2026-05-01T08:00:00"), index * 17));
}

function buildMockRows() {
  const rows = [];
  let id = 1;
  let timeIndex = 0;

  ROLL_TYPE_OPTIONS.forEach((rollType, rollIndex) => {
    INSPECT_TYPE_OPTIONS.forEach((inspectType, inspectIndex) => {
      EXPERIMENT_PROJECT_OPTIONS.forEach((project, projectIndex) => {
        const jobInspectType = projectIndex % 2 === 0 ? "0" : "1";
        for (let seq = 1; seq <= 2; seq += 1) {
          const inspectionTime = buildInspectionTime(timeIndex);
          timeIndex += 1;
          rows.push({
            id,
            makeupId: id,
            rollType: String(rollType.value),
            inspectType: String(inspectType.value),
            entrustedType: String(inspectType.value),
            jobInspectType,
            experimentProject: String(project.value),
            experimentProjectName: project.label,
            experimentType: `${project.label}-${seq === 1 ? "标准" : "复核"}`,
            steelGrade: STEEL_GRADE_VALUES[(rollIndex + projectIndex + seq - 1) % STEEL_GRADE_VALUES.length],
            testCategory: TEST_CATEGORY_VALUES[(projectIndex + seq - 1) % TEST_CATEGORY_VALUES.length] || "",
            entrustDept: inspectIndex === 1 ? "1" : "2",
            entrustDeptCode: `ED-${rollIndex + 1}${inspectIndex + 1}${projectIndex + 1}`,
            entrustCode: `EC-${rollType.value}${inspectType.value}${project.value}${seq}`,
            makeNo: `MN-${project.value}-${seq}`,
            makeCode: `MC-${rollType.value}${inspectType.value}${project.value}${seq}`,
            batchNo: `BATCH-${project.value}-${seq}`,
            equipmentName: `检验设备${project.value}-${seq}`,
            testingMachineCode: `TM-${project.value}-${seq}`,
            entrustmentCode: `EC-${rollType.value}${inspectType.value}${project.value}${seq}`,
            samplePreparationCode: `MC-${rollType.value}${inspectType.value}${project.value}${seq}`,
            coilNumber: `MN-${project.value}-${seq}`,
            productionLine: `PL-${project.value}-${seq}`,
            testCode: `TM-${project.value}-${seq}`,
            thickness: `${(1.5 + projectIndex * 0.1 + seq * 0.05).toFixed(2)}`,
            sampleStatus: SAMPLE_STATUS_PENDING,
            testStatus: SAMPLE_STATUS_PENDING,
            sampleFlag: "0",
            retentionFlag: "0",
            returnFlag: "0",
            determineResult: seq === 1 ? "0" : "1",
            testResult: seq === 1 ? "0" : "1",
            inspectionTime,
            inspectionSubmitTime: "",
            inspectionSubmitName: "",
            inspectionSubmitId: "",
            returnReason: "",
            returnTime: "",
            returnAccount: "",
            returnName: "",
            retentionDuration: "",
            retentionLocation: "",
            retentionTime: "",
            retentionAccount: "",
            retentionName: "",
            sampleDirection: seq === 1 ? "TRANSVERSE" : "LONGITUDINAL",
            sampleLocationLength: seq === 1 ? "HEAD" : "MIDDLE",
            sampleLocationWidth: seq === 1 ? "CENTER" : "ANY",
            sampleLocationThickness: seq === 1 ? "UPPER" : "LOWER",
            sampleTemperature: seq === 1 ? "20" : "25",
            gwpTypeNum: seq === 1 ? "V_TYPE" : "U_TYPE",
            projectList: buildProjectList(project.value, seq),
          });
          id += 1;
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

function cloneRow(row) {
  return {
    ...row,
    projectList: cloneProjectList(row.projectList),
  };
}

function getPendingRows() {
  return WORK_ROWS.filter((row) => String(row.sampleStatus) === String(SAMPLE_STATUS_PENDING));
}

function filterRowsForPage(payload = {}, experimentProject, inspectType, rollType) {
  const entrustedType = normalizeEntrustedType(payload.entrustedType ?? payload.inspectType);
  return getPendingRows().filter((row) => {
    if (String(row.experimentProject) !== String(experimentProject)) return false;
    if (String(row.jobInspectType) !== String(inspectType)) return false;
    if (String(row.rollType) !== String(rollType)) return false;
    if (entrustedType && String(row.entrustedType) !== String(entrustedType)) return false;
    if (!includesText(row.entrustCode, payload.entrustCode)) return false;
    if (!includesText(row.steelGrade, payload.steelGrade)) return false;
    if (!includesText(row.testCategory, payload.testCategory)) return false;
    if (!includesText(row.entrustDept, payload.entrustDept)) return false;
    if (!includesText(row.entrustDeptCode, payload.entrustDeptCode)) return false;
    if (!includesText(row.makeNo, payload.makeNo)) return false;
    if (!includesText(row.makeCode, payload.makeCode)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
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
        String(row.jobInspectType) === String(inspectType) &&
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

function buildSubmitResultList(resultList = []) {
  return resultList.map((item, index) => ({
    id: item.id || `${Date.now()}-${index}`,
    projectCode: item.projectCode || `P-${index + 1}`,
    checkedOptions: item.checkedOptions || "",
    originInspectionResult: item.originInspectionResult || "",
    modifyInspectionResult: item.modifyInspectionResult || "",
  }));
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
      const rawPayload = reqBody.payload || {};
      const payload = {
        ...normalizeQueryPayload(rawPayload),
        entrustedType: rawPayload.entrustedType ?? rawPayload.inspectType ?? "",
      };
      const filtered = filterRowsForPage(payload, experimentProject, inspectType, rollType);

      return createMockResponse({
        list: paginateRows(filtered, current, size).map(cloneRow),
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
      const location = reqBody.location || "";
      const retentionDuration = reqBody.retentionDuration ?? "";
      const now = getNowString();

      updateRowsByIds(ids, (row) => {
        row.sampleFlag = "1";
        row.retentionDuration = retentionDuration;
        row.retentionLocation = location;
        row.retentionTime = now;
        row.retentionAccount = "system";
        row.retentionName = "system";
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
        row.returnAccount = returnAccount;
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
      const rows = Array.isArray(reqBody) ? reqBody : [];
      const now = getNowString();

      rows.forEach((item) => {
        const row = WORK_ROWS.find((record) => String(record.id) === String(item.id));
        if (!row) return;

        row.sampleStatus = SAMPLE_STATUS_SUBMITTED;
        row.inspectionSubmitTime = now;
        row.inspectionSubmitId = "system";
        row.inspectionSubmitName = "system";
        row.projectList = buildSubmitResultList(item.resultList || row.projectList || []);
      });

      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/heatRollInspectionManuf/inspectionWork/subList/:makeupId/:rollType",
    method: "post",
    response: ({ url }) => {
      const { makeupId } = parsePathParams(url);
      const row = WORK_ROWS.find((item) => String(item.makeupId) === String(makeupId));
      return createMockResponse(row ? cloneProjectList(row.projectList) : []);
    },
  },
];

export default withMockDelay(mock);
