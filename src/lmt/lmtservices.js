import axios from "../axiosInstance";

const EMPLOYEE_API_BASE_URL = "api/forget_swipe/Forget_swipe/";
export default class LeaveService {
  

  getTimesheetDetails = params => {
    return axios.get(`${params}`).then(res => res.data);
  };
  
 

  postTimesheet = data => {
    return axios.post("api/timesheet/Timesheet_row/", data).then(res => {
      return res.data;
    });
  };

  postDataTimesheet = data => {
    return axios.post("api/timesheet/TimesheetData/", data).then(res => {
      return res.data;
    });
  };

  getTimesheetOptions = () => {
    return axios.options("api/timesheet/Timesheet_row/").then(response => {
      return {
        options: response.data.actions.POST,
        default: response.data.default
      };
    });
  };

  patchCEOcompoffstatus = (id, data) => {
    return axios.patch(`api/comp_off/apply_compoff/${id}/`, data).then(res => {
      return res.data;
    });
  };
  getEmplyeesearch = data => {
    return axios.get("api/employee_search/", data).then(res => {
      return res.data;
    });
  };

  getProfileDetails = () => {
    return axios.get(`api/profile/`).then(res => res.data);
  };


  getTimeSheetdata = params => {
    return axios.get(`${params}`).then(res => res.data);
  };
}
