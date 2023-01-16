import axios from "../../axiosInstance";

export default class FontpageService{

    getbirthday = (params) => {
        return axios.get(`${params}`).then((res) => res.data);
      };
}