import envConfig from "../configs/envConfigs";

const API_BASE_URL = envConfig.API_BASE_URL;

const API_ENDPOINTS = {
  COUNTRIES: `${API_BASE_URL}/countries`,
  DISTRICTS: `${API_BASE_URL}/district`,
  MUNCIPALITIES: `${API_BASE_URL}/municipalities`,
};

export default API_ENDPOINTS;
