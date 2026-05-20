import ExcelJS from "exceljs";

const DEFAULT_SHEET_NAME = "表格数据";
const DICT_SHEET_NAME = "字典";
const HEADER_ROW_INDEX = 1;
const LABEL_ROW_INDEX = 2;
const CODE_ROW_INDEX = 3;
const DATA_START_ROW_INDEX = 4;

export function flattenColumns(columns) {
  return columns.reduce((result, column) => {
    if (Array.isArray(column.children) && column.children.length > 0) {
      column.children.forEach((child) => {
        result.push({ ...child, groupLabel: column.label });
      });
    } else {
      result.push({ ...column, groupLabel: column.label });
    }

    return result;
  }, []);
}

function getCellText(cell) {
  const value = cell && cell.value;

  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "object") {
    if (value.text !== undefined) return String(value.text);
    if (value.result !== undefined) return String(value.result);
    if (value.richText) return value.richText.map((item) => item.text || "").join("");
  }

  return String(value);
}

function applyHeaderStyle(cell) {
  cell.font = { bold: true, color: { argb: "FF303133" } };
  cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
  cell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FFF5F7FA" },
  };
  cell.border = {
    top: { style: "thin", color: { argb: "FFDCDfe6" } },
    left: { style: "thin", color: { argb: "FFDCDfe6" } },
    bottom: { style: "thin", color: { argb: "FFDCDfe6" } },
    right: { style: "thin", color: { argb: "FFDCDfe6" } },
  };
}

function applyBodyStyle(cell) {
  cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
  cell.border = {
    top: { style: "thin", color: { argb: "FFE4E7ED" } },
    left: { style: "thin", color: { argb: "FFE4E7ED" } },
    bottom: { style: "thin", color: { argb: "FFE4E7ED" } },
    right: { style: "thin", color: { argb: "FFE4E7ED" } },
  };
}

function writeDictSheet(workbook, leafColumns) {
  const dictSheet = workbook.addWorksheet(DICT_SHEET_NAME);
  let dictColumnIndex = 1;
  const optionRanges = {};

  leafColumns.forEach((column) => {
    if (!Array.isArray(column.options) || column.options.length === 0) {
      return;
    }

    column.options.forEach((option, index) => {
      dictSheet.getCell(index + 1, dictColumnIndex).value = option;
    });

    const colLetter = dictSheet.getColumn(dictColumnIndex).letter;
    optionRanges[column.prop] = `'${DICT_SHEET_NAME}'!$${colLetter}$1:$${colLetter}$${column.options.length}`;
    dictColumnIndex += 1;
  });

  dictSheet.state = "veryHidden";
  return optionRanges;
}

function mergeGroupHeaders(worksheet, columns) {
  let startCol = 1;

  columns.forEach((column) => {
    const span = Array.isArray(column.children) && column.children.length > 0 ? column.children.length : 1;
    const endCol = startCol + span - 1;

    worksheet.getCell(HEADER_ROW_INDEX, startCol).value = column.label;
    if (span > 1) {
      worksheet.mergeCells(HEADER_ROW_INDEX, startCol, HEADER_ROW_INDEX, endCol);
    }

    startCol = endCol + 1;
  });
}

