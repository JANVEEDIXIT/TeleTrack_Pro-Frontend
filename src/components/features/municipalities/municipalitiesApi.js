import apiClient from "../../../services/apiClient";
import API_ENDPOINTS from "../../../services/endpoints";

export const fetchMunicipalities = async (
  currentPage,
  itemsPerPage = 10,
  sortField = "municipalityId",
  order = "ASC"
) => {
  const res = await apiClient.get(
    `${API_ENDPOINTS.MUNCIPALITIES}?page=${currentPage}&items_per_page=${itemsPerPage}&sortField=${sortField}&order=${order}`
  );

  return {
    data: res.data,
    headers: {
      currentPage: parseInt(res.headers["x-page-number"]),
      totalCount: parseInt(res.headers["x-total-count"]),
      totalPageCount: parseInt(res.headers["x-total-page-count"]),
    },
  };
};
