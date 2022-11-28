import axios from "../../axiosInstance";
export default class LeaveService {
  getLeaveDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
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
  
  // postLeaveDetails = (id,data,actions = "") => {
  //   return axios
  //     // .post("api/leave_application/leave-apply/", data)request_leave
  //     .post(`api/leave_application/leave-apply/${id}/${  actions ? actions + "/" : ""}`, data)
  //     .then((res) => {
  //       return res.data;
  //     });
  // };

  postLeaveDetails = (data) => {
    return axios
      .post("api/leave_application/leave-apply/", data)
      .then((res) => {
        return res.data;
      });
  };

  postLeaveDetailspatch = (data,id, actions = "") => {
    return axios
      .patch(`api/leave_application/leave-apply/${id}/${actions ? actions + "/" : ""}`, data)
      .then((res) => {
        return res.data;
      });
  };
  getHolidayDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getmanagerleaves = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getProfileDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };
  patchManagerLeavecomment = (id, data, actions = "") => {
    return axios
      .patch(
        `api/leave_application/leave_arc/${id}/${
        actions ? actions + "/" : ""
        }`,
        data
      )
      .then((res) => {
        return res.data;
      });
  };



  CancelLeavesHistory = (id, actions = "") => {
    return axios
      .patch(
        `api/leave_application/leave_arc/${id}/${
        actions ? actions + "/" : ""
        }`,

      )
      .then((res) => {
        return res.data;
      });
  };

  patchManagerLeaveApproval = (id, data) => {
    return axios
      .patch(`api/comp_off/avail_compoff/${id}/`, data)
      .then((res) => {
        return res.data;
      });
  };
}
