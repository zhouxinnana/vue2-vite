import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 物理检验查询 - 获取列表
 */
export function getPhysicsInspectionQueryListApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionQueryPage"), data);
}

/**
 * 物理检验查询 - 批量提交
 */
export function batchPhysicsInspectionQuerySubmitApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionQuerySubmit"), data);
}

/**
 * 物理检验查询 - 批量退回
 */
export function batchPhysicsInspectionQueryReturnApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionQueryReturn"), data);
}

/**
 * 物理检验查询 - 更新补打标签状态
 */
export function updatePhysicsInspectionQueryPrintFlagApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionQuery/reprintLabel"), data);
}

/**
 * 物理检验查询 - 留样
 */
export function postPhysicsInspectionQueryRetentionSampleApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionQueryRetention"), data);
}

export default {
  getPhysicsInspectionQueryListApi,
  updatePhysicsInspectionQueryPrintFlagApi,
  batchPhysicsInspectionQuerySubmitApi,
  batchPhysicsInspectionQueryReturnApi,
  postPhysicsInspectionQueryRetentionSampleApi,
};
