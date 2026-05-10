import dayjs from "dayjs";
import {
  RawShiftDetailStatusEnum,
  RawShiftTakeoverStatusEnum,
} from "@/utils/constants";

// 新增记录时默认回填当前时间
const defaultHandoverTime = () => dayjs().format("YYYY-MM-DD HH:mm:ss");

// 生成临时行 id，供前端新增/复制明细时使用
const createTempId = (prefix = "shift") =>
  `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

// 页面顶部的查询条件配置，由 customSearchForm 统一渲染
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
    type: "input",
   
  },
  {
    fieldEnName: "inspectionShift",
    fieldName: "检验班次",
    type: "input",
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

// 主表列配置：交班信息 + 接班信息 两个分组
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

// 明细表列配置：明细内容、完成时间和状态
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

// 创建一条可编辑的明细行，默认带有临时 id 和未接班状态
export function createDetailRow(overrides = {}) {
  const row = {
    id: createTempId("detail"),
    isTemp: true,
    shiftId: "",
    handoverDetail: "",
    detailContent: "",
    checked: false,
    status: "NOT_TAKEOVER",
    completeTime: "",
    ...overrides,
  };
  const detailText = String(row.detailContent || row.handoverDetail || "");

  return {
    ...row,
    handoverDetail: detailText,
    detailContent: detailText,
  };
}

// 复制一条明细时使用，保持内容一致，但视为新的临时记录
export function cloneDetailRow(detail = {}, overrides = {}) {
  const merged = {
    ...detail,
    ...overrides,
    checked: false,
    isTemp: true,
  };

  return createDetailRow({
    ...merged,
    detailContent: String(merged.detailContent || merged.handoverDetail || ""),
    handoverDetail: String(merged.detailContent || merged.handoverDetail || ""),
  });
}

// 将接口返回的明细数组归一成页面所需结构
export function normalizeDetailRows(rows = [], shiftId = "") {
  if (!Array.isArray(rows)) {
    return [];
  }

  return rows.map((item) =>
    createDetailRow({
      id:
        item.id ||
        item.detailId ||
        `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      shiftId: item.shiftId || shiftId || "",
      checked: !!item.checked,
      detailContent: String(item.detailContent || item.handoverDetail || ""),
      handoverDetail: String(item.detailContent || item.handoverDetail || ""),
      status: item.status || item.detailStatus || "NOT_TAKEOVER",
      completeTime: item.completeTime || item.completedAt || "",
      isTemp: false,
    })
  );
}

// 空表单默认值，新增交班时直接复用
export function emptyShiftForm() {
  const details = [createDetailRow(), createDetailRow()];

  return {
    id: "",
    name: "",
    handoverName: "",
    handoverContent: "",
    inspectionGroup: "",
    inspectionShift: "",
    handoverPersonAccount: "",
    handoverPersonName: "",
    handoverTime: defaultHandoverTime(),
    takeoverStatus: "not_takeover",
    takeoverPersonAccount: "",
    takeoverPersonName: "",
    takeoverTime: "",
    details,
    detailDTOList: details,
  };
}

// 将列表接口返回的一条交班记录归一成表格可直接展示的字段
export function normalizeShiftRow(row = {}) {
  const name = row.name || row.handoverName || row.handoverContent || "";

  return {
    id: row.id || "",
    name,
    handoverName: name,
    handoverContent: name,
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

// 打开弹窗时使用：把主表记录和明细拼成完整表单数据
export function buildShiftForm(row = {}, detailRows = []) {
  if (!row || !Object.keys(row).length) {
    return emptyShiftForm();
  }

  const normalizedRow = normalizeShiftRow(row);
  const rows = Array.isArray(detailRows) && detailRows.length
    ? detailRows
    : row.detailDTOList || row.details || [];
  const normalizedDetails = normalizeDetailRows(rows, normalizedRow.id);
  const details = normalizedDetails.length
    ? normalizedDetails
    : [
        createDetailRow({ shiftId: normalizedRow.id }),
        createDetailRow({ shiftId: normalizedRow.id }),
      ];
  const name = normalizedRow.name || "";

  return {
    ...emptyShiftForm(),
    ...normalizedRow,
    name,
    handoverName: name,
    handoverContent: name,
    details,
    detailDTOList: details,
  };
}

// 提交接口前序列化：把页面表单转换成后端需要的 payload
export function serializeShiftForm(form = {}) {
  const normalized = buildShiftForm(form, form.detailDTOList || form.details);
  const rows = Array.isArray(normalized.detailDTOList) && normalized.detailDTOList.length
    ? normalized.detailDTOList
    : normalized.details || [];
  const detailDTOList = normalizeDetailRows(rows, normalized.id).map((item) => ({
    id: item.isTemp ? "" : item.id,
    shiftId: normalized.id || item.shiftId || "",
    handoverDetail: String(item.detailContent || item.handoverDetail || "").trim(),
    status: item.status || "NOT_TAKEOVER",
    completeTime: item.completeTime || "",
  }));
  const name = String(normalized.name || normalized.handoverName || normalized.handoverContent || "").trim();

  return {
    id: normalized.id || "",
    name,
    handoverName: name,
    handoverContent: name,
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
    details: detailDTOList.map((item) => ({
      id: item.id || "",
      checked: false,
      detailContent: item.handoverDetail || "",
    })),
  };
}
