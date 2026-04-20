const EMPTY_TEXT = "";
const MEAN_TEXT = "均值";

// 这些是“特殊一级分组名”。
// 命中后不会再渲染成 colgroup，而是把子列直接平铺出来。
// 这样能贴近当前页面要的表头样式。
const FLAT_GROUP_TITLES = new Set([
  "试样实测厚度",
  "试样实测宽度",
  "屈服点力值",
  "断裂点力值",
  "标距",
  "断后标距",
  "试验机编号",
]);

// 左侧样品信息卡片展示的基础字段。
// 这些字段来自父记录本身，不来自 projectList。
const SAMPLE_INFO_FIELDS = [
  { label: "试验温度", field: "testTemperature" },
  { label: "试验方向", field: "sampleDirection" },
  { label: "长度位置", field: "samplePositionLength" },
  { label: "宽度位置", field: "samplePositionWidth" },
  { label: "厚度位置", field: "samplePositionThickness" },
];

// 子表固定展示三行，顺序不能乱：
// standard 代表成品标准，result 代表试验结果，revision 代表修约结果。
// 其中只有 result 这一行允许编辑。
const ROW_DEFINITIONS = [
  {
    rowKey: "standard",
    rowLabel: "成品标准",
    valueKeys: ["standardValue", "standardResult", "referenceValue", "referenceResult", "standard"],
    editable: false,
  },
  {
    rowKey: "result",
    rowLabel: "试验结果",
    valueKeys: ["inspectionResult", "testResult", "resultValue", "value"],
    editable: true,
  },
  {
    rowKey: "revision",
    rowLabel: "修约结果",
    valueKeys: ["revisionResult", "roundingResult", "adjustedResult", "roundedResult"],
    editable: false,
  },
];

const SAMPLE_CODE_ROW = {
  rowKey: "sampleCode",
  rowLabel: "试样编码",
  valueKeys: ["samplePreparationCode", "sampleCode", "testCode"],
  editable: false,
};

const SAMPLE_CODE_TEST_TYPES = new Set(["IMPACT", "DROP_WEIGHT"]);

// 保证后续处理时拿到的一定是数组，避免接口返回空值时出错。
function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

// 将空值统一转换成可展示文本。
// 这样模板层不用再写一堆 null / undefined 判断。
function toText(value, fallback = EMPTY_TEXT) {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }
  return String(value);
}

// 按指定 key 去重，只保留第一次出现的项目。
// 接口如果重复返回同一个项目，这里可以先压掉重复项，避免重复表头。
function uniqueBy(list, keyGetter) {
  const seen = new Set();
  const result = [];

  list.forEach((item) => {
    const key = keyGetter(item);
    if (seen.has(key)) return;
    seen.add(key);
    result.push(item);
  });

  return result;
}

// 生成动态列的唯一字段名。
// 优先级从高到低依次是 projectCode / projectId / 组合名 / 项目名。
function buildProjectKey(project) {
  return project.projectCode || project.projectId || project.combinationProjectName || project.projectName;
}

// 生成动态列在表头上显示的文字。
// 这里代表用户“看到的标题”，不是字段 key。
function buildProjectTitle(project) {
  return toText(project.projectName || project.combinationProjectName || project.projectCode);
}

// 生成动态列所属的分组标题。
// 这里尽量保留接口原始语义，不额外强行替换成“未分类”。
function buildGroupTitle(project) {
  return toText(project.parentProjectName || project.combinationProjectName || project.projectName || project.projectCode);
}

// 从一个项目对象里，按字段优先级取第一个有效值。
// 因为接口有时会同时给多个备选字段，所以这里统一做降级选择。
function pickValue(source, keys) {
  if (!source) return EMPTY_TEXT;

  for (let index = 0; index < keys.length; index += 1) {
    const value = source[keys[index]];
    if (value !== null && value !== undefined && value !== "") {
      return String(value);
    }
  }

  return EMPTY_TEXT;
}

// 把动态列对象裁成表格真正需要的展示字段。
// 这样同一份列数据可以同时用于平铺列和分组列。
function buildColumnView(column) {
  return {
    field: column.field,
    title: column.title,
    width: column.width,
    minWidth: column.minWidth,
    editable: column.editable,
    isCalculated: column.isCalculated,
    source: column.source,
  };
}

