import http from "@/http";

const USE_MOCK =
  String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveFinalProductInspectionPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 物理检验交接班 - 分页查询
 */
export function getShiftHandoverListApi(data) {
  return http.post(
    resolveFinalProductInspectionPath("/web/finishedShiftHandover/page"),
    data
  );
}

/**
 * 物理检验交接班 - 新增
 */
export function createShiftHandoverApi(data) {
  return http.post(
    resolveFinalProductInspectionPath("/web/finishedShiftHandover/create"),
    data
  );
}

/**
 * 物理检验交接班 - 修改
 */
export function updateShiftHandoverApi(data) {
  return http.post(
    resolveFinalProductInspectionPath("/web/finishedShiftHandover/update"),
    data
  );
}

/**
 * 物理检验交接班 - 获取详情
 */
export function getShiftHandoverDetailApi(id) {
  return http.get(
    resolveFinalProductInspectionPath(`/web/finishedShiftHandover/getDetail/${id}`)
  );
}

/**
 * 物理检验交接班 - 接班
 */
export function takeoverShiftHandoverApi(id) {
  return http.get(
    resolveFinalProductInspectionPath(`/web/finishedShiftHandover/takeover/${id}`)
  );
}

/**
 * 物理检验交接班 - 是否要提醒交班
 */
export function getHandoverRemindFlagApi() {
  return http.get(
    resolveFinalProductInspectionPath("/web/finishedShiftHandover/getHandoverRemindFlag")
  );
}

/**
 * 物理检验交接班 - 完成明细
 */
export function completeShiftHandoverDetailApi(detailId) {
  return http.get(
    resolveFinalProductInspectionPath(
      `/web/finishedShiftHandover/detailComplete/${detailId}`
    )
  );
}

/**
 * 物理检验交接班 - 撤销明细
 */
export function revokeShiftHandoverDetailApi(detailId) {
  return http.get(
    resolveFinalProductInspectionPath(
      `/web/finishedShiftHandover/detailUndo/${detailId}`
    )
  );
}

export function createOrUpdateShiftHandoverApi(data) {
  if (data && data.id) {
    return updateShiftHandoverApi(data);
  }
  return createShiftHandoverApi(data);
}

export default {
  getShiftHandoverListApi,
  createShiftHandoverApi,
  updateShiftHandoverApi,
  getShiftHandoverDetailApi,
  takeoverShiftHandoverApi,
  getHandoverRemindFlagApi,
  completeShiftHandoverDetailApi,
  revokeShiftHandoverDetailApi,
  createOrUpdateShiftHandoverApi,
};
