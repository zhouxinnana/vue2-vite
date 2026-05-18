import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
const BASE_PATH = "/web/inspectionResult/comprehensiveQuery";

function resolveComprehensiveQueryPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

export function listApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/getList`), data);
}

export function detailApi(id) {
  return http.get(resolveComprehensiveQueryPath(`${BASE_PATH}/detail/${id}`));
}

export function treeApi() {
  return http.get(resolveComprehensiveQueryPath(`${BASE_PATH}/tree`));
}

export function exportApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/export`), data);
}

export function materialOptionsApi(params) {
  return http.get(resolveComprehensiveQueryPath(`${BASE_PATH}/materialOptions`), { params });
}

export function materialOwnerOptionsApi() {
  return http.get(resolveComprehensiveQueryPath(`${BASE_PATH}/materialOwnerOptions`));
}

export function productionLineOptionsApi() {
  return http.get(resolveComprehensiveQueryPath(`${BASE_PATH}/productionLineOptions`));
}

export default {
  listApi,
  detailApi,
  treeApi,
  exportApi,
  materialOptionsApi,
  materialOwnerOptionsApi,
  productionLineOptionsApi,
};