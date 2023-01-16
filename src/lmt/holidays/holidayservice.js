import axios from "../../axiosInstance";

export default class LeaveService {
  getHolidayDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  postHolidayDetails = (data) => {
    return axios.post("api/holiday/", data).then((res) => {
      return res.data;
    });
  };

  deleteHolidayss = (id) => {
    return axios.delete(`/api/holiday/${id}/`)
  }
  
  getHolidayOptions = () => {
    return axios.options("api/holiday/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getHolidayData = () => {
    return axios.get(`api/holiday/`).then((res) => res.data);
  };

  getProfileDetails = (user) => {
    return axios.get(`api/profile/${user.id}/`).then((res) => res.data);
  }
}
