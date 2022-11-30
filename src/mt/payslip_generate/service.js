import axios from "../../axiosInstance";

export default class PaySlipService {
 
getPayslipData = data => {
  return axios.get("payslip/payable/", data).then(res => {
    return res.data;
  });
};
}

