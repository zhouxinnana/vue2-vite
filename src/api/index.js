import http from "@/http";

// const SpecificationServer = import.meta.env.VITE_PROJECT_PREFIX || "";
// export function post(data) {
//   return http.post(`${SpecificationServer}/web/get`, data);
// }

// export function get(params) {
//   return http.get(`${SpecificationServer}/web/get`, params);
// }

//字典
const getDict = '/web/dictConfig/getByDictionaryCode/';
export function getDictApi(params) {
  return http.get(getDict + params);
}

const getAllDict = '/web/dictConfig/getAllDict';
export function getAllDictApi(params) {
  return http.get(getAllDict + params);
}

export function tree() {
  return http.get('/entrust/web/entrustMaterialCategory/tree');
};

// 工具栏动态form/tabel
export function getConfig(params) {
  return http.get('/api/domex/employee/config/query', params);
};

export function setConfig(data) {
  return http.post('/api/domex/employee/config/save', data);
};