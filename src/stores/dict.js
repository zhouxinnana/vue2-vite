import { defineStore } from "pinia";
import { getAllDictApi } from "@/api/index";
import { callWithErrorMsg } from "@/utils";
import { isRef } from "vue";
import pinia from "./index";

export const useDictStore  = defineStore({
  id: "dict",
  state: () => ({
    dictList: [], // 字典列表
    dictData: {} // 存储字典数据，格式：{ code: { value: name } }
  }),
  getters: {
    getDictList: (state) => state.dictList,
  },
  actions: {
    setDictList() {
      return new Promise((resolve) => {
        callWithErrorMsg(
          getAllDictApi,
          '',
          (data, res) => {
            this.dictList = data || []
            this.setDictData(data || [])
            resolve(data)
          }
        )
      })
    },
    // 设置字典数据
    setDictData(dictList) {
      dictList.forEach(item => {
        const dictMap = {}
        item.configVOList.forEach(config => {
          dictMap[config.dictionaryValue] = config.dictionaryName
        })
        this.dictData[item.dictionaryCode] = dictMap
      })
    },

    // 获取字典名称
    getDictName(code, value) {
      return this.dictData[code]?.[value] || value
    },

    // 获取字典选项（用于下拉框）
    getDictOptions(code, isformat) {
      const dictList = this.dictList;
      if (!Array.isArray(dictList)) {
        return [];
      }
      const dictItem = dictList.find(item => item.dictionaryCode === code);
      if (isformat) {
        return dictItem?.configVOList?.map(el => {
          return {
            ...el,
            label: el.dictionaryName,
            value: el.dictionaryValue
          }
        }) || [];
      } else {
        return dictItem?.configVOList || []
      }
    },

    setPendingSampleDict(data) {
      let isref = isRef(this.dictList)
      if (isref) {
        this.dictList.value.push({
          dictionaryCode: 'RECEIVE_STATUS',
          configVOList: data
        })
      } else {
        this.dictList.push({
          dictionaryCode: 'RECEIVE_STATUS',
          configVOList: data
        })
      }
    }
  },
});


