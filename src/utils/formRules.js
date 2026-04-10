import { eachObj, isString } from "@/utils/helpers";

/**
 * @description 用于生成el-form需要的必填字段基础rules规则，如果有复杂的规则自行在业务中实现
 * @param {Object} field2msg 字段与提示message的配置对象 {name: "请输入name"}
 **/
export function makeRequiredRules(field2msg) {
  const rules = {};
  eachObj(field2msg, (msg, key) => {
    rules[key] = isString(msg)
      ? { required: true, message: msg, trigger: ["blur", "change"] }
      : msg;
  });
  return rules;
}

/**
 * @description 用于生成el-form需要的数字字段范围rules规则
 * @param {Object} field2range 字段与提示message的配置对象 {age: [0, 200, "请输入年龄"]}
 **/
export function makeRangeRules(field2range) {
  const rules = {};
  eachObj(field2range, (rule, key) => {
    const [min, max, msg] = rule;
    rules[key] = {
      required: !!msg,
      validator: (rule, value, callback) => {
        if (msg && !value) {
          return callback(new Error(msg));
        }
        if (min === -Infinity || max === Infinity) {
          if (value < min) {
            callback(new Error(`值不能大于${min}`));
          } else if (value > max) {
            callback(new Error(`值不能小于${max}`));
          } else {
            callback();
          }
        } else {
          if (value < min || value > max) {
            callback(new Error(`范围为${min} ~ ${max}`));
          } else {
            callback();
          }
        }
      },
      trigger: ["blur", "change"],
    };
  });
  return rules;
}