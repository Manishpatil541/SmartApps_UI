// import axios from "../axiosInstance";
// export default class LeaveService {

//   getTimesheetDetails = params => {
//     return axios.get(`${params}`).then(res => res.data);
//   };

//   postTimesheet = data => {
//     return axios.post("api/timesheet/Timesheet_row/", data).then(res => {
//       return res.data;
//     });
//   };

//   postDataTimesheet = data => {
//     return axios.post("api/timesheet/TimesheetData/", data).then(res => {
//       return res.data;
//     });
//   };

//   getTimesheetOptions = () => {
//     return axios.options("api/timesheet/Timesheet_row/").then(response => {
//       return {
//         options: response.data.actions.POST,
//         default: response.data.default
//       };
//     });
//   };

//   patchCEOcompoffstatus = (id, data) => {
//     return axios.patch(`api/comp_off/apply_compoff/${id}/`, data).then(res => {
//       return res.data;
//     });
//   };
  
//   getProfileDetails = (data) => {
//     return axios.get(`api/profile/`, data).then((res) => res.data);
//   };

//   getTimeSheetRowdata = (data) => {
//     return axios.get("api/timesheet/Timesheet_row/", data).then((res) => {
//       return res.data;
//     });
//   };

//   getTimeSheetdata = (data) => {
//     return axios.get("api/timesheet/TimesheetData/", data).then((res) => {
//       return res.data;
//     });
//   };
// }
