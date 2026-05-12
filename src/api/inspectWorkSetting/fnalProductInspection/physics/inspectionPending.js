import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 热轧检验待接样 - 列表查询
 */
export function getPhysicsInspectionPendingListApi(experimentProject, inspectType, rollType, data) {
  return http.post(
    resolveFinalProductInspectionPath(
      `/web/heatRollInspectionManuf/inspectionPending/getList/${experimentProject}/${inspectType}/${rollType}`,
    ),
    data,
  );
}

/**
 * 热轧检验待接样 - 左侧项目数量
 */
export function getPhysicsInspectionPendingProjectCountApi(inspectType, rollType) {
  return http.get(
    resolveFinalProductInspectionPath(
      `/web/heatRollInspectionManuf/experimentProjectCount/${inspectType}/${rollType}`,
    ),
  );
}

/**
 * 热轧检验待接样 - 批量接样
 */
export function batchPhysicsInspectionPendingAcceptApi(rollType, data) {
  return http.post(
    resolveFinalProductInspectionPath(
      `/web/heatRollInspectionManuf/inspectionPending/batchAccept/${rollType}`,
    ),
    data,
  );
}

/**
 * 热轧检验待接样 - 批量退回
 */
export function batchPhysicsInspectionPendingReturnApi(rollType, data) {
  return http.post(
    resolveFinalProductInspectionPath(
      `/web/heatRollInspectionManuf/inspectionPending/batchReturn/${rollType}`,
    ),
    data,
  );
}

/**
 * 热轧检验待接样 - 扫码接样
 */
export function scanPhysicsInspectionPendingAcceptApi(rollType, data) {
  return http.post(
    resolveFinalProductInspectionPath(
      `/web/heatRollInspectionManuf/inspectionPending/scanAccept/${rollType}`,
    ),
    data,
  );
}

export default {
  getPhysicsInspectionPendingListApi,
  getPhysicsInspectionPendingProjectCountApi,
  batchPhysicsInspectionPendingAcceptApi,
  batchPhysicsInspectionPendingReturnApi,
  scanPhysicsInspectionPendingAcceptApi,
};
