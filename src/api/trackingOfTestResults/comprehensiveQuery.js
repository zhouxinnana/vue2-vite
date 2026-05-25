import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
const BASE_PATH = "/web/inspectionResult";

function resolveComprehensiveQueryPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

export function treeApi() {
  return http.get(resolveComprehensiveQueryPath(`${BASE_PATH}/tree`));
}

export function bulkPageListApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/bulk/pageList`), data);
}

export function intermediatePageListApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/intermediate/pageList`), data);
}

export function auxiliaryPageListApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/auxiliary/pageList`), data);
}

export function sparePageListApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/spare/pageList`), data);
}

export function byProductPageListApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/byproduct/pageList`), data);
}

export function ironPageListApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/iron/pageList`), data);
}

export function bulkDetailApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/bulk/detail`), data);
}

export function intermediateDetailApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/intermediate/detail`), data);
}

export function auxiliaryDetailApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/auxiliary/detail`), data);
}

export function spareDetailApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/spare/detail`), data);
}

export function byProductDetailApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/byproduct/detail`), data);
}

export function ironDetailApi(data) {
  return http.post(resolveComprehensiveQueryPath(`${BASE_PATH}/iron/detail`), data);
}

export function listApi(data) {
  return bulkPageListApi(data);
}

export function detailApi(id) {
  return http.get(resolveComprehensiveQueryPath(`${BASE_PATH}/comprehensiveQuery/detail/${id}`));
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
  bulkPageListApi,
  intermediatePageListApi,
  auxiliaryPageListApi,
  sparePageListApi,
  byProductPageListApi,
  ironPageListApi,
  bulkDetailApi,
  intermediateDetailApi,
  auxiliaryDetailApi,
  spareDetailApi,
  byProductDetailApi,
  ironDetailApi,
  detailApi,
  treeApi,
  exportApi,
  materialOptionsApi,
  materialOwnerOptionsApi,
  productionLineOptionsApi,
};
