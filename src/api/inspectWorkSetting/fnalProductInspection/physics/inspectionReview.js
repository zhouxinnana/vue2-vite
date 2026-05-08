import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

function toQueryString(query = {}) {
  const params = new URLSearchParams();

  Object.entries(query || {}).forEach(([key, value]) => {
    if (value === "" || value === null || value === undefined) return;
    params.append(key, String(value));
  });

  return params.toString();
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
export function getPhysicsInspectionReviewExperimentProjectCountApi(inspectType, rollType, queryDTO = {}) {
  const queryString = toQueryString(queryDTO);
  const basePath = `/web/heatRollInspectionManuf/audit/experimentProjectCount/${inspectType}/${rollType}`;
  const nextPath = queryString ? `${basePath}?${queryString}` : basePath;

  return http.get(resolveFinalProductInspectionPath(nextPath));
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
