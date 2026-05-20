function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function safeObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function createColumn(prop, label, minWidth = 110) {
  return { prop, label, minWidth };
}

function getProjectKey(project = {}) {
  return `project_${project.inspectionProjectCode || project.id || project.inspectionProjectName || "unknown"}`;
}

function getProjectLabel(project = {}) {
  return project.inspectionProjectName || project.inspectionProjectCode || "检验项目";
}

function collectProjectColumns(projectLists = []) {
  const columnMap = {};
  projectLists.flat().forEach((project) => {
    if (!project) return;
    const key = getProjectKey(project);
    if (!columnMap[key]) {
      columnMap[key] = createColumn(key, getProjectLabel(project), 110);
    }
  });
  return Object.values(columnMap);
}

function assignProjectValues(row, projects = []) {
  safeArray(projects).forEach((project) => {
    row[getProjectKey(project)] = project.inspectionResult;
  });
  return row;
}

function getSampleRecordRowLabel(index) {
  const labels = [
    "原始数据",
    "一次复检原始数据",
    "二次复检原始数据",
    "审核通过数据",
  ];
  return labels[index] || `第${index + 1}条样品数据`;
}

export function buildSampleDetail(data = {}) {
  const sampleRecordVOMap = safeObject(data.sampleRecordVOMap);
  const records = Object.entries(sampleRecordVOMap).flatMap(([entrustCode, recordList]) =>
    safeArray(recordList).map((record, index) => ({
      entrustCode,
      rowLabel: getSampleRecordRowLabel(index),
      record,
      index,
    }))
  );
  const projectLists = records.map(({ record }) => safeArray(record.projectVOList));
  const projectColumns = collectProjectColumns(projectLists);
  const columns = [
    createColumn("rowLabel", "检验项目", 120),
    ...projectColumns,
    createColumn("inspector", "检验人", 120),
    createColumn("inspectTeam", "检验班组", 120),
    createColumn("inspectTime", "检验时间", 160),
  ];
  const rows = records.map(({ entrustCode, rowLabel, record, index }) => {
    const row = {
      __rowKey: `${entrustCode}-${index}`,
      entrustCode,
      rowLabel,
      inspector: record.inspectorName,
      inspectTeam: record.inspectionGroup,
      inspectTime: record.inspectionTime,
    };
    return assignProjectValues(row, record.projectVOList);
  });

  return { columns, rows };
}

export default {
  buildSampleDetail,
};
