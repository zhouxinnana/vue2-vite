import dayjs from "dayjs";
import { withMockDelay } from "./delay";

const TASK_STATUS = {
  DISABLED: "0",
  ENABLED: "1",
};

const PLAN_STATUS = {
  PENDING: "pending",
  OVERDUE_PENDING: "overdue_pending",
  OVERDUE_COMPLETED: "overdue_completed",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

const TASK_TYPE_OPTIONS = {
  R: "日常任务",
  T: "体系任务",
};

const CYCLE_TYPE_OPTIONS = {
  DAY: "每天",
  WEEK: "每周",
  MONTH: "每月",
  YEAR: "每年",
};

const TASK_SEEDS = [
  {
    id: 1,
    taskId: 1,
    taskNo: "JCRW001",
    laboratory: "质检实验室",
    assignee: "张胜男",
    taskName: "每日设备清洁",
    taskType: "R",
    cycleType: "DAY",
    cycleFrequency: 1,
    cycleDate: "",
    cycleCount: 6,
    executionDuration: 40,
    startTime: "09:00:00",
    planRemindHours: 24,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.ENABLED,
    rowUpdateName: "张亚",
    rowUpdateTime: "2025-10-10 12:23:00",
  },
  {
    id: 2,
    taskId: 2,
    taskNo: "JCRW002",
    laboratory: "质检实验室",
    assignee: "王五",
    taskName: "破损垃圾清理",
    taskType: "R",
    cycleType: "DAY",
    cycleFrequency: 1,
    cycleDate: "",
    cycleCount: 5,
    executionDuration: 30,
    startTime: "09:00:00",
    planRemindHours: 24,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.ENABLED,
    rowUpdateName: "王明",
    rowUpdateTime: "2025-10-17 10:23:00",
  },
  {
    id: 3,
    taskId: 3,
    taskNo: "JCRW003",
    laboratory: "质检实验室",
    assignee: "李四",
    taskName: "光谱仪日常校准",
    taskType: "R",
    cycleType: "DAY",
    cycleFrequency: 1,
    cycleDate: "",
    cycleCount: 4,
    executionDuration: 40,
    startTime: "09:00:00",
    planRemindHours: 24,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "李红红",
    rowUpdateTime: "2025-10-17 10:00:00",
  },
  {
    id: 4,
    taskId: 4,
    taskNo: "JCRW004",
    laboratory: "质检实验室",
    assignee: "张三",
    taskName: "碳硫分析仪日保养",
    taskType: "R",
    cycleType: "WEEK",
    cycleFrequency: 2,
    cycleDate: ["周一", "周三"],
    cycleCount: 4,
    executionDuration: 20,
    startTime: "09:00:00",
    planRemindHours: 48,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "张亚",
    rowUpdateTime: "2025-10-17 13:30:00",
  },
  {
    id: 5,
    taskId: 5,
    taskNo: "JCRW005",
    laboratory: "质检实验室",
    assignee: "张强",
    taskName: "月度设备性能验证",
    taskType: "R",
    cycleType: "MONTH",
    cycleFrequency: 1,
    cycleDate: "最后一天",
    cycleCount: 5,
    executionDuration: 20,
    startTime: "09:00:00",
    planRemindHours: 72,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "张亚",
    rowUpdateTime: "2025-10-17 13:30:00",
  },
  {
    id: 6,
    taskId: 6,
    taskNo: "JCRW006",
    laboratory: "监控实验室",
    assignee: "张明",
    taskName: "为新实验方法维护规则",
    taskType: "T",
    cycleType: "WEEK",
    cycleFrequency: 1,
    cycleDate: ["周五"],
    cycleCount: 6,
    executionDuration: 8,
    startTime: "09:00:00",
    planRemindHours: 48,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "张明",
    rowUpdateTime: "2025-10-17 13:30:00",
  },
  {
    id: 7,
    taskId: 7,
    taskNo: "JCRW007",
    laboratory: "监控实验室",
    assignee: "周敏",
    taskName: "配合环保突击检查",
    taskType: "R",
    cycleType: "WEEK",
    cycleFrequency: 1,
    cycleDate: ["周二", "周四"],
    cycleCount: 7,
    executionDuration: 8,
    startTime: "09:00:00",
    planRemindHours: 48,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "张亚",
    rowUpdateTime: "2025-10-17 13:30:00",
  },
  {
    id: 8,
    taskId: 8,
    taskNo: "JCRW008",
    laboratory: "质检实验室",
    assignee: "王五",
    taskName: "炼钢急样成分分析",
    taskType: "T",
    cycleType: "MONTH",
    cycleFrequency: 1,
    cycleDate: "15日",
    cycleCount: 7,
    executionDuration: 48,
    startTime: "09:00:00",
    planRemindHours: 72,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "张亚",
    rowUpdateTime: "2025-10-17 13:30:00",
  },
  {
    id: 9,
    taskId: 9,
    taskNo: "JCRW009",
    laboratory: "质检实验室",
    assignee: "李四",
    taskName: "夜班检测数据备份",
    taskType: "T",
    cycleType: "WEEK",
    cycleFrequency: 1,
    cycleDate: ["周一"],
    cycleCount: 7,
    executionDuration: 8,
    startTime: "09:00:00",
    planRemindHours: 48,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "张亚",
    rowUpdateTime: "2025-10-17 13:30:00",
  },
  {
    id: 10,
    taskId: 10,
    taskNo: "JCRW010",
    laboratory: "质检实验室",
    assignee: "张三",
    taskName: "夜班仪器点检",
    taskType: "T",
    cycleType: "MONTH",
    cycleFrequency: 1,
    cycleDate: "最后一天",
    cycleCount: 7,
    executionDuration: 25,
    startTime: "09:00:00",
    planRemindHours: 72,
    taskRemindHours: 24,
    remark: "",
    status: TASK_STATUS.DISABLED,
    rowUpdateName: "张亚",
    rowUpdateTime: "2025-10-17 13:30:00",
  },
];

const PLAN_META = {
  1: {
    planStatus: PLAN_STATUS.PENDING,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "",
    remark: "",
    cancelReason: "",
  },
  2: {
    planStatus: PLAN_STATUS.OVERDUE_PENDING,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "",
    remark: "",
    cancelReason: "",
  },
  3: {
    planStatus: PLAN_STATUS.COMPLETED,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "2025-10-31 15:00:00",
    remark: "",
    cancelReason: "",
  },
  4: {
    planStatus: PLAN_STATUS.OVERDUE_PENDING,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "",
    remark: "",
    cancelReason: "",
  },
  5: {
    planStatus: PLAN_STATUS.OVERDUE_PENDING,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "",
    remark: "",
    cancelReason: "",
  },
  6: {
    planStatus: PLAN_STATUS.PENDING,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "",
    remark: "",
    cancelReason: "",
  },
  7: {
    planStatus: PLAN_STATUS.COMPLETED,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "2025-10-31 15:00:00",
    remark: "",
    cancelReason: "",
  },
  8: {
    planStatus: PLAN_STATUS.OVERDUE_COMPLETED,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "2025-10-31 15:00:00",
    remark: "",
    cancelReason: "",
  },
  9: {
    planStatus: PLAN_STATUS.CANCELLED,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "",
    remark: "",
    cancelReason: "数据同步后已作废",
  },
  10: {
    planStatus: PLAN_STATUS.PENDING,
    planStartTime: "2025-10-31 08:00:00",
    planEndTime: "2025-10-31 15:00:00",
    completionTime: "",
    remark: "",
    cancelReason: "",
  },
};

const MAINTENANCE_ROWS = TASK_SEEDS.map((item) => cloneTaskRow(item));
const PLAN_ROWS = TASK_SEEDS.map((item) => clonePlanRow(item, PLAN_META[item.id] || {}));

let taskIdSeed = TASK_SEEDS.length + 1;

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function nowText() {
  return dayjs().format("YYYY-MM-DD HH:mm:ss");
}

function normalizeStartTimeValue(value) {
  if (!value) return "";
  if (typeof value === "string") return value;

  const hour = Number(value.hour ?? 0);
  const minute = Number(value.minute ?? 0);
  const second = Number(value.second ?? 0);

  return [
    String(hour).padStart(2, "0"),
    String(minute).padStart(2, "0"),
    String(second).padStart(2, "0"),
  ].join(":");
}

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

function normalizeTaskStatusValue(value) {
  if (value === "" || value === null || value === undefined) {
    return value;
  }

  return String(value);
}

const YEAR_RENDER_YEAR = new Date().getFullYear();

function padTwoDigits(value) {
  return String(value).padStart(2, "0");
}

function isValidDateParts(year, month, day) {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function findRenderableYear(month, day, preferredYear = YEAR_RENDER_YEAR) {
  if (isValidDateParts(preferredYear, month, day)) {
    return preferredYear;
  }

  for (let offset = 1; offset <= 50; offset += 1) {
    const previousYear = preferredYear - offset;
    if (previousYear > 0 && isValidDateParts(previousYear, month, day)) {
      return previousYear;
    }

    const nextYear = preferredYear + offset;
    if (isValidDateParts(nextYear, month, day)) {
      return nextYear;
    }
  }

  return preferredYear;
}

function buildRenderableYearDate(month, day, preferredYear = YEAR_RENDER_YEAR) {
  if (!Number.isInteger(month) || !Number.isInteger(day)) {
    return "";
  }

  const renderableYear = findRenderableYear(month, day, preferredYear);
  if (!isValidDateParts(renderableYear, month, day)) {
    return "";
  }

  return `${renderableYear}-${padTwoDigits(month)}-${padTwoDigits(day)}`;
}

function parseYearCycleDateParts(value) {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      return null;
    }

    return {
      month: value.getMonth() + 1,
      day: value.getDate(),
    };
  }

  const text = String(value).trim();
  if (!text) {
    return null;
  }

  let match = text.match(/^(\d{2})(\d{2})$/);
  if (match) {
    return {
      month: Number(match[1]),
      day: Number(match[2]),
    };
  }

  const date = new Date(text);
  if (!Number.isNaN(date.getTime())) {
    return {
      month: date.getMonth() + 1,
      day: date.getDate(),
    };
  }

  return null;
}

