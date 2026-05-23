import { ENDPOINTS } from "../api/endpoints";
import api from "../api/axiosConfig";

export const getLibraryData = async () => {
  const response = await api.get(ENDPOINTS.LIBRARY_DATA);
  // console.log(response, "done");
  return response.data;
};
