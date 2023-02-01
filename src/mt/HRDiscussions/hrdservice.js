import axios from "../../axiosInstance";

export default class HRDService {
  getHRDDetails = () => {
    return axios.get(`api/hr-discussion/`).then((res) => res.data);
  };

  PostHRDDetails = (data) => {
    return axios.post(`api/hr-discussion/`, data).then((res) => {
      return res.data;
    });
  };

  getDetails = (pk) => {
    return axios.get(`api/hr-discussion/${pk}/`).then((res) => res.data);
  };
}
