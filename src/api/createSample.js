import http from "../http/http";

// 配置基础URL
http.config({
    baseURL: '/mocks'
});

/**
 * 获取接样清单表格数据接口
 * @param {Object} data - 查询条件
 * @returns {Promise} 接样清单表格数据
 */
export function getCreateSampleListApi(data) {
    return http.post("/web/createSample/getList", data);
}

/**
 * 根据接样id获取子表格数据接口
 * @param {String|Number} sampleId - 接样ID
 * @returns {Promise} 子表格数据
 */
export function getCreateSampleDetailApi(sampleId) {
    return http.get(`/web/createSample/getDetail/${sampleId}`);
}

/**
 * 批量退回接样接口
 * @param {Array} data - 接样ID数组
 * @returns {Promise} 操作结果
 */
export function batchReturnCreateSampleApi(data) {
    return http.post("/web/createSample/batchReturn", data);
}

/**
 * 批量接样接口
 * @param {Array} data - 接样ID数组
 * @returns {Promise} 操作结果
 */
export function batchCreateSampleApi(data) {
    return http.post("/web/createSample/batchCreate", data);
}

/**
 * 留样接口
 * @param {Object} data - 留样信息
 * @returns {Promise} 操作结果
 */
export function retainSampleApi(data) {
    return http.post("/web/createSample/retainSample", data);
}

/**
 * 查询所有项目
 * @param {Object} data - 查询条件
 * @returns {Promise} 所有项目列表
 */
export function getAllProject(data) {
    return http.post("/web/createSample/getAllProject", data);
}

/**
 * 小样完成接口 
 * @param {Object} data - 小样完成信息
 * @returns {Promise} 操作结果
 */
export function completeSmallSampleApi(data) {
    return http.post("/web/createSample/completeSmallSample", data);
}
