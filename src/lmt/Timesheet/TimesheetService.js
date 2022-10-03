import axios from "../axiosInstance";

const EMPLOYEE_API_BASE_URL = "api/forget_swipe/Forget_swipe/";
export default class LeaveService {
  putTimesheet = (id, data) => {
    return axios
      .put(`api/timesheet/Apply_Timesheet/${id}/`, data)
      .then((res) => {
        return res.data;
      });
  };

  getTimesheet = (data) => {
    return axios.get("api/timesheet/Apply_Timesheet/", data).then((res) => {
      return res.data;
    });
  };

  postTimesheet = (data) => {
    return axios.post("api/timesheet/Apply_Timesheet/", data).then((res) => {
      return res.data;
    });
  };

}
