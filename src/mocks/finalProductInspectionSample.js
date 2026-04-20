import { withMockDelay } from "./delay";

/**
 * 成品检验制样相关 mock
 * 这里只保留制样、退回、完工、项目关联等接口。
 * 物理检验待接样已拆分到 finalProductInspectionPhysicsPendingSamples.js。
 */
const InspectionTypeEnum = {
  RAW_FUEL_AUXILIARY: "RAW_FUEL_AUXILIARY",
  TEMPORARY_SAMPLE: "TEMPORARY_SAMPLE",
};

const RollingTypeEnum = {
  HOT_ROLLING: "HOT_ROLLING",
  COLD_ROLLING: "COLD_ROLLING",
};

const TagPrintFlagEnum = {
  YES: "1",
  NO: "0",
};

const UrgentFlagEnum = {
  YES: "1",
  NO: "0",
};

const RetentionFlagEnum = {
  YES: "1",
  NO: "0",
};

const TestTypeEnum = {
  TENSILE: "A",
  BEND: "B",
  IMPACT: "C",
  METALLOGRAPHY: "D",
  INCLUSION: "E",
  HARDNESS: "F",
  GAS: "G",
  ROUGHNESS: "I",
  LOW_POWER: "M",
  DROP_WEIGHT: "O",
  FLAW_DETECTION: "P",
  COMPOSITION: "Z",
};

const TestCategoryEnum = {
  HIGH_TEMPERATURE_TENSILE: "HIGH_TEMPERATURE_TENSILE",
  ROUTINE_IMPACT: "ROUTINE_IMPACT",
  ROUTINE_TENSILE: "ROUTINE_TENSILE",
  COLD_ACID: "COLD_ACID",
  HOT_ACID: "HOT_ACID",
  SULPHUR_PRINT: "SULPHUR_PRINT",
};

const SampleDirectionEnum = {
  TRANSVERSE: "TRANSVERSE",
  LONGITUDINAL: "LONGITUDINAL",
};

const NotchTypeEnum = {
  V_TYPE: "V_TYPE",
  U_TYPE: "U_TYPE",
  NONE: "NONE",
};

const SamplePositionLengthEnum = {
  ANY: "ANY",
  HEAD: "HEAD",
  MIDDLE: "MIDDLE",
};

const SamplePositionWidthEnum = {
  ANY: "ANY",
  OPERATION_SIDE: "OPERATION_SIDE",
  CENTER: "CENTER",
};

const SamplePositionThicknessEnum = {
  ANY: "ANY",
  UPPER: "UPPER",
  CENTER: "CENTER",
};

const THICKNESS_LIST = ["1.2", "1.5", "2.0", "2.5", "3.0"];
const PRODUCTION_LINES = ["HOT", "COLD", "ZINC", "FLAT"];
const STEEL_GRADES = ["Q235B", "SPHC", "DC01", "Q355B", "HC340LA"];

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

function pageSlice(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
}

function makeMainRows(count = 72) {
  return Array.from({ length: count }).map((_, index) => {
    const id = index + 1;
    const day = String((id % 28) + 1).padStart(2, "0");
    const rollingType = id % 2 === 0 ? RollingTypeEnum.HOT_ROLLING : RollingTypeEnum.COLD_ROLLING;
    const inspectionType =
      id % 5 === 0 ? InspectionTypeEnum.TEMPORARY_SAMPLE : InspectionTypeEnum.RAW_FUEL_AUXILIARY;
    const steelGrade = STEEL_GRADES[index % STEEL_GRADES.length];

    return {
      id,
      rollingType,
      inspectionType,
      entrustmentCode: `CY${String(100000 + id)}`,
      batchNo: `PC${String(2000 + id).padStart(4, "0")}`,
      urgentFlag: id % 3 === 0 ? UrgentFlagEnum.YES : UrgentFlagEnum.NO,
      coilNumber: `${rollingType === RollingTypeEnum.HOT_ROLLING ? "HR" : "CR"}C${String(1000 + id)}`,
      steelGrade,
      thickness: THICKNESS_LIST[index % THICKNESS_LIST.length],
      productionLine: PRODUCTION_LINES[index % PRODUCTION_LINES.length],
      sampleQuantity: (id % 4) + 1,
      samplingTime: `2026-04-${day} 09:15:00`,
      tagPrintFlag: id % 4 === 0 ? TagPrintFlagEnum.YES : TagPrintFlagEnum.NO,
      primaryEncryptionCode: `PRI${String(id).padStart(6, "0")}`,
      primaryEncryptionTime: `2026-04-${day} 10:40:00`,
      qualityMaterialName: steelGrade,
      sampleNames: `${steelGrade}璇曟牱`,
      samplePreparationReceiptStatus: id % 6 === 0 ? "RETURNED" : "RECEIVED",
      samplePreparationReturnReason: id % 6 === 0 ? "琛ㄥ崟淇℃伅缂哄け" : "",
    };
  });
}

