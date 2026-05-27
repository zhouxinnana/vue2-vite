const EMPTY_TEXT = "";

const MACHINE_CODE_PROJECT = "fixedA07-01";

// 这些标题如果命中，会直接平铺显示，不再包一级分组。
const FLAT_GROUP_TITLES = new Set([
  "试样实测厚度",
  "试样实测宽度",
  "屈服点力值",
  "断裂点力值",
  "标距",
  "断后标距",
]);

// 子表默认展示三行。
// 当前文档里明确能对应上的值主要是标准值、输出结果和范围信息，
// 所以这里把它们组织成只读展示，不强行猜编辑行为。
const ROW_DEFINITIONS = [
  {
    rowKey: "standard",
    rowLabel: "成品标准",
    valueKeys: ["valueNum", "valueText"],
    editable: false,
  },
  {
    rowKey: "result",
    rowLabel: "试验结果",
    valueKeys: ["resultValue"],
    editable: false,
  },
  {
    rowKey: "revision",
    rowLabel: "修约结果",
    valueKeys: [
     
    ],
    editable: false,
  },
];

const SAMPLE_CODE_ROW = {
  rowKey: "sampleCode",
  rowLabel: "试样编码",
  valueKeys: ["sampleCode"],
  editable: false,
};

// 冲击和落锤需要额外显示试样编码行。
const SAMPLE_CODE_TEST_TYPES = new Set(["IMPACT", "DROP_WEIGHT"]);

const TEST_TYPE_BY_EXPERIMENT_PROJECT = {
  1: "BEND",
  2: "IMPACT",
  12: "DROP_WEIGHT",
};

const BEND_TEST_TYPES = new Set(["BEND"]);

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function toText(value, fallback = EMPTY_TEXT) {
  if (value === null || value === undefined || value === "") {
    return fallback;
  }
  return String(value);
}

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

function buildProjectKey(project) {
  return (
    project.projectCode ||
    project.id ||
    project.projectId ||
    project.projectName
  );
}

function buildProjectTitle(project) {
  return toText(project.projectName || project.projectCode || project.id);
}

function buildGroupTitle(project) {
  return toText(
    project.parentProjectName ||
      project.projectName ||
      project.projectCode ||
      project.id,
  );
}

function pickValue(source, keys, rowKey) {
  if (!source) return EMPTY_TEXT;

  for (let index = 0; index < keys.length; index += 1) {
    const value = source[keys[index]];
    if (value !== null && value !== undefined && value !== "") {
      if (rowKey === "result") {
        if (String(value) === "1") return "是";
        if (String(value) === "0") return "否";
      }
      return String(value);
    }
  }

  return EMPTY_TEXT;
}

function buildColumnView(column) {
  return {
    field: column.field,
    title: column.title,
    minWidth: column.minWidth,
    editable: column.editable,
    isCalculated: column.isCalculated,
    source: column.source,
  };
}

function buildDynamicColumn(project) {
  const title = buildProjectTitle(project);
  const isMean = title === "均值";
  return {
    field: buildProjectKey(project),
    title,
    groupTitle: buildGroupTitle(project),
    source: project,
    minWidth: 100,
    editable: !isMean,
    isCalculated: isMean,
  };
}

