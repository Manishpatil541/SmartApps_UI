import axios from "../../axiosInstance";

export default class PaySlipService {

  getPayslipData = data => {
    return axios.get("payslip/payable/", data).then(res => {
      return res.data;
    });
  };

  downloadFile = async id => {
    // e.preventDefault();
    await axios({
      url: `payslip/payable/${id}`,
      method: "GET",
      responseType: "blob"
    }).then(response => {
      console.log(response)
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const filename = response.headers['content-disposition'].split('filename=')[1]
      console.log(filename)
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download",`${filename}`);
      document.body.appendChild(link);
      link.click();
    });
  };
}

