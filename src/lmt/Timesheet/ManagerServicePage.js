import axios from "../../axiosInstance"

export default class LeaveService {

    getTimesheet = (params) => {
      return axios.get(`${params}`).then((res) => {
        return res.data;
      });
    };

    getHolidayData = () => {
      return axios.get(`api/holiday/`).then((res) => res.data);
    };

    getCompoffavaliedlDetails = (data) => {
      return axios
        .get("api/comp_off/avail_compoff/", data).then((res) => {
          return res.data;
        });
    };

    getLeaveDetails = (params) => {
      return axios.get(`${params}`).then((res) => res.data);
    };

    putTimesheetData = (id, data) => {
      return axios
        .patch(`api/timesheet/Apply_Timesheet/${id}/`, data)
        .then((res) => {
          return res.data;
        });
    };
    
    putTimesheetDataEdit = (id, data) => {
      return axios
        .patch(`/api/timesheet/TimesheetData/${id}/`, data)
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
    
    getProfileDetails = (params) => {
      return axios.get(`${params}`).then((res) => res.data);
    };

    getDetails = (params) => {
      return axios.get(`${params}`).then((res) => res.data);
    };
  
  }
  