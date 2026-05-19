import dayjs from "dayjs";
import { withMockDelay } from "./delay";
import {
  BinaryFlagEnum,
  DetermineResultEnum,
  InspectionTypeEnum,
  NotchTypeEnum,
  SampleDirectionEnum,
  SamplePositionLengthEnum,
  SamplePositionThicknessEnum,
  SamplePositionWidthEnum,
  SampleStatusEnum,
  TestTypeEnum,
  experimentProjectTabs,
  RollingTypeEnum,
} from "../views/inspectWorkSetting/fnalProductInspection/physics/inspectionQuery/constants/index.js";

const BASE_TIME = dayjs("2026-05-06T08:00:00");
const DEPARTMENTS = ["技术中心", "生产部", "质量部", "实验室"];
const TRUSTED_BY = ["张三", "李四", "王五", "赵六"];
const GRADES = ["Q235B", "Q355B", "SPHC", "DC01", "Q460C"];
const TEMPERATURES = ["20℃", "-20℃", "常温"];
const PROJECT_TYPES = [
  TestTypeEnum.TENSILE,
  TestTypeEnum.BEND,
  TestTypeEnum.IMPACT,
  TestTypeEnum.HARDNESS,
  TestTypeEnum.METALLOGRAPHY,
  TestTypeEnum.DROP_WEIGHT,
  TestTypeEnum.INCLUSION,
  TestTypeEnum.GAS,
  TestTypeEnum.LOW_POWER,
  TestTypeEnum.ROUGHNESS,
];
const SAMPLE_DIRECTIONS = [SampleDirectionEnum.TRANSVERSE, SampleDirectionEnum.LONGITUDINAL];
const SAMPLE_LENGTHS = [
  SamplePositionLengthEnum.ANY,
  SamplePositionLengthEnum.HEAD,
  SamplePositionLengthEnum.MIDDLE,
  SamplePositionLengthEnum.TAIL,
];
const SAMPLE_WIDTHS = [
  SamplePositionWidthEnum.ANY,
  SamplePositionWidthEnum.OPERATION_SIDE,
  SamplePositionWidthEnum.CENTER,
  SamplePositionWidthEnum.DRIVE_SIDE,
];
const SAMPLE_THICKNESSES = [
  SamplePositionThicknessEnum.ANY,
  SamplePositionThicknessEnum.UPPER,
  SamplePositionThicknessEnum.CENTER,
  SamplePositionThicknessEnum.LOWER,
];
const NOTCH_TYPES = [NotchTypeEnum.V_TYPE, NotchTypeEnum.U_TYPE, NotchTypeEnum.NONE];

const INSPECTOR_OPTIONS = ["张三", "李四", "王五", "赵六"];

const SUB_PROJECT_OPTIONS = {
  "1": [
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
  "2": [
    { projectCode: "fixedB01-01", projectName: "弯曲类型", parentProjectName: "弯曲试验", valueType: 2, passOptions: JSON.stringify([{ name: "三点弯曲", typeCode: "bending_type", value: "1" }, { name: "四点弯曲", typeCode: "bending_type", value: "2" }, { name: "侧弯", typeCode: "bending_type", value: "3" }, { name: "背弯", typeCode: "bending_type", value: "4" }]) },
    { projectCode: "fixedB01-02", projectName: "弯曲角度", parentProjectName: "弯曲试验", valueType: 4, rangeType: 2, lowOpsValue: 180, lowOpsType: 1, upOpsValue: 180, upOpsType: 1 },
    { projectCode: "fixedB01-03", projectName: "弯心直径", parentProjectName: "弯曲试验", valueType: 1, defaultText: "2a" },
    { projectCode: "fixedB01-04", projectName: "试样宽度", parentProjectName: "弯曲试验", valueType: 0 },
  ],
  "3": [
    { projectCode: "fixedC01-01", projectName: "冲击吸收能量", parentProjectName: "冲击试验", valueType: 4, rangeType: 2, lowOpsValue: 47, lowOpsType: 1, upOpsValue: 1000, upOpsType: 1 },
    { projectCode: "fixedC01-02", projectName: "冲击温度", parentProjectName: "冲击试验", valueType: 0 },
  ],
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

function normalizeEntrustedType(value) {
  const text = String(value ?? "");
  if (!text) return "";
  if (text === "RAW_FUEL_AUXILIARY" || text === "0") return "0";
  if (text === "TEMPORARY_SAMPLE" || text === "1") return "1";
  return text;
}

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value ?? "").includes(String(keyword));
}

