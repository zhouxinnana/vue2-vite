// 成分偏差常量
export const TREE_ROOT_CODE = "ALL";
export const TREE_ROOT_LABEL = "全部";

export const ComparisonMethodEnum = {
  LABORATORY_IN: "LABORATORY_IN",
  LABORATORY_OUT: "LABORATORY_OUT",
  SPOT_CHECK: "SPOT_CHECK",
  LABORATORY_IN_SPOT_CHECK: "LABORATORY_IN_SPOT_CHECK",
  options: [
    { label: "实验室内", value: "LABORATORY_IN" },
    { label: "实验室间", value: "LABORATORY_OUT" },
    { label: "抽查比对", value: "SPOT_CHECK" },
    { label: "实验室间,抽查比对", value: "LABORATORY_IN_SPOT_CHECK" },
  ],
};

export const LABORATORY_OPTIONS = [
  { label: "实验室1", value: "实验室1" },
  { label: "实验室2", value: "实验室2" },
  { label: "实验室3", value: "实验室3" },
];

export const EQUIPMENT_OPTIONS = [
  { label: "设备1", value: "设备1" },
  { label: "设备2", value: "设备2" },
  { label: "设备3", value: "设备3" },
];

export const MAINTENANCE_PROJECT_OPTIONS = [
  {
    label: "C（0 - 0.01）",
    value: "C_RANGE_1",
    itemName: "C",
    minValue: "0",
    maxValue: "0.01",
    upperDeviation: "0.005",
    lowerDeviation: "0.005",
  },
  {
    label: "C（0.1 - 0.19）",
    value: "C_RANGE_2",
    itemName: "C",
    minValue: "0.1",
    maxValue: "0.19",
    upperDeviation: "0.01",
    lowerDeviation: "0.01",
  },
  {
    label: "SI（0 - 0.01）",
    value: "SI_RANGE_1",
    itemName: "SI",
    minValue: "0",
    maxValue: "0.01",
    upperDeviation: "0.005",
    lowerDeviation: "0.005",
  },
  {
    label: "SI（0.010 - 0.19）",
    value: "SI_RANGE_2",
    itemName: "SI",
    minValue: "0.010",
    maxValue: "0.19",
    upperDeviation: "0.01",
    lowerDeviation: "0.01",
  },
];

export const MATERIAL_TREE_SEED = [
  {
    code: TREE_ROOT_CODE,
    label: TREE_ROOT_LABEL,
    children: [
      {
        code: "RAW_MATERIAL",
        label: "原料",
        children: [
          {
            code: "IRON_ORE",
            label: "铁矿石",
            children: [
              { code: "FINE_ORE", label: "粉矿" },
              { code: "LUMP_ORE", label: "块矿" },
            ],
          },
        ],
      },
      { code: "HOT_METAL", label: "铁水" },
      { code: "STEEL_SAMPLE", label: "钢样" },
      { code: "STEEL", label: "钢材" },
    ],
  },
];

function resolveMaterialNodeChildren(node = {}) {
  if (Array.isArray(node.children) && node.children.length) {
    return node.children;
  }

  if (Array.isArray(node.materials) && node.materials.length) {
    return node.materials;
  }

  return [];
}

function resolveMaterialNodeLabel(node = {}) {
  return String(node.name ?? node.label ?? "").trim();
}

export function flattenMaterialTreeOptions(tree = []) {
  const options = [];

  function walk(nodes = []) {
    nodes.forEach((node) => {
      if (!node || !node.code) return;
      if (node.code !== TREE_ROOT_CODE) {
        options.push({
          label: resolveMaterialNodeLabel(node) || node.code,
          value: node.code,
        });
      }

      const children = resolveMaterialNodeChildren(node);
      if (children.length) {
        walk(children);
      }
    });
  }

  walk(tree);
  return options;
}

export function cloneMaterialTree(tree = []) {
  return JSON.parse(JSON.stringify(tree || []));
}

export function formatToleranceText(row = {}) {
  const upper = String(row.upperDeviation ?? "").trim();
  const lower = String(row.lowerDeviation ?? "").trim();
  const tolerance = String(row.tolerance ?? "").trim();

  if (!upper && !lower) {
    return tolerance || "-";
  }

  if (upper && lower && upper === lower) {
    return `±${upper}`;
  }

  if (upper && lower) {
    return `+${upper}/-${lower}`;
  }

  return tolerance || upper || lower || "-";
}

export function createEmptyDetailRow(seed = {}) {
  return {
    itemCode: "",
    itemName: "",
    minValue: "",
    maxValue: "",
    upperDeviation: "",
    lowerDeviation: "",
    tolerance: "",
    ...seed,
  };
}

export default {
  TREE_ROOT_CODE,
  TREE_ROOT_LABEL,
  ComparisonMethodEnum,
  LABORATORY_OPTIONS,
  EQUIPMENT_OPTIONS,
  MAINTENANCE_PROJECT_OPTIONS,
  MATERIAL_TREE_SEED,
  flattenMaterialTreeOptions,
  cloneMaterialTree,
  formatToleranceText,
  createEmptyDetailRow,
};
