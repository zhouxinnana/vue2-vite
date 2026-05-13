import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 物理检验作业 - 获取列表
 */
export function getPhysicsInspectionWorkListApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionWorkPage"), data);
}

/**
 * 物理检验作业 - 批量作业
 */
export function batchPhysicsInspectionWorkSubmitApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionWorkSubmit"), data);
}

/**
 * 物理检验作业 - 批量退回
 */
export function batchPhysicsInspectionWorkReturnApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionWorkReturn"), data);
}

/**
 * 物理检验作业 - 更新补打标签状态
 */
export function updatePhysicsInspectionWorkPrintFlagApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionWork/reprintLabel"), data);
}

/**
 * 物理检验作业 - 留样
 */
export function postPhysicsInspectionWorkRetentionSampleApi(data) {
  return http.post(resolveFinalProductInspectionPath("/web/finalProductInspection/physics/inspectionWorkRetention"), data);
}

/**
 * 物理检验作业 - 文件上传
 */
export function uploadInspectionWorkFileApi(file) {
  const formData = new FormData();
  formData.append("file", file);
  return http.post(resolveFinalProductInspectionPath("/web/fileInfo/fileUpload"), formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export default {
  getPhysicsInspectionWorkListApi,
  updatePhysicsInspectionWorkPrintFlagApi,
  batchPhysicsInspectionWorkSubmitApi,
  batchPhysicsInspectionWorkReturnApi,
  postPhysicsInspectionWorkRetentionSampleApi,
  uploadInspectionWorkFileApi,
};
