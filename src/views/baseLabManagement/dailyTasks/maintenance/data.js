import {
  assigneeOptions,
  laboratoryOptions,
  taskTypeOptions,
  cycleTypeOptions,
  TaskTypeEnum,
  CycleTypeEnum,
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
      popperAppendToBody: true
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
    fieldEnName: "cycleFrequency",
    fieldName: "周期频率",
    type: "input",
    span: 6,
  },
  {
    fieldEnName: "taskName",
    fieldName: "任务名称",
    type: "input",
    span: 6,
  },
  {
    fieldEnName: "rowUpdateTime",
    fieldName: "更新时间",
    type: "datePicker",
    defaultValue: [],
    span: 6,
    attrs: {
      type: "datetimerange",
      "range-separator": "至",
      "start-placeholder": "开始日期",
      "end-placeholder": "结束日期",
      "value-format": "yyyy-MM-dd HH:mm:ss",
      format: "yyyy-MM-dd HH:mm:ss",
      clearable: true,
    },
  },
];

export const tableColumns = [
  {
    fieldEnName: "taskName",
    fieldName: "任务名称",
    columnWidth: 160,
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
    fieldEnName: "taskType",
    fieldName: "任务类别",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
    options: TaskTypeEnum,
  },
  {
    fieldEnName: "executionDuration",
    fieldName: "单次任务执行时长",
    columnWidth: 130,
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
    fieldEnName: "cycleType",
    fieldName: "周期类型",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
    options: CycleTypeEnum,
  },
  {
    fieldEnName: "cycleFrequency",
    fieldName: "周期频率",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "cycleCount",
    fieldName: "周期频次",
    columnWidth: 100,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "planRemindHours",
    fieldName: "计划到期提醒",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "taskRemindHours",
    fieldName: "任务到期提醒",
    columnWidth: 120,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "rowUpdateName",
    fieldName: "更新人",
    columnWidth: 110,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "rowUpdateTime",
    fieldName: "更新时间",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "remark",
    fieldName: "备注",
    columnWidth: 170,
    align: "center",
    showOverflowTooltip: true,
  },
];

export const statusColumn = {
  fieldEnName: "status",
  fieldName: "状态",
  columnWidth: 100,
  align: "center",
  showOverflowTooltip: true,
};

export const actionColumn = {
  fieldEnName: "actions",
  fieldName: "操作",
  columnWidth: 150,
  align: "center",
};

export const taskFormColumns = [
  {
    fieldEnName: "taskName",
    fieldName: "任务名称",
    type: "input",
    span: 12,
    required: true,
    attrs: {
      placeholder: "请输入任务名称",
    },
  },
  {
    fieldEnName: "assignee",
    fieldName: "指派人",
    type: "select",
    span: 12,
    required: true,
    attrs: {
      ...selectProps,
      options: assigneeOptions,
    },
  },
  {
    fieldEnName: "laboratory",
    fieldName: "所属实验室",
    type: "select",
    span: 12,
    required: true,
    attrs: {
      ...selectProps,
      options: laboratoryOptions,
    },
  },
  {
    fieldEnName: "taskType",
    fieldName: "任务类别",
    type: "select",
    span: 12,
    required: true,
    attrs: {
      ...selectProps,
      options: taskTypeOptions,
    },
  },
  {
    fieldEnName: "cycleRule",
    fieldName: "周期类型/频率/执行日期/频次规则配置",
    span: 24,
    required: true,
    rules: [
      {
        required: true,
        message: "请完善周期类型、频率、执行日期和频次规则配置",
        trigger: "change",
      },
    ],
    slotName: "cycleRule",
  },
  {
    fieldEnName: "executionDuration",
    fieldName: "单次任务执行时长",
    type: "number",
    span: 12,
    required: true,
    attrs: {
      min: 1,
      controls: false,
      placeholder: "请输入单次任务执行时长",
    },
    slotName: "executionDuration",
  },
  {
    fieldEnName: "startTime",
    fieldName: "单次任务开始时间",
    type: "timePicker",
    span: 12,
    required: true,
    attrs: {
      clearable: true,
      editable: false,
      format: "HH:mm:ss",
      valueFormat: "HH:mm:ss",
      placeholder: "请选择开始时间",
      "popper-append-to-body": false,
    },
  },
  {
    fieldEnName: "planRemindHours",
    fieldName: "计划到期提醒",
    type: "number",
    span: 12,
    required: true,
    attrs: {
      min: 0,
      controls: false,
      placeholder: "请输入计划到期提醒小时数",
    },
    slotName: "planRemindHours",
  },
  {
    fieldEnName: "taskRemindHours",
    fieldName: "任务到期提醒",
    type: "number",
    span: 12,
    required: true,
    attrs: {
      min: 0,
      controls: false,
      placeholder: "请输入任务到期提醒小时数",
    },
    slotName: "taskRemindHours",
  },
  {
    fieldEnName: "remark",
    fieldName: "备注",
    type: "input",
    span: 24,
    attrs: {
      type: "textarea",
      rows: 3,
      resize: "none",
      placeholder: "请输入备注",
    },
  },
];

export default {
  searchColumns,
  tableColumns,
  statusColumn,
  actionColumn,
  taskFormColumns,
};
