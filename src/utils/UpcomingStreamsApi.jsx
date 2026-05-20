import { ENDPOINTS } from "../api/endpoints";
import api from "../api/axiosConfig";

export const getUpcomingStreams = async () => {
  const response = await api.get(ENDPOINTS.UPCOMING_STREAMS);
  console.log(response, "done");
  return response.data;
};
