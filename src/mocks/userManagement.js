import dayjs from "dayjs";
import { withMockDelay } from "./delay";
import { UserStatusEnum } from "../constants/userManagement.js";

const BASE_TIME = dayjs("2026-05-10T08:00:00");

const USER_SEEDS = [
  {
    id: 1,
    account: "admin",
    name: "系统管理员",
    phone: "13800000001",
    status: UserStatusEnum.ENABLED,
    remark: "默认管理员",
  },
  {
    id: 2,
    account: "zhangsan",
    name: "张三",
    phone: "13800000002",
    status: UserStatusEnum.ENABLED,
    remark: "生产部",
  },
  {
    id: 3,
    account: "lisi",
    name: "李四",
    phone: "13800000003",
    status: UserStatusEnum.DISABLED,
    remark: "暂未启用",
  },
  {
    id: 4,
    account: "wangwu",
    name: "王五",
    phone: "13800000004",
    status: UserStatusEnum.ENABLED,
    remark: "质量管理",
  },
  {
    id: 5,
    account: "zhaoliu",
    name: "赵六",
    phone: "13800000005",
    status: UserStatusEnum.DISABLED,
    remark: "待分配",
  },
  {
    id: 6,
    account: "sunqi",
    name: "孙七",
    phone: "13800000006",
    status: UserStatusEnum.ENABLED,
    remark: "夜班",
  },
];

const USER_STORE = USER_SEEDS.map((item, index) => ({
  ...item,
  rowUpdateName: "系统",
  rowUpdateTime: BASE_TIME.add(index * 5, "minute").format("YYYY-MM-DD HH:mm:ss"),
}));

let userIdSeed = USER_STORE.length + 1;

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

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function includesText(value, keyword) {
  if (!keyword) return true;
  return String(value ?? "").includes(String(keyword));
}

function paginateRows(list, current = 1, size = 15) {
  const page = Math.max(Number(current) || 1, 1);
  const pageSize = Math.max(Number(size) || 15, 1);
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

function filterRows(payload = {}) {
  return USER_STORE.filter((row) => {
    if (payload.id && String(row.id) !== String(payload.id)) return false;
    if (!includesText(row.account, payload.account)) return false;
    if (!includesText(row.name, payload.name)) return false;
    if (payload.status && String(row.status) !== String(payload.status)) return false;
    return true;
  });
}

function upsertRow(payload = {}) {
  const normalized = cloneJson(payload);
  const targetId = normalized.id ? Number(normalized.id) : userIdSeed++;
  const existing = USER_STORE.find((item) => String(item.id) === String(targetId));

  const row = {
    id: targetId,
    account: normalized.account || existing?.account || `user${targetId}`,
    name: normalized.name || existing?.name || `用户${targetId}`,
    phone: normalized.phone || existing?.phone || "",
    status: normalized.status || existing?.status || UserStatusEnum.ENABLED,
    remark: normalized.remark || existing?.remark || "",
    rowUpdateName: normalized.rowUpdateName || existing?.rowUpdateName || "系统",
    rowUpdateTime: BASE_TIME.add(USER_STORE.length + 1, "minute").format("YYYY-MM-DD HH:mm:ss"),
  };

  const index = USER_STORE.findIndex((item) => String(item.id) === String(targetId));
  if (index >= 0) {
    USER_STORE[index] = row;
  } else {
    USER_STORE.push(row);
  }

  return row;
}

function removeRow(id) {
  const index = USER_STORE.findIndex((item) => String(item.id) === String(id));
  if (index >= 0) {
    USER_STORE.splice(index, 1);
  }
}

const mock = [
  {
    url: "/mocks/web/systemManagement/userManagement/getList",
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
    url: "/mocks/web/systemManagement/userManagement/save",
    method: "post",
    response: ({ body }) => {
      const payload = parseRequestBody(body);
      upsertRow(payload);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/systemManagement/userManagement/delete/:id",
    method: "delete",
    response: ({ query }) => {
      removeRow(query.id);
      return createMockResponse(true, "success");
    },
  },
];

export default withMockDelay(mock);
