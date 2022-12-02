import axios from "../../axiosInstance";

export default class LeaveService {
  getLeaveDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  // getTimesheet = (data) => {
  //   return axios.get("api/timesheet/Apply_Timesheet/", data).then((res) => {
  //     return res.data;
  //   });
  // };

  getTimesheet = (params) => {
    return axios.get(`${params}`).then((res) => {
      return res.data;
    });
  };

  postTimesheet = (data) => {
    return axios.post("api/timesheet/Apply_Timesheet/", data).then((res) => {
      return res.data;
    });
  };

  getHolidayData = () => {
    return axios.get(`api/holiday/`).then((res) => res.data);
  };

  // getCompoffavaliedlDetails = (data) => {
  //   return axios
  //     .get("api/comp_off/availed_compff_history/", data)
  //     .then((res) => {
  //       return res.data;
  //     });
  // };

  getCompoffavaliedlDetails = (params) => {
    return axios
    .get(`${params}`)
      .then((res) => {
        return res.data;
      });
  };

  putTimesheet = (id, data) => {
    return axios
      .put(`api/timesheet/Apply_Timesheet/${id}/`, data)
      .then((res) => {
        return res.data;
      });
  };

  getTimesheetOptions = () => {
    return axios.options("api/timesheet/Apply_Timesheet/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getOpenTimesheet = (data) => {
    return axios.get("api/timesheet/open_timesheet/", data).then((res) => {
      return res.data;
    });
  };

  getBlockTimesheet = (data) => {
    return axios.get("api/timesheet/block_timesheet/", data).then((res) => {
      return res.data;
    });
  };
}