function buildGroupColumns(dynamicColumns) {
  const groups = [];
  const groupMap = new Map();
  const flatColumns = [];

  dynamicColumns.forEach((column) => {
    const groupTitle = column.groupTitle || column.title;
    const viewColumn = buildColumnView(column);

    if (column.field === MACHINE_CODE_PROJECT) {
      return;
    }

    if (FLAT_GROUP_TITLES.has(groupTitle)) {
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

function buildSampleInfoLines(row) {
  const sampleCode = toText(row.sampleCode);
  const sampleDirection = toText(row.sampleDirection);
  const sampleLocationLength = toText(row.sampleLocationLength);
  const sampleLocationWidth = toText(row.sampleLocationWidth);
  const sampleLocationThickness = toText(row.sampleLocationThickness);
  const sampleTemperature = toText(row.sampleTemperature);

  const combinedValue = [
    { label: "试样编码", value: sampleCode},
    { label: "试样方向", value: sampleDirection},
    { label: "试样长度位置", value: sampleLocationLength},
    { label: "试样宽度位置", value: sampleLocationWidth},
    { label: "试样厚度位置", value: sampleLocationThickness},
    { label: "试样温度", value: sampleTemperature},
  ]
  return [
    {
      label: "",
      value: combinedValue,
      _fullValue: combinedValue,
    },
  ];
}

function resolveTestType(row) {
  return (
    row.testType ||
    TEST_TYPE_BY_EXPERIMENT_PROJECT[String(row.experimentProject)] ||
    ""
  );
}

function buildRowDefinitions(testType) {
  if (BEND_TEST_TYPES.has(testType)) {
    return [
      {
        rowKey: "standard",
        rowLabel: "成品标准",
        valueKeys: ["valueNum", "valueText"],
        editable: false,
      },
      {
        rowKey: "result",
        rowLabel: "试验结果",
        valueKeys: ["resultValue"],
        editable: true,
        isPassFail: true,
      },
      {
        rowKey: "revision",
        rowLabel: "修约结果",
        valueKeys: [],
        editable: false,
      },
    ];
  }

  if (!SAMPLE_CODE_TEST_TYPES.has(testType)) {
    return ROW_DEFINITIONS;
  }

  return [SAMPLE_CODE_ROW, ...ROW_DEFINITIONS];
}

function buildRows(row, dynamicColumns, rowDefinitions = ROW_DEFINITIONS) {
  const projectMap = new Map(
    safeArray(row.subVOList).map((project) => [
      buildProjectKey(project),
      project,
    ]),
  );
  const sampleInfoLines = buildSampleInfoLines(row);
  const machineCodeProject = safeArray(row.subVOList).find(
    (p) => p.projectCode === MACHINE_CODE_PROJECT || p.projectName === "试验机编号"
  );
  const machineCode =
    machineCodeProject?.resultValue ??
    machineCodeProject?.defaultText ??
    machineCodeProject?.valueText ??
    machineCodeProject?.valueNum ??
    "";

  return rowDefinitions.map((definition) => {
    const resultRow = {
      rowKey: definition.rowKey,
      rowLabel: definition.rowLabel,
      editable: definition.editable,
      isPassFail: definition.isPassFail,
      sampleInfoLines,
    };

    if (definition.rowKey === "result") {
      resultRow[MACHINE_CODE_PROJECT] = machineCode;
    }

    dynamicColumns.forEach((column) => {
      const project = projectMap.get(column.field);

      if (definition.rowKey === "result") {
        const source = column.source || {};
        let initialValue;

        if (definition.isPassFail) {
          initialValue = "";
        } else if (source.resultValue !== undefined) {
          initialValue = source.resultValue;
        } else if (source.valueText !== null && source.valueText !== undefined) {
          initialValue = String(source.valueText);
        } else if (source.valueNum !== null && source.valueNum !== undefined) {
          initialValue = String(source.valueNum);
        } else {
          initialValue = "";
        }

        resultRow[column.field] = initialValue;
      } else {
        resultRow[column.field] = pickValue(
          project,
          definition.valueKeys,
          definition.rowKey,
        );
      }
    });

    return resultRow;
  });
}

export function transformSubInspectionWorkRow(row) {
  const source = row || {};
  const projects = uniqueBy(safeArray(source.subVOList), buildProjectKey);
  const dynamicColumns = projects.map(buildDynamicColumn);
  const { flatColumns, groupColumns } = buildGroupColumns(dynamicColumns);
  const testType = resolveTestType(source);
  const rowDefinitions = buildRowDefinitions(testType);
  const rows = buildRows(source, dynamicColumns, rowDefinitions);

  return {
    rows,
    dynamicColumns,
    flatColumns,
    groupColumns,
    sampleTitle: toText(
      source.experimentProjectName ||
        source.experimentType ||
        source.experimentProject ||
        source.testType,
    ),
    isBendTest: BEND_TEST_TYPES.has(testType),
  };
}

export function buildInitialResultValues(row) {
  const transformed = transformSubInspectionWorkRow(row);
  const resultRow = transformed.rows.find((item) => item.rowKey === "result");
  if (!resultRow) return {};

  const allColumns = [
    { field: MACHINE_CODE_PROJECT },
    ...transformed.flatColumns,
    ...transformed.groupColumns.flatMap((group) => group.children),
  ];

  return allColumns.reduce((result, column) => {
    if (column.field && resultRow[column.field] !== undefined) {
      result[column.field] = resultRow[column.field];
    }
    return result;
  }, {});
}
