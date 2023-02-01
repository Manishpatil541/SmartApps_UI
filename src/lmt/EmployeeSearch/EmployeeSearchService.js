import axios from "../../axiosInstance";
export default class EmployeeSearchService {
  getEmplyeesearch = data => {
    return axios.get("api/employee_search/", data).then(res => {
      return res.data;
    });
  };
  getProfile = data => {
    return axios.get("api/profile/", data).then(res => {
      return res.data;
    });
  };
  getBirthdayDates = data => {
    return axios.get("api/bday_on_month/", data).then(res => {
      return res.data;
    });
  };
  getProfile = data => {
    return axios.get("api/profile/", data).then(res => {
      return res.data;
    });
  };
}
