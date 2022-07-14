import axios from "../axiosInstance";

export default class LeaveService {

  
  postCompoff = (data) => {
    return axios.post("api/comp_off/apply_compoff/", data)
      .then((res) => {
        return res.data;
      });
  };

  postIntime = (data) => {
    return axios.post("api/forget_swipe/Forget_swipe/", data)
      .then((res) => {
        return res.data;
      });
  };
  postOuttime = (data) => {
    return axios.post("api/forget_swipe/Forget_swipe/", data)
      .then((res) => {
        return res.data;
      });
  };

  postInOut = (data) => {
    return axios.post("api/forget_swipe/Forget_swipe/", data)
      .then((res) => {
        return res.data;
      });
  };
  postOdd = (data) => {
    return axios.post("api/forget_swipe/Forget_swipe/", data)
      .then((res) => {
        return res.data;
      });
  };
}

