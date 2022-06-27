import axios from "../../axiosInstance";
  
export default class PlanningService {
  getRevenuePlanning = () => {
    return axios.get("api/revenue-planning/revenue/").then((res) => {
      return res.data;
    });
  };
 
  postRevenuePlanning = (data) => {
    return axios.post("api/revenue-planning/revenue/", data).then((res) => {
      return res.data;
    });
  };

  putRevenuePlanningDetail = (id, data) => {
    return axios
      .put(`api/revenue-planning/revenue/${id}/`, data)
      .then((res) => {
        return res.data;
      });
  };

  getRevenuePlanningOptions = () => {
    return axios.options("api/revenue-planning/revenue/").then((res) => {
      return {
        options: res.data.actions.POST,
        default: res.data.default,
      };
    });
  };

  getRevenuePlanningChart = (year, quarter) => {
    return axios
      .get(
        `/api/revenue-planning/revenue-planning-graph/?year=${year}&quarter=${quarter}`
      )
      .then((res) => res.data);
  };

  getRevenuePlanningTreeMapData = (start_date, end_date) => {
    return axios
      .get(
        `/api/revenue-planning/bde-data-view/?start_date=${start_date}&end_date=${end_date}`
      )
      .then((res) => res.data);
  };

  getDepartmentTreeMapData = (start_date, end_date) => {
    return axios
      .get(
        `/api/revenue-planning/industry-data-view/?start_date=${start_date}&end_date=${end_date}`
      )
      .then((res) =>  res.data);
  };
  
  getRevenuePlanningBdeDepartmentData = (start_date, end_date) => {
    return axios
      .get(
        `/api/revenue-planning/bde-data-graph/?start_date=${start_date}&end_date=${end_date}`
      )
      .then((res) => res.data);
  };

  getQuarterYear = () => {
    return axios.get(`/api/quarter/?quarter_name/`).then((res) => {
      return res.data;
    });
  };
  
  getQuarterYear = () => {
    return axios.get(`/api/quarter/?quarter_name/`).then((res) => {
      return res.data;
    });
  };

  getChartDetails = ( ) => {
    return axios.get("api/invoice/invoice/").then((res) => res.data);
  };

  getPoDetails = ( ) => {
    return axios.get("api/customer_po/po/").then((res) => res.data);
  };

  getDepartmentDetails = ( ) => {
    return axios.get("api/revenue-planning/target/").then((res) => 
    res.data);
  };

  postDepartmentPlanning = (data) => {
    return axios.post("api/revenue-planning/target/", data).then((res) => {
      return res.data;
    });
  };

  postBdePlanning = (data) => {
    return axios.post("api/revenue-planning/bdetarget/", data).then((res) => {
      return res.data;
    });
  };

  getBdePlanning = (data) => {
    return axios.get("api/revenue-planning/bdetarget/", data).then((res) => {
      return res.data;
    });
  };

  getBdeOptions = () => {
    return axios.options("api/revenue-planning/revenue/").then((res) => {
      return {
        options: res.data.actions.POST,
        default: res.data.default,
      };
    });
  };

}
