import http from "@/http";

const isDev = import.meta.env.DEV || process.env.NODE_ENV === "development";

function resolvePendingSamplesPath(mockPath, prodPath) {
  return isDev ? mockPath : prodPath;
}

/**
 * 物理检验待接样 - 获取列表
 */
export function getPhysicsPendingReceiveListApi(data) {
  return http.post(
    resolvePendingSamplesPath(
      "/web/finalProductInspection/physics/inspectionPendingReceiptPage",
      "/web/finalProductInspection/inspectionPendingReceiptPage",
    ),
    data,
  );
}

/**
 * 物理检验待接样 - 批量接样
 */
export function batchPhysicsPendingReceiveApi(data) {
  return http.post(
    resolvePendingSamplesPath(
      "/web/finalProductInspection/physics/inspectionPendingReceipt",
      "/web/finalProductInspection/inspectionPendingReceipt",
    ),
    data,
  );
}

/**
 * 物理检验待接样 - 批量退回
 */
export function batchPhysicsPendingReturnApi(data) {
  return http.post(
    resolvePendingSamplesPath(
      "/web/finalProductInspection/physics/inspectionPendingReceiptReturn",
      "/web/finalProductInspection/inspectionPendingReceiptReturn",
    ),
    data,
  );
}

/**
 * 物理检验待接样 - 更新补打标签状态
 */
export function updatePhysicsPendingReceivePrintFlagApi(data) {
  return http.post(
    resolvePendingSamplesPath(
      "/web/finalProductInspection/physics/inspectionPendingReceipt/reprintLabel",
      "/web/finalProductInspection/inspectionPendingReceipt/reprintLabel",
    ),
    data,
  );
}

export default {
  getPhysicsPendingReceiveListApi,
  updatePhysicsPendingReceivePrintFlagApi,
  batchPhysicsPendingReceiveApi,
  batchPhysicsPendingReturnApi,
};
