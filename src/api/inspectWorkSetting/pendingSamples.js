import http from "@/http";

const config = {
  baseURL: '/mocks', // 根据实际情况修改
};

/**
 * 获取质检工作台tag状态
 * @param {Object} data - 查询条件
 * @returns {Promise} 状态数据
 */
export function getQastatus(data) {
  return http.get("/web/getQastatus", data, config);
}

/**
 * 获取表格数据
 * @param {Object} data - 查询条件
 * @returns {Promise} 表格数据
 */
export function getTableDataApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationReceiptPage", data);
}

/**
 * 鑾峰彇鍒舵牱寰呮帴鏍峰垪琛紙鍏煎鍛藉悕锛?
 * @param {Object} data - 鏌ヨ鏉′欢
 * @returns {Promise} 琛ㄦ牸鏁版嵁
 */
export function getCreateSampleListApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationReceiptPage", data);
}

/**
 * 批量接样接口
 * @param {Object} data - 接样数据 {samples: Array, operator: String, receiveTime: Date}
 * @returns {Promise} 接样结果
 */
export function batchReceiveSamplesApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationReceipt/", data);
}

/**
 * 批量退回接口
 * @param {Object} data - 退回数据 {sampleIds: Array, reason: String, operator: String}
 * @returns {Promise} 退回结果
 */
export function batchReturnSamplesApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationReceiptReturn", data);
}

/**
 * 扫码接样接口
 * @param {Object} data - 扫码数据 {qrCode: string, operator: string, deviceId: string}
 * @returns {Promise} 接样结果
 */
export function scanReceiveSampleApi(data) {
  return http.post("/web/sample/scanReceive", data);
}

/**
 * 补打加密标签接口
 * @param {Object} data - 标签数据 {labelId: string, sampleId: string, printCount: Number, encryptKey: string}
 * @returns {Promise} 打印结果
 */
export function reprintEncryptedLabelApi(data) {
  return http.post("/web/label/reprintEncrypted", data);
}

/**
 * 下载接口（通用文件下载）
 * @param {Object} data - 下载参数 {fileId: string, type: string, fileName: string}
 * @param {Object} config - 请求配置 {responseType: 'blob'}
 * @returns {Promise} 文件流
 */
export function downloadFileApi(data = { responseType: 'blob' }) {
  return http.post("/web/file/download", data);
}

/**
 * 更新补打标签状态
 * @param {Object} data - 样品ID列表
 * @returns {Promise}
 */
export function updatePendingReceivePrintFlagApi(data) {
  return http.post("/web/rawInspectionEntrustment/samplePreparationReceipt/reprintLabel", data);
}
