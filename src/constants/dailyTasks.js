export const laboratoryOptions = [
  { label: "质检实验室", value: "质检实验室" },
  { label: "监控实验室", value: "监控实验室" },
  { label: "研发实验室", value: "研发实验室" },
  { label: "体系实验室", value: "体系实验室" },
];

export const assigneeOptions = [
  { label: "张亚", value: "张亚" },
  { label: "王五", value: "王五" },
  { label: "李四", value: "李四" },
  { label: "张宁", value: "张宁" },
  { label: "周敏", value: "周敏" },
  { label: "赵强", value: "赵强" },
  { label: "陈晨", value: "陈晨" },
  { label: "刘洋", value: "刘洋" },
];

export const taskTypeOptions = [
  { label: "日常任务", value: "R" },
  { label: "体系任务", value: "T" },
];

export const cycleTypeOptions = [
  { label: "每天", value: "DAY" },
  { label: "每周", value: "WEEK" },
  { label: "每月", value: "MONTH" },
  { label: "每年", value: "YEAR" },
];

export const weekDayOptions = [
  { label: "周一", value: "周一" },
  { label: "周二", value: "周二" },
  { label: "周三", value: "周三" },
  { label: "周四", value: "周四" },
  { label: "周五", value: "周五" },
  { label: "周六", value: "周六" },
  { label: "周日", value: "周日" },
];

export const taskStatusOptions = [
  { label: "禁用", value: "0" },
  { label: "启用", value: "1" },
];

export const planStatusOptions = [
  { label: "待完成", value: "pending" },
  { label: "超期未完成", value: "overdue_pending" },
  { label: "超期完成", value: "overdue_completed" },
  { label: "已完成", value: "completed" },
  { label: "作废", value: "cancelled" },
];

export const TaskTypeEnum = {
  DAILY: "R",
  SYSTEM: "T",
  options: taskTypeOptions,
};

export const CycleTypeEnum = {
  DAY: "DAY",
  WEEK: "WEEK",
  MONTH: "MONTH",
  YEAR: "YEAR",
  options: cycleTypeOptions,
};

export const TaskStatusEnum = {
  DISABLED: "0",
  ENABLED: "1",
  options: taskStatusOptions,
};

export const PlanStatusEnum = {
  PENDING: "pending",
  OVERDUE_PENDING: "overdue_pending",
  OVERDUE_COMPLETED: "overdue_completed",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  options: planStatusOptions,
};

export default {
  laboratoryOptions,
  assigneeOptions,
  taskTypeOptions,
  cycleTypeOptions,
  weekDayOptions,
  taskStatusOptions,
  planStatusOptions,
  TaskTypeEnum,
  CycleTypeEnum,
  TaskStatusEnum,
  PlanStatusEnum,
};
