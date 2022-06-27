import axios from "../../axiosInstance";

export default class InquiryService {
  getRoleList = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getRoleOptions = () => {
    return axios.options("api/role/").then((response) => {
      return {
        options: response.data.actions.POST,
      };
    });
  };

  addRole = (data) => {
    return axios.post("api/role/", data).then((res) => {
      return res.data;
    });
  };

 

  
}