function makeSubRows(mainRows) {
  const subRows = [];
  const projectSelections = new Map();

  mainRows.forEach((row) => {
    const rowProjectList = [];
    const rowSubRows = Array.from({ length: 4 }).map((_, index) => {
      const id = Number(`${row.id}${index + 1}`);
      const testTypeValues = [
        TestTypeEnum.TENSILE,
        TestTypeEnum.BEND,
        TestTypeEnum.IMPACT,
        TestTypeEnum.METALLOGRAPHY,
        TestTypeEnum.INCLUSION,
        TestTypeEnum.HARDNESS,
        TestTypeEnum.ROUGHNESS,
        TestTypeEnum.LOW_POWER,
        TestTypeEnum.DROP_WEIGHT,
        TestTypeEnum.FLAW_DETECTION,
        TestTypeEnum.GAS,
        TestTypeEnum.COMPOSITION,
      ];
      const testCategoryValues = [
        TestCategoryEnum.HIGH_TEMPERATURE_TENSILE,
        TestCategoryEnum.ROUTINE_IMPACT,
        TestCategoryEnum.ROUTINE_TENSILE,
        TestCategoryEnum.COLD_ACID,
        TestCategoryEnum.HOT_ACID,
        TestCategoryEnum.SULPHUR_PRINT,
      ];
      const testType = testTypeValues[index % testTypeValues.length];
      const testCategory = testCategoryValues[index % testCategoryValues.length];
      const samplePreparationCode = `${testType.slice(0, 2)}${row.id}-${index + 1}`;
      const specimenCodes = Array.from({ length: (index % 3) + 1 }).map(
        (_, codeIndex) => `${samplePreparationCode}-${String(codeIndex + 1).padStart(3, "0")}`,
      );

      const item = {
        id,
        parentId: row.id,
        samplePreparationCode,
        samplePreparationCode2: samplePreparationCode,
        testType,
        testCategory,
        retentionFlag: index % 2 === 0 ? RetentionFlagEnum.YES : RetentionFlagEnum.NO,
        testQuantity: (index % 2) + 1,
        samplePreparationQuantity: specimenCodes.length,
      specimenCode: specimenCodes.join("、"),
        retentionFlag2: index % 2 === 0 ? RetentionFlagEnum.YES : RetentionFlagEnum.NO,
        tagPrintFlag: index % 3 === 0 ? TagPrintFlagEnum.NO : TagPrintFlagEnum.YES,
        sampleDirection:
          index % 2 === 0 ? SampleDirectionEnum.LONGITUDINAL : SampleDirectionEnum.TRANSVERSE,
        testTemperature: index % 2 === 0 ? "25C" : "200C",
        notchType: [NotchTypeEnum.V_TYPE, NotchTypeEnum.U_TYPE, NotchTypeEnum.NONE][index % 3],
        samplePositionLength: [
          SamplePositionLengthEnum.ANY,
          SamplePositionLengthEnum.HEAD,
          SamplePositionLengthEnum.MIDDLE,
        ][index % 3],
        samplePositionWidth: [
          SamplePositionWidthEnum.ANY,
          SamplePositionWidthEnum.OPERATION_SIDE,
          SamplePositionWidthEnum.CENTER,
        ][index % 3],
        samplePositionThickness: [
          SamplePositionThicknessEnum.ANY,
          SamplePositionThicknessEnum.UPPER,
          SamplePositionThicknessEnum.CENTER,
        ][index % 3],
        returnReason: index === 3 ? "size check failed" : "",
      };

      rowProjectList.push({
        inspectionProjectCode: item.samplePreparationCode,
        inspectionProjectName: item.testCategory,
      });
      return item;
    });

    subRows.push(...rowSubRows);
    projectSelections.set(row.id, rowProjectList);
  });

  return { subRows, projectSelections };
}

