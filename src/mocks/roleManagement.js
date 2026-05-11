import dayjs from "dayjs";
import { withMockDelay } from "./delay";
import { RoleStatusEnum } from "../constants/roleManagement.js";

const BASE_TIME = dayjs("2026-05-10T08:00:00");

const ROLE_SEEDS = [
  {
    id: 1,
    roleName: "系统管理员",
    roleCode: "ROLE_ADMIN",
    sort: 1,
    status: RoleStatusEnum.ENABLED,
    remark: "全部菜单权限",
  },
  {
    id: 2,
    roleName: "质检员",
    roleCode: "ROLE_QC",
    sort: 10,
    status: RoleStatusEnum.ENABLED,
    remark: "质量管理相关",
  },
  {
    id: 3,
    roleName: "访客",
    roleCode: "ROLE_GUEST",
    sort: 99,
    status: RoleStatusEnum.DISABLED,
    remark: "只读演示",
  },
];

const ROLE_STORE = ROLE_SEEDS.map((item, index) => ({
  ...item,
  rowUpdateName: "系统",
  rowUpdateTime: BASE_TIME.add(index * 5, "minute").format("YYYY-MM-DD HH:mm:ss"),
}));

let roleIdSeed = ROLE_STORE.length + 1;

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
  return ROLE_STORE.filter((row) => {
    if (payload.id && String(row.id) !== String(payload.id)) return false;
    if (!includesText(row.roleName, payload.roleName)) return false;
    if (!includesText(row.roleCode, payload.roleCode)) return false;
    if (payload.status && String(row.status) !== String(payload.status)) return false;
    return true;
  });
}

function upsertRow(payload = {}) {
  const normalized = cloneJson(payload);
  const targetId = normalized.id ? Number(normalized.id) : roleIdSeed++;
  const existing = ROLE_STORE.find((item) => String(item.id) === String(targetId));

  const row = {
    id: targetId,
    roleName: normalized.roleName || existing?.roleName || `角色${targetId}`,
    roleCode: normalized.roleCode || existing?.roleCode || `ROLE_${targetId}`,
    sort: Number.isFinite(Number(normalized.sort))
      ? Number(normalized.sort)
      : existing?.sort ?? 0,
    status: normalized.status || existing?.status || RoleStatusEnum.ENABLED,
    remark: normalized.remark || existing?.remark || "",
    rowUpdateName: normalized.rowUpdateName || existing?.rowUpdateName || "系统",
    rowUpdateTime: BASE_TIME.add(ROLE_STORE.length + 1, "minute").format("YYYY-MM-DD HH:mm:ss"),
  };

  const index = ROLE_STORE.findIndex((item) => String(item.id) === String(targetId));
  if (index >= 0) {
    ROLE_STORE[index] = row;
  } else {
    ROLE_STORE.push(row);
  }

  return row;
}

function removeRow(id) {
  const index = ROLE_STORE.findIndex((item) => String(item.id) === String(id));
  if (index >= 0) {
    ROLE_STORE.splice(index, 1);
  }
}

const mock = [
  {
    url: "/mocks/web/systemManagement/roleManagement/getList",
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
    url: "/mocks/web/systemManagement/roleManagement/save",
    method: "post",
    response: ({ body }) => {
      const payload = parseRequestBody(body);
      upsertRow(payload);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/systemManagement/roleManagement/delete/:id",
    method: "delete",
    response: ({ query }) => {
      removeRow(query.id);
      return createMockResponse(true, "success");
    },
  },
];

export default withMockDelay(mock);
