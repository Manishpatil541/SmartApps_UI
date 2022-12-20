import axios from "../../axiosInstance";

export default class CustomerPoService {
  getCustomerPoList = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getCustomerPoOptions = () => {
    return axios.options("/api/customer_po/po/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  addCustomerPo = (data) => {
    return axios.post("/api/customer_po/po/", data).then((res) => res.data);
  };

  updateCustomerPo = (id, data) => {
    return axios
      .put(`/api/customer_po/po/${id}/`, data)
      .then((res) => res.data);
  };

  getCustomerPoDetail = (id) => {
    return axios.get(`/api/customer_po/po/${id}/`).then((res) => res.data);
  };
}