const MAIN_ROWS = makeMainRows();
const { subRows: SUB_ROWS, projectSelections: PROJECT_SELECTIONS } = makeSubRows(MAIN_ROWS);

function filterMainRows(payload = {}) {
  return MAIN_ROWS.filter((row) => {
    if (payload.rollingType && row.rollingType !== payload.rollingType) return false;
    if (payload.inspectionType && row.inspectionType !== payload.inspectionType) return false;
    if (payload.urgentFlag && row.urgentFlag !== payload.urgentFlag) return false;
    if (payload.tagPrintFlag && row.tagPrintFlag !== payload.tagPrintFlag) return false;
    if (!includesText(row.entrustmentCode, payload.entrustmentCode)) return false;
    if (!includesText(row.coilNumber, payload.coilNumber)) return false;
    if (!includesText(row.steelGrade, payload.steelGrade)) return false;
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
    url: "/mocks/web/finalProductInspection/samplePreparationPage",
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
    url: /\/web\/finalProductInspection\/samplePreparationListSmall\/(\d+)$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/samplePreparationListSmall\/(\d+)$/);
      return createResponse(getSubRowsByParentId(match?.[1]));
    },
  },
  {
    url: "/mocks/web/finalProductInspection/samplePreparationReturn",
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

      return createResponse(true, "return success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/samplePreparationComplete",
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

      return createResponse(true, "澶ф牱鍒舵牱瀹屾垚");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/samplePreparationSmallComplete",
    method: "post",
    response: ({ body }) => {
      const reqBody = normalizeBody(body);
      updateSubRow(reqBody.id, (target) => {
        target.tagPrintFlag = reqBody.tagPrintFlag || target.tagPrintFlag;
        target.returnReason = reqBody.remark ?? target.returnReason;
      });

      return createResponse(true, "灏忔牱瀹屾垚鎴愬姛");
    },
  },
  {
    url: /\/web\/finalProductInspection\/samplePreparationListExistProject\/(\d+)$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/samplePreparationListExistProject\/(\d+)$/);
      const parentId = Number(match?.[1]);
      return createResponse(PROJECT_SELECTIONS.get(parentId) || []);
    },
  },
  {
    url: "/mocks/web/finalProductInspection/samplePreparationModifyProject",
    method: "post",
    response: () => createResponse(true, "椤圭洰淇敼鎴愬姛"),
  },
  {
    url: "/mocks/web/finalProductInspection/samplePreparation",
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
        return createResponse(true, "print status updated");
      }

      if (Array.isArray(reqBody.ids)) {
        reqBody.ids.forEach((id) => {
          updateSubRow(id, (target) => {
            target.retentionFlag = RetentionFlagEnum.YES;
            target.retentionFlag2 = RetentionFlagEnum.YES;
          });
        });
        return createResponse(true, "鐣欐牱鎴愬姛");
      }

      return createResponse(true, "鎿嶄綔鎴愬姛");
    },
  },
  {
    url: "/web/inspection/getChemistryProject",
    method: "get",
    response: () => createResponse([]),
  },
];

export default withMockDelay(mock);

