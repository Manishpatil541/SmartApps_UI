// import axios from "../../axiosInstance";
import Configuration from "./Configuration"
import Axios from './axiosService'

// export default class UploadService {

//   uploadPayslip = (data) => {
//     return axios.post("payslip/upload/", data).then((res) => { return res.data });
//   };
// }



const axios = new Axios()
//const Config = new Configuration()

export default class CrudServices {
  InsertCsvRecord(data) {
    console.log('data : ', data, ' Url : ', Configuration.InsertCsvRecord)
    return axios.post(Configuration.InsertCsvRecord, data, false)
  }
  InsertExcelRecord(data) {
    console.log('data : ', data, ' Url : ', Configuration.InsertExcelRecord)
    return axios.post(Configuration.InsertExcelRecord, data, false)
  }

}