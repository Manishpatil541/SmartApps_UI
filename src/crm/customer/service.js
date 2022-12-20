import axios from "../../axiosInstance";
import moment from "moment";

export default class CustomerService {
  getCustomerList = (urlParam) => {
    return axios.get(urlParam).then((res) => res.data);
  };

  getIndustryList = () => {
    return axios.get("/api/industry/").then((res) => res.data);
  };

  getCustomerOptions = () => {
    return axios.options("/api/customer/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  addCustomer = (data) => {
    return axios.post("/api/customer/", data).then((res) => res.data);
  };

  updateCustomer = (id, data) => {
    return axios.put(`/api/customer/${id}/`, data).then((res) => res.data);
  };

  patchCustomer = (id, data) => {
    return axios.patch(`/api/customer/${id}/`, data).then((res) => res.data);
  };

  getCustomerDetail = (id) => {
    return axios.get(`api/customer/${id}`).then((res) => res.data);
  };

  getStageOptions = (stageNumber) => {
    return axios
      .options(`api/stagep${stageNumber}/`)
      .then((res) => res.data.actions.POST);
  };

  getStageDetail = (stageNumber, stageId) => {
    return axios
      .get(`api/stagep${stageNumber}/${stageId}/`)
      .then((res) => res.data);
  };

  addStage = (stageNumber, data) => {
    return axios
      .post(`api/stagep${stageNumber}/`, data)
      .then((res) => res.data);
  };

  updateStage = (stageNumber, stageId, data) => {
    return axios
      .put(`api/stagep${stageNumber}/${stageId}/`, data)
      .then((res) => res.data);
  };

  acceptStage = (stageNumber, stageId) => {
    return axios
      .get(`api/accept-stage/${stageNumber}/${stageId}/`)
      .then((res) => res.data);
  };

  updateOutcome = (customerId, data) => {
    return axios
      .post(`api/update-outcome/${customerId}/`, data)
      .then((res) => res.data);
  };

  getSimilarCustomer = (customerId) => {
    return axios
      .get(`api/similar-customer/${customerId}/`)
      .then((res) => res.data);
  };

  getPlanAhead = (id) => {
    return axios.get(`api/planahead/${id}/`).then((res) => res.data);
  };

  postPlanAhead = (data) => {
    return axios.post("api/planahead/", data).then((res) => res.data);
  };

  getCustomerContactOptions = () => {
    return axios
      .options("api/customer-contact")
      .then((res) => res.data.actions.POST);
  };

  getCustomerContact = (customerId) => {
    let apiUrl = "api/customer-contact/";

    if (customerId) {
      apiUrl = `api/customer-contact/?customer=${customerId}/`;
    }
    return axios.get(apiUrl).then((res) => res.data);
  };

  addCustomerContact = (data) => {
    return axios.post("api/customer-contact/", data).then((res) => res.data);
  };

  updateCustomerContact = (contactId, data) => {
    return axios
      .patch(`api/customer-contact/${contactId}/`, data)
      .then((res) => res.data);
  };

  getCustomerNotes = (customerId) => {
    return axios
      .get(`api/customer-notes/?customer=${customerId}/`)
      .then((res) => res.data);
  };

  addCustomerNotes = (customerId, newNote, date = null) => {
    let data = {};
    if (date) {
      // add as reminder
      data = {
        message: newNote,
        is_reminder: true,
        remind_on: date.toISOString(),
        customer: customerId,
      };
    } else {
      // only note
      data = {
        message: newNote,
        customer: customerId,
      };
    }

    return axios.post("api/customer-notes/", data).then((res) => res.data);
  };

  getInactiveLeadsCustomer = () => {
    const twoWeeks = moment().utcOffset(0, true).subtract(2, "weeks").format();
    return axios
      .get(
        `api/customer/?ordering=-modified_on&modified_on__lte=${twoWeeks}&outcome=Prospect&limit=5/`
      )
      .then((res) => res.data);
  };

  getCustomerImportTemplate = () => {
    return axios({
      url: "/api/customer-import/template/",
      method: "GET",
      responseType: "blob", // important
    }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "customer-import-template.xlsx");
      document.body.appendChild(link);
      link.click();
    });
  };

  uploadCustomerData = (file) => {
    let data = new FormData();

    data.append("file", file, file.name);

    return axios
      .post("/api/customer-import/", data, {
        headers: {
          "content-type": "multipart/form-data",
        },
      })
      .then((res) => res.data);
  };

  getCustomerWonDateWiseCount = () => {
    return axios.get("api/datewise-count/").then((res) => res.data);
  };

  getStageCount = () => {
    return axios.get("api/stage-count/").then((res) => res.data);
  };
}