export function createTableWorkbook(columns, rows = [], options = {}) {
  const workbook = new ExcelJS.Workbook();
  const sheetName = options.sheetName || DEFAULT_SHEET_NAME;
  const leafColumns = flattenColumns(columns);
  const worksheet = workbook.addWorksheet(sheetName);
  const optionRanges = writeDictSheet(workbook, leafColumns);

  mergeGroupHeaders(worksheet, columns);

  leafColumns.forEach((column, index) => {
    const colNumber = index + 1;
    worksheet.getColumn(colNumber).width = column.width || 16;
    worksheet.getCell(LABEL_ROW_INDEX, colNumber).value = column.label;
    worksheet.getCell(CODE_ROW_INDEX, colNumber).value = column.code || column.prop;
  });

  [HEADER_ROW_INDEX, LABEL_ROW_INDEX, CODE_ROW_INDEX].forEach((rowNumber) => {
    worksheet.getRow(rowNumber).eachCell((cell) => applyHeaderStyle(cell));
  });

  rows.forEach((row, rowIndex) => {
    const excelRowNumber = DATA_START_ROW_INDEX + rowIndex;
    leafColumns.forEach((column, columnIndex) => {
      const cell = worksheet.getCell(excelRowNumber, columnIndex + 1);
      cell.value = row[column.prop] === undefined || row[column.prop] === null ? "" : row[column.prop];
      applyBodyStyle(cell);
    });
  });

  const validationEndRow = Math.max(DATA_START_ROW_INDEX + rows.length + 99, 200);
  leafColumns.forEach((column, columnIndex) => {
    const range = optionRanges[column.prop];
    if (!range) return;

    for (let rowNumber = DATA_START_ROW_INDEX; rowNumber <= validationEndRow; rowNumber += 1) {
      worksheet.getCell(rowNumber, columnIndex + 1).dataValidation = {
        type: "list",
        allowBlank: !column.required,
        formulae: [range],
        showErrorMessage: true,
        errorTitle: "输入错误",
        error: `请选择${column.label}下拉选项中的值`,
      };
    }
  });

  worksheet.views = [{ state: "frozen", ySplit: CODE_ROW_INDEX }];
  worksheet.autoFilter = {
    from: { row: CODE_ROW_INDEX, column: 1 },
    to: { row: CODE_ROW_INDEX, column: leafColumns.length },
  };

  return workbook;
}

export function parseTableWorkbook(workbook, columns, options = {}) {
  const sheetName = options.sheetName || DEFAULT_SHEET_NAME;
  const worksheet = workbook.getWorksheet(sheetName) || workbook.getWorksheet(1);
  const leafColumns = flattenColumns(columns);
  const columnByProp = leafColumns.reduce((map, column) => {
    map[column.prop] = column;
    return map;
  }, {});
  const propByColNumber = {};
  const errors = [];
  const data = [];

  if (!worksheet) {
    return { data, errors: [{ rowNumber: 0, message: "未找到可解析的工作表" }] };
  }

  worksheet.getRow(CODE_ROW_INDEX).eachCell((cell, colNumber) => {
    const code = getCellText(cell);
    const matchedColumn = leafColumns.find((column) => (column.code || column.prop) === code);
    if (matchedColumn) {
      propByColNumber[colNumber] = matchedColumn.prop;
    }
  });

  for (let rowNumber = DATA_START_ROW_INDEX; rowNumber <= worksheet.rowCount; rowNumber += 1) {
    const row = worksheet.getRow(rowNumber);
    const item = {};
    let hasValue = false;
    const rowErrors = [];

    Object.keys(propByColNumber).forEach((colNumberKey) => {
      const colNumber = Number(colNumberKey);
      const prop = propByColNumber[colNumber];
      const column = columnByProp[prop];
      const value = getCellText(row.getCell(colNumber)).trim();

      if (value) {
        hasValue = true;
      }

      item[prop] = value;

      if (column.required && !value) {
        rowErrors.push({
          rowNumber,
          prop,
          label: column.label,
          value,
          message: `${column.label}不能为空`,
        });
      }

      if (Array.isArray(column.options) && column.options.length > 0 && value && !column.options.includes(value)) {
        rowErrors.push({
          rowNumber,
          prop,
          label: column.label,
          value,
          message: `${column.label}必须是：${column.options.join("、")}`,
        });
      }
    });

    if (!hasValue) {
      continue;
    }

    if (rowErrors.length > 0) {
      errors.push(...rowErrors);
    } else {
      data.push(item);
    }
  }

  return { data: errors.length > 0 ? [] : data, errors };
}

export async function readWorkbookFromFile(file) {
  const buffer = await file.arrayBuffer();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer);
  return workbook;
}

export async function downloadWorkbook(workbook, filename) {
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename.endsWith(".xlsx") ? filename : `${filename}.xlsx`;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
