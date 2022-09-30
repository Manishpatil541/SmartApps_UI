import axios from "../axiosInstance";

const EMPLOYEE_API_BASE_URL = "api/forget_swipe/Forget_swipe/";
export default class LeaveService {
  getLeaveDetails = (params) => {

    return axios.get(`${params}`).then((res) => res.data);
  };
  
  getProfileDetails = (data ) => {
    return axios.get(`api/profile/`,data).then((res) => res.data);
  };

  getHolidayData = ()=>{
    return axios.get(`api/holiday/`).then((res)=> res.data);
  } 

 
  getTimeSheetRowdata = (data) => {
    return axios.get("api/timesheet/Timesheet_row/", data)
      .then((res) => {
        return res.data;
      });
  };

  getTimeSheetdata = (data) => {
    return axios.get("api/timesheet/TimesheetData/", data)
      .then((res) => {
        return res.data;
      });
  };
}
