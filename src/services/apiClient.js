import axios from "axios";
import envConfig from "../configs/envConfigs";

let navigateFn;

export const setNavigator = (navigate) => {
  navigateFn = navigate;
};

const apiClient = axios.create({
  baseURL: envConfig.API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  auth: {
    username: envConfig.API_USERNAME,
    password: envConfig.API_PASS,
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    navigateFn("/error");
    return Promise.reject(error);
  }
);

export default apiClient;
