import axios from "../../axiosInstance";

export default class TimelineService {
  getTimelineList = (dates) => {
    return axios
      .get(`api/timeline/?start_date=${dates[0]}&end_date=${dates[1]}`)
      .then((res) => res.data);
  };
}
