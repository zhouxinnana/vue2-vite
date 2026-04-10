import pinia from "../stores";

// 在 Vue 2 中，我们需要在组件实例中使用 store
const translateDirective = {
  inserted(el, binding) {
    setValue(el, binding);
  },
  update(el, binding) {
    if (binding.value !== binding.oldValue) {
      setValue(el, binding);
    }
  },
};

function setValue(el, binding) {
  const { arg, value } = binding;
  if (arg && value != null) {
    // 由于是在指令中，我们需要动态获取 store
    const { useDictStore } = require("@/stores/dict");
    const DictStore = useDictStore(pinia);
    
    // 根据编码查字典
    const dictList = DictStore.getDictList.find((item) => {
      return item.dictionaryCode == arg;
    });
    
    if (dictList?.configVOList.length) {
      let translateValue = dictList.configVOList.find((item) => {
        return item.dictionaryValue == value;
      })?.dictionaryName;
      if (translateValue) el.innerHTML = translateValue;
      if (!translateValue) el.innerHTML = "";
    } else {
      el.innerHTML = "";
    }
  } else {
    el.innerHTML = "";
  }
}

export function setupTranslateDirective(app) {
  app.directive("t", translateDirective);
}

export default translateDirective;
