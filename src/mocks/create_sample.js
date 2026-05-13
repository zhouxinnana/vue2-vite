import { withMockDelay } from "./delay";

/**
 * createSample mock data
 * The response structure in this file follows the field parsing used by:
 * - src/views/inspectWorkSetting/material-qa/createSample/index.vue
 * - src/views/inspectWorkSetting/material-qa/createSample/SubSample.vue
 * - src/views/inspectWorkSetting/material-qa/createSample/BatchReceive.vue
 * - src/views/inspectWorkSetting/material-qa/createSample/BatchReturn.vue
 * - src/views/inspectWorkSetting/material-qa/createSample/UpdateProject.vue
 * - src/views/inspectWorkSetting/material-qa/createSample/RetentionDialog.vue
 */

const InspectionTypeEnum = {
  RAW_FUEL_AUXILIARY: "RAW_FUEL_AUXILIARY",
  TEMPORARY_SAMPLE: "TEMPORARY_SAMPLE",
};

const InspectionTypeCopyEnum = {
  BULK_MATERIAL: "BULK_MATERIAL",
  INTERMEDIATE_PRODUCT: "INTERMEDIATE_PRODUCT",
  BY_PRODUCT: "BY_PRODUCT",
  AUXILIARY_REFRACTORY: "AUXILIARY_REFRACTORY",
  SPARE_PART: "SPARE_PART",
};

const SamplePreparationTypeEnum = {
  PHYSICS: "PHYSICS",
  CHEMISTRY: "CHEMISTRY",
};

const SmallSamplePreparationStatusEnum = {
  COMPLETE: "COMPLETE",
  INCOMPLETE: "INCOMPLETE",
  RETURNED: "RETURNED",
};

const RawInspectionProjectType = {
  ROUTINE: "ROUTINE",
  EXTRA: "EXTRA",
};

const TagPrintFlagEnum = {
  YES: "1",
  NO: "0",
};

const UrgentFlagEnum = {
  YES: "1",
  NO: "0",
};

const MATERIAL_OPTIONS = [
  { code: InspectionTypeCopyEnum.BULK_MATERIAL, name: "大宗原料" },
  { code: InspectionTypeCopyEnum.INTERMEDIATE_PRODUCT, name: "中间产品" },
  { code: InspectionTypeCopyEnum.BY_PRODUCT, name: "副产品" },
  { code: InspectionTypeCopyEnum.AUXILIARY_REFRACTORY, name: "辅材、耐材" },
  { code: InspectionTypeCopyEnum.SPARE_PART, name: "备品备件" },
];

const ROUTINE_PROJECT_LIBRARY = [
  {
    projectCode: "P-MOISTURE",
    projectName: "水分",
    demoName: "YS",
    smallSamplePreparationType: SamplePreparationTypeEnum.PHYSICS,
  },
  {
    projectCode: "P-ASH",
    projectName: "灰分",
    demoName: "HF",
    smallSamplePreparationType: SamplePreparationTypeEnum.CHEMISTRY,
  },
  {
    projectCode: "P-SULFUR",
    projectName: "硫分",
    demoName: "LF",
    smallSamplePreparationType: SamplePreparationTypeEnum.CHEMISTRY,
  },
  {
    projectCode: "P-SIZE",
    projectName: "粒度",
    demoName: "LD",
    smallSamplePreparationType: SamplePreparationTypeEnum.PHYSICS,
  },
  {
    projectCode: "P-STRENGTH",
    projectName: "强度",
    demoName: "QD",
    smallSamplePreparationType: SamplePreparationTypeEnum.PHYSICS,
  },
  {
    projectCode: "P-VOLATILE",
    projectName: "挥发分",
    demoName: "HFF",
    smallSamplePreparationType: SamplePreparationTypeEnum.CHEMISTRY,
  },
];

