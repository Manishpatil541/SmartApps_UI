import axios from "../../axiosInstance";

export default class HRService {
 
getHrDetails = data => {
  return axios.get("/api/timesheet/excel/", data).then(res => {
    return res.data;
  });
};

getHolidayDetails = (params) => {
  return axios.get(`${params}`).then((res) => res.data);
};

postHolidayDetails = (data) => {
  return axios.post("api/holiday/", data).then((res) => {
    return res.data;
  });
};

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
}