function serializeYearCycleDateValue(cycleDate) {
  return splitCycleDateList(cycleDate)
    .map((item) => {
      const parts = parseYearCycleDateParts(item);
      if (!parts) {
        return String(item ?? "").trim();
      }

      return `${padTwoDigits(parts.month)}${padTwoDigits(parts.day)}`;
    })
    .filter(Boolean)
    .join(",");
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
  return String(value ?? "").includes(String(keyword));
}

function inDateTimeRange(value, start, end) {
  if (!start && !end) return true;

  const time = dayjs(value).valueOf();
  if (!Number.isFinite(time)) return false;

  if (start && time < dayjs(start).valueOf()) return false;
  if (end && time > dayjs(end).valueOf()) return false;
  return true;
}

function paginateRows(list, current = 1, size = 15) {
  const start = (current - 1) * size;
  return list.slice(start, start + size);
}

function createTaskNo(taskId) {
  return `JCRW${String(taskId).padStart(3, "0")}`;
}

function splitCycleDateList(cycleDate) {
  if (Array.isArray(cycleDate)) {
    return cycleDate;
  }

  if (!cycleDate) {
    return [];
  }

  return String(cycleDate)
    .split(/[,\n，、]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function isWithinDateRange(value, start, end) {
  const text = String(value ?? "");

  if (start && text < String(start)) {
    return false;
  }

  if (end && text > String(end)) {
    return false;
  }

  return true;
}

function formatMonthCycleDateLabel(value) {
  const text = String(value ?? "").trim();
  if (!text) {
    return "";
  }

  const match = text.match(/(\d{1,2})/);
  if (match) {
    return String(Number(match[1]));
  }

  return text;
}

function formatYearCycleDateLabel(value) {
  const parts = parseYearCycleDateParts(value);
  if (!parts) {
    return String(value ?? "").trim();
  }

  const renderable = buildRenderableYearDate(parts.month, parts.day);
  if (!renderable) {
    return String(value ?? "").trim();
  }

  const [, month, day] = renderable.split("-");
  return `${Number(month)}月${Number(day)}日`;
}

function formatCycleDate(cycleType, cycleDate) {
  const list = splitCycleDateList(cycleDate);
  if (!list.length) {
    return "";
  }

  if (cycleType === "YEAR") {
    return list.map((item) => formatYearCycleDateLabel(item)).filter(Boolean).join("、");
  }

  if (cycleType === "MONTH") {
    return list.map((item) => formatMonthCycleDateLabel(item)).filter(Boolean).join("、");
  }

  return list.join("、");
}

function cloneTaskRow(task) {
  const row = cloneJson(task);
  row.taskId = row.taskId || row.id;
  row.taskNo = row.taskNo || createTaskNo(row.taskId);
  row.startTime = normalizeStartTimeValue(row.startTime);
  if (row.cycleType === "YEAR") {
    row.cycleDate = serializeYearCycleDateValue(row.cycleDate);
  } else {
    row.cycleDate = Array.isArray(row.cycleDate) ? [...row.cycleDate] : row.cycleDate || "";
  }
  row.status = normalizeTaskStatusValue(row.status ?? TASK_STATUS.ENABLED);
  row.rowUpdateName = row.rowUpdateName || "系统";
  row.rowUpdateTime = row.rowUpdateTime || nowText();
  return row;
}

function clonePlanRow(task, meta = {}) {
  const row = {
    id: task.taskId,
    taskId: task.taskId,
    taskNo: task.taskNo,
    laboratory: task.laboratory,
    taskName: task.taskName,
    taskType: task.taskType,
    assignee: task.assignee,
    cycleType: task.cycleType,
    planStartTime: meta.planStartTime || "2025-10-31 08:00:00",
    planEndTime: meta.planEndTime || "2025-10-31 15:00:00",
    completionTime: meta.completionTime || "",
    planStatus: meta.planStatus || PLAN_STATUS.PENDING,
    remark: meta.remark || task.remark || "",
    cancelReason: meta.cancelReason || "",
    rowUpdateName: meta.rowUpdateName || task.rowUpdateName || "系统",
    rowUpdateTime: meta.rowUpdateTime || task.rowUpdateTime || nowText(),
    status: meta.planStatus || PLAN_STATUS.PENDING,
  };

  return row;
}

function getTaskTypeLabel(value) {
  return TASK_TYPE_OPTIONS[value] || value || "";
}

function getCycleTypeLabel(value) {
  return CYCLE_TYPE_OPTIONS[value] || value || "";
}

function getTaskStatusLabel(value) {
  return normalizeTaskStatusValue(value) === TASK_STATUS.ENABLED ? "启用" : "禁用";
}

function getPlanStatusLabel(value) {
  const labelMap = {
    [PLAN_STATUS.PENDING]: "待完成",
    [PLAN_STATUS.OVERDUE_PENDING]: "超期未完成",
    [PLAN_STATUS.OVERDUE_COMPLETED]: "超期完成",
    [PLAN_STATUS.COMPLETED]: "已完成",
    [PLAN_STATUS.CANCELLED]: "作废",
  };
  return labelMap[value] || value || "";
}

function filterMaintenanceRows(payload = {}) {
  const payloadStatus = normalizeTaskStatusValue(payload.status);

  return MAINTENANCE_ROWS.filter((row) => {
    if (payload.id && String(row.id) !== String(payload.id)) return false;
    if (payload.taskId && String(row.taskId) !== String(payload.taskId)) return false;
    if (!includesText(row.taskNo, payload.taskNo)) return false;
    if (!includesText(row.taskName, payload.taskName)) return false;
    if (!includesText(row.laboratory, payload.laboratory)) return false;
    if (!includesText(row.assignee, payload.assignee)) return false;
    if (payload.taskType && row.taskType !== payload.taskType) return false;
    if (payload.cycleType && row.cycleType !== payload.cycleType) return false;
    if (payload.cycleFrequency && String(row.cycleFrequency) !== String(payload.cycleFrequency)) {
      return false;
    }
    if (!inDateTimeRange(row.rowUpdateTime, payload.rowUpdateTimeStart, payload.rowUpdateTimeEnd)) {
      return false;
    }
    if (payload.status !== undefined && payload.status !== "" && normalizeTaskStatusValue(row.status) !== payloadStatus) {
      return false;
    }
    return true;
  });
}

function filterPlanRows(payload = {}) {
  const rowStartTime = payload.rowStartTime ?? payload.planStartTime ?? "";
  const rowEndTime = payload.rowEndTime ?? payload.planEndTime ?? "";

  return PLAN_ROWS.filter((row) => {
    if (payload.id && String(row.id) !== String(payload.id)) return false;
    if (payload.taskId && String(row.taskId) !== String(payload.taskId)) return false;
    if (!includesText(row.taskNo, payload.taskNo)) return false;
    if (!includesText(row.taskName, payload.taskName)) return false;
    if (!includesText(row.laboratory, payload.laboratory)) return false;
    if (!includesText(row.assignee, payload.assignee)) return false;
    if (payload.taskType && row.taskType !== payload.taskType) return false;
    if (payload.cycleType && row.cycleType !== payload.cycleType) return false;
    if (!isWithinDateRange(row.planStartTime, rowStartTime, rowEndTime)) return false;
    if (payload.planStatus && row.planStatus !== payload.planStatus) return false;
    return true;
  });
}

function syncPlanRowFields(task) {
  let planRow = PLAN_ROWS.find((item) => String(item.taskId) === String(task.taskId));
  if (!planRow) {
    planRow = clonePlanRow(task, {});
    PLAN_ROWS.push(planRow);
  }
  planRow.taskNo = task.taskNo;
  planRow.laboratory = task.laboratory;
  planRow.taskName = task.taskName;
  planRow.taskType = task.taskType;
  planRow.assignee = task.assignee;
  planRow.cycleType = task.cycleType;
  planRow.rowUpdateName = task.rowUpdateName;
  planRow.rowUpdateTime = nowText();
}

function upsertTaskRow(payload = {}) {
  const taskId = payload.taskId ? Number(payload.taskId) : payload.id ? Number(payload.id) : taskIdSeed++;
  const existing = MAINTENANCE_ROWS.find((row) => String(row.id) === String(payload.id || taskId));
  const normalizedPayload = cloneJson(payload);
  delete normalizedPayload.status;
  const row = cloneTaskRow({
    ...existing,
    ...normalizedPayload,
    id: payload.id || taskId,
    taskId,
    taskNo: normalizedPayload.taskNo || existing?.taskNo || createTaskNo(taskId),
    rowUpdateName: payload.rowUpdateName || existing?.rowUpdateName || "系统",
    rowUpdateTime: nowText(),
  });

  const index = MAINTENANCE_ROWS.findIndex((item) => String(item.id) === String(row.id));
  if (index >= 0) {
    MAINTENANCE_ROWS[index] = row;
  } else {
    MAINTENANCE_ROWS.push(row);
  }

  syncPlanRowFields(row);
  return row;
}

function createTaskAndPlan(payload = {}) {
  const taskId = taskIdSeed++;
  const normalizedPayload = cloneJson(payload);
  delete normalizedPayload.status;
  const row = cloneTaskRow({
    ...normalizedPayload,
    id: taskId,
    taskId,
    taskNo: normalizedPayload.taskNo || createTaskNo(taskId),
    status: TASK_STATUS.ENABLED,
    rowUpdateName: payload.rowUpdateName || "系统",
    rowUpdateTime: nowText(),
  });
  MAINTENANCE_ROWS.push(row);
  PLAN_ROWS.push(
    clonePlanRow(row, {
      planStatus: PLAN_STATUS.PENDING,
      planStartTime: dayjs().format("YYYY-MM-DD 08:00:00"),
      planEndTime: dayjs().format("YYYY-MM-DD 15:00:00"),
      completionTime: "",
      remark: row.remark || "",
      cancelReason: "",
      rowUpdateName: row.rowUpdateName,
      rowUpdateTime: row.rowUpdateTime,
    }),
  );
  return row;
}

function removeTaskById(id) {
  const taskIndex = MAINTENANCE_ROWS.findIndex((row) => String(row.id) === String(id));
  if (taskIndex >= 0) {
    MAINTENANCE_ROWS.splice(taskIndex, 1);
  }

  const planIndex = PLAN_ROWS.findIndex((row) => String(row.taskId) === String(id));
  if (planIndex >= 0) {
    PLAN_ROWS.splice(planIndex, 1);
  }
}

function updateTaskStatusById(id, status) {
  const row = MAINTENANCE_ROWS.find((item) => String(item.id) === String(id));
  if (row) {
    row.status = normalizeTaskStatusValue(status);
    row.rowUpdateName = "系统";
    row.rowUpdateTime = nowText();
    syncPlanRowFields(row);
  }
}

function updatePlanRowByAction(payload = {}) {
  const planRow = PLAN_ROWS.find((row) => String(row.id) === String(payload.id));
  if (!planRow) {
    return null;
  }

  const nextRow = {
    ...planRow,
    ...cloneJson(payload),
    taskId: planRow.taskId,
    taskNo: planRow.taskNo,
    rowUpdateName: "系统",
    rowUpdateTime: nowText(),
  };

  nextRow.planStatus = payload.planStatus || payload.status || planRow.planStatus;
  nextRow.status = nextRow.planStatus;
  nextRow.completionTime =
    payload.completionTime !== undefined ? payload.completionTime : planRow.completionTime;

  const index = PLAN_ROWS.findIndex((row) => String(row.id) === String(payload.id));
  PLAN_ROWS[index] = nextRow;
  return nextRow;
}

function toExportText(rows, columns) {
  const lines = [columns.map((column) => column.label).join("\t")];
  rows.forEach((row) => {
    lines.push(
      columns
        .map((column) => {
          const value = column.value(row);
          return String(value ?? "");
        })
        .join("\t"),
    );
  });
  return `${lines.join("\n")}\n`;
}

function responseExcel(res, filename, rows, columns) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/vnd.ms-excel;charset=utf-8");
  res.setHeader("Content-Disposition", `attachment;filename=${encodeURIComponent(filename)}`);
  res.end(Buffer.from(toExportText(rows, columns), "utf8"));
}

const MAINTENANCE_EXPORT_COLUMNS = [
  { label: "任务号", value: (row) => row.taskNo },
  { label: "任务名称", value: (row) => row.taskName },
  { label: "所属实验室", value: (row) => row.laboratory },
  { label: "任务类别", value: (row) => getTaskTypeLabel(row.taskType) },
  { label: "周期类型", value: (row) => getCycleTypeLabel(row.cycleType) },
  { label: "周期频率", value: (row) => row.cycleFrequency },
  { label: "执行日期", value: (row) => formatCycleDate(row.cycleType, row.cycleDate) },
  { label: "周期频次", value: (row) => row.cycleCount },
  { label: "单次任务执行时长", value: (row) => `${row.executionDuration}h` },
  { label: "计划到期提醒", value: (row) => `${row.planRemindHours}h` },
  { label: "任务到期提醒", value: (row) => `${row.taskRemindHours}h` },
  { label: "状态", value: (row) => getTaskStatusLabel(row.status) },
  { label: "更新人", value: (row) => row.rowUpdateName },
  { label: "更新时间", value: (row) => row.rowUpdateTime },
];

const PLAN_EXPORT_COLUMNS = [
  { label: "任务号", value: (row) => row.taskNo },
  { label: "所属实验室", value: (row) => row.laboratory },
  { label: "任务名称", value: (row) => row.taskName },
  { label: "任务类别", value: (row) => getTaskTypeLabel(row.taskType) },
  { label: "任务创建时间", value: (row) => row.planStartTime },
  { label: "任务结束时间", value: (row) => row.planEndTime },
  { label: "任务实际完成时间", value: (row) => row.completionTime || "-" },
  { label: "指派人", value: (row) => row.assignee },
  { label: "计划状态", value: (row) => getPlanStatusLabel(row.planStatus) },
  { label: "备注", value: (row) => row.remark || "" },
  { label: "作废原因", value: (row) => row.cancelReason || "" },
];

const mock = [
  {
    url: "/mocks/web/dailyTask/add",
    method: "post",
    response: ({ body }) => {
      const payload = parseRequestBody(body);
      createTaskAndPlan(payload);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/dailyTask/update",
    method: "post",
    response: ({ body }) => {
      const payload = parseRequestBody(body);
      upsertTaskRow(payload);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/dailyTask/delete/:id",
    method: "delete",
    response: ({ query }) => {
      removeTaskById(query.id);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/dailyTask/getList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterMaintenanceRows(payload);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/dailyTask/export",
    method: "post",
    rawResponse: async (req, res) => {
      let rawBody = "";
      await new Promise((resolve) => {
        req.on("data", (chunk) => {
          rawBody += chunk;
        });
        req.on("end", () => resolve(undefined));
      });

      const payload = parseRequestBody(rawBody);
      const filteredRows = filterMaintenanceRows(payload);
      responseExcel(res, "日常任务维护导出.xls", filteredRows, MAINTENANCE_EXPORT_COLUMNS);
    },
  },
  {
    url: "/mocks/web/dailyTask/updateStatus/:id",
    method: "post",
    response: ({ query }) => {
      updateTaskStatusById(query.id, query.status);
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/dailyTask/updateStatus",
    method: "post",
    response: ({ body }) => {
      const payload = parseRequestBody(body);
      const nextRow = updatePlanRowByAction(payload);
      if (nextRow) {
        const taskRow = MAINTENANCE_ROWS.find((row) => String(row.taskId) === String(nextRow.taskId));
        if (taskRow) {
          taskRow.rowUpdateName = nextRow.rowUpdateName;
          taskRow.rowUpdateTime = nextRow.rowUpdateTime;
        }
      }
      return createMockResponse(true, "success");
    },
  },
  {
    url: "/mocks/web/dailyTask/planList",
    method: "post",
    response: ({ body }) => {
      const reqBody = parseRequestBody(body);
      const current = Number(reqBody.current || 1);
      const size = Number(reqBody.size || 15);
      const payload = reqBody.payload || {};
      const filtered = filterPlanRows(payload);

      return createMockResponse({
        list: paginateRows(filtered, current, size),
        count: filtered.length,
      });
    },
  },
  {
    url: "/mocks/web/dailyTask/exportPlan",
    method: "post",
    rawResponse: async (req, res) => {
      let rawBody = "";
      await new Promise((resolve) => {
        req.on("data", (chunk) => {
          rawBody += chunk;
        });
        req.on("end", () => resolve(undefined));
      });

      const payload = parseRequestBody(rawBody);
      const filteredRows = filterPlanRows(payload);
      responseExcel(res, "日常任务记录导出.xls", filteredRows, PLAN_EXPORT_COLUMNS);
    },
  },
];

export default withMockDelay(mock);
