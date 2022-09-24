import axios from "../axiosInstance";

const EMPLOYEE_API_BASE_URL = "api/forget_swipe/Forget_swipe/";
export default class LeaveService {
  getLeaveDetails = (params) => {

    return axios.get(`${params}`).then((res) => res.data);
  };
  
  getCompoffDetails = (data) => {
    return axios.get("api/comp_off/applied_compoff_history/", data)
      .then((res) => {
        return res.data;
      });
  }
  getCompoffDetails1 = (data) => {
    return axios.get("api/comp_off/avail_compoff/", data)
      .then((res) => {
        return res.data;
      });
  }
  getCompoffavailabelDetails = (data) => {
    return axios.get("api/comp_off/compoff_availability/", data)
      .then((res) => {
        return res.data;
      });
  }
  getCompoffavaliedlDetails = (data) => {
    return axios.get("api/comp_off/availed_compff_history/", data)
      .then((res) => {
        return res.data;
      });
  }
  getHolidayDetails = (params) => {

    return axios.get(`${params}`).then((res) => res.data);
  };

  getTimesheetDetails = (params) => {

    return axios.get(`${params}`).then((res) => res.data);
  };
  
  getmanagerleaves = (params) => {

    return axios.get(`${params}`).then((res) => res.data);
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

  postTimesheet = (data) => {
    return axios.post("api/timesheet/Timesheet_row/", data)
      .then((res) => {
        return res.data;
      });
  };

  postDataTimesheet = (data) => {
    return axios.post("api/timesheet/TimesheetData/", data)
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
   
  getTimesheetOptions = () => {
    return axios
      .options("api/timesheet/Timesheet_row/")
      .then((response) => {
        return {
          options: response.data.actions.POST,
          default: response.data.default,
        };
      });
  };

  // getDataTimesheetOptions = () => {
  //   return axios
  //     .options("api/timesheet/TimesheetData/")
  //     .then((response) => {
  //       return {
  //         options: response.data.actions.POST,
  //         default: response.data.default,
  //       };
  //     });
  // };

  
 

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
  
  patchManagerLeavescomment = (id, data) => {
    return axios.patch(`api/leave_application/leave-apply/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };

  patchManagercomment = (id, data) => {
    return axios.patch(`api/forget_swipe/Forget_swipe/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };
  patchCancelcompoff = (id, data) => {
    return axios.patch(`api/comp_off/apply_compoff/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };
  
  patchManagerLeavecomment = (id, data) => {
    return axios.patch(`api/leave_application/leave-apply/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };

  patchManagerLeavehistory = (id, data) => {
    return axios.patch(`api/leave_application/leave-apply/${id}/`,data)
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

  patchManagerLeaveApproval = (id, data) => {
    return axios.patch(`api/comp_off/avail_compoff/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };


  patchCEOcompoffstatus = (id, data) => {
    return axios.patch(`api/comp_off/apply_compoff/${id}/`,data)
      .then((res) => {
        return res.data;
      });
  };
  getEmplyeesearch = (data) => {
    return axios.get("api/employee_search/", data)
      .then((res) => {
        return res.data;
      });
  };

  getProfileDetails = ( ) => {
    return axios.get(`api/profile/`).then((res) => res.data);
  };

  getHolidayData = ()=>{
    return axios.get(`api/holiday/`).then((res)=> res.data);
  } 

  getTimeSheetdata = (params) => {

    return axios.get(`${params}`).then((res) => res.data);
  };
}
