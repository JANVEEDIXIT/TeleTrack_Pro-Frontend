import apiClient from "../../../services/apiClient";
import API_ENDPOINTS from "../../../services/endpoints";

export const fetchCountries = async () => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.COUNTRIES}?page=1&items_per_page=10&sortField=countryId&order=ASC`
  );

  return response.data;
};