// 根据项目数据生成一列动态表头配置。
// 这里会顺带判断它是不是“均值”列，因为均值列通常只展示不编辑。
function buildDynamicColumn(project) {
  const title = buildProjectTitle(project);
  const isMean = title === MEAN_TEXT;

  return {
    field: buildProjectKey(project),
    title,
    groupTitle: buildGroupTitle(project),
    source: project,
    width: isMean ? 100 : 110,
    minWidth: 100,
    editable: !isMean,
    isCalculated: isMean,
  };
}

// 把动态列拆成两种结构：
// 1. flatColumns：不展示一级分组，直接平铺
// 2. groupColumns：需要显示一级表头的分组列
function buildGroupColumns(dynamicColumns) {
  const groups = [];
  const groupMap = new Map();
  const flatColumns = [];

  dynamicColumns.forEach((column) => {
    const groupTitle = column.groupTitle || column.title;
    const viewColumn = buildColumnView(column);

    if (FLAT_GROUP_TITLES.has(groupTitle)) {
      // 命中特殊分组名时，说明这一列应该直接展示，
      // 不需要再包一层一级表头。
      flatColumns.push(viewColumn);
      return;
    }

    let group = groupMap.get(groupTitle);

    if (!group) {
      group = {
        title: groupTitle,
        children: [],
      };
      groups.push(group);
      groupMap.set(groupTitle, group);
    }

    group.children.push(viewColumn);
  });

  return {
    flatColumns,
    groupColumns: groups,
  };
}

// 组装左侧样品信息卡片需要显示的几行文本。
// 返回值会直接喂给模板里的 v-for。
function buildSampleInfoLines(row) {
  return SAMPLE_INFO_FIELDS.map((item) => ({
    label: item.label,
    value: toText(row[item.field]),
  }));
}

// 把一条父记录转换成表格的三行子数据。
// 每一行都有相同的左侧样品信息，但右侧动态列的值不同。
function buildRows(row, dynamicColumns, rowDefinitions = ROW_DEFINITIONS) {
  // projectList 先转成 Map，后面按字段名直接查值，避免每个单元格都循环搜索。
  const projectMap = new Map(
    safeArray(row.projectList).map((project) => [buildProjectKey(project), project]),
  );

  // 样品信息对三行是完全相同的，所以这里提前算一次即可。
  const sampleInfoLines = buildSampleInfoLines(row);

  return rowDefinitions.map((definition) => {
    // 每一行都先放固定字段，再把动态列值补进去。
    const resultRow = {
      rowKey: definition.rowKey,
      rowLabel: definition.rowLabel,
      editable: definition.editable,
      sampleInfoLines,
    };

    dynamicColumns.forEach((column) => {
      const project = projectMap.get(column.field);
      resultRow[column.field] = pickValue(project, definition.valueKeys);
    });

    return resultRow;
  });
}

function buildRowDefinitions(testType) {
  if (!SAMPLE_CODE_TEST_TYPES.has(testType)) {
    return ROW_DEFINITIONS;
  }

  return [SAMPLE_CODE_ROW, ...ROW_DEFINITIONS];
}

// 这是整个文件的唯一导出入口。
// 输入一条父记录，输出页面渲染所需的：
// rows、动态列配置、分组列配置、样品标题。
export function transformSubInspectionWorkRow(row) {
  const source = row || {};

  // 先对项目去重，再生成动态列。
  // 否则接口里如果重复返回同一项目，会造成重复表头。
  const projects = uniqueBy(safeArray(source.projectList), buildProjectKey);
  const dynamicColumns = projects.map(buildDynamicColumn);
  const { flatColumns, groupColumns } = buildGroupColumns(dynamicColumns);
  const rowDefinitions = buildRowDefinitions(source.testType);
  const rows = buildRows(source, dynamicColumns, rowDefinitions);

  return {
    // 给模板直接渲染的数据行
    rows,
    // 生成表头时要用的动态列基础数据
    dynamicColumns,
    // 直接平铺渲染的列
    flatColumns,
    // 需要 colgroup 包裹的列
    groupColumns,
    // 左侧样品卡片顶部标题
    sampleTitle: toText(source.experimentProject || source.testType || ""),
  };
}
