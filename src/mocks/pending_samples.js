import { withMockDelay } from "./delay";

/**
 * 原料质检待接样 mock
 * 对应原料质检模块的 pendingSamples 页面。
 * API:
 * - getTableDataApi
 * - getCreateSampleListApi
 */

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

function createRows(count = 60) {
  const inspectionMaterials = ["iron_ore", "coke", "limestone", "dolomite", "fluorite"];
  const projectNames = ["moisture", "ash", "sulfur", "size", "strength"];
  const sampleStatus = ["NOT_RECEIVED", "RECEIVED", "RETURNED"];
  const rollingTypes = ["HOT_ROLLING", "COLD_ROLLING"];

  return Array.from({ length: count }).map((_, i) => {
    const idx = i + 1;
    const status = sampleStatus[i % sampleStatus.length];

    return {
      id: idx,
      rollingType: rollingTypes[i % rollingTypes.length],
      mainCode: `MC${String(idx).padStart(6, "0")}`,
      entrustmentCode: `EW${String(idx).padStart(6, "0")}`,
      firstEncryptedCode: `ENC${String(idx).padStart(6, "0")}`,
      primaryEncryptionCode: `PENC${String(idx).padStart(6, "0")}`,
      primaryEncryptionTime: `2026-04-${String((idx % 28) + 1).padStart(2, "0")} 10:00:00`,
      inspectionMaterialName: inspectionMaterials[i % inspectionMaterials.length],
      qualityMaterialName: inspectionMaterials[i % inspectionMaterials.length],
      samplePreparationReceiptStatus: status,
      samplePreparationReturnReason: status === "RETURNED" ? "sample return reason" : "",
      urgentFlag: i % 3 === 0 ? "1" : "0",
      projectNames: projectNames.slice(0, (i % projectNames.length) + 1).join(","),
      sampleName: `sample_${idx}`,
      sampleNames: `sample_${idx}`,
      samplingCompletionTime: `2026-04-${String((idx % 28) + 1).padStart(2, "0")} 09:00:00`,
      supervisionOfficeSampleReceiptTime: `2026-04-${String((idx % 28) + 1).padStart(2, "0")} 11:00:00`,
      inspectionType: idx % 2 === 0 ? "BULK_MATERIAL" : "TEMPORARY_SAMPLE",
    };
  });
}

const ALL_ROWS = createRows();

function parseRequestBody(body) {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch (e) {
      return {};
    }
  }
  return body;
}

function inRange(value, start, end) {
  if (!start && !end) return true;
  const t = new Date(value).getTime();
  if (Number.isNaN(t)) return false;
  if (start && t < new Date(start).getTime()) return false;
  if (end && t > new Date(end).getTime()) return false;
  return true;
}

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value || "").includes(String(keyword));
}

function filterPendingRows(payload = {}) {
  return ALL_ROWS.filter((row) => {
    if (payload.rollingType && row.rollingType !== payload.rollingType) return false;
    if (payload.inspectionType && row.inspectionType !== payload.inspectionType) return false;
    if (payload.urgentFlag && row.urgentFlag !== payload.urgentFlag) return false;
    if (!includesText(row.entrustmentCode, payload.entrustmentCode)) return false;
    if (!includesText(row.firstEncryptedCode, payload.firstEncryptedCode)) return false;
    if (!includesText(row.inspectionMaterialName, payload.inspectionMaterialName)) return false;
    if (!includesText(row.projectNames, payload.projectName)) return false;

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

    return true;
  });
}

const mock = [
  {
    url: "/web/rawInspectionEntrustment/samplePreparationReceiptPage",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody?.current || 1);
      const size = Number(reqBody?.size || 15);
      const payload = reqBody?.payload || {};

      const filtered = filterPendingRows(payload);
      const start = (current - 1) * size;
      const list = filtered.slice(start, start + size);

      return createMockResponse({
        list,
        count: filtered.length,
      });
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparationReceipt/",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const sampleIds = Array.isArray(reqBody) ? reqBody : reqBody?.sampleIds || reqBody?.samples || [];
      return createMockResponse({
        sampleIds,
      }, "接样成功");
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparationReceiptReturn",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const sampleIds = Array.isArray(reqBody) ? reqBody : reqBody?.sampleIds || [];
      return createMockResponse({
        sampleIds,
        reason: reqBody?.reason || "",
      }, "退回成功");
    },
  },
  {
    url: "/web/rawInspectionEntrustment/samplePreparationReceipt/reprintLabel",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const sampleIds = Array.isArray(reqBody) ? reqBody : reqBody?.sampleIds || [];
      return createMockResponse({
        sampleIds,
      }, "标签状态更新成功");
    },
  },
];

export default withMockDelay(mock);
