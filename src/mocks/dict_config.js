import { withMockDelay } from "./delay";
import dictAllResponse from "./dictAll.json";

/**
 * Dictionary mock data
 *
 * Current confirmed consumers:
 * - src/stores/dict.js -> GET /web/dictConfig/getAllDict
 * - src/components/custom/custom-select/index.vue -> GET /web/dictConfig/getByDictionaryCode/:code
 * - src/directives/translate.js -> reads dictionaryCode/configVOList from store
 * - src/views/inspectWorkSettingUpdateProject.vue -> DictStore.getDictName("DEMO", value)
 *
 * dictAll.json is the primary source. DICT_SOURCE only keeps legacy mock values
 * that are not present in the real dictionary payload.
 */

function createResponse(data = {}, message = dictAllResponse?.message || "success") {
  return {
    code: "200",
    message,
    traceId: `mock-${Date.now()}`,
    possibleReason: null,
    suggestMeasure: null,
    data,
    success: true,
  };
}

const ALL_DICT_LIST = Array.isArray(dictAllResponse?.data)
  ? dictAllResponse.data
  : [];

const DICT_SOURCE = {
  DEMO: [
    { value: "YS", label: "Moisture" },
    { value: "HF", label: "Ash" },
    { value: "LF", label: "Sulfur" },
    { value: "LD", label: "Size" },
    { value: "QD", label: "Strength" },
    { value: "HFF", label: "Volatile" },
  ],
  RECEIVE_STATUS: [
    { value: "NOT_RECEIVED", label: "Not Received" },
    { value: "RECEIVED", label: "Received" },
    { value: "RETURNED", label: "Returned" },
  ],
  LAB: [
    { value: "100000000000144304", label: "一钢光谱实验室" },
    { value: "100000000000144002", label: "二钢光谱实验室" },
  ],
  STANDARD_VALUE_TYPE: [
    { value: "0", label: "数值" },
    { value: "1", label: "文本" },
    { value: "2", label: "单选项" },
    { value: "3", label: "多选项" },
    { value: "4", label: "数值范围" },
    { value: "5", label: "选项范围" },
    { value: "6", label: "选项新增" },
    { value: "7", label: "开关" },
    { value: "8", label: "文本配置" },
    { value: "9", label: "级联选择" },
  ],
};

function toAllDictItem(dictionaryCode, list) {
  return {
    dictionaryCode,
    dictionaryName: dictionaryCode,
    configVOList: list.map((item, index) => ({
      id: `${dictionaryCode}-${index + 1}`,
      dictionaryCode,
      dictionaryName: item.label,
      dictionaryValue: item.value,
      sort: index + 1,
      status: "1",
      remark: "",
    })),
  };
}

function mergeConfigVOList(primaryList = [], fallbackList = []) {
  const result = Array.isArray(primaryList) ? primaryList.map((item) => ({ ...item })) : [];
  const existingValues = new Set(result.map((item) => String(item.dictionaryValue ?? "")));

  fallbackList.forEach((item) => {
    const value = String(item.dictionaryValue ?? "");
    if (existingValues.has(value)) return;
    existingValues.add(value);
    result.push({ ...item });
  });

  return result;
}

function mergeDictList(primaryList = [], fallbackMap = {}) {
  const result = (Array.isArray(primaryList) ? primaryList : []).map((item) => ({
    ...item,
    configVOList: Array.isArray(item.configVOList) ? item.configVOList.map((config) => ({ ...config })) : [],
  }));
  const resultMap = new Map(result.map((item) => [item.dictionaryCode, item]));

  Object.entries(fallbackMap).forEach(([dictionaryCode, list]) => {
    const fallbackItem = toAllDictItem(dictionaryCode, list);
    const existingItem = resultMap.get(dictionaryCode);

    if (!existingItem) {
      result.push(fallbackItem);
      resultMap.set(dictionaryCode, fallbackItem);
      return;
    }

    existingItem.configVOList = mergeConfigVOList(existingItem.configVOList, fallbackItem.configVOList);
  });

  return result;
}

const MERGED_DICT_LIST = mergeDictList(ALL_DICT_LIST, DICT_SOURCE);

function getDictItem(dictionaryCode) {
  return MERGED_DICT_LIST.find((item) => item.dictionaryCode === dictionaryCode);
}

function toSingleDictList(dictionaryCode) {
  const dictItem = getDictItem(dictionaryCode);
  const list = Array.isArray(dictItem?.configVOList) ? dictItem.configVOList : [];

  return list.map((item, index) => ({
    id: `${dictionaryCode}-${index + 1}`,
    dictCode: dictionaryCode,
    dictName: item.dictionaryName,
    dictValue: item.dictionaryValue,
    dictionaryCode,
    dictionaryName: item.dictionaryName,
    dictionaryValue: item.dictionaryValue,
    sort: index + 1,
    status: "1",
  }));
}

const mock = [
  {
    url: "/web/dictConfig/getAllDict",
    method: "get",
    response: () => createResponse(MERGED_DICT_LIST),
  },
  {
    url: /\/web\/dictConfig\/getByDictionaryCode\/([^/?]+)$/,
    method: "get",
    response: ({ url }) => {
      const match = url.match(/getByDictionaryCode\/([^/?]+)$/);
      const dictionaryCode = decodeURIComponent(match?.[1] || "");
      return createResponse(toSingleDictList(dictionaryCode));
    },
  },
];

export default withMockDelay(mock);
