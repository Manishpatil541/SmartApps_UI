import axios from "../../axiosInstance"

export default class ServicePage {

  getTimesheet = (data) => {
    return axios.get("api/timesheet/Apply_Timesheet/", data).then((res) => {
      return res.data;
    });
  };

  getOpenTimesheet = (data) => {
    return axios.get("api/timesheet/open_timesheet/", data).then((res) => {
      return res.data;
    });
  };

  postOpenTimesheet = (data) => {
    return axios.post("api/timesheet/open_timesheet/", data).then((res) => {
      return res.data;
    });
  };

  getBlockTimesheet = (data) => {
    return axios.get("api/timesheet/block_timesheet/", data).then((res) => {
      return res.data;
    });
  };

  postBlockTimesheet = (data) => {
    return axios.post("api/timesheet/block_timesheet/", data).then((res) => {
      return res.data;
    });
  };

}
