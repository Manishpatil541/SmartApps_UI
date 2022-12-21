import axios from "../../../axiosInstance";

export default class WidgetService {
  getCustomerList = () => {
    return axios.get("/api/customer/?outcome=Won").then((res) => res.data);
  };

  getEventList = () => {
    return axios.get("api/events/").then((res) => res.data);
  };

  getInquiryList = () => {
    return axios.get("api/inquiry/").then((res) => res.data);
  };

  getUserLayoutData = (user) => {
    return axios.get(`api/widgets/${user.id}/`).then((res) => res.data);
  };

  putUserLayoutData = (user, data) => {
    return axios.put(`api/widgets/${user.id}/`, data).then((res) => res.data);
  };

  patchShowData = (user, data) => {
    return axios.patch(`api/widgets/${user.id}/`, data).then((res) => res.data);
  };

  getResetLayoutData = () => {
    return axios.get("api/widgets/reset-layout-data/").then((res) => res.data);
  };
}
