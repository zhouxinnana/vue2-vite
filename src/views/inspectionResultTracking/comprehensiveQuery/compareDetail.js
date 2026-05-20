function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeSampleType(value) {
  return String(value ?? "").trim();
}

function isSampleType(row, labels) {
  const sampleType = normalizeSampleType(row && row.sampleType);
  return labels.includes(sampleType);
}

function getProjectColumns(groups = []) {
  return safeArray(groups).flatMap((group) => safeArray(group && group.children));
}

function parseNumericValue(value) {
  if (value === undefined || value === null || value === "") return null;
  const match = String(value).trim().match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const number = Number(match[0]);
  return Number.isFinite(number) ? number : null;
}

function formatDeviationValue(sourceValue, targetValue) {
  const sourceNumber = parseNumericValue(sourceValue);
  const targetNumber = parseNumericValue(targetValue);
  if (sourceNumber === null || targetNumber === null) return "";

  const deviation = Math.abs(targetNumber - sourceNumber);
  return Number.isInteger(deviation)
    ? String(deviation)
    : String(Number(deviation.toFixed(10)));
}

function buildCompareSampleRow(row, groupIndex, rowType, isFirstInGroup) {
  return {
    ...row,
    __rowKey: `compare-${groupIndex}-${rowType}-${row.__rowKey || row.id || row.sampleType}`,
    __compareGroupIndex: groupIndex,
    __compareRowType: rowType,
    __isFirstInCompareGroup: isFirstInGroup,
  };
}

function buildDeviationRow(sourceRow, targetRow, projectColumns, groupIndex) {
  const row = {
    __rowKey: `compare-${groupIndex}-deviation`,
    __compareGroupIndex: groupIndex,
    __compareRowType: "deviation",
    __isCompareDeviation: true,
    entrustCode: "偏差值",
    sampleType: "",
    sampleCode: "",
    judgeResult: "",
  };

  safeArray(projectColumns).forEach((column) => {
    if (!column || !column.prop) return;
    row[column.prop] = formatDeviationValue(sourceRow[column.prop], targetRow[column.prop]);
  });

  return row;
}

export function buildCompareDetail(entrustDetail = {}) {
  const groups = safeArray(entrustDetail.groups);
  const rows = safeArray(entrustDetail.rows);
  const projectColumns = getProjectColumns(groups);
  const primaryRow = rows.find((row) => isSampleType(row, ["正样", "0"]));
  const duplicateRow = rows.find((row) => isSampleType(row, ["复样", "复检样", "2"]));
  const reSampleRow = rows.find((row) => isSampleType(row, ["再复样", "3"]));
  const compareRows = [];

  [primaryRow, duplicateRow].forEach((sourceRow) => {
    if (!sourceRow || !reSampleRow) return;

    const groupIndex = compareRows.filter((row) => row.__compareRowType === "source").length + 1;
    compareRows.push(buildCompareSampleRow(sourceRow, groupIndex, "source", true));
    compareRows.push(buildCompareSampleRow(reSampleRow, groupIndex, "target", false));
    compareRows.push(buildDeviationRow(sourceRow, reSampleRow, projectColumns, groupIndex));
  });

  return {
    groups,
    rows: compareRows,
  };
}

export default {
  buildCompareDetail,
};
