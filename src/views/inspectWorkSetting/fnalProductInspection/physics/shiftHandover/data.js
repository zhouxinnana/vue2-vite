import {
  RawShiftDetailStatusEnum,
  RawShiftTakeoverStatusEnum,
} from "@/utils/constants";

const selectProps = {
  props: {
    value: "value",
    label: "label",
  },
  "popper-append-to-body": false,
};

export const searchColumns = [
  {
    fieldEnName: "handoverTimeRange",
    fieldName: "交班时间",
    type: "datePicker",
    attrs: {
      type: "daterange",
      rangeSeparator: "至",
      startPlaceholder: "开始日期",
      endPlaceholder: "结束日期",
      valueFormat: "yyyy-MM-dd",
      clearable: true,
    },
  },
  {
    fieldEnName: "inspectionGroup",
    fieldName: "检验班组",
    type: "select",
    attrs: {
      ...selectProps,
      options: [
        { label: "全部", value: "" },
        { label: "一班组", value: "一班组" },
        { label: "二班组", value: "二班组" },
        { label: "三班组", value: "三班组" },
      ],
    },
  },
  {
    fieldEnName: "shiftName",
    fieldName: "检验班次",
    type: "select",
    attrs: {
      ...selectProps,
      options: [
        { label: "全部", value: "" },
        { label: "早班", value: "早班" },
        { label: "中班", value: "中班" },
        { label: "晚班", value: "晚班" },
      ],
    },
  },
  {
    fieldEnName: "handoverPerson",
    fieldName: "交班人员",
    type: "input",
    attrs: {
      clearable: true,
    },
  },
];

export const mainTableColumns = [
  {
    fieldEnName: "handoverGroup",
    fieldName: "交班信息",
    children: [
      {
        fieldEnName: "handoverName",
        fieldName: "交班名称",
        columnWidth: 220,
        align: "center",
        showOverflowTooltip: true,
      },
      {
        fieldEnName: "inspectionGroup",
        fieldName: "检验班组",
        columnWidth: 120,
        align: "center",
      },
      {
        fieldEnName: "shiftName",
        fieldName: "检验班次",
        columnWidth: 120,
        align: "center",
      },
      {
        fieldEnName: "handoverPerson",
        fieldName: "交班人员",
        columnWidth: 120,
        align: "center",
      },
      {
        fieldEnName: "handoverTime",
        fieldName: "交班时间",
        columnWidth: 160,
        align: "center",
      },
    ],
  },
  {
    fieldEnName: "takeoverGroup",
    fieldName: "接班信息",
    children: [
      {
        fieldEnName: "takeoverStatus",
        fieldName: "接班状态",
        columnWidth: 110,
        align: "center",
        options: RawShiftTakeoverStatusEnum,
      },
      {
        fieldEnName: "takeoverPerson",
        fieldName: "接班人员",
        columnWidth: 120,
        align: "center",
      },
      {
        fieldEnName: "takeoverTime",
        fieldName: "接班时间",
        columnWidth: 160,
        align: "center",
      },
    ],
  },
];

export const detailTableColumns = [
  {
    fieldEnName: "detailContent",
    fieldName: "交班信息明细",
    columnWidth: 720,
    align: "left",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "completedAt",
    fieldName: "完成时间",
    columnWidth: 180,
    align: "center",
  },
  {
    fieldEnName: "detailStatus",
    fieldName: "状态",
    columnWidth: 120,
    align: "center",
    options: RawShiftDetailStatusEnum,
  },
];

export function createDetailRow(overrides = {}) {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    checked: false,
    detailContent: "",
    ...overrides,
  };
}

export function cloneDetailRow(detail = {}, overrides = {}) {
  return createDetailRow({
    checked: false,
    detailContent: detail.detailContent || detail.handoverDetail || "",
    isTemp: true,
    ...overrides,
  });
}

export function normalizeDetailRows(rows = []) {
  if (!Array.isArray(rows)) {
    return [];
  }

  return rows.map((item) =>
    createDetailRow({
      id:
        item.id ||
        item.detailId ||
        `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      checked: !!item.checked,
      detailContent: item.detailContent || item.handoverDetail || "",
      isTemp: false,
    })
  );
}

export function emptyShiftForm() {
  return {
    id: "",
    handoverName: "",
    details: [createDetailRow(), createDetailRow()],
  };
}

export function buildShiftForm(value = {}) {
  const sourceRows = Array.isArray(value.details) && value.details.length
    ? value.details
    : Array.isArray(value.detailDTOList) && value.detailDTOList.length
      ? value.detailDTOList
      : [];
  const details = normalizeDetailRows(sourceRows);

  return {
    id: value.id || "",
    handoverName: value.handoverName || value.handoverContent || "",
    details: details.length ? details : emptyShiftForm().details,
  };
}

export function serializeShiftForm(form = {}) {
  const handoverName = String(form.handoverName || "").trim();
  const sourceRows = Array.isArray(form.details) && form.details.length
    ? form.details
    : Array.isArray(form.detailDTOList) && form.detailDTOList.length
      ? form.detailDTOList
      : [];
  const details = normalizeDetailRows(sourceRows)
    .map((item) => ({
      id: item.id,
      checked: !!item.checked,
      detailContent: String(item.detailContent || "").trim(),
    }))
    .filter((item) => item.detailContent);

  return {
    id: form.id || "",
    handoverName,
    handoverContent: handoverName,
    details,
  };
}
