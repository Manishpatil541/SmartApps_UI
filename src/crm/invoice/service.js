import axios from "../../axiosInstance";

export default class CustomerInvoiceService {
  getCustomerInvoiceList = (params) => {
    return axios.get(`${params}`).then((res) =>
      res.data);

  };

  getCustomerInvoiceOptions = () => {
    return axios.options("/api/invoice/invoice/").then((response) => {
      return {
        options: response.data.actions.POST,
        default: response.data.default,
      };
    });
  };

  getCustomerBankDetailOptions = () => {
    return axios.options("/api/admin-config/bankdetails/").then((response) => {
      return {
        options: response.data.actions.POST,
      };
    });
  };

  addCustomerInvoice = (data) => {
    return axios.post("/api/invoice/invoice/", data).then((res) => res.data);
  };

  updateCustomerInvoice = (id, data) => {
    return axios
      .put(`/api/invoice/invoice/${id}/`, data)
      .then((res) => res.data);
  };

  getCustomerInvoiceDetail = (id) => {
    return axios.get(`api/invoice/invoice/${id}/`).then((res) => res.data);
  };

  getCustomer = (id) => {
    return axios.get(`api/invoice/customer/?id=${id}/`).then((res) => res.data);
  };

  getCustomerPo = (id) => {
    return axios
      .get(`api/invoice/po-number/?customer_name=${id}/`)
      .then((res) => res.data);
  };

  getCustomerPoDetail = (po_id) => {
    return axios.get(`api/customer_po/po/${po_id}/`).then((res) => res.data);
  };

  getBankDetail = () => {
    return axios.get(`api/admin-config/bankdetails/`).then((res) => res.data);
  };

  getAcademicYear = () => {
    return axios.get("api/inquiry/academic-year/").then((res) => res.data);
  };
}