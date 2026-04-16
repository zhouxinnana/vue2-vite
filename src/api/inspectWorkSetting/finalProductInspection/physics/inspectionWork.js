import http from "@/http";

const isDev = import.meta.env.DEV || process.env.NODE_ENV === "development";

function resolveInspectionWorkPath(mockPath, prodPath) {
  return isDev ? mockPath : prodPath;
}

/**
 * 物理检验作业 - 获取列表
 */
export function getPhysicsInspectionWorkListApi(data) {
  return http.post(
    resolveInspectionWorkPath(
      "/web/finalProductInspection/physics/inspectionWorkPage",
      "/web/finalProductInspection/inspectionWorkPage",
    ),
    data,
  );
}

/**
 * 物理检验作业 - 批量作业
 */
export function batchPhysicsInspectionWorkSubmitApi(data) {
  return http.post(
    resolveInspectionWorkPath(
      "/web/finalProductInspection/physics/inspectionWorkSubmit",
      "/web/finalProductInspection/inspectionWorkSubmit",
    ),
    data,
  );
}

/**
 * 物理检验作业 - 批量退回
 */
export function batchPhysicsInspectionWorkReturnApi(data) {
  return http.post(
    resolveInspectionWorkPath(
      "/web/finalProductInspection/physics/inspectionWorkReturn",
      "/web/finalProductInspection/inspectionWorkReturn",
    ),
    data,
  );
}

/**
 * 物理检验作业 - 更新补打标签状态
 */
export function updatePhysicsInspectionWorkPrintFlagApi(data) {
  return http.post(
    resolveInspectionWorkPath(
      "/web/finalProductInspection/physics/inspectionWork/reprintLabel",
      "/web/finalProductInspection/inspectionWork/reprintLabel",
    ),
    data,
  );
}

/**
 * 物理检验作业 - 留样
 */
export function postPhysicsInspectionWorkRetentionSampleApi(data) {
  return http.post(
    resolveInspectionWorkPath(
      "/web/finalProductInspection/physics/inspectionWorkRetention",
      "/web/finalProductInspection/inspectionWorkRetention",
    ),
    data,
  );
}

export default {
  getPhysicsInspectionWorkListApi,
  updatePhysicsInspectionWorkPrintFlagApi,
  batchPhysicsInspectionWorkSubmitApi,
  batchPhysicsInspectionWorkReturnApi,
  postPhysicsInspectionWorkRetentionSampleApi,
};
