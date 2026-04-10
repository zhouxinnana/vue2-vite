/**
 * 字典常量工具文件
 * 提供统一的字典配置管理和丰富的工具函数，用于处理枚举值、标签、颜色等
 * 支持下拉框、表格、表单等多种场景的字典数据使用
 */

/**
 * 用户状态字典
 * 包含用户在职、离职、休假等状态的枚举值和配置
 */
export const UserStatus = {
  ACTIVE: '1',
  INACTIVE: '2',
  LEAVE: '3',
  
  options: [
    { label: '在职', value: '1', type: '1' },
    { label: '离职', value: '2', type: '2' },
    { label: '休假', value: '3', type: '3' }
  ]
}
// 原料质检检验项目类型
export const RawInspectionProjectType = {
  ROUTINE: 'ROUTINE',
  EXTRA: 'EXTRA',
  
  options: [
    { label: '常规', value: 'ROUTINE' },
    { label: '附加', value: 'EXTRA' }
  ]
}

// 原料质检委托-委托类型
export const RawEntrustmentTypeEnum = {
  SPOT: 'SPOT',
  RE_INSPECTION: 'RE_INSPECTION',
  SECOND_RE_INSPECTION: 'SECOND_RE_INSPECTION',
  ROUTINE: 'ROUTINE',
  
  options: [
    { label: '抽检', value: 'SPOT' },
    { label: '复检', value: 'RE_INSPECTION' },
    { label: '再复', value: 'SECOND_RE_INSPECTION' },
    { label: '常规', value: 'ROUTINE' }
  ]
}

// 检验待接样-小样接样状态枚举
export const InspectSampleReceiptStatusEnum = {
  NOT_RECEIVED: 'NOT_RECEIVED',
  RECEIVED: 'RECEIVED',
  RETURNED: 'RETURNED',
  
  options: [
    { label: '未接样', value: 'NOT_RECEIVED' },
    { label: '已接样', value: 'RECEIVED' },
    { label: '被退回', value: 'RETURNED' }
  ]
}

// 检验待接样-小样送样状态枚举
export const InspectSampleSubmissionStatusEnum = {
  NOT_SUBMISSION: 'NOT_SUBMISSION',
  SUBMISSION: 'SUBMISSION',
  RETURNED: 'RETURNED',
  RETURN: 'RETURN',
  
  options: [
    { label: '未送样', value: 'NOT_SUBMISSION' },
    { label: '已送样', value: 'SUBMISSION' },
    { label: '被下游（检验作业或检验待接样）退回', value: 'RETURNED' },
    { label: '已退回给上游（制样作业）', value: 'RETURN' }
  ]
}

// 送样清单-大样送样状态枚举
export const SampleSubmissionStatusEnum = {
  NOT_SUBMIT: 'NOT_SUBMIT',
  SUBMITTED: 'SUBMITTED',
  PARTIALLY_SUBMITTED: 'PARTIALLY_SUBMITTED',
  
  options: [
    { label: '未送样', value: 'NOT_SUBMIT' },
    { label: '已送样', value: 'SUBMITTED' },
    { label: '部分送样', value: 'PARTIALLY_SUBMITTED' }
  ]
}
// 制样作业-小样制样状态枚举
export const SmallSamplePreparationStatusEnum = {
  COMPLETE: 'COMPLETE',
  INCOMPLETE: 'INCOMPLETE',
  RETURNED: 'RETURNED',
  
  options: [
    { label: '已完成', value: 'COMPLETE' },
    { label: '待完成', value: 'INCOMPLETE' },
    { label: '被退回', value: 'RETURNED' }
  ]
}
// 送样清单-大样接样状态
export const SampleSubmissionReceiptStatusEnum = {
  NOT_RECEIPT: 'NOT_RECEIPT',
  RECEIVED: 'RECEIVED',
  PARTIALLY_RECEIVED: 'PARTIALLY_RECEIVED',
  
  options: [
    { label: '未接样', value: 'NOT_RECEIPT' },
    { label: '已接样', value: 'RECEIVED' },
    { label: '部分接样', value: 'PARTIALLY_RECEIVED' }
  ]
}

/**
 * 委托检验类型字典
 * 包含原燃辅料、临时样等检验类型的枚举值和配置
 */
export const EntrustmentInspectionType = {
  RAW_FUEL_AUXILIARY: 'RAW_FUEL_AUXILIARY',
  TEMPORARY_SAMPLE: 'TEMPORARY_SAMPLE',
  
  options: [
    { label: '原燃辅料', value: 'RAW_FUEL_AUXILIARY' },
    { label: '临时样', value: 'TEMPORARY_SAMPLE' }
  ]
}

/**
 * 字典工具对象
 * 提供丰富的字典操作方法，支持获取、验证、转换等功能
 */
