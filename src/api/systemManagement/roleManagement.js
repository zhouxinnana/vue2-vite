import http from "@/http";

const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";
const BASE_PATH = "/web/systemManagement/roleManagement";

function resolveRoleManagementPath(path) {
  return USE_MOCK ? `/mocks${path}` : path;
}

/**
 * 角色管理 - 列表查询
 */
export function getRoleListApi(data) {
  return http.post(resolveRoleManagementPath(`${BASE_PATH}/getList`), data);
}

/**
 * 角色管理 - 保存
 */
export function saveRoleApi(data) {
  return http.post(resolveRoleManagementPath(`${BASE_PATH}/save`), data);
}

/**
 * 角色管理 - 删除
 */
export function deleteRoleApi(id) {
  return http.delete(resolveRoleManagementPath(`${BASE_PATH}/delete/${id}`));
}

export default {
  getRoleListApi,
  saveRoleApi,
  deleteRoleApi,
};
