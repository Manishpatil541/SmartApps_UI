import axios from "../axiosInstance";

export default class FrontpageService{

    getNewEmployees = (params) => {
        return axios.get(`${params}`).then((res) => res.data);
      };
      getAnniversary = (params) => {
        return axios.get(`${params}`).then((res) => res.data);
      };
}