import axios from "../../axiosInstance"

export default class LeaveService {

    getTimesheet = (data) => {
      return axios.get("api/timesheet/Apply_Timesheet/", data).then((res) => {
        return res.data;
      });
    };
  
  }
  