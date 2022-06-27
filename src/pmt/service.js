import axios from "../axiosInstance";

export default class ProjectService {

  getProjectDetails = (params) => {
    return axios.get(`${params}`)
    .then((res) => res.data);
  };

  postprojectDetails = (data) => {
    return axios.post("api/project_create/", data).then((res) => {
      return res.data;
    });
  };

  getProjectOptions = () => {
    return axios.options("api/project_create/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  
  getRoleOptions = () => {
    return axios.options("api/role/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getProjectDetailsEdit = (id) => {
    let url = "api/project_create/"
    if (id) {
      url += id
    }
    return axios.get(url).then((res) => {
      return res.data;
    });
  };

  updateProjectDetails = (id, data) => {
    return axios
      .put(`api/project_create/${id}/`, data)
      .then((res) => res.data);
  };

  patchProject = (id, data) => {
    return axios.patch(`/api/project_create/${id}/`, data).then((res) => res.data);
  };

  postRoleDetails = (data) => {
    return axios.post("api/role/", data).then((res) => {
      return res.data;
    });
  };

}

