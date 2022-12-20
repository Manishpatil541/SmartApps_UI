import axios from "../../axiosInstance";

export default class UploadService {

  uploadPayslip = (data) => {
    return axios.post("payslip/upload/", data).then((res) => { return res.data });
  };
}
