import axios from "../../axiosInstance";

export default class PaySlipService {
 
getPayslipData = data => {
  return axios.get("api/payslip/pay/", data).then(res => {
    return res.data;
  });
};
}

