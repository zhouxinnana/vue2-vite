/**
 * @description 新增编辑时，主表数据（产品大类、产品形态、标准、牌号、用途、产线、需求等）下拉框的展示逻辑：
 * 只展示已生效的数据 + 本条数据（任何状态都可以展示）；筛选逻辑：只能选已生效的
 *
 * @param {Array} options
 * @param {string|number|Array} value
 * @param {string} filterField
 * @param {string|number} status
 */
export const filterOptions = (options, value, filterField = "effectFlag", status = 1) => {
  if (value == undefined || value === "" || value === null) {
    return options.filter((f) => f[filterField] == status);
  }

  // 过滤已生效的选项
  if (Array.isArray(value) && value.length) {
    const becameEffective = options.filter((f) => f[filterField] == status);
    value.forEach((val) => {
      // 根据值过滤但排除已 becameEffective 包含的
      const find = options.find((find) => find.id == val && !becameEffective.find((f) => f.id == find.id));
      if (find) becameEffective.push(find);
    });
    return becameEffective;
  }

  return options.filter((f) => f[filterField] == status || f.id == value);
};

/**
 * @description 判断值是否为空值
 * @param {string|number} value
 */
export const isValue = (value) => {
  return value !== undefined && value !== null && value !== "";
};

/**
 * @description columns 默认值设置（form）
 * @param {Array|object} columns
 */
export const setColumnsDefaults = (columns) => {
  const newValue = {};
  columns.forEach((column) => {
    if (!column.prop) return;
    newValue[column.prop] = setColumnDefault(column);
  });
  return newValue;
};

/**
 * @description column 默认值设置
 * @param {object} column
 */
export const setColumnDefault = (column) => {
  if (column.defaultValue !== undefined) return column.defaultValue;
  if ((column.attrs && column.attrs.multiple) || column.type == "checkbox") {
    return [];
  } else if (column.type == "datePicker" || column.type == "timePicker") {
    return column.attrs.isRange ? [] : "";
  } else {
    return "";
  }
};

/**
 * @description 根据 columns 和值（details）返回一个值对象
 * @param {Array} columns
 * @param {Object} details
 */
export const setFormValue = (columns, details) => {
  const newValue = {};
  const showColumns = columns.filter((column) => column.show || column.show == undefined);
  showColumns.forEach((column) => {
    if (isValue(details[column.prop])) {
      newValue[column.prop] = details[column.prop];
    } else {
      newValue[column.prop] = setColumnDefault(column);
    }
  });
  return newValue;
};

/**
 * @description 判断数据中是否有数据重叠，用于判断宽度范围、厚度范围的 Min、Max 是否重叠
 * @param {Array} data
 * @param {Array} columns
 * @returns {Boolean} true: 有重叠, false: 无重叠
 */
export const overlap = (data, columns) => {
  if (!Array.isArray(data) || !Array.isArray(columns)) return false;

  for (let c = 0; c < columns.length; c++) {
    const group = columns[c];
    if (!Array.isArray(group.children)) continue;

    const minCol = group.children.find((f) => f.label === "Min");
    const maxCol = group.children.find((f) => f.label === "Max");
    if (!minCol || !maxCol) continue;

    const minProp = minCol.prop;
    const maxProp = maxCol.prop;

    for (let i = 0; i < data.length; i++) {
      const aMin = Number(data[i][minProp]);
      const aMax = Number(data[i][maxProp]);
      if (isNaN(aMin) || isNaN(aMax)) continue;

      for (let j = i + 1; j < data.length; j++) {
        const bMin = Number(data[j][minProp]);
        const bMax = Number(data[j][maxProp]);
        if (isNaN(bMin) || isNaN(bMax)) continue;

        // 判断区间是否重叠
        if (!(aMax < bMin || bMax < aMin)) {
          return true; // 有重叠
        }
      }
    }
  }

  return false; // 无重叠
};

/**
 * @description 基表类型 formatter
 */
export const basicTypeFormatter = (row) => {
  if (!isValue(row.specificationType)) return " ";
  return row.specificationType === 0 ? "成品规范" : "内控规范";
};

/**
 * @description 生效标记
 */
export const effectFlagStatus = [
  { name: "未生效", id: 0, type: "default" },
  { name: "已生效", id: 1, type: "success" },
  { name: "停用", id: 2, type: "warning" },
  { name: "作废", id: 3, type: "error" },
];

/**
 * @description 返回生效标记的名称
 * @param {Object} row
 * @returns {string} 生效标记名称
 */
export const effectFormatter = (row) => {
  const find = effectFlagStatus.find((find) => find.id === row.effectFlag);
  return find ? find.name : "-";
};

/**
 * @description 用于返回表格数据中的数组 [field] 并使用、拼接
 * @param {Array} list
 * @param {String} field 字段名
 * @param {String} split 拼接符
 * @returns {String} 拼接的值
 */
export const resultListValue = (list = [], field = "name", split = "") => {
  if (!Array.isArray(list)) {
    throw new Error("array must be an array");
  }
  return list.map((item) => item[field]).join(`${split}`);
};

/**
 * @description 项目列表值处理
 * @param {*} value
 * @param {*} unit
 * @returns {string}
 */
export const resultProjectValue = (value, unit) => {
  if (isValue(value) && unit) {
    return `${value}${unit}`;
  } else if (isValue(value) && !unit) {
    return value;
  }
  return "";
};