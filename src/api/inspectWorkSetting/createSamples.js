import http from "@/http";

const config = {
  baseURL: "/mocks", // 根据实际情况修改
};

/**
 * 获取制样清单表格数据接口
 */
export function getCreateSampleListApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationPage", data);
}

/**
 * 根据接样id获取子表格数据接口
 */
export function getCreateSampleSubTableApi(sampleId) {
  return http.get(`/web/rawInspectionEntrustment/samplePreparationListSmall/${sampleId}`);
}

/**
 * 批量退回制样
 */
export function batchReturnCreateSampleApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationReturn", data);
}

/**
 * 批量完成制样
 */
export function batchCreateSampleApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationComplete", data);
}

/**
 * 完成小样
 */
export function batchCreateSampleSmallApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationSmallComplete", data);
}

/**
 * 获取当前大样下的所有项目
 */
export function getAllProjectApi(data) {
  return http.get(`/web/rawInspectionEntrustment/samplePreparationListExistProject/${data}`);
}

/**
 * 修改项目
 */
export function modifyProjectApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationModifyProject", data);
}

/**
 * 更新小样打印标签状态
 */
export function updateSmallPrintFlagApi(data) {
  return http.post('/web/rawInspectionEntrustment/samplePreparation', data);
}

/**
 * 更新大样打印标签状态
 */
export function updatePrintFlagApi(data) {
  return http.post('/web/rawInspectionEntrustment/samplePreparation', data);
}

/**
 * 获取检验项目管理中的项目
 */
export function getChemistryApi(data) {
  return http.get("/web/inspection/getChemistryProject", data);
}

/**
 * 留样信息补充
 */
export function postRetentionSampleApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparation", data);
}