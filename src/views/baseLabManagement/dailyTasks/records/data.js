import {
  assigneeOptions,
  cycleTypeOptions,
  laboratoryOptions,
  planStatusOptions,
  taskTypeOptions,
  PlanStatusEnum,
  TaskTypeEnum,
} from "@/constants/dailyTasks";
import { selectProps } from "../data";

const searchSelectProps = {
  ...selectProps,
  "popper-append-to-body": true,
};

export const searchColumns = [
  {
    fieldEnName: "laboratory",
    fieldName: "所属实验室",
    type: "select",
    span: 6,
    attrs: {
      ...searchSelectProps,
      options: laboratoryOptions,
    },
  },
  {
    fieldEnName: "taskType",
    fieldName: "任务类别",
    type: "select",
    span: 6,
    attrs: {
      ...searchSelectProps,
      options: taskTypeOptions,
    },
  },
  {
    fieldEnName: "taskName",
    fieldName: "任务名称",
    type: "input",
    span: 6,
  },
  {
    fieldEnName: "createTimeRange",
    fieldName: "创建日期",
    type: "datePicker",
    span: 8,
    defaultValue: [],
    attrs: {
      type: "datetimerange",
      isRange: true,
      "range-separator": "至",
      "start-placeholder": "开始日期",
      "end-placeholder": "结束日期",
      "value-format": "yyyy-MM-dd HH:mm:ss",
      format: "yyyy-MM-dd HH:mm:ss",
    },
  },
  {
    fieldEnName: "assignee",
    fieldName: "指派人",
    type: "select",
    span: 6,
    attrs: {
      ...searchSelectProps,
      options: assigneeOptions,
    },
  },
  {
    fieldEnName: "cycleType",
    fieldName: "周期类型",
    type: "select",
    span: 6,
    attrs: {
      ...searchSelectProps,
      options: cycleTypeOptions,
    },
  },
  {
    fieldEnName: "planStatus",
    fieldName: "计划状态",
    type: "select",
    span: 6,
    attrs: {
      ...searchSelectProps,
      options: planStatusOptions,
    },
  },
];

export const tableColumns = [
  {
    fieldEnName: "taskNo",
    fieldName: "任务号",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "laboratory",
    fieldName: "所属实验室",
    columnWidth: 130,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "taskName",
    fieldName: "任务名称",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "taskType",
    fieldName: "任务类别",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
    options: TaskTypeEnum,
  },
  {
    fieldEnName: "planStartTime",
    fieldName: "任务创建时间",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "planEndTime",
    fieldName: "任务结束时间",
    columnWidth: 160,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "completionTime",
    fieldName: "任务实际完成时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "assignee",
    fieldName: "指派人",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "planStatus",
    fieldName: "任务状态",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
    options: PlanStatusEnum,
  },
  {
    fieldEnName: "cancelReason",
    fieldName: "作废原因",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "remark",
    fieldName: "备注",
    columnWidth: 180,
    align: "center",
    showOverflowTooltip: true,
  },
];

export const actionColumn = {
  fieldEnName: "actions",
  fieldName: "操作",
  columnWidth: 150,
  align: "center",
};

export const actionFormColumns = [
  {
    fieldEnName: "note",
    fieldName: "备注",
    type: "input",
    span: 24,
    attrs: {
      type: "textarea",
      rows: 4,
      resize: "none",
      placeholder: "请输入备注",
    },
  },
];

export const completablePlanStatusValues = [
  PlanStatusEnum.PENDING,
  PlanStatusEnum.OVERDUE_PENDING,
];

export const cancelablePlanStatusValues = [PlanStatusEnum.OVERDUE_PENDING];

export const overdueUnfinishedPlanStatusValues = [
  PlanStatusEnum.OVERDUE_PENDING,
];

export default {
  searchColumns,
  tableColumns,
  actionColumn,
  actionFormColumns,
  completablePlanStatusValues,
  cancelablePlanStatusValues,
  overdueUnfinishedPlanStatusValues,
};
