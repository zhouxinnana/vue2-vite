export const TREE_ROOT_CODE = "ALL";
export const TREE_ROOT_LABEL = "全部";

export const MaterialTypeEnum = {
  RAW_MATERIAL: "RAW_MATERIAL",
  MIDDLE_PRODUCT: "MIDDLE_PRODUCT",
  BY_PRODUCT: "BY_PRODUCT",
  AUXILIARY_MATERIAL: "AUXILIARY_MATERIAL",
  SPARE_PARTS: "SPARE_PARTS",
  IRON_SAMPLE: "IRON_SAMPLE",
  STEEL_SAMPLE: "STEEL_SAMPLE",
  STEEL_MATERIAL: "STEEL_MATERIAL",
  options: [
    { label: "大宗原料", value: "RAW_MATERIAL" },
    { label: "中间产品", value: "MIDDLE_PRODUCT" },
    { label: "副产品", value: "BY_PRODUCT" },
    { label: "辅材耐材", value: "AUXILIARY_MATERIAL" },
    { label: "备品备件", value: "SPARE_PARTS" },
    { label: "铁样", value: "IRON_SAMPLE" },
    { label: "钢样", value: "STEEL_SAMPLE" },
    { label: "钢材", value: "STEEL_MATERIAL" },
  ],
};

export const InspectResultEnum = {
  QUALIFIED: "QUALIFIED",
  UNQUALIFIED: "UNQUALIFIED",
  PENDING: "PENDING",
  options: [
    { label: "合格", value: "QUALIFIED" },
    { label: "不合格", value: "UNQUALIFIED" },
    { label: "待检", value: "PENDING" },
  ],
};

export const EntrustTypeEnum = {
  INTERNAL: "INTERNAL",
  EXTERNAL: "EXTERNAL",
  options: [
    { label: "内部委托", value: "INTERNAL" },
    { label: "外部委托", value: "EXTERNAL" },
  ],
};

export const RecheckFlagEnum = {
  YES: "YES",
  NO: "NO",
  options: [
    { label: "是", value: "YES" },
    { label: "否", value: "NO" },
  ],
};

export const MATERIAL_TREE_SEED = [
  {
    code: MaterialTypeEnum.RAW_MATERIAL,
    name: "大宗原料",
    label: "大宗原料",
    children: [
      {
        code: "RAW_IRON_ORE",
        name: "铁矿石",
        label: "铁矿石",
        children: [],
      },
      {
        code: "RAW_COAL",
        name: "煤炭",
        label: "煤炭",
        children: [],
      },
      {
        code: "RAW_LIMESTONE",
        name: "石灰石",
        label: "石灰石",
        children: [],
      },
    ],
  },
  {
    code: MaterialTypeEnum.MIDDLE_PRODUCT,
    name: "中间产品",
    label: "中间产品",
    children: [
      {
        code: "MID_SINTER",
        name: "烧结矿",
        label: "烧结矿",
        children: [],
      },
      {
        code: "MID_PELLET",
        name: "球团矿",
        label: "球团矿",
        children: [],
      },
      {
        code: "MID_HOT_METAL",
        name: "铁水",
        label: "铁水",
        children: [],
      },
    ],
  },
  {
    code: MaterialTypeEnum.BY_PRODUCT,
    name: "副产品",
    label: "副产品",
    children: [
      {
        code: "BY_SLAG",
        name: "炉渣",
        label: "炉渣",
        children: [],
      },
      {
        code: "BY_DUST",
        name: "除尘灰",
        label: "除尘灰",
        children: [],
      },
    ],
  },
  {
    code: MaterialTypeEnum.AUXILIARY_MATERIAL,
    name: "辅材耐材",
    label: "辅材耐材",
    children: [
      {
        code: "AUX_REFRACTORY",
        name: "耐火材料",
        label: "耐火材料",
        children: [],
      },
      {
        code: "AUX_FERRALLOY",
        name: "铁合金",
        label: "铁合金",
        children: [],
      },
    ],
  },
  {
    code: MaterialTypeEnum.SPARE_PARTS,
    name: "备品备件",
    label: "备品备件",
    children: [],
  },
  {
    code: MaterialTypeEnum.IRON_SAMPLE,
    name: "铁样",
    label: "铁样",
    children: [],
  },
  {
    code: MaterialTypeEnum.STEEL_SAMPLE,
    name: "钢样",
    label: "钢样",
    children: [],
  },
  {
    code: MaterialTypeEnum.STEEL_MATERIAL,
    name: "钢材",
    label: "钢材",
    children: [],
  },
];

export function flattenMaterialTreeOptions(tree = []) {
  const options = [];

  function walk(nodes = []) {
    nodes.forEach((node) => {
      if (!node || !node.code) return;
      if (node.code !== TREE_ROOT_CODE) {
        options.push({
          label: node.name || node.label || node.code,
          value: node.code,
        });
      }
      const children = node.children || [];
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

export function resolveMaterialNodeLabel(node = {}) {
  return String(node.name ?? node.label ?? "").trim();
}

export default {
  TREE_ROOT_CODE,
  TREE_ROOT_LABEL,
  MaterialTypeEnum,
  InspectResultEnum,
  EntrustTypeEnum,
  RecheckFlagEnum,
  MATERIAL_TREE_SEED,
  flattenMaterialTreeOptions,
  cloneMaterialTree,
  resolveMaterialNodeLabel,
};
