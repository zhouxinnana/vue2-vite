import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

function resolveDailyTaskPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 日常任务管理 - 新增
 */
export function addDailyTaskApi(data) {
  return http.post(resolveDailyTaskPath("/web/dailyTask/add"), data);
}

/**
 * 日常任务管理 - 更新
 */
export function updateDailyTaskApi(data) {
  return http.post(resolveDailyTaskPath("/web/dailyTask/update"), data);
}

/**
 * 日常任务管理 - 删除
 */
export function deleteDailyTaskApi(id) {
  return http.delete(resolveDailyTaskPath(`/web/dailyTask/delete/${id}`));
}

/**
 * 日常任务管理 - 维护列表
 */
export function getDailyTaskListApi(data) {
  return http.post(resolveDailyTaskPath("/web/dailyTask/getList"), data);
}

/**
 * 日常任务管理 - 维护导出
 */
export function exportDailyTaskApi(data) {
  return http.post(resolveDailyTaskPath("/web/dailyTask/export"), data, {
    responseType: "blob",
  });
}

/**
 * 日常任务管理 - 启用/禁用
 */
export function updateDailyTaskStatusByIdApi(id, status) {
  return http.post(resolveDailyTaskPath(`/web/dailyTask/updateStatus/${id}`), {}, {
    params: {
      status,
    },
  });
}

/**
 * 日常任务管理 - 记录完成/作废
 */
export function updateDailyTaskRecordStatusApi(data) {
  return http.post(resolveDailyTaskPath("/web/dailyTask/updateStatus"), data);
}

/**
 * 日常任务管理 - 记录列表
 */
export function getDailyTaskPlanListApi(data) {
  return http.post(resolveDailyTaskPath("/web/dailyTask/planList"), data);
}

/**
 * 日常任务管理 - 记录导出
 */
export function exportDailyTaskPlanApi(data) {
  return http.post(resolveDailyTaskPath("/web/dailyTask/exportPlan"), data, {
    responseType: "blob",
  });
}

export default {
  addDailyTaskApi,
  updateDailyTaskApi,
  deleteDailyTaskApi,
  getDailyTaskListApi,
  exportDailyTaskApi,
  updateDailyTaskStatusByIdApi,
  updateDailyTaskRecordStatusApi,
  getDailyTaskPlanListApi,
  exportDailyTaskPlanApi,
};
