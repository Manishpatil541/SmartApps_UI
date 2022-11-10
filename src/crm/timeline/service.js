import axios from "../../axiosInstance";

export default class TimelineService {
  getTimelineList = (dates) => {
    return axios
      .get(`api/timeline/?start_date=${dates[0]}&end_date=${dates[1]}`)
      .then((res) => res.data);
  };
}
// `api/timesheet/excel/?entry_date__gte=${dates[0]}&entry_date__lte=${dates[1]}`