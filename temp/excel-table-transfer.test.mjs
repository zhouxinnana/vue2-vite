import assert from "node:assert/strict";
import ExcelJS from "exceljs";
import {
  createTableWorkbook,
  parseTableWorkbook,
} from "../src/utils/excelTableTransfer.js";

const columns = [
  {
    label: "基础信息",
    children: [
      { label: "物料名称", code: "materialName", prop: "materialName", width: 18, required: true },
      {
        label: "判定结果",
        code: "judgementResult",
        prop: "judgementResult",
        width: 16,
        required: true,
        options: ["合格", "不合格", "待判定"],
      },
    ],
  },
  {
    label: "检验信息",
    children: [
      { label: "检验项目", code: "inspectionItem", prop: "inspectionItem", width: 18 },
      { label: "检验值", code: "inspectionValue", prop: "inspectionValue", width: 14 },
    ],
  },
];

const tableData = [
  {
    materialName: "PB粉",
    judgementResult: "合格",
    inspectionItem: "碳含量",
    inspectionValue: "0.35",
  },
  {
    materialName: "麦克粉",
    judgementResult: "待判定",
    inspectionItem: "硅含量",
    inspectionValue: "0.20",
  },
];

const workbook = createTableWorkbook(columns, tableData, { sheetName: "导入导出测试" });
const worksheet = workbook.getWorksheet("导入导出测试");

assert.equal(worksheet.getCell("A1").value, "基础信息");
assert.equal(worksheet.getCell("C1").value, "检验信息");
assert.deepEqual(worksheet.model.merges, ["A1:B1", "C1:D1"]);
assert.equal(worksheet.getCell("A2").value, "物料名称");
assert.equal(worksheet.getCell("B2").value, "判定结果");
assert.equal(worksheet.getCell("A3").value, "materialName");
assert.equal(worksheet.getCell("B3").value, "judgementResult");
assert.equal(worksheet.getCell("B4").dataValidation.type, "list");
assert.equal(worksheet.getCell("B4").dataValidation.formulae[0], "'字典'!$A$1:$A$3");
assert.equal(workbook.getWorksheet("字典").state, "veryHidden");

const buffer = await workbook.xlsx.writeBuffer();
const importedWorkbook = new ExcelJS.Workbook();
await importedWorkbook.xlsx.load(buffer);

const parsed = parseTableWorkbook(importedWorkbook, columns, { sheetName: "导入导出测试" });
assert.deepEqual(parsed.data, tableData);
assert.deepEqual(parsed.errors, []);

const invalidWorkbook = createTableWorkbook(
  columns,
  [
    {
      materialName: "PB粉",
      judgementResult: "未知结果",
      inspectionItem: "碳含量",
      inspectionValue: "0.35",
    },
  ],
  { sheetName: "导入导出测试" }
);
const invalidParsed = parseTableWorkbook(invalidWorkbook, columns, { sheetName: "导入导出测试" });

assert.deepEqual(invalidParsed.data, []);
assert.deepEqual(invalidParsed.errors, [
  {
    rowNumber: 4,
    prop: "judgementResult",
    label: "判定结果",
    value: "未知结果",
    message: "判定结果必须是：合格、不合格、待判定",
  },
]);

console.log("excel table transfer assertions passed");
