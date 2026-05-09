// 成分偏差接口
import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
const BASE_PATH = "/web/tolerance";

function resolveTolerancePath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 成分允许偏差 - 列表查询
 */
export function listApi(data) {
  return http.post(resolveTolerancePath(`${BASE_PATH}/getList`), data);
}

/**
 * 成分允许偏差 - 子表查询
 */
export function itemApi(id) {
  return http.get(resolveTolerancePath(`${BASE_PATH}/getItem/${id}`));
}

/**
 * 成分允许偏差 - 保存
 */
export function saveApi(data) {
  return http.post(resolveTolerancePath(`${BASE_PATH}/save`), data);
}

/**
 * 成分允许偏差 - 删除
 */
export function delApi(id) {
  return http.delete(resolveTolerancePath(`${BASE_PATH}/delete/${id}`));
}

/**
 * 成分允许偏差 - 导出
 */
export function expApi(data) {
  return http.post(resolveTolerancePath(`${BASE_PATH}/export`), data);
}

/**
 * 成分允许偏差 - 物料名称查询
 */
export function matApi(code) {
  return http.post(resolveTolerancePath(`${BASE_PATH}/materials`), { code });
}

/**
 * 成分允许偏差 - 物料树
 */
export function treeApi() {
  return http.get(resolveTolerancePath(`${BASE_PATH}/materialsTree`));
}

export default {
  listApi,
  itemApi,
  saveApi,
  delApi,
  expApi,
  matApi,
  treeApi,
};
