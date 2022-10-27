import axios from "../../axiosInstance";

export default class HRService {
 
getHrDetails = data => {
  return axios.get("/api/timesheet/excel/", data).then(res => {
    return res.data;
  });
};
}