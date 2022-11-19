import axios from "../../axiosInstance";
export default class CompoffService {
  getCompoffDetails = data => {
    return axios
      .get("api/comp_off/apply_compoff/", data)
      .then(res => {
        return res.data;
      });
  };

  getCompoffDetailsAvalied = data => {
    return axios.get("api/comp_off/availed_compff_history/", data).then(res => {
      return res.data;
    });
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

  getCompoffavailabelDetails = data => {
    return axios.get("api/comp_off/compoff_availability/", data).then(res => {
      return res.data;
    });
  };
  getCompoffavaliedlDetails = data => {
    return axios.get("api/comp_off/availed_compff_history/", data).then(res => {
      return res.data;
    });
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
}
