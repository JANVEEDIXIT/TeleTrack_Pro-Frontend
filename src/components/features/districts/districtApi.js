import apiClient from "../../../services/apiClient";
import API_ENDPOINTS from "../../../services/endpoints";

export const fetchDistricts = async () => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.DISTRICTS}?page=1&items_per_page=10&sortField=districtId&order=ASC`
  );

  return response.data;
};
