import { withMockDelay } from "./delay";

/**
 * Dictionary mock data
 *
 * Current confirmed consumers:
 * - src/stores/dict.js -> GET /web/dictConfig/getAllDict
 * - src/components/custom/custom-select/index.vue -> GET /web/dictConfig/getByDictionaryCode/:code
 * - src/directives/translate.js -> reads dictionaryCode/configVOList from store
 * - src/views/inspectWorkSettingUpdateProject.vue -> DictStore.getDictName("DEMO", value)
 */

function createResponse(data = {}, message = "success") {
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

function toSingleDictList(dictionaryCode) {
  const list = DICT_SOURCE[dictionaryCode] || [];
  return list.map((item, index) => ({
    id: `${dictionaryCode}-${index + 1}`,
    dictCode: dictionaryCode,
    dictName: item.label,
    dictValue: item.value,
    sort: index + 1,
    status: "1",
  }));
}

const ALL_DICT_LIST = Object.entries(DICT_SOURCE).map(([dictionaryCode, list]) =>
  toAllDictItem(dictionaryCode, list),
);

const mock = [
  {
    url: "/web/dictConfig/getAllDict",
    method: "get",
    response: () => createResponse(ALL_DICT_LIST),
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
