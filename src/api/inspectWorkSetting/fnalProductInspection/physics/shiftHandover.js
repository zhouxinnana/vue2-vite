import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 物理检验交接班 - 获取列表
 */
export function getShiftHandoverListApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/shiftHandoverPage"), data);
}

/**
 * 物理检验交接班 - 新增/编辑
 */
export function createOrUpdateShiftHandoverApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/shiftHandoverSave"), data);
}

/**
 * 物理检验交接班 - 接班
 */
export function takeoverShiftHandoverApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/shiftHandoverTakeover"), data);
}

/**
 * 物理检验交接班 - 完成明细
 */
export function completeShiftHandoverDetailApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/shiftHandoverDetailComplete"), data);
}

/**
 * 物理检验交接班 - 撤回明细
 */
export function revokeShiftHandoverDetailApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/shiftHandoverDetailRevoke"), data);
}

export default {
  getShiftHandoverListApi,
  createOrUpdateShiftHandoverApi,
  takeoverShiftHandoverApi,
  completeShiftHandoverDetailApi,
  revokeShiftHandoverDetailApi,
};