function withinRange(value, start, end) {
  const text = String(value ?? "");
  if (start && text < start) return false;
  if (end && text > end) return false;
  return true;
}

function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

function makeDateTime(offsetDays, hour, minute, second = 0) {
  return BASE_TIME.add(offsetDays, "day").hour(hour).minute(minute).second(second).format("YYYY-MM-DD HH:mm:ss");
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

function buildHistoryList(row) {
  return [
    {
      id: Number(`${row.id}01`),
      dataId: row.id,
      dataName: row.experimentProjectName,
      content: "完成检验结果录入",
      remark: row.remark || "",
      operateName: row.inspectionSubmitName,
      operateModuleName: "检验结果",
      rowCreate: row.inspectionSubmitTime,
    },
    {
      id: Number(`${row.id}02`),
      dataId: row.id,
      dataName: row.experimentProjectName,
      content: row.determineResult === DetermineResultEnum.QUALIFIED ? "审核通过" : "审核不通过",
      remark: row.auditRejectReason || "",
      operateName: row.auditName,
      operateModuleName: "结果审核",
      rowCreate: row.auditTime,
    },
    {
      id: Number(`${row.id}03`),
      dataId: row.id,
      dataName: row.experimentProjectName,
      content: "附件已同步到结果查询",
      remark: "",
      operateName: "system",
      operateModuleName: "附件管理",
      rowCreate: makeDateTime(row.seedIndex, 18, (row.seedIndex * 9) % 60),
    },
  ];
}

function buildAttachments(row) {
  return [
    `/mock/heatRollInspectionManuf/result/${row.id}/检验报告.pdf`,
    `/mock/heatRollInspectionManuf/result/${row.id}/原始记录.xlsx`,
    `/mock/heatRollInspectionManuf/result/${row.id}/曲线图.png`,
  ];
}

function buildRow(projectMeta, rollType, inspectType, variant, rowIndex) {
  const id = 1000 + rowIndex;
  const entrustCode = `EC${String(id).padStart(5, "0")}`;
  const makeupCode = `MP${String(id).padStart(5, "0")}`;
  const makeNo = `MN${String(id).padStart(5, "0")}`;
  const batchNo = `B202605${String((rowIndex % 20) + 1).padStart(2, "0")}`;
  const coilNo = `${rollType === RollingTypeEnum.HOT_ROLLING ? "HR" : "CR"}-${projectMeta.value}-${String(rowIndex).padStart(3, "0")}`;
  const grade = GRADES[rowIndex % GRADES.length];
  const entrustedBy = TRUSTED_BY[rowIndex % TRUSTED_BY.length];
  const entrustDept = DEPARTMENTS[rowIndex % DEPARTMENTS.length];
  const experimentType = projectMeta.experimentType;
  const inspectionSubmitTime = makeDateTime(rowIndex, 9 + (rowIndex % 8), (rowIndex * 11) % 60);
  const determineResult = variant === 0 ? DetermineResultEnum.QUALIFIED : DetermineResultEnum.UNQUALIFIED;
  const sampleFlag = variant === 0 ? BinaryFlagEnum.YES : BinaryFlagEnum.NO;
  const tagPrintFlag = rowIndex % 2 === 0 ? BinaryFlagEnum.YES : BinaryFlagEnum.NO;
  const sampleStatus =
    inspectType === InspectionTypeEnum.RAW_FUEL_AUXILIARY
      ? variant === 0
        ? SampleStatusEnum.INSPECTED
        : SampleStatusEnum.TO_INSPECT
      : variant === 0
        ? SampleStatusEnum.RETURNED
        : SampleStatusEnum.INPUT_RETURNED;
  const returnFlag =
    sampleStatus === SampleStatusEnum.RETURNED || sampleStatus === SampleStatusEnum.INPUT_RETURNED
      ? BinaryFlagEnum.YES
      : BinaryFlagEnum.NO;
  const makeupSubmitTime = makeDateTime(rowIndex - 1, 8 + (rowIndex % 5), (rowIndex * 7) % 60);
  const inspectReceiveTime = makeDateTime(rowIndex - 1, 7 + (rowIndex % 3), (rowIndex * 5) % 60);
  const auditTime = makeDateTime(rowIndex, 15 + (rowIndex % 3), (rowIndex * 13) % 60);
  const inspectTypeName =
    inspectType === InspectionTypeEnum.RAW_FUEL_AUXILIARY ? "常规样" : "临时样";
  const rollTypeName = rollType === RollingTypeEnum.HOT_ROLLING ? "热轧" : "冷轧";

  const row = {
    id,
    entrustId: id + 5000,
    entrustCode,
    entrustedCode: entrustCode,
    entrustmentCode: entrustCode,
    grade,
    steelGrade: grade,
    makeupCode,
    samplePreparationCode: makeupCode,
    makeNo,
    makeupNo: makeNo,
    batchNo,
    coilNo,
    coilNumber: coilNo,
    entrustedBy,
    entrustDept,
    experimentProject: projectMeta.value,
    experimentProjectName: projectMeta.label,
    experimentType,
    experimentTypeName: TestTypeEnum.options.find((item) => item.value === experimentType)?.label || experimentType,
    inspectType,
    inspectTypeName,
    rollType,
    rollTypeName,
    inspectionSubmitTime,
    inspectionSubmitId: `inspect-submit-${id}`,
    inspectionSubmitName: `检验员${(rowIndex % 5) + 1}`,
    sampleFlag,
    tagPrintFlag,
    sampleStatus,
    determineResult,
    returnFlag,
    returnReason: returnFlag === BinaryFlagEnum.YES ? "样品退回，需重新确认" : "",
    returnName: returnFlag === BinaryFlagEnum.YES ? `退回员${(rowIndex % 3) + 1}` : "",
    returnId: returnFlag === BinaryFlagEnum.YES ? `return-${id}` : "",
    returnTime: returnFlag === BinaryFlagEnum.YES ? makeDateTime(rowIndex, 14, (rowIndex * 3) % 60) : "",
    makeupSubmitTime,
    makeupSubmitId: `makeup-submit-${id}`,
    makeupSubmitName: `制样员${(rowIndex % 4) + 1}`,
    inspectSendId: `send-${id}`,
    inspectSendName: `送样员${(rowIndex % 4) + 1}`,
    inspectReceiveNumber: (rowIndex % 3) + 1,
    inspectReceiveTime,
    inspectReceiveId: `receive-${id}`,
    inspectReceiveName: `接样员${(rowIndex % 4) + 1}`,
    sampleDirection: SAMPLE_DIRECTIONS[rowIndex % SAMPLE_DIRECTIONS.length],
    sampleLocationLength: SAMPLE_LENGTHS[rowIndex % SAMPLE_LENGTHS.length],
    sampleLocationWidth: SAMPLE_WIDTHS[rowIndex % SAMPLE_WIDTHS.length],
    sampleLocationThickness: SAMPLE_THICKNESSES[rowIndex % SAMPLE_THICKNESSES.length],
    sampleTemperature: TEMPERATURES[rowIndex % TEMPERATURES.length],
    notchType: NOTCH_TYPES[rowIndex % NOTCH_TYPES.length],
    equipmentName: `${projectMeta.label}试验机${String((rowIndex % 3) + 1).padStart(2, "0")}`,
    testingMachineCode: `TM-${projectMeta.value}-${String(rowIndex).padStart(3, "0")}`,
    auditAccount: `audit_${String(id).slice(-4)}`,
    auditName: `审核员${(rowIndex % 4) + 1}`,
    auditTime,
    auditRejectReason: determineResult === DetermineResultEnum.UNQUALIFIED ? "指标不满足要求" : "",
    remark: rowIndex % 3 === 0 ? "重点关注" : "",
    seedIndex: rowIndex,
  };

  row.projectList = buildProjectList(projectMeta.value, row.id, rowIndex);
  row.historyList = buildHistoryList(row);
  row.fileList = buildAttachments(row);
  return row;
}

const MOCK_ROWS = [];
experimentProjectTabs.forEach((projectMeta, projectIndex) => {
  const experimentType = PROJECT_TYPES[projectIndex] || PROJECT_TYPES[0];
  const project = {
    value: projectMeta.value,
    label: projectMeta.label,
    experimentType,
  };
  [RollingTypeEnum.HOT_ROLLING, RollingTypeEnum.COLD_ROLLING].forEach((rollType) => {
    [InspectionTypeEnum.RAW_FUEL_AUXILIARY, InspectionTypeEnum.TEMPORARY_SAMPLE].forEach((inspectType) => {
      [0, 1].forEach((variant) => {
        MOCK_ROWS.push(
          buildRow(project, rollType, inspectType, variant, MOCK_ROWS.length + 1),
        );
      });
    });
  });
});

function filterRows(list, payload = {}, { ignoreExperimentProject = false } = {}) {
  const inspectType = normalizeEntrustedType(payload.entrustedType ?? payload.inspectType ?? "");
  const shiftType = String(payload.shiftType ?? "").toUpperCase();

  return list.filter((row) => {
    if (!ignoreExperimentProject && payload.experimentProject && String(row.experimentProject) !== String(payload.experimentProject)) {
      return false;
    }
    const jobInspectType = String(payload.jobInspectType ?? "");
    if (jobInspectType && String(row.inspectType) !== jobInspectType) return false;
    if (payload.rollType && String(row.rollType) !== String(payload.rollType)) return false;
    if (inspectType && String(row.inspectType) !== inspectType) return false;
    if (shiftType && shiftType !== "ALL") {
      const hour = dayjs(row.inspectionSubmitTime).hour();
      if (shiftType === "DAY" && (hour < 8 || hour >= 20)) return false;
      if (shiftType === "NIGHT" && (hour >= 8 || hour < 20)) return false;
    }
    if (!includesText(row.entrustCode, payload.entrustCode)) return false;
    if (!includesText(row.grade, payload.grade)) return false;
    if (!includesText(row.makeupCode, payload.makeupCode)) return false;
    if (!includesText(row.makeNo, payload.makeNo)) return false;
    if (!includesText(row.batchNo, payload.batchNo)) return false;
    if (!includesText(row.coilNo, payload.coilNo)) return false;
    if (!includesText(row.entrustedBy, payload.entrustedBy)) return false;
    if (!includesText(row.entrustDept, payload.entrustDept)) return false;
    if (payload.experimentType && String(row.experimentType) !== String(payload.experimentType)) return false;
    if (!withinRange(row.inspectionSubmitTime, payload.inspectionTimeStart, payload.inspectionTimeEnd)) return false;
    return true;
  });
}

function toCountList(rows) {
  return experimentProjectTabs.map((project) => {
    const count = rows.filter((row) => String(row.experimentProject) === String(project.value)).length;
    return {
      experimentProject: project.value,
      experimentProjectName: project.label,
      experimentProjectCount: count,
    };
  });
}

function findRowById(id) {
  return MOCK_ROWS.find((row) => String(row.id) === String(id)) || null;
}

const mock = [
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/result\/pageList\/([^/]+)\/([^/]+)\/([^/?]+)(?:\?.*)?$/,
    method: "post",
    response: ({ body, url }) => {
      const match = url.match(/pageList\/([^/]+)\/([^/]+)\/([^/?]+)(?:\?.*)?$/);
      const rollType = decodeURIComponent(match?.[3] || "");
      const inspectType = decodeURIComponent(match?.[2] || "");
      const experimentProject = decodeURIComponent(match?.[1] || "");
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const rawPayload = reqBody.payload || {};
      const filtered = filterRows(MOCK_ROWS, {
        entrustedType: rawPayload.entrustedType ?? rawPayload.inspectType ?? "",
        shiftType: rawPayload.shiftType ?? "",
        entrustCode: rawPayload.entrustCode ?? "",
        grade: rawPayload.grade ?? "",
        makeupCode: rawPayload.makeupCode ?? "",
        makeNo: rawPayload.makeNo ?? "",
        batchNo: rawPayload.batchNo ?? "",
        coilNo: rawPayload.coilNo ?? "",
        entrustedBy: rawPayload.entrustedBy ?? "",
        entrustDept: rawPayload.entrustDept ?? "",
        experimentType: rawPayload.experimentType ?? "",
        inspectionTimeStart: rawPayload.inspectionTimeStart ?? "",
        inspectionTimeEnd: rawPayload.inspectionTimeEnd ?? "",
        experimentProject,
        rollType,
        jobInspectType: inspectType,
      });

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/result\/listHistory\/([^/]+)\/([^/?]+)(?:\?.*)?$/,
    method: "post",
    response: ({ url }) => {
      const match = url.match(/listHistory\/([^/]+)\/([^/?]+)(?:\?.*)?$/);
      const id = decodeURIComponent(match?.[2] || "");
      const row = findRowById(id);
      return createMockResponse(row?.historyList ? row.historyList.map((item) => ({ ...item })) : []);
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/result\/experimentProjectCount\/([^/?]+)\/([^/?]+)(?:\?.*)?$/,
    method: "post",
    response: ({ body, url }) => {
      const match = url.match(/experimentProjectCount\/([^/?]+)\/([^/?]+)(?:\?.*)?$/);
      const inspectType = decodeURIComponent(match?.[1] || "");
      const rollType = decodeURIComponent(match?.[2] || "");
      const rawPayload = parseRequestBody(body);
      const queryPayload = rawPayload.queryDTO || rawPayload.payload || rawPayload;
      const filtered = filterRows(
        MOCK_ROWS,
        {
          entrustedType: queryPayload.entrustedType ?? queryPayload.inspectType ?? "",
          shiftType: queryPayload.shiftType ?? "",
          entrustCode: queryPayload.entrustCode ?? "",
          grade: queryPayload.grade ?? "",
          makeupCode: queryPayload.makeupCode ?? "",
          makeNo: queryPayload.makeNo ?? "",
          batchNo: queryPayload.batchNo ?? "",
          coilNo: queryPayload.coilNo ?? "",
          entrustedBy: queryPayload.entrustedBy ?? "",
          entrustDept: queryPayload.entrustDept ?? "",
          experimentType: queryPayload.experimentType ?? "",
          inspectionTimeStart: queryPayload.inspectionTimeStart ?? "",
          inspectionTimeEnd: queryPayload.inspectionTimeEnd ?? "",
          rollType,
          jobInspectType: inspectType,
        },
        { ignoreExperimentProject: true },
      );

      return createMockResponse(toCountList(filtered));
    },
  },
  {
    url: /\/mocks\/web\/heatRollInspectionManuf\/result\/listFile\/([^/]+)\/([^/?]+)(?:\?.*)?$/,
    method: "post",
    response: ({ url }) => {
      const match = url.match(/listFile\/([^/]+)\/([^/?]+)(?:\?.*)?$/);
      const id = decodeURIComponent(match?.[2] || "");
      const row = findRowById(id);
      return createMockResponse(row?.fileList ? [...row.fileList] : []);
    },
  },
];

export default withMockDelay(mock);
