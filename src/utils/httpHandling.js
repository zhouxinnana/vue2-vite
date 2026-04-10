import { Notification } from "element-ui";
import { hasOwnProperty, isFunction, isObject } from "./helpers";
import * as qbeeOpenApi from "qbee-open-api";

/**
 * @description: 处理常规的需要弹出error信息的http请求 第一个参数：目标请求，参数在后续参数传入
 **/
export async function callWithErrorMsg(fn, ...args) {
  let success = args.pop();
  let fail;
  if (!isFunction(success)) {
    fail = success.fail;
    success = success.success;
  }
  const { data } = await fn(...args);

  /*
  40000: token不合法
  42000: token失效
  */
  if (data.code === "200") {
    await success(data.data || data.dataList, data);
  } else {
    if (data.code === "40000" || data.code === "42000") {
      let data1 = {};
      let thirdToken = "";
      try {
        thirdToken = qbeeOpenApi.getThirdToken();
      } catch (e) {
        console.log("没有初始化第三方token，将不会续费token和重试接口");
      }
      if (thirdToken) {
        // 此处逻辑在原图中被截断，推测为处理刷新Token的逻辑
      } else {
        // 没有集成qbeetoken
        fail ? await fail(data) : notifyError(data);
        logout();
      }
    } else if (data.code === "C00002") {
      fail ? await fail(data) : notifyError(data);
      logout();
    } else {
      fail ? await fail(data) : notifyError(data);
    }
  }
}

export function logout() {
  // notifyError({ code: "C00002", message: "token过期,请重新登录" });
  setTimeout(() => {
    qbeeOpenApi.logout();
  }, 3000);
}

export async function fun(fn, args, success) {
  const { data } = await fn(...args);
  if (data.code === "0") {
    await success(data.data, data);
  } else if (data.code === "40000" || data.code === "42000") {
    qbeeOpenApi.logout();
  }
  return data;
}

export async function initializationConfig(url, object) {
  await qbeeOpenApi
    .config({
      holdToken: true, // 是否需要由SDK维护token，默认为false；当设置为true时，SDK会为系统维护token，需要配合服务端SDK一同使用
      urlPrefix: url, // 请求接口地址前缀，仅当h/oldToken为true时需要；此处为三方系统集成服务端token sdk后提供的接口前缀
    })
    .then(function () {
      // config信息验证后会执行then方法，所有接口调用都必须在config接口获得结果之后，config是一个异步操作，
      // 所以如果需要在页面加载时就调用相关接口，则须把相关接口放在then函数中调用来确保正确执行。
      console.log("第三方token初始化成功");
    })
    .catch(function (error) {
      // config信息验证失败会执行catch函数
      object.$message.error("第三方token初始化失败" + error);
    });
}

/**
 * @description: 错误信息返回体处理方法
 * @param {number} code: 错误代码
 * @param {string} message: 错误提示信息
 * @param {string} possibleReason: 导致错误的可能原因
 * @param {string} suggestMeasure: 建议采取的解决措施
 * @param {string} traceId: 跟踪id
 **/
export function notifyError({ code, message, possibleReason, suggestMeasure, traceId }) {
  Notification({
    title: message,
    dangerouslyUseHTMLString: true,
    message: [
      code && `<p class="item">错误码: ${code}</p>`,
      traceId && `<p class="item">追踪ID: ${traceId}</p>`,
      possibleReason && `<p class="item">可能原因: ${possibleReason}</p>`,
      suggestMeasure && `<p class="item">建议措施: ${suggestMeasure}</p>`,
    ]
      .filter(Boolean)
      .join(""),
    duration: 5000, // 不关闭
    customClass: "imc-notification-error",
    iconClass: "el-icon-warning",
  });
}

/**
 * @description: 用于合并复用同一时间的api请求 提供一个equals方法用于自定义判断是否是相同请求是否复用
 * @param {Function} request
 * @param {Function} equals
 **/
export function useHttpMerge(request, equals) {
  const wrappedMap = new Map();
  return function (...args) {
    const prevArgs = findEqualsArgs(wrappedMap, equals, args);
    return (
      wrappedMap.get(prevArgs) ||
      wrappedMap
        .set(
          prevArgs,
          (async function () {
            try {
              return await request(...args);
            } finally {
              wrappedMap.delete(prevArgs);
            }
          })()
        )
        .get(prevArgs)
    );
  };
}

const defaultEquals = () => true;

function findEqualsArgs(map, equals = defaultEquals, key) {
  const keys = map.keys();
  for (let prevKey of keys) {
    if (equals(prevKey, key)) {
      return prevKey;
    }
  }
  return key;
}

/**
 * @description: 生成分页查询参数
 * @param {Vue} vm 组件实例
 * @param {any} query 查询条件
 **/
export function makePagerQuery(vm, query) {
  let newQuery = query;
  if (query && isObject(query)) {
    newQuery = {};
    for (let key in query) {
      if (hasOwnProperty(query, key)) {
        const value = query[key];
        if (!["", null, undefined].includes(value)) {
          newQuery[key] = value;
        }
      }
    }
  }
  return {
    size: vm.pageSize,
    current: vm.pageNum,
    payload: newQuery,
  };
}