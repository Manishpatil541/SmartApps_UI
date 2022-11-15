import axios from "../../axiosInstance";

export default class HRService {
 
getHrDetails = data => {
  return axios.get("/api/timesheet/excel/", data).then(res => {
    return res.data;
  });
};

getLeaveOptions = () => {
  return axios
    .options("api/Trainee_confirm/")
    .then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
};
}