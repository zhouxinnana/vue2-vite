import { withMockDelay } from "./delay";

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
  return String(value || "").includes(String(keyword));
}

function paginateRows(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
}

function createDetail(detailId, detailContent, completedAt = "", detailStatus = "NOT_TAKEOVER") {
  return {
    detailId,
    detailContent,
    completedAt,
    detailStatus,
  };
}

const SHIFT_HANDOVER_ROWS = [
  {
    id: 1,
    handoverName: "晚班交接",
    handoverContent: "晚班交接",
    inspectionGroup: "一班组",
    shiftName: "晚班",
    handoverPerson: "李四",
    handoverTime: "2025-10-25 12:23",
    takeoverStatus: "not_takeover",
    takeoverPerson: "",
    takeoverTime: "",
    details: [
      createDetail("1-1", "对#3高炉于今日15:30采集的铁水样品进行元素分析，样品已制备完毕，待检。", "", "NOT_TAKEOVER"),
      createDetail("1-2", "补充样品编号 TI-20241025-1530-03 的元素复核记录。", "2025-10-25 12:23", "COMPLETE"),
    ],
  },
  {
    id: 2,
    handoverName: "白班交接",
    handoverContent: "白班交接",
    inspectionGroup: "甲班组",
    shiftName: "白班",
    handoverPerson: "周佳",
    handoverTime: "2025-04-25 12:23",
    takeoverStatus: "takeover",
    takeoverPerson: "周佳",
    takeoverTime: "2025-04-25 12:30",
    details: [
      createDetail("2-1", "对#2转炉16:00的终点钢水样品进行化学成分复核。", "2025-02-01 13:20:10", "COMPLETE"),
    ],
  },
  {
    id: 3,
    handoverName: "丙班交接",
    handoverContent: "丙班交接",
    inspectionGroup: "丙班组",
    shiftName: "晚班",
    handoverPerson: "梁欣",
    handoverTime: "2025-04-25 12:23",
    takeoverStatus: "takeover",
    takeoverPerson: "梁欣",
    takeoverTime: "2025-04-25 12:36",
    details: [
      createDetail("3-1", "对#3高炉样进行复核。", "", "NOT_TAKEOVER"),
    ],
  },
];

function filterRows(payload = {}) {
  return SHIFT_HANDOVER_ROWS.filter((row) => {
    if (payload.inspectionGroup && row.inspectionGroup !== payload.inspectionGroup) return false;
    if (payload.shiftName && row.shiftName !== payload.shiftName) return false;
    if (!includesText(row.handoverPerson, payload.handoverPerson)) return false;
    if (payload.handoverTimeStart && row.handoverTime < payload.handoverTimeStart) return false;
    if (payload.handoverTimeEnd && row.handoverTime > `${payload.handoverTimeEnd} 23:59:59`) return false;
    return true;
  });
}

function findRowById(id) {
  return SHIFT_HANDOVER_ROWS.find((item) => String(item.id) === String(id));
}

function nextRecordId() {
  return SHIFT_HANDOVER_ROWS.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1;
}

function updateTakeoverRow(row) {
  row.takeoverStatus = "takeover";
  row.takeoverPerson = row.takeoverPerson || row.handoverPerson || "当前用户";
  row.takeoverTime = row.takeoverTime || "2026-04-16 09:00:00";
}

const mock = [
  {
    url: "/mocks/web/finalProductInspection/physics/shiftHandoverPage",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterRows(payload);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/shiftHandoverSave",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const recordId = reqBody.id ? Number(reqBody.id) : 0;
      const details = Array.isArray(reqBody.details)
        ? reqBody.details.filter((item) => String(item.detailContent || "").trim())
        : [];

      if (recordId) {
        const row = findRowById(recordId);
        if (row) {
          row.handoverName = reqBody.handoverName || row.handoverName;
          row.handoverContent = row.handoverName;
          row.details = details.length
            ? details.map((item, index) => ({
                detailId: item.detailId || item.id || `${row.id}-${index + 1}`,
                detailContent: item.detailContent || "",
                completedAt: item.completedAt || "",
                detailStatus: item.detailStatus || "NOT_TAKEOVER",
              }))
            : row.details;
        }
      } else {
        const id = nextRecordId();
        SHIFT_HANDOVER_ROWS.unshift({
          id,
          handoverName: reqBody.handoverName || "新增交班记录",
          handoverContent: reqBody.handoverName || "新增交班记录",
          inspectionGroup: "一班组",
          shiftName: "早班",
          handoverPerson: "未填写",
          handoverTime: "2026-04-16 08:00:00",
          takeoverStatus: "not_takeover",
          takeoverPerson: "",
          takeoverTime: "",
          details: details.length
            ? details.map((item, index) => ({
                detailId: item.detailId || item.id || `${id}-${index + 1}`,
                detailContent: item.detailContent || "",
                completedAt: item.completedAt || "",
                detailStatus: item.detailStatus || "NOT_TAKEOVER",
              }))
            : [createDetail(`${id}-1`, reqBody.handoverName || "新增交班记录", "", "NOT_TAKEOVER")],
        });
      }

      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/shiftHandoverTakeover",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = findRowById(reqBody.recordId);
      if (row) {
        updateTakeoverRow(row);
      }
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/shiftHandoverDetailComplete",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = findRowById(reqBody.recordId);
      if (row) {
        const detail = (row.details || []).find((item) => String(item.detailId) === String(reqBody.detailId));
        if (detail) {
          detail.detailStatus = "COMPLETE";
          detail.completedAt = detail.completedAt || "2026-04-16 09:00:00";
        }
      }
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finalProductInspection/physics/shiftHandoverDetailRevoke",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = findRowById(reqBody.recordId);
      if (row) {
        const detail = (row.details || []).find((item) => String(item.detailId) === String(reqBody.detailId));
        if (detail) {
          detail.detailStatus = "NOT_TAKEOVER";
          detail.completedAt = "";
        }
      }
      return createMockResponse(true, "success");
    },
  },
];

export default withMockDelay(mock);
