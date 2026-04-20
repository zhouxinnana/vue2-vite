import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 物理检验待接样 - 获取列表
 */
export function getPhysicsPendingReceiveListApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionPendingReceiptPage"), data);
}

/**
 * 物理检验待接样 - 批量接样
 */
export function batchPhysicsPendingReceiveApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionPendingReceipt"), data);
}

/**
 * 物理检验待接样 - 批量退回
 */
export function batchPhysicsPendingReturnApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionPendingReceiptReturn"), data);
}

/**
 * 物理检验待接样 - 更新补打标签状态
 */
export function updatePhysicsPendingReceivePrintFlagApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionPendingReceipt/reprintLabel"), data);
}

export default {
  getPhysicsPendingReceiveListApi,
  updatePhysicsPendingReceivePrintFlagApi,
  batchPhysicsPendingReceiveApi,
  batchPhysicsPendingReturnApi,
};
