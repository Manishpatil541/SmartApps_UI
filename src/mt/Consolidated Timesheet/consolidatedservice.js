import axios from "../../axiosInstance";

export default class HRService {

  getHrDetails = data => {
    return axios.get("/api/timesheet/consolidated-timesheet/", data).then(res => {
      return res.data;
    });
  };

  getLeaveOptions = () => {
    return axios
      .options("api/Trainee_confirm/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };

  getHolidayDetails = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  postHolidayDetails = (data) => {
    return axios.post("api/holiday/", data).then((res) => {
      return res.data;
    });
  };

  getHolidayOptions = () => {
    return axios.options("api/holiday/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
};

getHolidayDetails = (params) => {
  return axios.get(`${params}`).then((res) => res.data);
};

postHolidayDetails = (data) => {
  return axios.post("api/holiday/", data).then((res) => {
    return res.data;
  });
};

getHolidayOptions = () => {
  return axios.options("api/holiday/").then((response) => {
    return {
      options: response.data.actions.POST,
      default: response.data.default,
    };
  });
};

  getEntryHours = (dates) => {
    return axios
      .get(`api/timesheet/excel/?entry_date__gte=${dates[0]}&entry_date__lte=${dates[1]}`)
      .then((res) => res.data);
  };

  getLeaveReport = data => {
    return axios.get("/api/leave_application/leave-report/", data).then(res => {
      return res.data;
    });
};

deleteHolidays = (id) => {
  return axios.delete(`/api/holiday/${id}`)
}

getEntryHours = (dates) => {
  return axios
    .get(`api/timesheet/excel/?entry_date__gte=${dates[0]}&entry_date__lte=${dates[1]}`)
    .then((res) => res.data);
};

 
getLeaveReport = (params) => {
  return axios.get(`${params}`).then((res) => res.data);
};

getLeaveBalance = data => {
  return axios.get("/api/profile/", data).then(res => {
    return res.data;
  });
};
getLeavebalanceOptions = () => {
  return axios.options("/api/profile/").then((response) => {
    return {
      options: response.data.actions.POST,
      default: response.data.default,
    };
  });
};

postConfrimTrainee = (data,id) => {
  return axios.put(`api/Trainee_confirm/${id}/`, data).then((res) => {
    return res.data;
  });
};

getConfrimTrainee = (data) => {
  return axios.get("api/Trainee_confirm/", data).then((res) => {
    return res.data;
  });
};


  getProfileDetails = (user) => {
    return axios.get(`api/profile/${user.id}`).then((res) => res.data);
  }

  // getConfirmEmployee = data => {
  //   return axios.get("api/profile/", data).then(res => {
  //     return res.data;
  //   });
  // };


  // getConfirmEmployee = (data) => {
  //   return axios.get("api/convert_employee/", data).then((res) => {
  //     return res.data;
  //   });
  // };

  postConfirmEmployee = (data) => {
    return axios
      .patch("api/convert_employee/4/", data)
      .then((res) => {
        return res.data;
      });
  };


  getAssignLeaveOptions = () => {
    return axios
      .options("api/leave_application/assign-leave/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  }
  getleaveAvailibity = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  postAssignLeave = (data) => {
    return axios.post(`/api/leave_application/assign-leave/`, data).then((res) => {
      return res.data;
    });
  };
  postConvertEmployee = (data,id) => {
    return axios.patch(`api/convert_employee/${id}/`, data).then((res) => {
      return res.data;
    });
  };

  getConvertEmployeeOptions = () => {
    return axios
      .options("api/convert_employee/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  }
}
