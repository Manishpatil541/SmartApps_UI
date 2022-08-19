import axios from "../axiosInstance";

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

  postHolidayDetails = (data) => {
    return axios.post("api/holiday/", data)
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

        getHolidayOptions = () => {
          return axios.options("api/holiday/").then((response) => {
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

  
}

