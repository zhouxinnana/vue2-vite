import { TableColumn as DisplayTableColumn } from "../data.js";
import { INSPECTION_WORK_TABLE_COLUMNS as RawTableColumns } from "./index.js";

const FIELD_EN_NAME_MAP = {
  samplePreparationCode: "makeCode",
  entrustmentCode: "entrustCode",
  batchNo: "batchNo",
  coilNumber: "makeNo",
  steelGrade: "experimentProjectName",
  productionLine: "equipmentName",
  testCode: "testingMachineCode",
  testCategory: "experimentType",
  thickness: "retentionDuration",
  retentionFlag: "sampleFlag",
  testStatus: "sampleStatus",
  testResult: "determineResult",
};

const RAW_TABLE_COLUMN_MAP = new Map(
  RawTableColumns.map((column) => [String(column.fieldEnName), column]),
);

function buildInspectionWorkTableColumns() {
  return DisplayTableColumn.map((column) => {
    const fieldEnName = FIELD_EN_NAME_MAP[column.fieldEnName] || column.fieldEnName;
    const rawColumn = RAW_TABLE_COLUMN_MAP.get(String(fieldEnName));

    return {
      ...rawColumn,
      ...column,
      fieldEnName,
      fieldName: column.fieldName,
      columnWidth: column.columnWidth || rawColumn?.columnWidth,
      align: column.align || rawColumn?.align || "center",
      showOverflowTooltip:
        typeof column.showOverflowTooltip === "boolean"
          ? column.showOverflowTooltip
          : rawColumn?.showOverflowTooltip,
      options: rawColumn?.options,
      fixColumn: rawColumn?.fixColumn,
    };
  });
}

export const INSPECTION_WORK_TABLE_COLUMNS = buildInspectionWorkTableColumns();

export default INSPECTION_WORK_TABLE_COLUMNS;
