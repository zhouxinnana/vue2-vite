import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveHeatRollInspectionWorkPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

function buildHeatRollInspectionWorkPath(path) {
  return resolveHeatRollInspectionWorkPath(`/web/heatRollInspectionManuf/inspectionWork${path}`);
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
 * 检验作业 - 分页查询
 */
export function getPhysicsInspectionWorkPageListApi(params = {}) {
  const {
    experimentProject,
    inspectType,
    rollType,
    current,
    size,
    payload = {},
  } = params;

  return http.post(
    buildHeatRollInspectionWorkPath(`/pageList/${experimentProject}/${inspectType}/${rollType}`),
    {
      current,
      size,
      payload,
    },
  );
}

/**
 * 检验作业 - 左侧类型数量
 */
export function getPhysicsInspectionWorkExperimentProjectCountApi(params = {}) {
  const { inspectType, rollType, queryDTO = {} } = params;
  const queryString = toQueryString(queryDTO);
  const basePath = `/experimentProjectCount/${inspectType}/${rollType}`;
  const nextPath = queryString ? `${basePath}?${queryString}` : basePath;

  return http.get(buildHeatRollInspectionWorkPath(nextPath));
}

/**
 * 检验作业 - 批量留样
 */
export function postPhysicsInspectionWorkRetentionSampleApi(params = {}) {
  const { rollType, ...payload } = params;
  return http.post(buildHeatRollInspectionWorkPath(`/retentionSample/${rollType}`), payload);
}

/**
 * 检验作业 - 批量退回
 */
export function postPhysicsInspectionWorkBatchReturnApi(params = {}) {
  const { rollType, ...payload } = params;
  return http.post(buildHeatRollInspectionWorkPath(`/batchReturn/${rollType}`), payload);
}

/**
 * 检验作业 - 提交
 */
export function postPhysicsInspectionWorkSubmitApi(params = {}) {
  const { rollType, data = [] } = params;
  return http.post(buildHeatRollInspectionWorkPath(`/submit/${rollType}`), data);
}

/**
 * 检验作业 - 子表查询
 */
export function getPhysicsInspectionWorkSubListApi(params = {}) {
  const { makeupId, rollType } = params;
  return http.post(buildHeatRollInspectionWorkPath(`/subList/${makeupId}/${rollType}`));
}

/**
 * 检验作业 - 文件上传
 */
export function uploadInspectionWorkFileApi(file) {
  const formData = new FormData();
  formData.append("file", file);
  return http.post("/web/fileInfo/fileUpload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export default {
  getPhysicsInspectionWorkPageListApi,
  getPhysicsInspectionWorkExperimentProjectCountApi,
  postPhysicsInspectionWorkRetentionSampleApi,
  postPhysicsInspectionWorkBatchReturnApi,
  postPhysicsInspectionWorkSubmitApi,
  getPhysicsInspectionWorkSubListApi,
  uploadInspectionWorkFileApi,
};
