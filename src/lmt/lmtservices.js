import axios from "../axiosInstance";

const EMPLOYEE_API_BASE_URL = "api/forget_swipe/Forget_swipe/";
export default class LeaveService {
  getLeaveDetails = (params) => {

    return axios.get(`${params}`).then((res) => res.data);
  };
  
  getCompoffDetails = (params) => {
    return axios.get(`${params}`)
    .then((res) => res.data);
  };


  postLeaveDetails = (data) => {
    return axios.post("api/leave_application/leave-apply/", data)
      .then((res) => {
        return res.data;
      });
  };

  getLeaveOptions = () => {
      return axios
        .options("api/leave_application/leave-apply/")
        .then((response) => {
          return {
            options: response.data.actions.POST,
            default: response.data.default,
          };
        });
    };
  
    getCompoffOptions = () => {
          return axios.options("api/comp_off/avail_compoff/").then((response) => {
            return {
              options: response.data.actions.POST,
              default: response.data.default,
            };
          });
        }

  
  postCompoff = (data) => {
    return axios.post("api/comp_off/apply_compoff/", data)
      .then((res) => {
        return res.data;
      });
  };

  postAvail = (data) => {
    return axios.post("api/comp_off/avail_compoff/", data)
      .then((res) => {
        return res.data;
      });
  };

  getLeaveOptions = () => {
    return axios
      .options("api/leave_application/leave-apply/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };

  getCompoffOptions = () => {
    return axios
      .options("api/comp_off/avail_compoff/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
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
  postInOuttime = (data) => {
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
  getfotgotswipe = (data) => {
    return axios.get("api/forget_swipe/Forget_swipe/", data)
      .then((res) => {
        return res.data;
      });
  };
   

  getMforgotswipe  = () => {
    return axios
      .options("api/forget_swipe/Forget_swipe/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };
  
  getmanagercompoff  = () => {
    return axios
      .options("api/comp_off/apply_compoff/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };
  patchManagercomment = (id, data) => {
    return axios.patch(`api/forget_swipe/Forget_swipe/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };
  patchManagercompoffcomment = (id, data) => {
    return axios.patch(`api/comp_off/apply_compoff/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };
}