/**
 * @description: 基础工具方法
 **/
export function hasOwnProperty(obj, prop) {
  return Object.prototype.hasOwnProperty.call(obj, prop);
}

/**
 * @description 遍历对象的方法
 * @param {Object} obj 目标对象
 * @param {function} fn
 **/
export function eachObj(obj, fn) {
  for (let key in obj) {
    if (hasOwnProperty(obj, key)) {
      fn(obj[key], key, obj);
    }
  }
}

/**
 * @description 遍历树的方法
 * @param {Array} tree 目标树
 * @param {function} fn
 **/
export function eachTree(tree, fn) {
  tree.forEach((item) => {
    fn(item);
    Array.isArray(item.children) && eachTree(item.children, fn);
  });
}

/**
 * @description 遍历类数组的方法
 * @param {Array} arrayLike 目标类数组
 * @param {function} fn
 **/
export function forEach(arrayLike, fn) {
  for (let i = 0; i < arrayLike.length; i++) {
    fn(arrayLike[i], i, arrayLike);
  }
}

/**
 * @description 函数类型判断
 * @param {any} target
 * @return boolean
 **/
export function isFunction(target) {
  return typeof target === "function";
}

/**
 * @description 字符串类型判断
 * @param {any} target
 * @return boolean
 **/
export function isString(target) {
  return typeof target === "string";
}

/**
 * @description 对象类型判断
 * @param {any} target
 * @return boolean
 **/
export function isObject(target) {
  return typeof target === "object" && target !== null;
}

/**
 * @description 按位数保留小数并自动四舍五入
 * @param {number} num 格式化的数字
 * @param {number} target 保留位数
 * @return number
 **/
export function formatDecimal(num, target = 0) {
  if (!num) return 0;
  const offset = 10 ** target;
  return Math.round(num * offset) / offset;
}

/**
 * @description 计算一个数组中元素某个属性的和，不传key则计算所有元素的和
 * @param {any[]} array 目标数组
 * @param {string} key 数组元素的key
 * @return number
 **/
export function calcListTotal(array, key) {
  let total = 0;
  for (let i = 0; i < array.length; i++) {
    total += Number(key ? array[i][key] : array[i]) || 0;
  }
  return total;
}

/**
 * @callback makeMapFn
 * @param {object} map
 * @param {object} item
 * @param {number} index
 **/
/**
 * @description 用一个list生成一个map
 * @param {any[]} list 原数组
 * @param {makeMapFn} fn 自定义设置map的逻辑方法
 * @return {object}
 **/
export function makeMap(list, fn) {
  const map = {};
  list.forEach((item, index) => {
    fn(map, item, index);
  });
  return map;
}

/**
 * @callback IndexMap~get
 * @param {string} value
 * @return any
 **/
/**
 * @typedef {{get: IndexMap~get }} IndexMap
 * @description 生成快速查找list中某个属性等于某个值的索引map，要求目标属性的值是唯一的，常用于需要多次通过id在数组中查找对应的元素
 * @param {any[]} list 原数组
 * @param {string} key 数组元素的属性键名
 * @return IndexMap
 **/
export function makeIndexMap(list, key) {
  const cache = {};
  let i = 0;
  return {
    get(value) {
      if (hasOwnProperty(cache, value)) {
        return cache[value];
      }
      for (; i < list.length; i++) {
        const cur = list[i];
        cache[cur[key]] = cur;
        if (cur[key] === value) {
          return cur;
        }
      }
    },
  };
}

/**
 * @description 从一个对象取部分字段生成一个新的对象
 * @param {object} from 原始对象
 * @param {string[]} props 字段的list
 * @return {object} 生成的对象
 **/
export function copyProperties(from, props) {
  const to = {};
  props.forEach((prop) => {
    if (hasOwnProperty(from, prop)) {
      to[prop] = from[prop];
    }
  });
  return to;
}

/**
 * @description 判断两个数据对象是否相等，仅用于可JSON序列化的数据
 * @param {object} json1 数据对象
 * @param {object} json2 数据对象
 * @return boolean
 **/
export function equalsJSON(json1, json2) {
  return JSON.stringify(json1) === JSON.stringify(json2);
}

/**
 * @description 生成一个uuid随机字符串
 * @return string
 **/
export function uuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * @description 防抖函数
 * @param {function} fn 目标函数
 * @param {number} delay 阈值时间
 **/
export function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

/**
 * @description 节流
 * @param {function} fn 目标函数
 * @param {number} delay 阈值时间
 **/
export function throttle(fn, delay = 0) {
  let prevTime;
  return function (...args) {
    const now = Date.now();
    if (!prevTime) {
      fn.apply(this, args);
      prevTime = now;
    }
    if (now - prevTime < delay) return;
    fn.apply(this, args);
    prevTime = now;
  };
}

/**
 * @description 获取文字渲染之后的长度
 * @param {string} text 文字
 * @param {string} font 文字的font字体
 **/
export function textWidth(text, font = "16px Microsoft YaHei") {
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.font = font;
  return ctx.measureText(text).width;
}

export function setLocalStorage(a, b) {
  window.localStorage.setItem(a, JSON.stringify(b));
}

export function getLocalStorage(a) {
  return JSON.parse(window.localStorage.getItem(a));
}