import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
const BASE_PATH = "/web/systemManagement/userManagement";

function resolveUserManagementPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 用户管理 - 列表查询
 */
export function getUserListApi(data) {
  return http.post(resolveUserManagementPath(`${BASE_PATH}/getList`), data);
}

/**
 * 用户管理 - 保存
 */
export function saveUserApi(data) {
  return http.post(resolveUserManagementPath(`${BASE_PATH}/save`), data);
}

/**
 * 用户管理 - 删除
 */
export function deleteUserApi(id) {
  return http.delete(resolveUserManagementPath(`${BASE_PATH}/delete/${id}`));
}

export default {
  getUserListApi,
  saveUserApi,
  deleteUserApi,
};
