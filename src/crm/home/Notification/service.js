import axios from "../../../axiosInstance";

export function getNotification(limit = false) {
  if (!limit) {
    return axios.get("/api/notification/").then((res) => res.data);
  }

  return axios
    .get(`/api/notification/?limit=${limit}`)
    .then((res) => res.data.results);
}
