import axios from "../../axiosInstance";

export default class ReportService {
  getReportSummary = (dates, userId) => {
    let userid = userId ? userId : "None";
    return axios
      .get(
        `api/report/data-range/?start_date=${dates[0]}&end_date=${dates[1]}&user=${userid}/`
      )
      .then((res) => res.data);
  };

  getUserEmails = () => {
    return axios.get("api/profile/").then((res) => res.data);
  };

  getGraphData = (dates, userId) => {
    const userid = userId ? userId : "None";
    return axios
      .get(
        `api/report/data-graph/?start_date=${dates[0]}&end_date=${dates[1]}&user=${userid}/`
      )
      .then((res) => res.data);
  };

  getGenerateExportData = () => {
    return axios.get("api/report/generate-report/").then((res) => res.data);
  };

  getOptionsGenerateExportData = () => {
    return axios.options("api/report/generate-report/").then((res) => res.data);
  };
}
