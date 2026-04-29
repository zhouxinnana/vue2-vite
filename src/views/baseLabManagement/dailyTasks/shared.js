import { dayjs } from "@/utils";

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function normalizeNumericValue(value, defaultValue = "") {
  if (value === "" || value === null || value === undefined) {
    return defaultValue;
  }

  const numberValue = Number(value);
  return Number.isNaN(numberValue) ? defaultValue : numberValue;
}

function normalizeCycleDateValue(cycleType, cycleDate) {
  if (cycleType === "WEEK") {
    if (Array.isArray(cycleDate)) {
      return cycleDate.filter(Boolean);
    }
    if (!cycleDate) {
      return [];
    }
    return String(cycleDate)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (Array.isArray(cycleDate)) {
    return cycleDate[0] || "";
  }

  return cycleDate || "";
}

function serializeCycleDateValue(cycleType, cycleDate) {
  if (Array.isArray(cycleDate)) {
    return cycleDate.filter(Boolean).join(",");
  }

  if (cycleType === "DAY") {
    return "";
  }

  return cycleDate || "";
}

function formatDateTime(value) {
  return dayjs(value || undefined).format("YYYY-MM-DD HH:mm:ss");
}

export function createEmptyTaskForm() {
  return {
    id: "",
    taskId: "",
    taskNo: "",
    laboratory: "",
    assignee: "",
    taskName: "",
    taskType: "",
    cycleRule: "",
    cycleType: "DAY",
    cycleFrequency: 1,
    cycleDate: "",
    cycleCount: 1,
    executionDuration: 1,
    startTime: "09:00:00",
    planRemindHours: 24,
    taskRemindHours: 24,
    remark: "",
    status: "1",
  };
}

export function formatStartTimeValue(value) {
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

export function parseStartTimeValue(value) {
  const text = formatStartTimeValue(value);
  if (!text) return null;

  const [hour = "0", minute = "0", second = "0"] = text.split(":");
  return {
    hour: Number(hour) || 0,
    minute: Number(minute) || 0,
    second: Number(second) || 0,
    nano: 0,
  };
}

export function buildCycleRuleSummary(form = {}) {
  const cycleType = form.cycleType || "";
  const cycleFrequency = Number(form.cycleFrequency);
  const cycleCount = Number(form.cycleCount);
  const cycleDateValue = Array.isArray(form.cycleDate)
    ? form.cycleDate.join("、")
    : String(form.cycleDate || "");

  if (!cycleType || !cycleFrequency || !cycleCount) {
    return "";
  }

  if (cycleType !== "DAY" && !cycleDateValue) {
    return "";
  }

  const typeLabelMap = {
    DAY: "每天",
    WEEK: "每周",
    MONTH: "每月",
    YEAR: "每年",
  };
  const unitLabelMap = {
    DAY: "天",
    WEEK: "周",
    MONTH: "月",
    YEAR: "年",
  };

  const typeLabel = typeLabelMap[cycleType] || "周期";
  const unitLabel = unitLabelMap[cycleType] || "次";
  const frequencyText =
    cycleType === "DAY" && cycleFrequency === 1
      ? "每天"
      : cycleFrequency === 1
        ? `${typeLabel}执行`
        : `每${cycleFrequency}${unitLabel}执行`;

  if (cycleType === "DAY") {
    return `${frequencyText}，共执行${cycleCount}次`;
  }

  return `${frequencyText}，执行日期 ${cycleDateValue}，共执行${cycleCount}次`;
}

export function normalizeTaskForm(source = {}) {
  const form = {
    ...createEmptyTaskForm(),
    ...cloneJson(source),
  };

  form.cycleType = form.cycleType || "DAY";
  form.cycleFrequency = normalizeNumericValue(form.cycleFrequency, 1);
  form.cycleCount = normalizeNumericValue(form.cycleCount, 1);
  form.executionDuration = normalizeNumericValue(form.executionDuration, 1);
  form.planRemindHours = normalizeNumericValue(form.planRemindHours, 24);
  form.taskRemindHours = normalizeNumericValue(form.taskRemindHours, 24);
  form.startTime = formatStartTimeValue(source.startTime ?? form.startTime);
  form.cycleDate = normalizeCycleDateValue(form.cycleType, source.cycleDate ?? form.cycleDate);
  form.cycleRule = buildCycleRuleSummary(form);
  return form;
}

export function buildTaskPayload(form = {}) {
  const payload = cloneJson(form);

  payload.startTime = parseStartTimeValue(payload.startTime);
  payload.cycleType = payload.cycleType || "DAY";
  payload.cycleFrequency = normalizeNumericValue(payload.cycleFrequency, 1);
  payload.cycleCount = normalizeNumericValue(payload.cycleCount, 1);
  payload.executionDuration = normalizeNumericValue(payload.executionDuration, 1);
  payload.planRemindHours = normalizeNumericValue(payload.planRemindHours, 24);
  payload.taskRemindHours = normalizeNumericValue(payload.taskRemindHours, 24);
  payload.cycleDate = serializeCycleDateValue(payload.cycleType, payload.cycleDate);
  payload.cycleRule = undefined;

  if (payload.cycleType === "DAY") {
    payload.cycleDate = "";
  }

  return payload;
}

export function createEmptyRecordActionForm() {
  return {
    note: "",
  };
}

export function normalizeRecordActionForm(source = {}) {
  return {
    note: source.remark || source.cancelReason || "",
  };
}

export function buildRecordActionPayload(row = {}, mode = "complete", note = "") {
  const payload = cloneJson(row);
  const nextStatus =
    mode === "cancel"
      ? "cancelled"
      : row.planStatus === "overdue_pending"
        ? "overdue_completed"
        : "completed";

  payload.status = nextStatus;
  payload.planStatus = nextStatus;
  payload.remark = mode === "complete" ? note : payload.remark || "";
  payload.cancelReason = mode === "cancel" ? note : payload.cancelReason || "";
  payload.completionTime =
    mode === "complete" ? payload.completionTime || formatDateTime() : "";
  payload.rowUpdateTime = formatDateTime();
  return payload;
}
