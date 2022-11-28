import axios from "../../axiosInstance";
export default class CompoffService {
  
  getCompoffDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };
  
  getCompoffDetailsManager = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };
  getCompoffDetailsAvalied = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  postCompoff = data => {
    return axios.post("api/comp_off/apply_compoff/", data).then(res => {
      return res.data;
    });
  };

  postAvail = data => {
    return axios.post("api/comp_off/avail_compoff/", data).then(res => {
      return res.data;
    });
  };

  getManagerLeaveApprovalDetails = data => {
    return axios.get("api/comp_off/avail_compoff/", data).then(res => {
      return res.data;
    });
  };

   getCompoffavailabelDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getCompoffavaliedlDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getCompoffOptions = () => {
    return axios.options("api/comp_off/avail_compoff/").then(response => {
      return {
        options: response.data.actions.POST,
        default: response.data.default
      };
    });
  };
  getmanagercompoff = () => {
    return axios.options("api/comp_off/apply_compoff/").then(response => {
      return {
        options: response.data.actions.POST,
        default: response.data.default
      };
    });
  };
  patchManagercompoffcomment = (id, data, actions = "") => {
    return axios
      .patch(
        `api/comp_off/apply_compoff/${id}/${actions ? actions + "/" : ""}`,
        data
      )
      .then(res => {
        return res.data;
      });
  };

  patchManagercompoffcommentAvali = (id, data, actions = "") => {
    return axios
      .patch(
        `api/comp_off/avail_compoff/${id}/${actions ? actions + "/" : ""}`,
        data
      )
      .then(res => {
        return res.data;
      });
  };
  patchCancelcompoff = (id, actions = "") => {
    return axios
      .patch(`api/comp_off/apply_compoff/${id}/${actions ? actions + "/" : ""}`)
      .then(res => {
        return res.data;
      });
  };

  patchCancelcompoffAvail = (id, actions = "") => {
    return axios
      .patch(`api/comp_off/avail_compoff/${id}/${actions ? actions + "/" : ""}`)
      .then(res => {
        return res.data;
      });
  };

  getLeaveOptions = () => {
    return axios
      .options("api/comp_off/apply_compoff/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };

  getProfileDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };
}
