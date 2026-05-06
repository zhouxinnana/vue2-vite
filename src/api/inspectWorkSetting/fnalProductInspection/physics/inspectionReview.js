import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 物理检验结果审核 - 分页查询
 */
export function getPhysicsInspectionReviewListApi(experimentProject, inspectType, rollType, data) {
  return http.post(
    resolveFinalProductInspectionPath(
      `/web/heatRollInspectionManuf/audit/pageList/${experimentProject}/${inspectType}/${rollType}`,
    ),
    data,
  );
}

/**
 * 物理检验结果审核 - 左侧项目数量
 */
export function getPhysicsInspectionReviewExperimentProjectCountApi(inspectType, rollType) {
  return http.get(
    resolveFinalProductInspectionPath(
      `/web/heatRollInspectionManuf/audit/experimentProjectCount/${inspectType}/${rollType}`,
    ),
  );
}

/**
 * 物理检验结果审核 - 审核通过
 */
export function batchPhysicsInspectionReviewApproveApi(rollType, data) {
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionManuf/audit/approve/${rollType}`),
    data,
  );
}

/**
 * 物理检验结果审核 - 审核不通过
 */
export function batchPhysicsInspectionReviewRejectApi(rollType, data) {
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionManuf/audit/reject/${rollType}`),
    data,
  );
}

export default {
  getPhysicsInspectionReviewListApi,
  getPhysicsInspectionReviewExperimentProjectCountApi,
  batchPhysicsInspectionReviewApproveApi,
  batchPhysicsInspectionReviewRejectApi,
};
