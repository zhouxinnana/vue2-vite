import dayjs from "dayjs";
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

const handoverGroupOptions = [
  { label: "全部", value: "" },
  { label: "一班组", value: "一班组" },
  { label: "二班组", value: "二班组" },
  { label: "三班组", value: "三班组" },
];

const inspectionShiftOptions = [
  { label: "全部", value: "" },
  { label: "早班", value: "早班" },
  { label: "中班", value: "中班" },
  { label: "晚班", value: "晚班" },
];

const defaultHandoverTime = () => dayjs().format("YYYY-MM-DD HH:mm:ss");

const createTempId = (prefix = "shift") =>
  `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const searchColumns = [
  {
    fieldEnName: "handoverTime",
    fieldName: "交班时间",
    type: "datePicker",
    attrs: {
      type: "daterange",
      isRange: true,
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
      options: handoverGroupOptions,
    },
  },
  {
    fieldEnName: "inspectionShift",
    fieldName: "检验班次",
    type: "select",
    attrs: {
      ...selectProps,
      options: inspectionShiftOptions,
    },
  },
  {
    fieldEnName: "handoverPersonName",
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
        fieldEnName: "name",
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
        fieldEnName: "inspectionShift",
        fieldName: "检验班次",
        columnWidth: 120,
        align: "center",
      },
      {
        fieldEnName: "handoverPersonName",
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
        fieldEnName: "takeoverPersonName",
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
    fieldEnName: "handoverDetail",
    fieldName: "交班信息明细",
    columnWidth: 720,
    align: "left",
    showOverflowTooltip: true,
  },
  {
    fieldEnName: "completeTime",
    fieldName: "完成时间",
    columnWidth: 180,
    align: "center",
  },
  {
    fieldEnName: "status",
    fieldName: "状态",
    columnWidth: 120,
    align: "center",
    options: RawShiftDetailStatusEnum,
  },
];

export function createDetailRow(overrides = {}) {
  return {
    id: createTempId("detail"),
    isTemp: true,
    shiftId: "",
    handoverDetail: "",
    status: "NOT_TAKEOVER",
    completeTime: "",
    ...overrides,
  };
}

export function normalizeDetailRow(detail = {}, shiftId = "") {
  const rowId = detail.id || detail.detailId || createTempId("detail");
  return {
    id: rowId,
    isTemp: !detail.id && !detail.detailId,
    shiftId: detail.shiftId || shiftId || "",
    handoverDetail: detail.handoverDetail || detail.detailContent || "",
    status: detail.status || detail.detailStatus || "NOT_TAKEOVER",
    completeTime: detail.completeTime || detail.completedAt || "",
  };
}

export function normalizeDetailRows(rows = [], shiftId = "") {
  const list = Array.isArray(rows) ? rows : [];
  return list.map((item) => normalizeDetailRow(item, shiftId));
}

export function emptyShiftForm() {
  return {
    id: "",
    name: "",
    inspectionGroup: "",
    inspectionShift: "",
    handoverPersonAccount: "",
    handoverPersonName: "",
    handoverTime: defaultHandoverTime(),
    takeoverStatus: "not_takeover",
    takeoverPersonAccount: "",
    takeoverPersonName: "",
    takeoverTime: "",
    detailDTOList: [createDetailRow(), createDetailRow()],
  };
}

export function normalizeShiftRow(row = {}) {
  return {
    id: row.id || "",
    name: row.name || row.handoverName || "",
    inspectionGroup: row.inspectionGroup || "",
    inspectionShift: row.inspectionShift || row.shiftName || "",
    handoverPersonAccount: row.handoverPersonAccount || "",
    handoverPersonName: row.handoverPersonName || row.handoverPerson || "",
    handoverTime: row.handoverTime || "",
    takeoverStatus: row.takeoverStatus || "not_takeover",
    takeoverPersonAccount: row.takeoverPersonAccount || "",
    takeoverPersonName: row.takeoverPersonName || row.takeoverPerson || "",
    takeoverTime: row.takeoverTime || "",
  };
}

export function buildShiftForm(row = {}, detailRows = []) {
  if (!row || !Object.keys(row).length) {
    return emptyShiftForm();
  }

  const normalizedRow = normalizeShiftRow(row);
  const rows = Array.isArray(detailRows) && detailRows.length
    ? detailRows
    : row.detailDTOList || row.details || [];
  const normalizedDetails = normalizeDetailRows(rows, normalizedRow.id);

  return {
    ...emptyShiftForm(),
    ...normalizedRow,
    detailDTOList: normalizedDetails.length
      ? normalizedDetails
      : [createDetailRow({ shiftId: normalizedRow.id }), createDetailRow({ shiftId: normalizedRow.id })],
  };
}

export function serializeShiftForm(form = {}) {
  const normalized = buildShiftForm(form, form.detailDTOList);
  const detailDTOList = normalizeDetailRows(
    normalized.detailDTOList,
    normalized.id
  ).map((item) => ({
    id: item.isTemp ? "" : item.id,
    shiftId: normalized.id || item.shiftId || "",
    handoverDetail: item.handoverDetail || "",
    status: item.status || "NOT_TAKEOVER",
    completeTime: item.completeTime || "",
  }));

  return {
    id: normalized.id || "",
    name: normalized.name || "",
    inspectionGroup: normalized.inspectionGroup || "",
    inspectionShift: normalized.inspectionShift || "",
    handoverPersonAccount: normalized.handoverPersonAccount || "",
    handoverPersonName: normalized.handoverPersonName || "",
    handoverTime: normalized.handoverTime || "",
    takeoverStatus: normalized.takeoverStatus || "not_takeover",
    takeoverPersonAccount: normalized.takeoverPersonAccount || "",
    takeoverPersonName: normalized.takeoverPersonName || "",
    takeoverTime: normalized.takeoverTime || "",
    detailDTOList,
  };
}