export const dict = {
  /**
   * 获取字典的选项数组
   * @param {Object} dict - 字典对象
   * @returns {Array} 选项数组，格式为 [{ label, value }, ...]
   */
  getOptions(dict) {
    return dict.options || []
  },
  
  /**
   * 根据值获取对应的标签
   * @param {Object} dict - 字典对象
   * @param {String} value - 字典值
   * @returns {String} 对应的标签，如果找不到则返回原值
   */
  getLabel(dict, value) {
    if (dict.config?.[value]?.label) {
      return dict.config[value].label
    }
    const option = dict.options?.find(o => o.value === value)
    return option?.label || value
  },
  
  /**
   * 根据标签获取对应的值
   * @param {Object} dict - 字典对象
   * @param {String} label - 字典标签
   * @returns {String|null} 对应的值，如果找不到则返回 null
   */
  getValue(dict, label) {
    const option = dict.options?.find(o => o.label === label)
    return option?.value || null
  },
  
  
  /**
   * 获取值的完整配置对象
   * @param {Object} dict - 字典对象
   * @param {String} value - 字典值
   * @returns {Object|null} 对应的配置对象，包含 label、color、tagType、icon、className 等属性
   */
  getConfig(dict, value) {
    return dict.config?.[value] || null
  },
  
  /**
   * 判断值是否为字典的有效值
   * @param {Object} dict - 字典对象
   * @param {String} value - 待验证的值
   * @returns {Boolean} 是否为有效值
   */
  isValid(dict, value) {
    return dict.options?.some(o => o.value === value)
  },
  
  /**
   * 判断值是否在字典中（isValid 的别名）
   * @param {Object} dict - 字典对象
   * @param {String} value - 待验证的值
   * @returns {Boolean} 是否在字典中
   */
  includes(dict, value) {
    return this.isValid(dict, value)
  },
  
  /**
   * 判断值是否在指定的值列表中
   * @param {Object} dict - 字典对象（未使用，保留参数以保持接口一致）
   * @param {String} value - 待验证的值
   * @param {Array} valueList - 值列表
   * @returns {Boolean} 是否在列表中
   */
  isInList(dict, value, valueList) {
    return valueList.includes(value)
  },
  
  /**
   * 将字典转换为 Map 对象，key 为值，value 为标签
   * @param {Object} dict - 字典对象
   * @returns {Object} Map 对象，格式为 { '1': '在职', '2': '离职' }
   */
  toMap(dict) {
    const map = {}
    dict.options?.forEach(o => {
      map[o.value] = o.label
    })
    return map
  },
  
  /**
   * 将字典转换为反向 Map 对象，key 为标签，value 为值
   * @param {Object} dict - 字典对象
   * @returns {Object} 反向 Map 对象，格式为 { '在职': '1', '离职': '2' }
   */
  toReverseMap(dict) {
    const map = {}
    dict.options?.forEach(o => {
      map[o.label] = o.value
    })
    return map
  },
  
  /**
   * 根据值获取对应的枚举键名
   * @param {Object} dict - 字典对象
   * @param {String} value - 字典值
   * @returns {String|null} 对应的键名，如 'ACTIVE', 'INACTIVE' 等
   */
  getKey(dict, value) {
    for (const [key, val] of Object.entries(dict)) {
      if (val === value && typeof val === 'string') {
        return key
      }
    }
    return null
  },
  
  /**
   * 获取字典的所有值
   * @param {Object} dict - 字典对象
   * @returns {Array} 值数组，如 ['1', '2', '3']
   */
  getValues(dict) {
    return dict.options?.map(o => o.value) || []
  },
  
  /**
   * 获取字典的所有标签
   * @param {Object} dict - 字典对象
   * @returns {Array} 标签数组，如 ['在职', '离职', '休假']
   */
  getLabels(dict) {
    return dict.options?.map(o => o.label) || []
  },
  
  /**
   * 根据条件过滤选项
   * @param {Object} dict - 字典对象
   * @param {Function} predicate - 过滤函数，接收选项对象作为参数
   * @returns {Array} 过滤后的选项数组
   */
  filterOptions(dict, predicate) {
    return dict.options?.filter(predicate) || []
  },
  
  /**
   * 根据条件查找第一个匹配的选项
   * @param {Object} dict - 字典对象
   * @param {Function} predicate - 查找函数，接收选项对象作为参数
   * @returns {Object|null} 匹配的选项对象，如果找不到则返回 null
   */
  findOption(dict, predicate) {
    return dict.options?.find(predicate) || null
  },
  
  /**
   * 根据条件查找所有匹配的选项（filterOptions 的别名）
   * @param {Object} dict - 字典对象
   * @param {Function} predicate - 查找函数，接收选项对象作为参数
   * @returns {Array} 匹配的选项数组
   */
  findOptions(dict, predicate) {
    return dict.options?.filter(predicate) || []
  },
  
  /**
   * 创建标签的计算属性函数
   * @param {Object} dict - 字典对象
   * @returns {Function} 接收值作为参数，返回对应的标签
   */
  computedLabel(dict) {
    return (value) => this.getLabel(dict, value)
  },

}

/**
 * 根据值获取标签（兼容旧版本的函数）
 * @param {Array} options - 选项数组
 * @param {String} value - 字典值
 * @returns {String} 对应的标签，如果找不到则返回原值
 */
export const getDictLabel = (options, value) => {
  const option = options.find(item => item.value === value)
  return option ? option.label : value
}

/**
 * 根据标签获取值（兼容旧版本的函数）
 * @param {Array} options - 选项数组
 * @param {String} label - 字典标签
 * @returns {String|null} 对应的值，如果找不到则返回 null
 */
export const getDictValue = (options, label) => {
  const option = options.find(item => item.label === label)
  return option ? option.value : null
}

/**
 * 判断值是否为枚举对象的有效值（兼容旧版本的函数）
 * @param {Object} enumObj - 枚举对象
 * @param {String} value - 待验证的值
 * @returns {Boolean} 是否为有效值
 */
export const isDictValue = (enumObj, value) => {
  return Object.values(enumObj).includes(value)
}

/**
 * 默认导出
 * 包含所有字典常量和工具函数
 */
export default {
  UserStatus,
  EntrustmentInspectionType,
  dict,
  getDictLabel,
  getDictValue,
  isDictValue
}
