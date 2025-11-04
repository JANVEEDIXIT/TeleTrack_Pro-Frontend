import apiClient from "../../../services/apiClient";
import API_ENDPOINTS from "../../../services/endpoints";

export const fetchDistricts = async (
  currentPage,
  itemsPerPage = 10,
  sortField = "districtId",
  order = "ASC"
) => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.DISTRICTS}?page=${currentPage}&items_per_page=${itemsPerPage}&sortField=${sortField}&order=${order}`
  );

  return {
    data: response.data,
    headers: {
      currentPage: parseInt(response.headers["x-page-number"]),
      totalCount: parseInt(response.headers["x-total-count"]),
      totalPageCount: parseInt(response.headers["x-total-page-count"]),
    },
  };
};
