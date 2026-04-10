import axiosHttp from "./axios";
import fetchHttp from "./http";

// default: axios-style response, compatible with callWithErrorMsg (expects { data }).
export default axiosHttp;

export const get = axiosHttp.get.bind(axiosHttp);
export const post = axiosHttp.post.bind(axiosHttp);
export const put = axiosHttp.put.bind(axiosHttp);
export const del = axiosHttp.delete.bind(axiosHttp);

// Keep fetch wrapper available for direct usage when needed.
export const fetchRequest = fetchHttp;
