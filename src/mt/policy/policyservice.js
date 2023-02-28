import axios from "../../axiosInstance";

export default class PolicyService {

  getbirthday = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };
  
  getPolicyDetails = () => {
    return axios.get(`api/policy/`).then((res) => res.data);
  };

  addPolicy = (data) => {
    return axios.post("api/policy/", data).then((res) => { return res.data });
  };

  getPolicyOptions = () => {
    return axios
      .options("api/policy/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };

  getProfileDetails = (user) => {
    return axios.get(`api/profile/${user.id}/`).then((res) => res.data);
  };

  deletePolicy = (id) => {
    return axios.delete(`/api/policy/${id}/`)
  }

  getNewEmployees = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };



}