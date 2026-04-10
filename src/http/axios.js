import axios from "axios";
import { Message } from "element-ui";

const instance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL || "",
  timeout: 60000,
  headers: {
    "Content-Type": "application/json; charset=UTF-8",
  },
});

instance.interceptors.response.use(
  (response) => {
    if (response.status === 200) return response;
    return Promise.reject(new Error(response.statusText || "Request failed"));
  },
  (error) => {
    let message = "Request failed";

    if (error.response) {
      message = error.response.data?.message || `HTTP ${error.response.status}`;
    } else if (error.request) {
      message = "No response from server";
    } else if (error.message) {
      message = error.message;
    }

    Message.error(message);
    return Promise.reject(error);
  },
);

const http = {
  get(url, params = {}, config = {}) {
    return instance.get(url, { params, ...config });
  },
  post(url, data = {}, config = {}) {
    return instance.post(url, data, config);
  },
  put(url, data = {}, config = {}) {
    return instance.put(url, data, config);
  },
  delete(url, params = {}, config = {}) {
    return instance.delete(url, { params, ...config });
  },
};

export { instance as axiosInstance };
export default http;
