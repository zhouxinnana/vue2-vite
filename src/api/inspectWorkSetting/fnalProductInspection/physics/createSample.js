import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

function resolveRollType(data, fallback = "0") {
  if (Array.isArray(data) && data.length && typeof data[0] === "object" && data[0] !== null) {
    return String(data[0].rollType ?? data[0].rollingType ?? fallback);
  }
  if (Array.isArray(data?.list) && data.list.length && typeof data.list[0] === "object") {
    return String(data.list[0].rollType ?? data.list[0].rollingType ?? fallback);
  }
  return String(
    data?.rollType ??
      data?.payload?.rollType ??
      data?.rollingType ??
      data?.payload?.rollingType ??
      fallback,
  );
}

function normalizeIds(data) {
  if (Array.isArray(data)) {
    return data.map((item) => (item && typeof item === "object" ? item.id : item));
  }
  if (Array.isArray(data?.idList)) return data.idList;
  if (Array.isArray(data?.ids)) return data.ids;
  if (Array.isArray(data?.sampleIds)) return data.sampleIds;
  return [];
}

/**
 * 获取成品制样主表分页列表
 */
export function getCreateSampleListApi(data) {
  const rollType = resolveRollType(data);
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/samplePreparationPage/0/${rollType}`),
    data,
  );
}

/**
 * 获取成品制样子表列表
 */
export function getCreateSampleSubTableApi(sampleId, rollType = "0") {
  return http.get(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/samplePreparationListSmall/${sampleId}/${rollType}`),
  );
}

/**
 * 制样退回
 */
export function batchReturnCreateSampleApi(data, rollType = "0") {
  const resolvedRollType = resolveRollType(data, rollType);
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/samplePreparationReturn/${resolvedRollType}`),
    data,
  );
}

/**
 * 委托制样完成
 */
export function batchCreateSampleApi(data, rollType = "0") {
  const resolvedRollType = resolveRollType(data, rollType);
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/samplePreparationListComplete/${resolvedRollType}`),
    normalizeIds(data),
  );
}

/**
 * 小样制样完成
 */
export function batchCreateSampleSmallApi(data, rollType = "0") {
  const resolvedRollType = resolveRollType(data, rollType);
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/samplePreparationSmallComplete/${resolvedRollType}`),
    normalizeIds(data),
  );
}

/**
 * 更新小样打印标签状态
 */
export function updateSmallPrintFlagApi(data, rollType = "0") {
  const resolvedRollType = resolveRollType(data, rollType);
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/updatePrintFlag/${resolvedRollType}`),
    normalizeIds(data),
  );
}

/**
 * 更新委托打印标签状态
 */
export function samplePreparationUpdatePrintFlagApi(data, rollType = "0") {
  const resolvedRollType = resolveRollType(data, rollType);
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/samplePreparationUpdatePrintFlag/${resolvedRollType}`),
    normalizeIds(data),
  );
}

/**
 * 留样信息补充
 */
export function postRetentionSampleApi(data, rollType = "0") {
  const resolvedRollType = resolveRollType(data, rollType);
  return http.post(
    resolveFinalProductInspectionPath(`/web/heatRollInspectionEntrusted/samplePreparationRetentionSample/${resolvedRollType}`),
    data,
  );
}

export function updatePrintFlagApi(data, rollType = "0") {
  return samplePreparationUpdatePrintFlagApi(data, rollType);
}

/**
 * 获取检验项目下拉数据
 * 备注：该接口不在成品制样文档内，保留给关联页面使用。
 */
export function getChemistryApi(data) {
  return http.get("/web/inspection/getChemistryProject", data);
}

/**
 * 获取当前小样已关联的项目列表
 * 备注：该接口不在成品制样文档内，保留给关联页面使用。
 */
export function getAllProjectApi(data) {
  return http.get(`/web/finalProductInspection/samplePreparationListExistProject/${data}`);
}

/**
 * 修改小样关联项目
 * 备注：该接口不在成品制样文档内，保留给关联页面使用。
 */
export function modifyProjectApi(data) {
  return http.post("/web/finalProductInspection/samplePreparationModifyProject", data);
}

export default {
  getCreateSampleListApi,
  getCreateSampleSubTableApi,
  batchReturnCreateSampleApi,
  batchCreateSampleApi,
  batchCreateSampleSmallApi,
  updateSmallPrintFlagApi,
  updatePrintFlagApi,
  samplePreparationUpdatePrintFlagApi,
  postRetentionSampleApi,
  getChemistryApi,
  getAllProjectApi,
  modifyProjectApi,
};
