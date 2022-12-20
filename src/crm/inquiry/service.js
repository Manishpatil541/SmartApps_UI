import axios from "../../axiosInstance";

export default class InquiryService {
  getInquiryList = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getInquiryOptions = () => {
    return axios.options("/api/inquiry/").then((response) => {
      return {
        options: response.data.actions.POST,
      };
    });
  };

  addInquiry = (data) => {
    return axios.post("/api/inquiry/", data).then((res) => {
      return res.data;
    });
  };

  updateInquiry = (id, data) => {
    return axios.put(`/api/inquiry/${id}/`, data).then((res) => res.data);
  };

  getInquiryDetails = (id) => {
    return axios.get(`api/inquiry/${id}/`).then((res) => res.data);
  };

  deleteInquiry = (data) => {
    return data.forEach((item, _) => {
      axios.delete(`api/inquiry/${item.id}/`).then((res) => res.data);
    });
  };

  getDateWiseCount = () => {
    return axios.get("/api/inquiry/datewise-count/").then((res) => res.data);
  };
}
