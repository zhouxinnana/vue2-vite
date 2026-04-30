import { dayjs } from "@/utils";

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value ?? {}));
}

function normalizeIntegerValue(value) {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  const numberValue = Number(value);
  if (!Number.isFinite(numberValue) || !Number.isInteger(numberValue)) {
    return null;
  }

  return numberValue;
}

function normalizePositiveIntegerValue(value, defaultValue = 1) {
  const numberValue = normalizeIntegerValue(value);
  return numberValue !== null && numberValue >= 1 ? numberValue : defaultValue;
}

function normalizeNonNegativeIntegerValue(value, defaultValue = 0) {
  const numberValue = normalizeIntegerValue(value);
  return numberValue !== null && numberValue >= 0 ? numberValue : defaultValue;
}

function getPositiveIntegerValue(value) {
  const numberValue = normalizeIntegerValue(value);
  return numberValue !== null && numberValue >= 1 ? numberValue : null;
}

function splitCycleDateText(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (value === "" || value === null || value === undefined) {
    return [];
  }

  if (typeof value === "string") {
    return value
      .split(/[,\n，、]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [value];
}

function normalizeWeekCycleDateValue(cycleDate) {
  return splitCycleDateText(cycleDate)
    .map((item) => String(item).trim())
    .filter(Boolean);
}

function normalizeMonthCycleDateItem(value) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  if (typeof value === "number") {
    return value >= 1 && value <= 31 ? value : String(value);
  }

  const text = String(value).trim();
  if (!text) {
    return "";
  }

  if (text === "最后一天" || text === "月底" || text === "月末") {
    return 31;
  }

  const match = text.match(/(\d{1,2})/);
  if (match) {
    const numberValue = Number(match[1]);
    if (numberValue >= 1 && numberValue <= 31) {
      return numberValue;
    }
  }

  return text;
}

function normalizeMonthCycleDateValue(cycleDate) {
  return splitCycleDateText(cycleDate)
    .map((item) => normalizeMonthCycleDateItem(item))
    .filter((item) => item !== "");
}

function normalizeYearCycleDateItem(value) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  const text = String(value).trim();
  if (!text) {
    return "";
  }

  const date = dayjs(text);
  if (date.isValid()) {
    return date.format("YYYY-MM-DD");
  }

  return text;
}

function normalizeYearCycleDateValue(cycleDate) {
  return splitCycleDateText(cycleDate)
    .map((item) => normalizeYearCycleDateItem(item))
    .filter(Boolean);
}

function normalizeCycleDateValue(cycleType, cycleDate) {
  if (cycleType === "WEEK") {
    return normalizeWeekCycleDateValue(cycleDate);
  }

  if (cycleType === "MONTH") {
    return normalizeMonthCycleDateValue(cycleDate);
  }

  if (cycleType === "YEAR") {
    return normalizeYearCycleDateValue(cycleDate);
  }

  return [];
}

function serializeMonthCycleDateItem(value) {
  const normalized = normalizeMonthCycleDateItem(value);
  return normalized === "" ? "" : String(normalized);
}

function serializeYearCycleDateItem(value) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  const text = String(value).trim();
  if (!text) {
    return "";
  }

  const date = dayjs(text);
  if (date.isValid()) {
    return date.format("YYYY-MM-DD");
  }

  return text;
}

function serializeCycleDateValue(cycleType, cycleDate) {
  if (cycleType === "DAY") {
    return "";
  }

  const values = Array.isArray(cycleDate) ? cycleDate : splitCycleDateText(cycleDate);
  return values
    .map((item) => {
      if (cycleType === "MONTH") {
        return serializeMonthCycleDateItem(item);
      }

      if (cycleType === "YEAR") {
        return serializeYearCycleDateItem(item);
      }

      return String(item ?? "").trim();
    })
    .filter(Boolean)
    .join(",");
}

function formatDateTime(value) {
  return dayjs(value || undefined).format("YYYY-MM-DD HH:mm:ss");
}

function formatMonthCycleDateSummaryItem(value) {
  const normalized = normalizeMonthCycleDateItem(value);
  return normalized === "" ? "" : String(normalized);
}

function formatYearCycleDateSummaryItem(value) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  const text = String(value).trim();
  if (!text) {
    return "";
  }

  const date = dayjs(text);
  if (date.isValid()) {
    return date.format("M月D日");
  }

  return text;
}

function formatCycleDateSummaryValue(cycleType, cycleDate) {
  const values = Array.isArray(cycleDate) ? cycleDate : splitCycleDateText(cycleDate);
  const list = values.filter((item) => item !== "" && item !== null && item !== undefined);

  if (!list.length) {
    return "";
  }

  if (cycleType === "WEEK") {
    return list.map((item) => String(item).trim()).filter(Boolean).join(", ");
  }

  if (cycleType === "MONTH") {
    return list.map((item) => formatMonthCycleDateSummaryItem(item)).filter(Boolean).join(", ");
  }

  if (cycleType === "YEAR") {
    return list.map((item) => formatYearCycleDateSummaryItem(item)).filter(Boolean).join(", ");
  }

  return "";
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
    cycleDate: [],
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
  const cycleFrequency = getPositiveIntegerValue(form.cycleFrequency);
  const cycleCount = getPositiveIntegerValue(form.cycleCount);

  if (!cycleType || cycleFrequency === null || cycleCount === null) {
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
  const baseSummary = `${typeLabel}，每 ${cycleFrequency} ${unitLabel} ${cycleCount} 频次`;

  if (cycleType === "DAY") {
    return baseSummary;
  }

  const cycleDateText = formatCycleDateSummaryValue(cycleType, form.cycleDate);
  if (cycleType === "YEAR") {
    return cycleDateText ? `${baseSummary}，${typeLabel}：${cycleDateText}` : baseSummary;
  }

  if (!cycleDateText) {
    return "";
  }

  return `${baseSummary}，${typeLabel}：${cycleDateText}`;
}

export function normalizeTaskForm(source = {}) {
  const form = {
    ...createEmptyTaskForm(),
    ...cloneJson(source),
  };

  form.cycleType = form.cycleType || "DAY";
  form.cycleFrequency = normalizePositiveIntegerValue(form.cycleFrequency, 1);
  form.cycleCount = normalizePositiveIntegerValue(form.cycleCount, 1);
  form.executionDuration = normalizePositiveIntegerValue(form.executionDuration, 1);
  form.planRemindHours = normalizeNonNegativeIntegerValue(form.planRemindHours, 24);
  form.taskRemindHours = normalizeNonNegativeIntegerValue(form.taskRemindHours, 24);
  form.startTime = formatStartTimeValue(source.startTime ?? form.startTime);
  form.cycleDate = normalizeCycleDateValue(form.cycleType, source.cycleDate ?? form.cycleDate);
  form.cycleRule = buildCycleRuleSummary(form);
  return form;
}

export function buildTaskPayload(form = {}) {
  const payload = cloneJson(form);

  payload.startTime = parseStartTimeValue(payload.startTime);
  payload.cycleType = payload.cycleType || "DAY";
  payload.cycleFrequency = normalizePositiveIntegerValue(payload.cycleFrequency, 1);
  payload.cycleCount = normalizePositiveIntegerValue(payload.cycleCount, 1);
  payload.executionDuration = normalizePositiveIntegerValue(payload.executionDuration, 1);
  payload.planRemindHours = normalizeNonNegativeIntegerValue(payload.planRemindHours, 24);
  payload.taskRemindHours = normalizeNonNegativeIntegerValue(payload.taskRemindHours, 24);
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
