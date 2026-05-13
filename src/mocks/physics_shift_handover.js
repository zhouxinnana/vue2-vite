import dayjs from "dayjs";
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

function nowText() {
  return dayjs().format("YYYY-MM-DD HH:mm:ss");
}

function createDetail(detailId, shiftId, handoverDetail, status = "NOT_TAKEOVER", completeTime = "") {
  return {
    id: detailId,
    shiftId,
    handoverDetail,
    status,
    completeTime,
  };
}

function normalizeDetailItem(item, shiftId) {
  return {
    id: item.id || item.detailId || `${shiftId}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    shiftId: item.shiftId || shiftId || "",
    handoverDetail: item.handoverDetail || item.detailContent || "",
    status: item.status || item.detailStatus || "NOT_TAKEOVER",
    completeTime: item.completeTime || item.completedAt || "",
  };
}

function normalizeDetailList(detailDTOList, shiftId) {
  const list = Array.isArray(detailDTOList) ? detailDTOList : [];
  return list.map((item) => normalizeDetailItem(item, shiftId));
}

function createRecordSummary(record) {
  const { detailDTOList, ...summary } = record;
  return summary;
}

function findRecordById(id) {
  return SHIFT_HANDOVER_ROWS.find((item) => String(item.id) === String(id));
}

function nextRecordId() {
  return SHIFT_HANDOVER_ROWS.reduce(
    (max, item) => Math.max(max, Number(item.id)),
    0
  ) + 1;
}

function createRecordFromBody(reqBody, id, fallback = {}) {
  const detailDTOList = normalizeDetailList(
    reqBody.detailDTOList || fallback.detailDTOList || [],
    id
  );

  return {
    id,
    name: reqBody.name || fallback.name || "新增交班记录",
    inspectionGroup: reqBody.inspectionGroup || fallback.inspectionGroup || "一班组",
    inspectionShift: reqBody.inspectionShift || fallback.inspectionShift || "早班",
    handoverPersonAccount:
      reqBody.handoverPersonAccount || fallback.handoverPersonAccount || "",
    handoverPersonName:
      reqBody.handoverPersonName || fallback.handoverPersonName || "当前用户",
    handoverTime: reqBody.handoverTime || fallback.handoverTime || nowText(),
    takeoverStatus: reqBody.takeoverStatus || fallback.takeoverStatus || "not_takeover",
    takeoverPersonAccount:
      reqBody.takeoverPersonAccount || fallback.takeoverPersonAccount || "",
    takeoverPersonName:
      reqBody.takeoverPersonName || fallback.takeoverPersonName || "",
    takeoverTime: reqBody.takeoverTime || fallback.takeoverTime || "",
    detailDTOList:
      detailDTOList.length > 0
        ? detailDTOList
        : [createDetail(`${id}-1`, id, reqBody.name || "新增交班记录")],
  };
}

function updateRecordFromBody(row, reqBody) {
  const merged = createRecordFromBody(reqBody, row.id, row);
  row.name = merged.name;
  row.inspectionGroup = merged.inspectionGroup;
  row.inspectionShift = merged.inspectionShift;
  row.handoverPersonAccount = merged.handoverPersonAccount;
  row.handoverPersonName = merged.handoverPersonName;
  row.handoverTime = merged.handoverTime;
  row.takeoverStatus = merged.takeoverStatus;
  row.takeoverPersonAccount = merged.takeoverPersonAccount;
  row.takeoverPersonName = merged.takeoverPersonName;
  row.takeoverTime = merged.takeoverTime;
  row.detailDTOList = merged.detailDTOList;
  return row;
}

function filterRows(payload = {}) {
  return SHIFT_HANDOVER_ROWS.filter((row) => {
    if (payload.inspectionGroup && row.inspectionGroup !== payload.inspectionGroup) return false;
    if (payload.inspectionShift && row.inspectionShift !== payload.inspectionShift) return false;
    if (!includesText(row.handoverPersonName, payload.handoverPersonName)) return false;
    if (payload.handoverTimeStart && row.handoverTime < payload.handoverTimeStart) return false;
    if (payload.handoverTimeEnd && row.handoverTime > `${payload.handoverTimeEnd} 23:59:59`) return false;
    return true;
  });
}

function updateTakeoverRow(row) {
  row.takeoverStatus = "takeover";
  row.takeoverPersonAccount = row.takeoverPersonAccount || row.handoverPersonAccount || "current-user";
  row.takeoverPersonName = row.takeoverPersonName || row.handoverPersonName || "当前用户";
  row.takeoverTime = row.takeoverTime || nowText();
}

function updateDetailStatus(row, detailId, status) {
  const detail = (row.detailDTOList || []).find(
    (item) => String(item.id) === String(detailId)
  );

  if (!detail) return;

  detail.status = status;
  detail.completeTime = status === "COMPLETE" ? detail.completeTime || nowText() : "";
}

const SHIFT_HANDOVER_ROWS = [
  {
    id: 1,
    name: "晚班交接",
    inspectionGroup: "一班组",
    inspectionShift: "晚班",
    handoverPersonAccount: "li4",
    handoverPersonName: "李四",
    handoverTime: "2026-05-07 12:23:00",
    takeoverStatus: "not_takeover",
    takeoverPersonAccount: "",
    takeoverPersonName: "",
    takeoverTime: "",
    detailDTOList: [
      createDetail(
        "1-1",
        1,
        "对#3高炉于今日15:30采集的铁水样品进行元素分析，样品已制备完毕，待检。",
        "NOT_TAKEOVER",
        ""
      ),
      createDetail(
        "1-2",
        1,
        "补充样品编号 TI-20241025-1530-03 的元素复核记录。",
        "COMPLETE",
        "2026-05-07 12:23:00"
      ),
    ],
  },
  {
    id: 2,
    name: "白班交接",
    inspectionGroup: "二班组",
    inspectionShift: "早班",
    handoverPersonAccount: "zhoujia",
    handoverPersonName: "周佳",
    handoverTime: "2026-05-06 12:23:00",
    takeoverStatus: "takeover",
    takeoverPersonAccount: "wangwu",
    takeoverPersonName: "王五",
    takeoverTime: "2026-05-06 12:30:00",
    detailDTOList: [
      createDetail(
        "2-1",
        2,
        "对#2转炉16:00的终点钢水样品进行化学成分复核。",
        "COMPLETE",
        "2026-05-06 13:20:10"
      ),
    ],
  },
  {
    id: 3,
    name: "丙班交接",
    inspectionGroup: "三班组",
    inspectionShift: "中班",
    handoverPersonAccount: "liangxin",
    handoverPersonName: "梁欣",
    handoverTime: "2026-05-05 12:23:00",
    takeoverStatus: "not_takeover",
    takeoverPersonAccount: "",
    takeoverPersonName: "",
    takeoverTime: "",
    detailDTOList: [
      createDetail("3-1", 3, "对#3高炉样进行复核。", "NOT_TAKEOVER", ""),
    ],
  },
];

const mock = [
  {
    url: "/mocks/web/finishedShiftHandover/page",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterRows(payload);

      return createMockResponse({
        records: paginateRows(filtered.map(createRecordSummary), current, size),
        total: filtered.length,
        size,
      });
    },
  },
  {
    url: "/mocks/web/finishedShiftHandover/create",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const id = nextRecordId();
      const record = createRecordFromBody(reqBody, id);
      SHIFT_HANDOVER_ROWS.unshift(record);
      return createMockResponse(createRecordSummary(record), "success");
    },
  },
  {
    url: "/mocks/web/finishedShiftHandover/update",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const row = findRecordById(reqBody.id);

      if (row) {
        updateRecordFromBody(row, reqBody);
        return createMockResponse(createRecordSummary(row), "success");
      }

      const record = createRecordFromBody(reqBody, reqBody.id || nextRecordId());
      SHIFT_HANDOVER_ROWS.unshift(record);
      return createMockResponse(createRecordSummary(record), "success");
    },
  },
  {
    url: "/mocks/web/finishedShiftHandover/getDetail/:id",
    method: "get",
    response: ({ query }) => {
      const row = findRecordById(query.id);
      return createMockResponse(row ? row.detailDTOList || [] : [], "success");
    },
  },
  {
    url: "/mocks/web/finishedShiftHandover/takeover/:id",
    method: "get",
    response: ({ query }) => {
      const row = findRecordById(query.id);
      if (row) {
        updateTakeoverRow(row);
      }
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finishedShiftHandover/getHandoverRemindFlag",
    method: "get",
    response: () => {
      const remindFlag = SHIFT_HANDOVER_ROWS.some(
        (row) => row.takeoverStatus !== "takeover"
      );
      return createMockResponse({ remindFlag }, "success");
    },
  },
  {
    url: "/mocks/web/finishedShiftHandover/detailComplete/:detailId",
    method: "get",
    response: ({ query }) => {
      SHIFT_HANDOVER_ROWS.forEach((row) => {
        if ((row.detailDTOList || []).some((item) => String(item.id) === String(query.detailId))) {
          updateDetailStatus(row, query.detailId, "COMPLETE");
        }
      });
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/finishedShiftHandover/detailUndo/:detailId",
    method: "get",
    response: ({ query }) => {
      SHIFT_HANDOVER_ROWS.forEach((row) => {
        if ((row.detailDTOList || []).some((item) => String(item.id) === String(query.detailId))) {
          updateDetailStatus(row, query.detailId, "NOT_TAKEOVER");
        }
      });
      return createMockResponse(true, "success");
    },
  },
];

export default withMockDelay(mock);