function createResponse(data = {}, message = "success") {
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

function normalizeBody(body) {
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

function inRange(value, start, end) {
  if (!start && !end) return true;
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) return false;
  if (start && time < new Date(start).getTime()) return false;
  if (end && time > new Date(end).getTime()) return false;
  return true;
}

function pageSlice(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
}

function makeMainRows(count = 72) {
  return Array.from({ length: count }).map((_, index) => {
    const id = index + 1;
    const material = MATERIAL_OPTIONS[index % MATERIAL_OPTIONS.length];
    const isTemporary = id % 6 === 0;
    const inspectionType = isTemporary
      ? InspectionTypeEnum.TEMPORARY_SAMPLE
      : material.code;
    const projectList = ROUTINE_PROJECT_LIBRARY.slice(
      0,
      (index % ROUTINE_PROJECT_LIBRARY.length) + 1,
    );
    const day = String((id % 28) + 1).padStart(2, "0");

    return {
      id,
      mainCode: `ENC${String(id).padStart(6, "0")}`,
      entrustmentCode: `WT${String(id).padStart(6, "0")}`,
      firstEncryptedCode: `ENC${String(id).padStart(6, "0")}`,
      primaryEncryptionCode: `PRI${String(id).padStart(6, "0")}`,
      primaryEncryptionTime: `2026-04-${day} 13:30:00`,
      firstEncryptedTime: `2026-04-${day} 13:30:00`,
      inspectionMaterialName: material.name,
      qualityMaterialName: material.name,
      urgentFlag: id % 3 === 0 ? UrgentFlagEnum.YES : UrgentFlagEnum.NO,
      projectNames: projectList.map((item) => item.projectName).join("、"),
      sampleName: `${material.name}样品${id}`,
      sampleNames: `${material.name}样品${id}`,
      samplingCompletionTime: `2026-04-${day} 09:15:00`,
      supervisionOfficeSampleReceiptTime: `2026-04-${day} 10:40:00`,
      sharedRemark: id % 4 === 0 ? "需优先制样" : "常规流转",
      samplePreparationRequirement: id % 2 === 0 ? "按标准粒度制备" : "保持原始水分",
      inspectionType,
      samplePreparationReceiptStatus:
        id % 5 === 0 ? "RETURNED" : id % 2 === 0 ? "RECEIVED" : "NOT_RECEIVED",
      samplePreparationReturnReason: id % 5 === 0 ? "标签信息不完整" : "",
    };
  });
}

function makeSubRows(mainRows) {
  const subRows = [];
  const projectSelections = new Map();

  mainRows.forEach((row) => {
    const pickedProjects = ROUTINE_PROJECT_LIBRARY.slice(
      0,
      (row.id % ROUTINE_PROJECT_LIBRARY.length) + 1,
    );
    const rowProjectList = [];

    pickedProjects.forEach((project, projectIndex) => {
      const subId = Number(`${row.id}${projectIndex + 1}`);
      const statusCycle = [
        SmallSamplePreparationStatusEnum.INCOMPLETE,
        SmallSamplePreparationStatusEnum.COMPLETE,
        SmallSamplePreparationStatusEnum.RETURNED,
      ];
      const status = statusCycle[(row.id + projectIndex) % statusCycle.length];
      const firstEncryptedTime = row.firstEncryptedTime;
      const smallSampleName = `${project.projectName}-${row.sampleNames}`;
      const subRow = {
        id: subId,
        parentId: row.id,
        smallSampleCode: `SS${String(subId).padStart(8, "0")}`,
        smallSampleName,
        firstEncryptedCode: `SENC${String(subId).padStart(8, "0")}`,
        firstEncryptedTime,
        tagPrintFlag:
          status === SmallSamplePreparationStatusEnum.COMPLETE ||
          projectIndex % 2 === 0
            ? TagPrintFlagEnum.YES
            : TagPrintFlagEnum.NO,
        smallSamplePreparationType: project.smallSamplePreparationType,
        inspectionProjectNames: project.projectName,
        inspectionProjectCode: project.projectCode,
        inspectionProjectName: project.projectName,
        inspectionProjectType:
          projectIndex < 2
            ? RawInspectionProjectType.ROUTINE
            : RawInspectionProjectType.EXTRA,
        remark: status === SmallSamplePreparationStatusEnum.RETURNED ? "退回后待处理" : "",
        smallSamplePreparationStatus: status,
        samplesubmissionListReturnReason:
          status === SmallSamplePreparationStatusEnum.RETURNED ? "项目条件异常" : "",
      };

      subRows.push(subRow);
      rowProjectList.push({
        inspectionProjectCode: subRow.inspectionProjectCode,
        inspectionProjectName: subRow.inspectionProjectName,
        smallSampleName: subRow.smallSampleName,
        smallSamplePreparationType: subRow.smallSamplePreparationType,
        inspectionProjectType: subRow.inspectionProjectType,
      });
    });

    projectSelections.set(row.id, rowProjectList);
  });

  return { subRows, projectSelections };
}

const MAIN_ROWS = makeMainRows();
const { subRows: SUB_ROWS, projectSelections: PROJECT_SELECTIONS } = makeSubRows(MAIN_ROWS);

function filterMainRows(payload = {}) {
  return MAIN_ROWS.filter((row) => {
    if (payload.inspectionType && row.inspectionType !== payload.inspectionType) {
      return false;
    }
    if (payload.urgentFlag && row.urgentFlag !== payload.urgentFlag) {
      return false;
    }
    if (!includesText(row.entrustmentCode, payload.entrustmentCode)) {
      return false;
    }
    if (!includesText(row.firstEncryptedCode, payload.firstEncryptedCode)) {
      return false;
    }
    if (!includesText(row.inspectionMaterialName, payload.inspectionMaterialName)) {
      return false;
    }
    if (!includesText(row.projectNames, payload.projectName)) {
      return false;
    }
    if (
      !inRange(
        row.supervisionOfficeSampleReceiptTime,
        payload.supervisionOfficeSampleReceiptTimeStart,
        payload.supervisionOfficeSampleReceiptTimeEnd,
      )
    ) {
      return false;
    }
    if (
      !inRange(
        row.samplingCompletionTime,
        payload.samplingCompletionTimeStart,
        payload.samplingCompletionTimeEnd,
      )
    ) {
      return false;
    }
    if (
      !inRange(
        row.firstEncryptedTime,
        payload.firstEncryptedTimeStart,
        payload.firstEncryptedTimeEnd,
      )
    ) {
      return false;
    }
    return true;
  });
}

function getSubRowsByParentId(parentId) {
  return SUB_ROWS.filter((item) => Number(item.parentId) === Number(parentId));
}

function updateSubRow(id, updater) {
  const target = SUB_ROWS.find((item) => Number(item.id) === Number(id));
  if (!target) return null;
  updater(target);
  return target;
}

const mock = [
  {
    url: "/web/rawInspectionEntrustment/samplePreparationPage",
    method: "post",
    response: ({ body }) => {
      const reqBody = normalizeBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterMainRows(payload);

      return createResponse({
        list: pageSlice(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: /\/web\/rawInspectionEntrustment\/samplePreparationListSmall\/(\d+)$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/samplePreparationListSmall\/(\d+)$/);
      const parentId = match?.[1];
      return createResponse(getSubRowsByParentId(parentId));
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparationReturn",
    method: "post",
    response: ({ body }) => {
      const reqBody = normalizeBody(body);
      const idList = reqBody.idList || [];

      idList.forEach((id) => {
        const row = MAIN_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) {
          row.samplePreparationReceiptStatus = "RETURNED";
          row.samplePreparationReturnReason = reqBody.returnReason || "";
        }
      });

      return createResponse(true, "退回成功");
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparationComplete",
    method: "post",
    response: ({ body }) => {
      const ids = normalizeBody(body);
      const idList = Array.isArray(ids) ? ids : [];

      idList.forEach((id) => {
        const row = MAIN_ROWS.find((item) => Number(item.id) === Number(id));
        if (row) {
          row.samplePreparationReceiptStatus = "RECEIVED";
        }
      });

      return createResponse(true, "大样制样完成");
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparationSmallComplete",
    method: "post",
    response: ({ body }) => {
      const reqBody = normalizeBody(body);
      updateSubRow(reqBody.id, (target) => {
        target.tagPrintFlag = reqBody.tagPrintFlag || target.tagPrintFlag;
        target.remark = reqBody.remark ?? target.remark;
        target.smallSamplePreparationStatus = SmallSamplePreparationStatusEnum.COMPLETE;
        target.samplesubmissionListReturnReason = "";
      });

      return createResponse(true, "小样完成成功");
    },
  },
  {
    url: /\/web\/rawInspectionEntrustment\/samplePreparationListExistProject\/(\d+)$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/samplePreparationListExistProject\/(\d+)$/);
      const parentId = Number(match?.[1]);
      return createResponse(PROJECT_SELECTIONS.get(parentId) || []);
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparationModifyProject",
    method: "post",
    response: ({ body }) => {
      const reqBody = normalizeBody(body);
      const entrustmentId = Number(reqBody.entrustmentId);
      const projectDTOList = Array.isArray(reqBody.projectDTOList) ? reqBody.projectDTOList : [];

      PROJECT_SELECTIONS.set(entrustmentId, projectDTOList);
      return createResponse(true, "项目修改成功");
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparation",
    method: "post",
    response: ({ body }) => {
      const reqBody = normalizeBody(body);

      if (Array.isArray(reqBody)) {
        reqBody.forEach((id) => {
          const mainRow = MAIN_ROWS.find((item) => Number(item.id) === Number(id));
          if (mainRow) {
            mainRow.tagPrintFlag = TagPrintFlagEnum.YES;
          }

          const subRow = SUB_ROWS.find((item) => Number(item.id) === Number(id));
          if (subRow) {
            subRow.tagPrintFlag = TagPrintFlagEnum.YES;
          }
        });
        return createResponse(true, "打印状态更新成功");
      }

      if (Array.isArray(reqBody.ids)) {
        reqBody.ids.forEach((id) => {
          updateSubRow(id, (target) => {
            target.retentionLocation = reqBody.location;
            target.retentionExpireTime = reqBody.expireTime;
          });
        });
        return createResponse(true, "留样成功");
      }

      return createResponse(true, "操作成功");
    },
  },
  {
    url: "/web/inspection/getChemistryProject",
    method: "get",
    response: () => {
      return createResponse(ROUTINE_PROJECT_LIBRARY);
    },
  },
];

export default withMockDelay(mock);
