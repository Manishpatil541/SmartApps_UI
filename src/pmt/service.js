import axios from "../axiosInstance";

export default class ProjectService {
  getProjectDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  postEditprojectDetails = (id, data) => {
    return axios
      .put(`api/project_create/project-create/${id}/`, data)
      .then((res) => {
        return res.data;
      });
  };

  postprojectDetails = (data) => {
    return axios
      .post("api/project_create/project-create/", data)
      .then((res) => {
        return res.data;
      });
  };
  
  
  // project create dialog options 
  getProjectOptions = () => {
    return axios
      .options("api/project_create/project-create/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };

  getRoleOptions = () => {
    return axios.options("api/role/assign/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getProjectDetailsEdit = (id) => {
    let url = "api/project_create/project-create/";
    if (id) {
      url += id;
    }
    return axios.get(url).then((res) => {
      return res.data;
    });
  };

  updateProjectDetails = (id, data) => {
    return axios.put(`api/project_create/${id}/`, data).then((res) => res.data);
  };

  patchProject = (id, data) => {
    return axios
      .patch(`/api/project_create/project-create/${id}/`, data)
      .then((res) => res.data);
  };

  postCodeDetails = (data) => {
    "creae code";
    return axios.post("api/code/create/", data).then((res) => {
      return res.data;
    });
  };

  postRoleDetails = (data) => {
    return axios.post("api/role/assign/", data).then((res) => {
      return res.data;
    });
  };

  postProjectCode = (data) => {
    "creae code";
    return axios.post("api/code/assign/", data).then((res) => {
      return res.data;
    });
  };

  postRole = (data) => {
    return axios.post("api/role/role/", data).then((res) => {
      return res.data;
    });
  };

  postDept = (data) => {
    return axios.post("api/role/dept/", data).then((res) => {
      return res.data;
    });
  };

  postProjectType = (data) => {
    return axios.post("api/project_create/project-type/", data).then((res) => {
      return res.data;
    });
  };

  postLocation = (data) => {
    return axios.post("api/project_create/location/", data).then((res) => {
      return res.data;
    });
  };

  postTool = (data) => {
    return axios.post("api/project_create/tools/", data).then((res) => {
      return res.data;
    });
  };

  getProjectCodeOptions = () => {
    return axios.options("api/code/create/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  postCreateProjectCode = (data) => {
    return axios.post("api/code/create/", data).then((res) => {
      return res.data;
    });
  };

  getAssignCodeOptions = () => {
    return axios.options("api/code/assign/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  postAssignProjectCode = (data) => {
    return axios.post("api/code/assign/", data).then((res) => {
      return res.data;
    });
  };

  postPartNumber = (data) => {
    return axios.post("api/code/part-no/", data).then((res) => {
      return res.data;
    });
  };

  postTimeSheetActivity = (data) => {
    return axios.post("api/activity/ts-activity/", data).then((res) => {
      return res.data;
    });
  };

  getTimeSheetActivityOptions = () => {
    return axios.options("api/activity/ts-activity/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getConfirmationOptions = () => {
    return axios.options("api/activity/confirm/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getTimeSheetActivityData = () => {
    return axios.get("api/activity/ts-activity/").then((res) => res);
  };

  getAssignRoleData = () => {
    return axios.get("api/role/assign/").then((res) => res);
  };

  getProjectCode = () => {
    return axios.get("api/code/create/").then((res) => res);
  };

  getAssignProjectCode = () => {
    return axios.get("api/code/assign/").then((res) => res);
  };

  getEmployeeConfirmationData = () => {
    return axios.get("api/activity/confirm/").then((res) => res);
  };

  deleteActivityRow = (id) => {
    return axios.delete(`api/activity/ts-activity/${id}`);
  };

  deleteAssignRole = (id) => {
    return axios.delete(`api/role/assign/${id}`);
  };

  deleteProjectCode = (id) => {
    return axios.delete(`api/code/create/${id}`);
  };

  deleteAssignProjectCode = (id) => {
    return axios.delete(`api/code/assign/${id}`);
  };

  postConfirmationData = (data) => {
    return axios.post("/api/activity/confirm_request/", data).then((res) => {
      return res.data;
    });
  };

  getConfirmationDataDetails = (params) => {
    return axios.get(`${params}`).then((res) => res);
  };

  // getConfirmationDetails = (params) => {
  //   return axios.get(`${params}`).then((res) => res.data);
  // };

  getProjectDetailData = () => {
    return axios.get("api/timesheet/Project_report/").then((res) => res);
  };

  patchManagerConfirmationcomment = (id, data, actions = "") => {
    return axios
      .patch(`api/activity/confirm/${id}/${actions ? actions + "/" : ""}`, data)
      .then((res) => {
        return res.data;
      });
  };

  getEmployeeStatusOptions = () => {
    return axios.options("/api/activity/confirm/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getProfileDetails = (user) => {
    return axios.get(`api/profile/${user.id}/`).then((res) => res.data);
  };
  patchConfirm = (id, data) => {
    return axios.patch(`/api/activity/confirm/${id}/`, data).then((res) => {
      return res.data;
    });
  };
}
