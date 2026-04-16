import http from "@/http";

const isDev = process.env.NODE_ENV === "development";

/**
 * 根据当前环境返回开发或生产接口路径
 */
function finalProductPath(mockPath, prodPath) {
  return isDev ? mockPath : prodPath;
}

/**
 * 获取成品检验制样主表列表
 */
export function getCreateSampleListApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparationPage",
      "/web/rawInspectionEntrustment/samplePreparationPage",
    ),
    data,
  );
}

/**
 * 获取成品检验制样子表列表
 */
export function getCreateSampleSubTableApi(sampleId) {
  return http.get(
    finalProductPath(
      `/web/finalProductInspection/samplePreparationListSmall/${sampleId}`,
      `/web/rawInspectionEntrustment/samplePreparationListSmall/${sampleId}`,
    ),
  );
}

/**
 * 批量退回制样
 */
export function batchReturnCreateSampleApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparationReturn",
      "/web/rawInspectionEntrustment/samplePreparationReturn",
    ),
    data,
  );
}

/**
 * 批量制样完成
 */
export function batchCreateSampleApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparationComplete",
      "/web/rawInspectionEntrustment/samplePreparationComplete",
    ),
    data,
  );
}

/**
 * 批量小样完成
 */
export function batchCreateSampleSmallApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparationSmallComplete",
      "/web/rawInspectionEntrustment/samplePreparationSmallComplete",
    ),
    data,
  );
}

/**
 * 获取当前小样已关联的项目列表
 */
export function getAllProjectApi(data) {
  return http.get(
    finalProductPath(
      `/web/finalProductInspection/samplePreparationListExistProject/${data}`,
      `/web/rawInspectionEntrustment/samplePreparationListExistProject/${data}`,
    ),
  );
}

/**
 * 修改小样关联项目
 */
export function modifyProjectApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparationModifyProject",
      "/web/rawInspectionEntrustment/samplePreparationModifyProject",
    ),
    data,
  );
}

/**
 * 更新小样打印标记
 */
export function updateSmallPrintFlagApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparation",
      "/web/rawInspectionEntrustment/samplePreparation",
    ),
    data,
  );
}

/**
 * 更新成品检验打印标记
 */
export function updatePrintFlagApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparation",
      "/web/rawInspectionEntrustment/samplePreparation",
    ),
    data,
  );
}

/**
 * 获取检验项目下拉数据
 */
export function getChemistryApi(data) {
  return http.get("/web/inspection/getChemistryProject", data);
}

/**
 * 留样信息补充
 */
export function postRetentionSampleApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/samplePreparation",
      "/web/rawInspectionEntrustment/samplePreparation",
    ),
    data,
  );
}

/**
 * 获取检验待接样列表
 */
export function getPendingReceiveListApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/inspectionPendingReceiptPage",
      "/web/rawInspectionEntrustment/inspectionPendingReceiptPage",
    ),
    data,
  );
}

/**
 * 批量接样
 */
export function batchPendingReceiveApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/inspectionPendingReceipt",
      "/web/rawInspectionEntrustment/inspectionPendingReceipt",
    ),
    data,
  );
}

/**
 * 批量退回
 */
export function batchPendingReturnApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/inspectionPendingReceiptReturn",
      "/web/rawInspectionEntrustment/inspectionPendingReceiptReturn",
    ),
    data,
  );
}

/**
 * 更新补打标签状态
 */
export function updatePendingReceivePrintFlagApi(data) {
  return http.post(
    finalProductPath(
      "/web/finalProductInspection/inspectionPendingReceipt/reprintLabel",
      "/web/rawInspectionEntrustment/inspectionPendingReceipt/reprintLabel",
    ),
    data,
  );
}
