import axios from "../../axiosInstance";
import axios_g from "axios"; // for using .all .spread function

export default class EventService {
  getEventList = (params) => {
    return axios.get(`${params}`).then((res) => res.data);
  };

  getEventOptions = () => {
    return axios.options("/api/events/").then((response) => {
      return {
        options: response.data.actions.POST,
      };
    });
  };

  addEvent = (data) => {
    return axios.post("/api/events/", data).then((res) => res.data);
  };

  updateEvent = (id, data) => {
    return axios.put(`/api/events/${id}/`, data).then((res) => res.data);
  };

  getEventDetails = (id) => {
    return axios.get(`api/events/${id}/`).then((res) => res.data);
  };

  deleteEvent = (data) => {
    return data.forEach((item, _) => {
      axios.delete(`api/events/${item.id}/`).then((res) => res.data);
    });
  };

  getCustomer = () => {
    return axios
      .get("api/customer/?ordering=created_on&outcome=Won/")
      .then((res) => res.data);
  };

  getOptions = () => {
    return axios.options("api/customer/").then((res) => res.data.actions.POST);
  };

  getPlanAheadOptions = () => {
    return axios.options("api/planahead/").then((res) => res.data.actions.POST);
  };

  getPlanAhead = (industry = "", country = "") => {
    return axios
      .get(
        `api/planahead/?company_name__industry=${industry}&company_name__country=${country}/`
      )
      .then((res) => res.data);
  };

  getPlanAheadWithinDates = (dates) => {
    return axios
      .get(`api/plans-within-date/?start_date=${dates[0]}&end_date=${dates[1]}/`)
      .then((res) => res.data);
  };

  getCompletedPlanAhead = () => {
    return axios.get("api/planahead/?completed=true/").then((res) => res.data);
  };

  putPlanAhead = (id, data) => {
    return axios.put(`api/planahead/${id}/`, data).then((res) => res.data);
  };

  patchPlanAhead = (id, data) => {
    return axios.patch(`api/planahead/${id}/`, data).then((res) => res.data);
  };

  getEventNotes = () => {
    return axios.get(`api/events/notes/`).then((res) => res.data);
  };

  getAllNotes = () => {
    let eventNotesApi = "api/events/notes/";
    let customerNotesApi = "api/customer-notes/";

    const getEventNotes = axios.get(eventNotesApi);
    const getCustomerNotes = axios.get(customerNotesApi);

    return axios_g.all([getEventNotes, getCustomerNotes]).then(
      axios_g.spread((eventNote, customerNote) => {
        let allNotes = eventNote.data.concat(customerNote.data);
        return allNotes.sort(
          (a, b) => new Date(a.created_on) - new Date(b.created_on)
        );
      })
    );
  };

  getEventsReminders = () => {
    let eventNotesApi = "api/events/notes/?is_reminder=true/";
    let customerNotesApi = "api/customer-notes/?is_reminder=true/";
    let eventsApi = "api/events/";

    const getEventNotes = axios.get(eventNotesApi);
    const getCustomerNotes = axios.get(customerNotesApi);
    const getEvents = axios.get(eventsApi);

    return axios_g.all([getEventNotes, getCustomerNotes, getEvents]).then(
      axios_g.spread((eventNote, customerNote, events) => {
        let allNotes = eventNote.data.concat(customerNote.data, events.data);
        return allNotes.sort(
          (a, b) => new Date(a.created_on) - new Date(b.created_on)
        );
      })
    );
  };

  addEventNotes = (newNote, date = null) => {
    let data = {};
    if (date) {
      // add as reminder
      data = {
        message: newNote,
        is_reminder: true,
        remind_on: date.toISOString(),
      };
    } else {
      // only note
      data = {
        message: newNote,
      };
    }

    return axios.post("api/events/notes/", data).then((res) => res.data);
  };

  getDateWiseCount = () => {
    return axios.get("/api/events/datewise-count/").then((res) => res.data);
  };
}
