import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveInspectionQueryPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

function encodePathValue(value) {
  return encodeURIComponent(String(value ?? ""));
}

function toQueryDTOParams(queryDTO = {}) {
  const params = new URLSearchParams();
  Object.entries(queryDTO || {}).forEach(([key, value]) => {
    if (value === "" || value === null || value === undefined) return;
    if (Array.isArray(value)) return;
    params.append(`queryDTO.${key}`, String(value));
  });
  return params.toString();
}

/**
 * 热轧结果查询 - 分页查询
 */
export function getPhysicsInspectionResultPageListApi(experimentProject, inspectType, rollType, data = {}) {
  return http.post(
    resolveInspectionQueryPath(
      `/web/heatRollInspectionManuf/result/pageList/${encodePathValue(experimentProject)}/${encodePathValue(inspectType)}/${encodePathValue(rollType)}`,
    ),
    data,
  );
}

/**
 * 热轧结果查询 - 查询履历
 */
export function getPhysicsInspectionResultHistoryListApi(rollType, id) {
  return http.post(
    resolveInspectionQueryPath(
      `/web/heatRollInspectionManuf/result/listHistory/${encodePathValue(rollType)}/${encodePathValue(id)}`,
    ),
  );
}

/**
 * 热轧结果查询 - 左侧项目数量
 */
export function getPhysicsInspectionExperimentProjectCountApi(inspectType, rollType, queryDTO = {}) {
  const queryString = toQueryDTOParams(queryDTO);
  const basePath = `/web/heatRollInspectionManuf/result/experimentProjectCount/${encodePathValue(inspectType)}/${encodePathValue(rollType)}`;
  const nextPath = queryString ? `${basePath}?${queryString}` : basePath;
  return http.get(resolveInspectionQueryPath(nextPath));
}

/**
 * 热轧结果查询 - 附件列表
 */
export function getPhysicsInspectionResultFileListApi(rollType, id) {
  return http.post(
    resolveInspectionQueryPath(
      `/web/heatRollInspectionManuf/result/listFile/${encodePathValue(rollType)}/${encodePathValue(id)}`,
    ),
  );
}

export default {
  getPhysicsInspectionResultPageListApi,
  getPhysicsInspectionResultHistoryListApi,
  getPhysicsInspectionExperimentProjectCountApi,
  getPhysicsInspectionResultFileListApi,
};
